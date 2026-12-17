'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { CONTACT_PROCESS } from '@/lib/contact-process'
import SaveContactButton from './SaveContactButton'
import { LEAD_KEY } from './LeadForm'

/**
 * 2단계 — 접수는 이미 끝났고, 여기서 받는 건 전부 선택입니다.
 *
 * 픽셀 Lead 이벤트는 여기서 발생시키지 않습니다. 1단계에서 이미 한 번 났습니다.
 */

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

const CALL_TIMES = ['아무 때나', '오전', '점심시간', '오후', '퇴근 후'] as const

interface Stored {
  id: string | null
  name: string
  contact: string | null
  /** 1단계에서 조건(성별·연령대·월 납입 등)을 이미 받았는지 */
  conditions?: boolean
  /** 고른 조건 요약. 화면에 되보여주기만 합니다. */
  summary?: string | null
}

export default function LeadDetailForm() {
  const c = CONTACT_PROCESS
  const [lead, setLead] = useState<Stored | null>(null)
  const [ready, setReady] = useState(false)

  const [goal, setGoal] = useState('')
  const [age, setAge] = useState('')
  const [budget, setBudget] = useState('')
  const [callTime, setCallTime] = useState('')
  const [memo, setMemo] = useState('')
  const [sending, setSending] = useState(false)
  const [done, setDone] = useState(false)

  // 접수 정보는 sessionStorage 에만 있습니다. 새로고침해도 유지됩니다.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(LEAD_KEY)
      if (raw) setLead(JSON.parse(raw) as Stored)
    } catch {
      /* 저장소를 못 쓰면 일반 문구로 */
    }
    setReady(true)
  }, [])

  const anyAnswered = Boolean(goal || age || budget || callTime || memo.trim())

  async function send() {
    if (!lead?.id || !anyAnswered) {
      setDone(true)
      return
    }
    setSending(true)
    try {
      await fetch('/api/lead/detail', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: lead.id,
          goal: goal || null,
          age_band: age || null,
          budget_band: budget || null,
          call_time: callTime || null,
          message: memo.trim() || null,
        }),
      })
    } catch {
      /* 실패해도 접수는 이미 끝났습니다 */
    } finally {
      setSending(false)
      setDone(true)
      try {
        sessionStorage.removeItem(LEAD_KEY)
      } catch {
        /* 무시 */
      }
    }
  }

  return (
    <div className="space-y-5">
      {/* 접수 확인 */}
      <div className="bg-white border border-border rounded-2xl p-7 md:p-9 shadow-card">
        <div className="text-center">
          <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-5">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-primary">
              <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <h1 className="text-[24px] font-bold text-ink-900 tracking-[-0.025em] mb-3">
            접수됐습니다
          </h1>
          <p className="text-[15px] text-ink-700 leading-[1.8] tracking-[-0.01em]">
            {ready && lead?.name ? `${lead.name}님, ` : ''}
            <b className="text-ink-900">{c.timing}</b>, {c.timingLatest}{' '}
            {ready && lead?.contact ? `고르신 방법(${lead.contact})으로 ` : ''}
            연락드리겠습니다.
          </p>
        </div>

        {/* 보내는 사람 — 모르는 번호로 오해하지 않게 */}
        <div className="mt-6 bg-surface-alt border border-border rounded-xl p-5 flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="flex items-center gap-3 flex-1">
            <span className="w-11 h-11 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
              <span className="text-[16px] font-bold text-primary">한</span>
            </span>
            <div>
              <p className="text-[12.5px] text-ink-500 tracking-[-0.01em]">보내는 사람</p>
              <p className="text-[15px] font-semibold text-ink-900 tracking-[-0.01em]">
                {c.plannerName} 설계사 · {c.phone}
              </p>
            </div>
          </div>
          <SaveContactButton />
        </div>

        <p className="text-[14px] text-ink-700 leading-[1.7] tracking-[-0.01em] mt-6 text-center">
          급하시면 바로 전화나 카카오톡 주세요.
        </p>
        <div className="flex flex-col sm:flex-row gap-2.5 mt-4">
          <a
            href={`tel:${c.phone.replace(/-/g, '')}`}
            className="flex-1 inline-flex items-center justify-center bg-ink text-white h-[50px] rounded-[10px] font-semibold text-[16px] hover:bg-ink-900 transition-colors"
          >
            {c.phone}
          </a>
          <a
            href={c.kakaoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center bg-[#FAE100] text-[#3A1D1D] h-[50px] rounded-[10px] font-bold text-[16px] hover:brightness-95 transition-all"
          >
            카카오톡 문의
          </a>
        </div>
      </div>

      {/* 2단계 — 전부 선택 */}
      {!done ? (
        <div className="bg-white border border-border rounded-2xl p-6 md:p-8 shadow-card">
          <h2 className="text-[18px] font-bold text-ink-900 tracking-[-0.025em] mb-2">
            더 정확히 준비해 드리려면 알려주세요
          </h2>
          <p className="text-[14px] text-ink-700 leading-[1.7] tracking-[-0.01em] mb-6">
            전부 선택입니다. 안 쓰고 넘어가셔도 접수는 이미 끝났습니다.
          </p>

          {lead?.summary && (
            <div className="bg-surface-alt border border-border rounded-xl px-4 py-3 mb-6">
              <p className="text-[12px] font-bold text-ink-500 tracking-[0.04em] mb-1">
                남겨주신 조건
              </p>
              <p className="text-[14px] font-semibold text-ink-900 tracking-[-0.01em]">
                {lead.summary}
              </p>
            </div>
          )}

          <Group label="무엇을 준비하고 싶으신가요?">
            {GOALS.map((g) => (
              <Chip key={g} on={goal === g} onClick={() => setGoal(goal === g ? '' : g)}>
                {g}
              </Chip>
            ))}
          </Group>

          {/* 1단계에서 이미 받았으면 다시 묻지 않습니다 */}
          {!lead?.conditions && (
            <>
              <Group label="연령대">
                {AGES.map((a) => (
                  <Chip key={a} on={age === a} onClick={() => setAge(age === a ? '' : a)}>
                    {a}
                  </Chip>
                ))}
              </Group>

              <Group label="생각하시는 규모">
                {BUDGETS.map((b) => (
                  <Chip key={b} on={budget === b} onClick={() => setBudget(budget === b ? '' : b)}>
                    {b}
                  </Chip>
                ))}
              </Group>
            </>
          )}

          <Group label="통화하기 편한 시간">
            {CALL_TIMES.map((t) => (
              <Chip key={t} on={callTime === t} onClick={() => setCallTime(callTime === t ? '' : t)}>
                {t}
              </Chip>
            ))}
          </Group>

          <label className="block mb-5">
            <span className="block text-[14px] font-semibold text-ink-900 tracking-[-0.01em] mb-2">
              남기실 말씀
            </span>
            <textarea
              value={memo}
              onChange={(e) => setMemo(e.target.value)}
              maxLength={500}
              rows={3}
              placeholder="지금 들고 있는 보험이 있는데 이게 맞는지 궁금합니다"
              className="w-full px-4 py-3 rounded-[10px] border border-border bg-surface text-[16px] text-ink-900 placeholder:text-ink-400 focus:border-primary focus:outline-none transition-colors resize-none"
            />
            <span className="block text-[12.5px] text-ink-500 leading-[1.7] tracking-[-0.01em] mt-2">
              병력 등 건강 정보는 적지 말아 주세요. 필요한 경우 상담 중에 안내드립니다.
            </span>
          </label>

          <div className="flex flex-col sm:flex-row gap-2.5">
            <button
              type="button"
              onClick={send}
              disabled={sending || !anyAnswered}
              className="flex-1 h-[52px] bg-primary text-white rounded-[10px] font-semibold text-[16px] hover:bg-primary-hover disabled:opacity-40 transition-colors"
            >
              {sending ? '보내는 중…' : '알려주기'}
            </button>
            <button
              type="button"
              onClick={() => setDone(true)}
              className="sm:w-[140px] h-[52px] border border-border bg-white text-ink-700 rounded-[10px] font-semibold text-[16px] hover:border-ink-700 transition-colors"
            >
              건너뛰기
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-surface-alt border border-border rounded-2xl p-7 text-center">
          <p className="text-[15px] text-ink-700 leading-[1.8] tracking-[-0.01em]">
            {anyAnswered ? '알려주셔서 고맙습니다. 참고해서 준비하겠습니다.' : '접수는 이미 끝났습니다.'}
            <br />
            연락드릴 때까지 편히 계세요.
          </p>
          <Link
            href="/"
            className="inline-flex items-center justify-center mt-5 px-6 h-[46px] rounded-[10px] border border-border bg-white text-[15px] font-semibold text-ink-700 hover:border-primary hover:text-primary transition-colors"
          >
            홈으로
          </Link>
        </div>
      )}
    </div>
  )
}

/* ── 조각 ──────────────────────────────────────────────── */

function Group({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mb-5">
      <p className="text-[14px] font-semibold text-ink-900 tracking-[-0.01em] mb-2.5">{label}</p>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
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
      className={`h-[40px] px-4 rounded-full border text-[14px] font-medium tracking-[-0.01em] transition-colors ${
        on
          ? 'bg-primary border-primary text-white'
          : 'bg-surface border-border text-ink-700 hover:border-primary/40'
      }`}
    >
      {children}
    </button>
  )
}
