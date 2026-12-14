'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { PRODUCTS } from '@/lib/products'

type Contact = '문자' | '카카오톡' | '전화' | null

const GOALS = [
  '노후에 쓸 돈 만들기',
  '가족에게 남길 자산 준비',
  '세금 부담 줄이기',
  '기존 보험 점검',
] as const

const AGES = ['30대 이하', '40대', '50대', '60대 이상'] as const

const BUDGETS = [
  '월 30만 원 이하',
  '월 30~100만 원',
  '월 100만 원 이상',
  '목돈 일시납',
  '아직 모르겠습니다',
] as const

const PRODUCT_OPTIONS = [...PRODUCTS.map((p) => p.name), '아직 모르겠습니다']

function formatPhone(v: string) {
  const n = v.replace(/\D/g, '').slice(0, 11)
  if (n.length <= 3) return n
  if (n.length <= 7) return `${n.slice(0, 3)}-${n.slice(3)}`
  return `${n.slice(0, 3)}-${n.slice(3, 7)}-${n.slice(7)}`
}

export default function LeadForm({ defaultProduct }: { defaultProduct?: string }) {
  const [product, setProduct] = useState<string>(defaultProduct ?? '')
  const [goal, setGoal] = useState<string>('')
  const [age, setAge] = useState<string>('')
  const [budget, setBudget] = useState<string>('')
  const [contact, setContact] = useState<Contact>(null)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [memo, setMemo] = useState('')
  const [agreed, setAgreed] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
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

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMsg('')

    if (!product) return setErrorMsg('관심 있는 상품을 선택해주세요.')
    if (!contact) return setErrorMsg('연락 방법을 선택해주세요.')
    if (!name.trim()) return setErrorMsg('이름을 입력해주세요.')
    if (phone.replace(/\D/g, '').length < 10) return setErrorMsg('연락처를 확인해주세요.')
    if (!agreed) return setErrorMsg('개인정보 수집·이용에 동의해주세요.')

    setSubmitting(true)
    try {
      await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          phone,
          product,
          goal: goal || null,
          age_band: age || null,
          budget_band: budget || null,
          contact_method: contact,
          message: memo.trim() || null,
          ...utms,
        }),
      })
    } catch {
      /* 네트워크 실패여도 완료 화면으로 — 재시도 유도는 전화번호로 */
    } finally {
      setSubmitting(false)
      setSubmitted(true)
      const w = window as unknown as { fbq?: (...a: unknown[]) => void }
      w.fbq?.('track', 'Lead')
    }
  }

  if (submitted) {
    return (
      <div className="bg-white border border-border rounded-2xl p-8 md:p-10 text-center shadow-card">
        <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-5">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-primary">
            <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h2 className="text-[22px] font-bold text-ink-900 tracking-[-0.02em] mb-3">상담 신청이 접수됐습니다</h2>
        <p className="text-[15px] text-ink-700 leading-[1.75] tracking-[-0.01em]">
          한기현 설계사가 당일 또는 다음 영업일 안에
          <br />
          선택하신 방법({contact})으로 연락드리겠습니다.
        </p>
        <p className="text-[14px] text-ink-500 leading-[1.7] tracking-[-0.01em] mt-5">
          급하시면 바로 전화 주셔도 됩니다.
        </p>
        <a
          href="tel:010-9870-9138"
          className="inline-flex items-center justify-center mt-4 bg-ink text-white px-7 h-[50px] rounded-[10px] font-semibold text-[16px] hover:bg-ink-900 transition-colors"
        >
          010-9870-9138
        </a>
      </div>
    )
  }

  return (
    <form onSubmit={submit} className="bg-white border border-border rounded-2xl p-6 md:p-8 shadow-card">
      {/* 상품 */}
      <Field label="어떤 상품이 궁금하신가요?" required>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {PRODUCT_OPTIONS.map((p) => (
            <Choice key={p} on={product === p} onClick={() => setProduct(p)}>
              {p}
            </Choice>
          ))}
        </div>
      </Field>

      {/* 목적 */}
      <Field label="무엇을 준비하고 싶으신가요?" hint="선택">
        <div className="flex flex-wrap gap-2">
          {GOALS.map((g) => (
            <Chip key={g} on={goal === g} onClick={() => setGoal(goal === g ? '' : g)}>
              {g}
            </Chip>
          ))}
        </div>
      </Field>

      {/* 연령대 · 예산 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field label="연령대" hint="선택">
          <div className="flex flex-wrap gap-2">
            {AGES.map((a) => (
              <Chip key={a} on={age === a} onClick={() => setAge(age === a ? '' : a)}>
                {a}
              </Chip>
            ))}
          </div>
        </Field>

        <Field label="생각하시는 규모" hint="선택">
          <div className="flex flex-wrap gap-2">
            {BUDGETS.map((b) => (
              <Chip key={b} on={budget === b} onClick={() => setBudget(budget === b ? '' : b)}>
                {b}
              </Chip>
            ))}
          </div>
        </Field>
      </div>

      {/* 연락 방법 */}
      <Field label="어떻게 연락드릴까요?" required>
        <div className="grid grid-cols-3 gap-2">
          {(['문자', '카카오톡', '전화'] as const).map((c) => (
            <Choice key={c} on={contact === c} onClick={() => setContact(c)}>
              {c}
            </Choice>
          ))}
        </div>
      </Field>

      {/* 이름 · 연락처 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
        <label className="block">
          <span className="block text-[14px] font-semibold text-ink-900 tracking-[-0.01em] mb-2">
            이름 <span className="text-primary">*</span>
          </span>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={40}
            placeholder="홍길동"
            className="w-full h-[50px] px-4 rounded-[10px] border border-border bg-surface text-[16px] text-ink-900 placeholder:text-ink-400 focus:border-primary focus:outline-none transition-colors"
          />
        </label>
        <label className="block">
          <span className="block text-[14px] font-semibold text-ink-900 tracking-[-0.01em] mb-2">
            연락처 <span className="text-primary">*</span>
          </span>
          <input
            value={phone}
            onChange={(e) => setPhone(formatPhone(e.target.value))}
            inputMode="numeric"
            placeholder="010-0000-0000"
            className="w-full h-[50px] px-4 rounded-[10px] border border-border bg-surface text-[16px] text-ink-900 placeholder:text-ink-400 focus:border-primary focus:outline-none transition-colors"
          />
        </label>
      </div>

      {/* 메모 */}
      <label className="block mb-5">
        <span className="block text-[14px] font-semibold text-ink-900 tracking-[-0.01em] mb-2">
          남기실 말씀 <span className="text-ink-400 font-normal">선택</span>
        </span>
        <textarea
          value={memo}
          onChange={(e) => setMemo(e.target.value)}
          maxLength={500}
          rows={3}
          placeholder="지금 들고 있는 보험이 있는데 이게 맞는지 궁금합니다"
          className="w-full px-4 py-3 rounded-[10px] border border-border bg-surface text-[16px] text-ink-900 placeholder:text-ink-400 focus:border-primary focus:outline-none transition-colors resize-none"
        />
      </label>

      {/* 동의 */}
      <label className="flex items-start gap-3 mb-5 cursor-pointer">
        <input
          type="checkbox"
          checked={agreed}
          onChange={(e) => setAgreed(e.target.checked)}
          className="mt-1 w-[18px] h-[18px] accent-primary flex-shrink-0"
        />
        <span className="text-[13px] text-ink-700 leading-[1.65] tracking-[-0.01em]">
          상담 진행을 위한 개인정보(이름·연락처) 수집·이용에 동의합니다. 상담 목적 외에는 쓰지 않으며,
          상담이 끝나면 파기합니다.{' '}
          <Link href="/privacy" className="text-primary underline underline-offset-2">
            자세히
          </Link>
        </span>
      </label>

      {errorMsg && <p className="text-[14px] text-primary font-medium mb-4">{errorMsg}</p>}

      <button
        type="submit"
        disabled={submitting}
        className="w-full h-[56px] bg-primary text-white rounded-[10px] font-bold text-[17px] hover:bg-primary-hover disabled:opacity-50 transition-colors"
      >
        {submitting ? '보내는 중…' : '무료 상담 신청하기'}
      </button>

      <p className="text-[13px] text-ink-500 text-center mt-4 tracking-[-0.01em]">
        무료 · 가입 강요 없음 · 선택은 항상 고객이
      </p>
    </form>
  )
}

/* ── 작은 조각들 ─────────────────────────────────────────── */

function Field({
  label,
  hint,
  required,
  children,
}: {
  label: string
  hint?: string
  required?: boolean
  children: React.ReactNode
}) {
  return (
    <div className="mb-6">
      <p className="text-[14px] font-semibold text-ink-900 tracking-[-0.01em] mb-2.5">
        {label}
        {required && <span className="text-primary"> *</span>}
        {hint && <span className="text-ink-400 font-normal"> {hint}</span>}
      </p>
      {children}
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
      className={`h-[48px] px-4 rounded-[10px] border text-[15px] font-medium tracking-[-0.01em] transition-colors ${
        on
          ? 'bg-primary border-primary text-white'
          : 'bg-surface border-border text-ink-700 hover:border-primary/40'
      }`}
    >
      {children}
    </button>
  )
}

function Chip({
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
      className={`h-[38px] px-4 rounded-full border text-[14px] font-medium tracking-[-0.01em] transition-colors ${
        on
          ? 'bg-primary border-primary text-white'
          : 'bg-surface border-border text-ink-700 hover:border-primary/40'
      }`}
    >
      {children}
    </button>
  )
}
