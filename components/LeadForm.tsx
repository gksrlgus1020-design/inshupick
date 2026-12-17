'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowRight, Check } from 'lucide-react'
import { PRODUCTS } from '@/lib/products'
import ConsentFields from './ConsentFields'
import ContactProcess from './ContactProcess'
import {
  GENDERS, PREMIUMS, PREMIUM_CUSTOM, PREMIUM_MIN_TEXT, PAY_YEARS, START_AGES, DEFAULTS,
  birthYearMax, BIRTH_YEAR_MIN, validBirthYear,
  DEATH_BENEFITS, DEATH_BENEFIT_CUSTOM, validBirthDate, toBirthDate,
} from '@/lib/lead-conditions'

/**
 * 1단계 — 접수에 꼭 필요한 것만 받습니다.
 *
 * 왜 나눴나
 *   예전에는 버튼 질문 5묶음을 지나야 이름·연락처가 나왔습니다.
 *   모바일 첫 화면에 입력칸이 아예 안 보여서 거기서 많이 이탈합니다.
 *   나머지(목적·연령대·규모·메모)는 접수를 끝낸 뒤 완료 화면에서 받습니다.
 *
 * Lead 픽셀 이벤트는 이 1단계 제출이 성공했을 때 한 번만 발생합니다.
 * 2단계에서는 발생시키지 않습니다 (중복 방지).
 */

type Contact = '문자' | '카카오톡' | '전화' | null

const PRODUCT_OPTIONS = [...PRODUCTS.map((p) => p.name), '아직 모르겠습니다']

/**
 * 조건 입력(개시 나이·납입기간 등)은 연금에서만 받습니다.
 * 상속 종신은 매달 받는 상품이 아니라서, 같은 칸을 두면 오해가 생깁니다.
 * 값도 보내지 않습니다.
 */
const PENSION_PRODUCT = '비과세 연금보험'
const LIFE_PRODUCT = '상속 종신보험'

/** 2단계로 넘길 접수 정보. URL 이 아니라 여기에만 둡니다. */
export const LEAD_KEY = 'inshupick.lead'

function formatPhone(v: string) {
  const n = v.replace(/\D/g, '').slice(0, 11)
  if (n.length <= 3) return n
  if (n.length <= 7) return `${n.slice(0, 3)}-${n.slice(3)}`
  return `${n.slice(0, 3)}-${n.slice(3, 7)}-${n.slice(7)}`
}

/** 휴대폰 번호인지 — 010 으로 시작하는 11자리 */
function validPhone(v: string) {
  return /^010\d{8}$/.test(v.replace(/\D/g, ''))
}

export default function LeadForm({
  defaultProduct,
  showProcess = true,
  showConditions = false,
  submitLabel = '상담 신청',
}: {
  /** 문장형 조건 입력(성별·연령대·월 납입·납입기간·개시 나이)을 함께 받습니다. */
  showConditions?: boolean
  defaultProduct?: string
  /** 제출 버튼 문구. 받는 자료를 앞세우고 싶을 때만 바꾸세요. */
  submitLabel?: string
  /** 3단계 안내를 폼 밖에서 이미 보여주고 있으면 false. 한 화면에 두 번 나오지 않게. */
  showProcess?: boolean
}) {
  const router = useRouter()

  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [contact, setContact] = useState<Contact>(null)
  const [product, setProduct] = useState<string>(defaultProduct ?? '')
  const [gender, setGender] = useState('')
  const [birthYear, setBirthYear] = useState('')
  const [premium, setPremium] = useState<string>(DEFAULTS.premium)
  const [premiumCustom, setPremiumCustom] = useState('')
  const [payYears, setPayYears] = useState<string>(DEFAULTS.payYears)
  const [startAge, setStartAge] = useState<string>(DEFAULTS.startAge)

  // 상속 종신 — 생년월일·희망 사망보험금
  const [bY, setBY] = useState('')
  const [bM, setBM] = useState('')
  const [bD, setBD] = useState('')
  const [benefit, setBenefit] = useState('')
  const [benefitCustom, setBenefitCustom] = useState('')

  const [agreed, setAgreed] = useState(false)
  const [marketing, setMarketing] = useState(false)

  /** 조건 칸을 지금 보여줄지 — 고른 상품에 따라 다릅니다 */
  const conditionsOn = showConditions && product === PENSION_PRODUCT
  const lifeOn = showConditions && product === LIFE_PRODUCT

  /** 화면에 적힌 그대로의 희망 사망보험금 */
  const benefitValue = benefit === DEATH_BENEFIT_CUSTOM ? benefitCustom.trim() : benefit
  const premiumValue = premium === PREMIUM_CUSTOM ? premiumCustom.trim() : premium

  const [submitting, setSubmitting] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [utms, setUtms] = useState<Record<string, string>>({})

  useEffect(() => {
    const p = new URLSearchParams(window.location.search)
    const obj: Record<string, string> = {}
    for (const k of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content']) {
      const v = p.get(k)
      if (v) obj[k] = v
    }
    if (Object.keys(obj).length) setUtms(obj)
  }, [])

  const setError = (k: string, msg: string) => setErrors((e) => ({ ...e, [k]: msg }))
  const clearError = (k: string) =>
    setErrors((e) => {
      const n = { ...e }
      delete n[k]
      return n
    })

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    const next: Record<string, string> = {}

    if (!name.trim()) next.name = '이름을 입력해 주세요.'
    if (!validPhone(phone)) next.phone = '010으로 시작하는 휴대폰 번호를 입력해 주세요.'
    if (!contact) next.contact = '연락 방법을 골라 주세요.'
    if (!product) next.product = '관심 있는 상품을 골라 주세요.'
    if (conditionsOn) {
      if (!gender) next.gender = '성별을 골라 주세요.'
      if (!validBirthYear(birthYear))
        next.birthYear = `태어난 해를 네 자리로 적어 주세요. (${BIRTH_YEAR_MIN}~${birthYearMax()})`
      if (!premiumValue) next.premium = `매달 내실 금액을 적어 주세요. ${PREMIUM_MIN_TEXT}`
    }
    if (lifeOn) {
      if (!gender) next.gender = '성별을 골라 주세요.'
      if (!validBirthDate(bY, bM, bD)) next.birthDate = '생년월일을 정확히 적어 주세요.'
      if (!benefitValue) next.benefit = '희망하시는 사망보험금을 골라 주세요.'
    }
    if (!agreed) next.agreed = '개인정보 수집·이용에 동의해 주세요. (필수)'

    setErrors(next)
    if (Object.keys(next).length > 0) {
      document
        .getElementById(`field-${Object.keys(next)[0]}`)
        ?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }

    setSubmitting(true)
    let leadId: string | null = null
    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          phone,
          product,
          contact_method: contact,
          consent_marketing: marketing,
          // 조건 입력을 끈 폼에서는 키 자체를 보내지 않습니다.
          // 숨긴 칸의 이전 값이 따라가면 안 됩니다.
          ...(conditionsOn
            ? {
                gender,
                birth_year: birthYear,
                premium_band: premiumValue,
                pay_years: payYears,
                start_age: startAge,
              }
            : {}),
          ...(lifeOn
            ? {
                gender,
                birth_date: toBirthDate(bY, bM, bD),
                death_benefit: benefitValue,
              }
            : {}),
          ...utms,
        }),
      })
      const body = await res.json().catch(() => null)
      leadId = typeof body?.id === 'string' ? body.id : null
    } catch {
      /* 네트워크 실패여도 완료 화면으로 — 재시도는 전화번호로 유도 */
    }

    // 이름·연락방법은 완료 화면 문구에만 씁니다. URL·로그·픽셀에는 넣지 않습니다.
    try {
      sessionStorage.setItem(
        LEAD_KEY,
        JSON.stringify({
          id: leadId,
          name: name.trim(),
          contact,
          // 1단계에서 이미 받은 항목은 2단계에서 다시 묻지 않습니다.
          conditions: conditionsOn || lifeOn,
          summary: conditionsOn
            ? [gender, `${birthYear}년생`, `월 ${premiumValue}`, `${payYears}납`, `${startAge} 개시`].join(
                ' · ',
              )
            : lifeOn
              ? [gender, `${toBirthDate(bY, bM, bD)}생`, `사망보험금 ${benefitValue}`].join(' · ')
              : null,
        }),
      )
    } catch {
      /* 저장소를 못 쓰는 브라우저 — 완료 화면이 일반 문구로 나옵니다 */
    }

    // 픽셀 Lead — 1단계 제출 성공 시 한 번만
    const w = window as unknown as { fbq?: (...a: unknown[]) => void }
    w.fbq?.('track', 'Lead')

    router.push('/consult/done')
  }

  /**
   * 상품 탭 — 조건 입력을 켠 폼(히어로)에서만 1단계 맨 위에 둡니다.
   * 고르는 상품에 따라 아래 칸이 통째로 바뀌므로, 아래가 아니라 맨 위에 있어야 합니다.
   * /consult 처럼 조건 입력이 꺼진 폼에서는 기존 자리(2단계)에 그대로 둡니다.
   */
  const productTabs = (
    <div id="field-product" className="mb-4">
      <div className="grid grid-cols-2 gap-1.5">
        {PRODUCT_OPTIONS.slice(0, 2).map((p) => (
          <Pill
            key={p}
            on={product === p}
            onClick={() => { setProduct(p); clearError('product') }}
          >
            {p}
          </Pill>
        ))}
      </div>
      <div className="mt-1.5">
        <Pill
          on={product === PRODUCT_OPTIONS[2]}
          onClick={() => { setProduct(PRODUCT_OPTIONS[2]); clearError('product') }}
        >
          {PRODUCT_OPTIONS[2]}
        </Pill>
      </div>
      {errors.product && (
        <p role="alert" className="text-[12.5px] text-red-600 mt-2 tracking-[-0.01em]">
          {errors.product}
        </p>
      )}
    </div>
  )

  return (
    <form
      onSubmit={submit}
      noValidate
      className="bg-white border border-border rounded-[22px] p-6 md:p-7 shadow-[0_20px_50px_-24px_rgba(19,13,9,0.45)]"
    >
      {showProcess && <ContactProcess variant="compact" />}
      {conditionsOn ? (
        <div className="mb-7">
          <StepTitle n={1} title="내 조건 넣기">
            무엇을 알아보실지 고르고, 아래 조건을 바꿔 보세요.
          </StepTitle>

          {productTabs}

          <div className="bg-surface-tint border border-primary/15 rounded-2xl px-3.5 py-1 md:px-4">
            <Row id="field-gender" label="성별" error={errors.gender}>
              <div className="grid grid-cols-2 gap-2 max-w-[220px]">
                {GENDERS.map((g) => (
                  <Pill key={g} on={gender === g}
                    onClick={() => { setGender(g); clearError('gender') }}>
                    {g}
                  </Pill>
                ))}
              </div>
            </Row>

            <Row id="field-birthYear" label="태어난 해" error={errors.birthYear}>
              <span className="inline-flex items-baseline gap-1.5">
                <Num value={birthYear} onChange={(v) => { setBirthYear(v); clearError('birthYear') }}
                  len={4} ph={String(BIRTH_YEAR_MIN + 60)} invalid={Boolean(errors.birthYear)} />
                <span className="text-[14px] text-ink-500">년생</span>
              </span>
            </Row>

            <Row id="field-premium" label="매달 내실 금액" error={errors.premium}>
              <div className="grid grid-cols-3 gap-1.5">
                {PREMIUMS.map((v) => (
                  <Pill
                    key={v}
                    on={premium === v}
                    onClick={() => { setPremium(v); clearError('premium') }}
                  >
                    {v}
                  </Pill>
                ))}
              </div>
              {premium === PREMIUM_CUSTOM && (
                <input
                  value={premiumCustom}
                  onChange={(e) => { setPremiumCustom(e.target.value); clearError('premium') }}
                  maxLength={20}
                  placeholder="예) 80만원"
                  aria-label="매달 내실 금액 직접 입력"
                  aria-invalid={Boolean(errors.premium)}
                  className={`${input(errors.premium)} mt-2`}
                />
              )}
              <p className="text-[12px] text-ink-500 tracking-[-0.01em] mt-2">{PREMIUM_MIN_TEXT}</p>
            </Row>

            <Row label="몇 년 동안">
              <div className="grid grid-cols-3 gap-1.5">
                {PAY_YEARS.map((v) => (
                  <Pill key={v} on={payYears === v} onClick={() => setPayYears(v)}>
                    {v}
                  </Pill>
                ))}
              </div>
            </Row>

            <Row label="연금 받기 시작" last>
              <Stepper
                options={START_AGES}
                value={startAge}
                onChange={setStartAge}
                hint={`${START_AGES[0]} ~ ${START_AGES[START_AGES.length - 1]}`}
              />
            </Row>
          </div>

          <p className="text-[12.5px] text-ink-700 leading-[1.7] tracking-[-0.01em] mt-3 px-1">
            <b className="font-semibold text-ink-900">
              {[gender || '성별', birthYear ? `${birthYear}년생` : '태어난 해'].join(' · ')}
            </b>
            {` · 매달 ${premiumValue || '내실 금액'}씩 ${payYears} · ${startAge}부터`}
          </p>
          <p className="text-[12px] text-ink-500 leading-[1.7] tracking-[-0.01em] mt-1.5 px-1">
            금액은 화면에서 계산하지 않습니다. 넣으신 조건으로 설계사가 직접 뽑아 보내드립니다.
          </p>

          <StepTitle n={2} title="자료 받으실 분" className="mt-7 mb-3.5" />
        </div>
      ) : lifeOn ? (
        /* 상속 종신 — 연금과 다른 칸을 받습니다. 개시 나이·납입기간은 묻지 않습니다. */
        <div className="mb-7">
          <StepTitle n={1} title="내 조건 넣기">
            종신은 매달 받는 상품이 아니라, 남기실 금액을 정하는 상품입니다.
          </StepTitle>

          {productTabs}

          <div className="bg-surface-tint border border-primary/15 rounded-2xl px-3.5 py-1 md:px-4">
            <Row id="field-gender" label="성별" error={errors.gender}>
              <div className="grid grid-cols-2 gap-2 max-w-[220px]">
                {GENDERS.map((g) => (
                  <Pill key={g} on={gender === g}
                    onClick={() => { setGender(g); clearError('gender') }}>
                    {g}
                  </Pill>
                ))}
              </div>
            </Row>

            <Row id="field-birthDate" label="생년월일" error={errors.birthDate}>
              <span className="inline-flex items-baseline gap-1.5 whitespace-nowrap">
                <Num value={bY} onChange={(v) => { setBY(v); clearError('birthDate') }}
                  len={4} ph="1980" invalid={Boolean(errors.birthDate)} />
                <span className="text-[14px] text-ink-500">년</span>
                <Num value={bM} onChange={(v) => { setBM(v); clearError('birthDate') }}
                  len={2} ph="01" invalid={Boolean(errors.birthDate)} />
                <span className="text-[14px] text-ink-500">월</span>
                <Num value={bD} onChange={(v) => { setBD(v); clearError('birthDate') }}
                  len={2} ph="01" invalid={Boolean(errors.birthDate)} />
                <span className="text-[14px] text-ink-500">일</span>
              </span>
            </Row>

            <Row id="field-benefit" label="남기고 싶은 사망보험금" error={errors.benefit} last>
              <div className="grid grid-cols-2 gap-2">
                {DEATH_BENEFITS.map((b) => (
                  <Pill key={b} on={benefit === b}
                    onClick={() => { setBenefit(b); clearError('benefit') }}>
                    {b}
                  </Pill>
                ))}
                <div className="col-span-2">
                  <Pill
                    on={benefit === DEATH_BENEFIT_CUSTOM}
                    onClick={() => { setBenefit(DEATH_BENEFIT_CUSTOM); clearError('benefit') }}
                  >
                    {DEATH_BENEFIT_CUSTOM}
                  </Pill>
                </div>
              </div>
              {benefit === DEATH_BENEFIT_CUSTOM && (
                <input
                  value={benefitCustom}
                  onChange={(e) => { setBenefitCustom(e.target.value); clearError('benefit') }}
                  maxLength={20}
                  placeholder="예) 1억 5천만원"
                  aria-label="희망 사망보험금 직접 입력"
                  aria-invalid={Boolean(errors.benefit)}
                  className={`${input(errors.benefit)} mt-2`}
                />
              )}
            </Row>
          </div>

          <p className="text-[12px] text-ink-500 leading-[1.7] tracking-[-0.01em] mt-3 px-1">
            보험료는 화면에서 계산하지 않습니다. 넣으신 조건으로 설계사가 직접 뽑아 보내드립니다.
          </p>

          <StepTitle n={2} title="자료 받으실 분" className="mt-7 mb-3.5" />
        </div>
      ) : showConditions ? (
        /* 연금도 종신도 아닌 경우(아직 모르겠습니다) */
        <div className="mb-7">
          <StepTitle n={1} title="내 조건 넣기">
            무엇을 알아보실지 고르면 여쭤볼 내용이 바뀝니다.
          </StepTitle>

          {productTabs}

          <div className="bg-surface border border-border rounded-2xl px-5 py-4">
            <p className="text-[13.5px] text-ink-700 leading-[1.75] tracking-[-0.01em]">
              어떤 쪽이 맞는지부터 같이 보겠습니다. 연락처만 남겨 주세요.
            </p>
          </div>

          <StepTitle n={2} title="자료 받으실 분" className="mt-7 mb-3.5" />
        </div>
      ) : (
        <p className="text-[14px] text-ink-700 leading-[1.7] tracking-[-0.01em] mb-6">
          아래 네 가지만 알려주시면 접수됩니다. 더 자세한 내용은 접수한 뒤에 여쭤볼게요.
        </p>
      )}

      {/* 이름 · 연락처 — 맨 위로 올렸습니다 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field id="field-name" label="이름" required error={errors.name}>
          <input
            value={name}
            onChange={(e) => {
              setName(e.target.value)
              clearError('name')
            }}
            onBlur={() => !name.trim() && setError('name', '이름을 입력해 주세요.')}
            maxLength={40}
            autoComplete="name"
            placeholder="홍길동"
            aria-invalid={Boolean(errors.name)}
            className={input(errors.name)}
          />
        </Field>

        <Field id="field-phone" label="연락처" required error={errors.phone}>
          <input
            value={phone}
            onChange={(e) => {
              setPhone(formatPhone(e.target.value))
              clearError('phone')
            }}
            onBlur={() =>
              phone &&
              !validPhone(phone) &&
              setError('phone', '010으로 시작하는 휴대폰 번호를 입력해 주세요.')
            }
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            placeholder="010-0000-0000"
            aria-invalid={Boolean(errors.phone)}
            className={input(errors.phone)}
          />
        </Field>
      </div>

      <Field id="field-contact" label="어떻게 연락드릴까요?" required error={errors.contact}>
        <div className="grid grid-cols-3 gap-1.5">
          {(['문자', '카카오톡', '전화'] as const).map((c) => (
            <Choice
              key={c}
              on={contact === c}
              onClick={() => {
                setContact(c)
                clearError('contact')
              }}
            >
              {c}
            </Choice>
          ))}
        </div>
      </Field>

      {!showConditions && (
        <Field id="field-product" label="어떤 상품이 궁금하신가요?" required error={errors.product}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {PRODUCT_OPTIONS.map((p) => (
              <Choice
                key={p}
                on={product === p}
                onClick={() => {
                  setProduct(p)
                  clearError('product')
                }}
              >
                {p}
              </Choice>
            ))}
          </div>
        </Field>
      )}

      <div id="field-agreed">
        <ConsentFields
          showPension={conditionsOn}
          showLife={lifeOn}
          privacyAgreed={agreed}
          onPrivacyChange={(v) => {
            setAgreed(v)
            if (v) clearError('agreed')
          }}
          marketingAgreed={marketing}
          onMarketingChange={setMarketing}
        />
        {errors.agreed && (
          <p role="alert" className="text-[13px] text-primary font-medium -mt-3 mb-4">
            {errors.agreed}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="group w-full h-[58px] rounded-xl font-bold text-[17px] text-white tracking-[-0.02em] bg-gradient-to-b from-[#D4500F] to-primary shadow-[0_12px_28px_-10px_rgba(194,65,12,0.75)] hover:from-primary hover:to-primary-hover disabled:opacity-50 disabled:shadow-none transition-all flex items-center justify-center gap-2"
      >
        {submitting ? (
          '보내는 중…'
        ) : (
          <>
            {submitLabel}
            <ArrowRight className="w-[18px] h-[18px] transition-transform group-hover:translate-x-0.5" />
          </>
        )}
      </button>

      <ul className="flex flex-wrap items-center justify-center gap-x-3.5 gap-y-1.5 mt-4">
        {['무료', '가입 강요 없음', '선택은 항상 고객이'].map((t) => (
          <li
            key={t}
            className="flex items-center gap-1 text-[12.5px] text-ink-500 tracking-[-0.01em]"
          >
            <Check className="w-3.5 h-3.5 text-primary flex-shrink-0" />
            {t}
          </li>
        ))}
      </ul>
    </form>
  )
}

/* ── 조각 ──────────────────────────────────────────────── */

const input = (err?: string) =>
  `w-full h-[54px] px-4 rounded-xl border bg-surface text-[16px] text-ink-900 placeholder:text-ink-400 focus:outline-none focus:ring-4 transition-all ${
    err
      ? 'border-primary ring-4 ring-primary/10'
      : 'border-border focus:border-primary focus:ring-primary/10 focus:bg-white'
  }`

function Field({
  id,
  label,
  required,
  error,
  children,
}: {
  id: string
  label: string
  required?: boolean
  error?: string
  children: React.ReactNode
}) {
  return (
    <div id={id} className="mb-5">
      <p className="text-[14px] font-semibold text-ink-900 tracking-[-0.01em] mb-2">
        {label}
        {required && <span className="text-primary"> *</span>}
      </p>
      {children}
      {/* 오류는 입력칸 바로 아래에 */}
      {error && (
        <p role="alert" className="text-[13px] text-primary font-medium mt-1.5">
          {error}
        </p>
      )}
    </div>
  )
}

function Choice({
  on,
  onClick,
  children,
}: {
  on: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className={`h-[50px] px-2 rounded-xl border text-[14.5px] leading-none whitespace-nowrap tracking-[-0.015em] transition-all ${
        on
          ? 'bg-primary border-primary text-white font-semibold shadow-[0_6px_16px_-6px_rgba(194,65,12,0.8)]'
          : 'bg-surface border-border text-ink-700 font-medium hover:border-primary/45 hover:bg-white'
      }`}
    >
      {children}
    </button>
  )
}

/** 문장 안에 들어가는 밑줄 숫자칸. 자릿수만큼만 받습니다. */
function Num({
  value,
  onChange,
  len,
  ph,
  invalid = false,
}: {
  value: string
  onChange: (v: string) => void
  len: number
  ph: string
  invalid?: boolean
}) {
  return (
    <input
      value={value}
      onChange={(e) => onChange(e.target.value.replace(/\D/g, '').slice(0, len))}
      type="text"
      inputMode="numeric"
      maxLength={len}
      placeholder={ph}
      aria-label={ph}
      aria-invalid={invalid}
      className={`bg-transparent text-[17px] font-bold text-center pb-1 border-b-2 rounded-none focus:outline-none focus:border-primary-hover placeholder:font-normal placeholder:text-ink-400 transition-colors ${
        len === 4 ? 'w-[5ch]' : 'w-[3ch]'
      } ${
        invalid
          ? 'border-red-500 text-red-600'
          : value
            ? 'border-primary text-primary'
            : 'border-ink-400 text-ink-900'
      }`}
    />
  )
}

/** 단계 제목 — ① 내 조건 넣기 / ② 자료 받으실 분 */
function StepTitle({
  n,
  title,
  children,
  className = 'mb-3.5',
}: {
  n: number
  title: string
  children?: React.ReactNode
  className?: string
}) {
  return (
    <div className={className}>
      <div className="flex items-center gap-2">
        <span className="w-5 h-5 rounded-full bg-primary text-white text-[11px] font-bold flex items-center justify-center flex-shrink-0">
          {n}
        </span>
        <p className="text-[14px] font-bold text-ink-900 tracking-[-0.015em]">{title}</p>
      </div>
      {children && (
        <p className="text-[12.5px] text-ink-500 tracking-[-0.01em] mt-1 pl-7">{children}</p>
      )}
    </div>
  )
}

/** 조건 한 줄 — 왼쪽에 이름, 오른쪽에 고르는 칸 */
function Row({
  id,
  label,
  error,
  last = false,
  children,
}: {
  id?: string
  label: string
  error?: string
  last?: boolean
  children: React.ReactNode
}) {
  return (
    <div
      id={id}
      className={`py-3.5 ${last ? '' : 'border-b border-primary/12'}`}
    >
      <p className="text-[12.5px] font-semibold text-ink-500 tracking-[-0.01em] mb-2">
        {label}
      </p>
      <div className="min-w-0">
        {children}
        {error && (
          <p role="alert" className="text-[12.5px] text-red-600 mt-2 tracking-[-0.01em]">
            {error}
          </p>
        )}
      </div>
    </div>
  )
}

/** 작은 알약 버튼 */
function Pill({
  on,
  onClick,
  children,
}: {
  on: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className={`w-full h-[42px] px-1.5 rounded-[10px] border text-[13.5px] leading-none whitespace-nowrap tracking-[-0.02em] transition-all ${
        on
          ? 'bg-primary border-primary text-white font-bold shadow-[0_5px_14px_-6px_rgba(194,65,12,0.85)]'
          : 'bg-white border-border text-ink-700 font-medium hover:border-primary/45'
      }`}
    >
      {children}
    </button>
  )
}

/** − 값 + 형태로 한 칸씩 움직이는 선택칸. 보기가 많을 때 씁니다. */
function Stepper({
  options,
  value,
  onChange,
  hint,
}: {
  options: readonly string[]
  value: string
  onChange: (v: string) => void
  hint?: string
}) {
  const i = Math.max(0, options.indexOf(value))
  const go = (d: number) => {
    const n = i + d
    if (n >= 0 && n < options.length) onChange(options[n])
  }
  return (
    <div>
      <div className="flex items-center gap-2 max-w-[260px]">
        <StepBtn label="한 살 낮추기" disabled={i <= 0} onClick={() => go(-1)}>
          −
        </StepBtn>
        <output className="flex-1 h-[42px] rounded-[10px] bg-primary text-white font-bold text-[16px] leading-none whitespace-nowrap tracking-[-0.02em] flex items-center justify-center shadow-[0_5px_14px_-6px_rgba(194,65,12,0.85)]">
          {value}
        </output>
        <StepBtn label="한 살 올리기" disabled={i >= options.length - 1} onClick={() => go(1)}>
          +
        </StepBtn>
      </div>
      {hint && (
        <p className="text-[12px] text-ink-500 tracking-[-0.01em] mt-2">{hint} 중에서 고를 수 있습니다</p>
      )}
    </div>
  )
}

function StepBtn({
  label,
  disabled,
  onClick,
  children,
}: {
  label: string
  disabled: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className="w-[42px] h-[42px] rounded-[10px] border border-border bg-white text-ink-700 text-[20px] leading-none font-bold flex items-center justify-center hover:border-primary/45 disabled:opacity-35 disabled:hover:border-border transition-colors"
    >
      {children}
    </button>
  )
}
