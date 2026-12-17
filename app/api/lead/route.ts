import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase'
import { sendTelegramNotification, formatAssetMessage } from '@/lib/telegram'
import { PRODUCTS } from '@/lib/products'
import {
  GENDERS, AGE_BANDS, PREMIUMS, PAY_YEARS, START_AGES, validBirthYear, validBirthDate,
} from '@/lib/lead-conditions'

/**
 * 상담 신청 접수.
 *
 * 설계 원칙
 *  · 상품명은 서버가 PRODUCTS 목록과 대조한다. 브라우저가 보낸 문자열을 그대로 쓰지 않는다.
 *  · DB 가 실패해도 텔레그램은 쏜다. 리드를 놓치는 게 가장 큰 손해다.
 *  · 컬럼 마이그레이션이 안 된 환경을 대비해 기본 컬럼만으로 재시도한다.
 */

const ALLOWED_PRODUCTS = new Set<string>([...PRODUCTS.map((p) => p.name), '아직 모르겠습니다'])
const ALLOWED_CONTACT = new Set(['문자', '카카오톡', '전화'])
const ALLOWED_GENDER = new Set<string>(GENDERS)
const ALLOWED_AGE_BAND = new Set<string>(AGE_BANDS)
const ALLOWED_PREMIUM = new Set<string>(PREMIUMS)
const ALLOWED_PAY_YEARS = new Set<string>(PAY_YEARS)
const ALLOWED_START_AGE = new Set<string>(START_AGES)

const clip = (v: unknown, max: number): string | null => {
  if (typeof v !== 'string') return null
  const t = v.trim()
  return t ? t.slice(0, max) : null
}

/** 연령대는 목록에 있는 값만 받는다. 목록 밖이면 20자로 잘라 둔다(2단계 호환). */
function pickAge(v: unknown): string | null {
  if (typeof v !== 'string') return null
  const t = v.trim()
  if (!t) return null
  return ALLOWED_AGE_BAND.has(t) ? t : t.slice(0, 20)
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const {
      name, phone, product, goal, age_band, budget_band,
      gender, birth_year, premium_band, pay_years, start_age,
      birth_date, death_benefit,
      contact_method, message,
      consent_marketing,
      utm_source, utm_medium, utm_campaign, utm_content,
    } = body

    const nameClean = clip(name, 40)
    const phoneRaw = typeof phone === 'string' ? phone.trim() : ''
    const phoneDigits = phoneRaw.replace(/\D/g, '')

    if (!nameClean) {
      return NextResponse.json({ error: '이름을 입력해주세요.' }, { status: 400 })
    }
    if (phoneDigits.length < 10 || phoneDigits.length > 11) {
      return NextResponse.json({ error: '연락처를 확인해주세요.' }, { status: 400 })
    }

    // 상품명은 목록에 있는 것만 받는다
    const productClean =
      typeof product === 'string' && ALLOWED_PRODUCTS.has(product) ? product : '아직 모르겠습니다'

    const contactClean =
      typeof contact_method === 'string' && ALLOWED_CONTACT.has(contact_method)
        ? contact_method
        : null

    const goalClean = clip(goal, 60)
    const ageClean = pickAge(age_band)
    const budgetClean = clip(budget_band, 30)
    const memoClean = clip(message, 500)

    // 히어로 조건 입력. 목록에 있는 값만 받는다.
    const pick = (v: unknown, allowed: ReadonlySet<string>) =>
      typeof v === 'string' && allowed.has(v) ? v : null

    const genderClean = pick(gender, ALLOWED_GENDER)
    // 출생연도는 네 자리 숫자이고 범위 안일 때만 받는다
    const birthYearClean =
      typeof birth_year === 'string' && validBirthYear(birth_year.trim())
        ? birth_year.trim()
        : null

    // 생년월일(종신)은 YYYY-MM-DD 형태이고 실제로 있는 날짜일 때만 받는다
    const birthDateClean = (() => {
      if (typeof birth_date !== 'string') return null
      const m = birth_date.trim().match(/^(\d{4})-(\d{2})-(\d{2})$/)
      return m && validBirthDate(m[1], m[2], m[3]) ? birth_date.trim() : null
    })()

    // 희망 사망보험금은 직접 입력도 받으므로 길이만 자른다
    const benefitClean = clip(death_benefit, 30)
    // 월 납입액은 직접 입력도 받으므로, 보기에 없으면 길이만 자른다
    const premiumClean = pick(premium_band, ALLOWED_PREMIUM) ?? clip(premium_band, 20)
    const payYearsClean = pick(pay_years, ALLOWED_PAY_YEARS)
    const startAgeClean = pick(start_age, ALLOWED_START_AGE)

    // 조건은 전용 컬럼에도 넣고, message 에도 같이 적어 둡니다.
    // 마이그레이션 003 이 아직 운영 DB 에 적용되지 않았을 때
    // 전체 insert 가 실패하면 기본 컬럼으로 재시도되는데,
    // 그때 조건이 통째로 사라지지 않게 하려는 이중 저장입니다.
    const detail = [
      goalClean ? `목적: ${goalClean}` : null,
      genderClean ? `성별: ${genderClean}` : null,
      birthYearClean ? `출생연도: ${birthYearClean}년생` : null,
      birthDateClean ? `생년월일: ${birthDateClean}` : null,
      benefitClean ? `희망 사망보험금: ${benefitClean}` : null,
      ageClean ? `연령대: ${ageClean}` : null,
      premiumClean ? `월 납입: ${premiumClean}` : null,
      payYearsClean ? `납입기간: ${payYearsClean}` : null,
      startAgeClean ? `개시 나이: ${startAgeClean}` : null,
      budgetClean ? `월 예산: ${budgetClean}` : null,
      memoClean ? `메모: ${memoClean}` : null,
    ]
      .filter(Boolean)
      .join(' | ')

    // 동의 시각은 서버 시계로 찍는다. 브라우저가 보낸 시각은 믿지 않는다.
    const now = new Date().toISOString()
    const marketingOk = consent_marketing === true

    const baseRow = {
      name: nameClean,
      phone: phoneRaw,
      interest: productClean,
      preferred_time: contactClean ? `${contactClean} 선호` : '상담 후 결정',
      message: detail || null,
      status: '신규',
    }

    // 동의 컬럼은 마이그레이션 002 이후에만 존재한다.
    // 아직 적용되지 않은 환경에서는 아래 전체 insert 가 실패하고
    // baseRow 로 재시도되므로, 접수 자체는 막히지 않는다.
    // 종신 등 조건을 안 받는 폼에서는 전부 null 로 들어갑니다.
    const conditionRow = {
      gender: genderClean,
      birth_year: birthYearClean,
      birth_date: birthDateClean,
      death_benefit: benefitClean,
      age_band: ageClean,
      premium_band: premiumClean,
      pay_years: payYearsClean,
      start_age: startAgeClean,
    }

    const consentRow = {
      consent_privacy: true,          // 폼이 필수 동의 없이는 전송하지 않는다
      consent_privacy_at: now,
      consent_marketing: marketingOk,
      consent_marketing_at: marketingOk ? now : null,
    }

    // 2단계(선택 정보)에서 이 건을 찾아 채울 수 있도록 id 를 돌려준다.
    // id 는 UUID 라 추측할 수 없고, 브라우저의 sessionStorage 에만 둔다. URL 에는 넣지 않는다.
    let leadId: string | null = null

    try {
      const supabase = createServiceClient()
      const { data: created, error: e1 } = await supabase
        .from('consultations')
        .insert({
          ...baseRow,
          ...consentRow,
          ...conditionRow,
          source: 'asset',
          utm_source: utm_source ?? null,
          utm_medium: utm_medium ?? null,
          utm_campaign: utm_campaign ?? null,
          utm_content: utm_content ?? null,
        })
        .select('id')
        .single()

      if (e1) {
        console.warn('[lead] 전체 컬럼 저장 실패, 기본 컬럼으로 재시도:', e1.message)
        const { data: retry, error: e2 } = await supabase
          .from('consultations')
          .insert(baseRow)
          .select('id')
          .single()
        if (e2) console.error('[lead] 기본 컬럼 저장도 실패:', e2.message)
        else leadId = retry?.id ?? null
      } else {
        leadId = created?.id ?? null
      }
    } catch (dbErr) {
      console.error('[lead] DB 연결 실패:', dbErr instanceof Error ? dbErr.message : dbErr)
    }

    // DB 와 무관하게 알림은 항상 시도한다
    await sendTelegramNotification(
      formatAssetMessage({
        name: nameClean,
        phone: phoneRaw,
        product: productClean,
        goal: goalClean,
        age_band: ageClean,
        budget_band: budgetClean,
        contact_method: contactClean,
        message: memoClean,
        utm_source: utm_source ?? null,
        utm_campaign: utm_campaign ?? null,
      })
    )

    return NextResponse.json({ success: true, id: leadId })
  } catch (e) {
    console.error('[lead]', e)
    // 알림이 이미 나갔을 수 있으므로 사용자에게는 성공으로 돌려준다
    return NextResponse.json({ success: true })
  }
}
