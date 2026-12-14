'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import {
  calcRetirement,
  calcReverse,
  won,
  DEFAULT_LIFE_END,
  DEFAULT_NPS,
  DEFAULT_REAL_RETURN,
  INFLATION_RATE,
} from '@/lib/pension-calc'

/**
 * 노후 계산기.
 *
 * 화면에 보이는 입력은 둘뿐이다. 나머지는 접어둔다.
 * 입력이 많으면 아무도 끝까지 안 한다.
 *
 * 특정 상품의 예상 수령액은 계산하지 않는다. (lib/pension-calc.ts 머리말 참고)
 */

type Mode = 'gap' | 'save'

const PRESETS = [
  { label: '40대', age: 45, want: 3_000_000, save: 1_000_000 },
  { label: '50대', age: 55, want: 3_500_000, save: 1_500_000 },
  { label: '60대', age: 62, want: 3_000_000, save: 2_000_000 },
]

export default function PensionCalculator() {
  const [mode, setMode] = useState<Mode>('save')

  const [age, setAge] = useState(45)
  const [monthlyWant, setMonthlyWant] = useState(3_000_000)
  const [monthlySave, setMonthlySave] = useState(1_000_000)

  // 접어두는 값들
  const [retireAge, setRetireAge] = useState(65)
  const [lifeEnd, setLifeEnd] = useState(DEFAULT_LIFE_END)
  const [monthlyFixed, setMonthlyFixed] = useState(DEFAULT_NPS)
  const [realReturn, setRealReturn] = useState(DEFAULT_REAL_RETURN)
  const [open, setOpen] = useState(false)

  const gap = useMemo(
    () => calcRetirement({ age, retireAge, lifeEnd, monthlyWant, monthlyFixed, realReturn }),
    [age, retireAge, lifeEnd, monthlyWant, monthlyFixed, realReturn]
  )

  const rev = useMemo(
    () => calcReverse({ age, retireAge, lifeEnd, monthlySave, realReturn }),
    [age, retireAge, lifeEnd, monthlySave, realReturn]
  )

  const applyPreset = (p: (typeof PRESETS)[number]) => {
    setAge(p.age)
    setMonthlyWant(p.want)
    setMonthlySave(p.save)
    if (p.age >= 60) setRetireAge(Math.max(p.age + 3, 68))
    else setRetireAge(65)
  }

  return (
    <div className="bg-white border border-border rounded-2xl overflow-hidden shadow-card">
      {/* 모드 전환 */}
      <div className="flex border-b border-border">
        <ModeTab on={mode === 'save'} onClick={() => setMode('save')}>
          매달 넣으면 얼마 받나
        </ModeTab>
        <ModeTab on={mode === 'gap'} onClick={() => setMode('gap')}>
          얼마나 부족한가
        </ModeTab>
      </div>

      <div className="p-6 md:p-8">
        {/* 프리셋 — 한 번만 누르면 결과가 바뀐다 */}
        <div className="flex items-center gap-2 mb-7">
          <span className="text-[13px] text-ink-500 tracking-[-0.01em] flex-shrink-0">빠른 설정</span>
          <div className="flex gap-1.5">
            {PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => applyPreset(p)}
                className="h-[34px] px-3.5 rounded-full border border-border bg-surface text-[13.5px] font-semibold text-ink-700 hover:border-primary hover:text-primary transition-colors"
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* 입력 — 두 개만 */}
        <div className="space-y-6">
          <Slider
            label="지금 나이"
            value={age}
            min={25}
            max={70}
            step={1}
            onChange={setAge}
            display={`${age}세`}
          />

          {mode === 'save' ? (
            <Slider
              label="매달 넣을 수 있는 돈"
              value={monthlySave}
              min={100_000}
              max={5_000_000}
              step={100_000}
              onChange={setMonthlySave}
              display={won(monthlySave)}
            />
          ) : (
            <Slider
              label="은퇴 후 쓰고 싶은 월 생활비"
              value={monthlyWant}
              min={1_000_000}
              max={10_000_000}
              step={100_000}
              onChange={setMonthlyWant}
              display={won(monthlyWant)}
            />
          )}
        </div>

        {/* 접어둔 값 */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="mt-6 text-[13.5px] font-semibold text-ink-500 hover:text-primary transition-colors"
        >
          {open ? '자세한 설정 접기 ▲' : `자세한 설정 (은퇴 ${retireAge}세 · 연 ${(realReturn * 100).toFixed(1)}% 가정) ▼`}
        </button>

        {open && (
          <div className="mt-4 space-y-5 bg-surface rounded-xl p-5 border border-border">
            <Slider
              label="은퇴 희망 나이"
              value={retireAge}
              min={50}
              max={80}
              step={1}
              onChange={setRetireAge}
              display={`${retireAge}세`}
            />
            <Slider
              label="몇 살까지 쓸 돈을 준비할까요"
              value={lifeEnd}
              min={75}
              max={100}
              step={1}
              onChange={setLifeEnd}
              display={`${lifeEnd}세까지`}
            />
            {mode === 'gap' && (
              <Slider
                label="국민연금 등 이미 확보된 월 수입"
                value={monthlyFixed}
                min={0}
                max={5_000_000}
                step={100_000}
                onChange={setMonthlyFixed}
                display={won(monthlyFixed)}
                hint={
                  <a
                    href="https://www.nps.or.kr"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary underline underline-offset-2"
                  >
                    국민연금 예상액 조회
                  </a>
                }
              />
            )}
            <Slider
              label="실질수익률 가정"
              value={Math.round(realReturn * 1000)}
              min={0}
              max={50}
              step={5}
              onChange={(v) => setRealReturn(v / 1000)}
              display={`연 ${(realReturn * 100).toFixed(1)}%`}
              hint={<>물가를 뺀 뒤의 수익률입니다. 보수적으로 잡아두었습니다.</>}
            />
            <p className="text-[12.5px] text-ink-500 leading-[1.7] tracking-[-0.01em]">
              물가상승률은 연 {(INFLATION_RATE * 100).toFixed(1)}%(통계청 소비자물가지수 장기 평균
              근사치)로 가정했습니다. 금액은 모두 지금 돈 기준입니다.
            </p>
          </div>
        )}
      </div>

      {/* 결과 */}
      <div className="bg-ink px-6 md:px-8 py-7 md:py-8">
        {mode === 'save' ? (
          rev.issue ? (
            <p className="text-[15px] text-white/70 leading-[1.7]">{rev.issue}</p>
          ) : (
            <>
              <p className="text-[14px] text-white/45 leading-[1.7] tracking-[-0.01em] mb-4">
                지금부터 <b className="text-white">{won(monthlySave)}</b>씩 {rev.yearsToRetire}년
                넣으면
              </p>

              <p className="text-[15px] text-white/55 tracking-[-0.01em]">은퇴 후 매달</p>
              <p className="text-[46px] md:text-[58px] font-bold text-primary leading-none tracking-[-0.04em] tabular-nums mt-1.5">
                {won(rev.monthlyIncome)}
              </p>
              <p className="text-[14px] text-white/40 tracking-[-0.01em] mt-2.5">
                {rev.yearsInRetirement}년 동안 ({lifeEnd}세까지) · 지금 돈 기준
              </p>

              <div className="mt-6 pt-6 border-t border-white/10 grid grid-cols-2 gap-5">
                <Small label="실제로 넣는 원금" value={won(rev.totalPaid)} />
                <Small label="은퇴 시점 적립금" value={won(rev.lumpAtRetire)} />
              </div>

              <Link
                href="/consult?product=pension-tax-free"
                className="inline-flex items-center justify-center w-full sm:w-auto mt-6 bg-primary text-white px-7 h-[52px] rounded-[10px] font-semibold text-[16px] hover:bg-primary-hover transition-colors"
              >
                실제 상품으로는 얼마인지 물어보기
              </Link>
            </>
          )
        ) : gap.issue ? (
          <p className="text-[15px] text-white/70 leading-[1.7]">{gap.issue}</p>
        ) : gap.monthlyGap === 0 ? (
          <>
            <p className="text-[15px] text-white/70 leading-[1.75] tracking-[-0.01em]">
              이미 확보된 수입이 희망 생활비를 넘습니다.
              <br />
              이 경우엔 더 모으는 것보다 <b className="text-white">세금과 자산 이전</b>을 먼저
              보시는 게 낫습니다.
            </p>
            <Link
              href="/products/inheritance-life"
              className="inline-flex items-center justify-center mt-5 bg-white/10 border border-white/20 text-white px-6 h-[48px] rounded-[10px] font-semibold text-[15px] hover:bg-white/20 transition-colors"
            >
              상속 종신보험 보기 →
            </Link>
          </>
        ) : (
          <>
            <p className="text-[15px] text-white/55 tracking-[-0.01em]">은퇴 후 매달 비는 돈</p>
            <p className="text-[46px] md:text-[58px] font-bold text-primary leading-none tracking-[-0.04em] tabular-nums mt-1.5">
              {won(gap.monthlyGap)}
            </p>
            <p className="text-[14px] text-white/40 tracking-[-0.01em] mt-2.5">
              국민연금 {won(monthlyFixed)}을 빼고 남는 금액 · 지금 돈 기준
            </p>

            <div className="mt-6 pt-6 border-t border-white/10 grid grid-cols-2 gap-5">
              <Small label={`${gap.yearsInRetirement}년 쓰려면`} value={won(gap.lumpNeeded)} />
              <Small
                label={`지금부터 ${gap.yearsToRetire}년간 매달`}
                value={won(gap.monthlySave)}
                accent
              />
            </div>

            <Link
              href="/consult?product=pension-tax-free"
              className="inline-flex items-center justify-center w-full sm:w-auto mt-6 bg-primary text-white px-7 h-[52px] rounded-[10px] font-semibold text-[16px] hover:bg-primary-hover transition-colors"
            >
              이 부족분, 어떻게 메울지 상담받기
            </Link>
          </>
        )}
      </div>

      {/* 고지 */}
      <div className="bg-surface-alt px-6 md:px-8 py-5 border-t border-border">
        <p className="text-[12.5px] text-ink-500 leading-[1.75] tracking-[-0.01em]">
          입력하신 값과 위 가정에 따른 <b className="text-ink-700">단순 계산</b>입니다. 특정
          보험상품의 수익률이나 예상 연금 수령액이 아니며, 실제 금액은 상품·보험사·가입 조건에 따라
          달라집니다. 정확한 금액은 상담 시 가입설계서로 확인하셔야 합니다.
        </p>
      </div>
    </div>
  )
}

/* ── 조각 ──────────────────────────────────────────────────── */

function ModeTab({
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
      className={`flex-1 h-[52px] text-[14.5px] font-semibold tracking-[-0.015em] transition-colors ${
        on
          ? 'bg-white text-ink-900 border-b-2 border-primary -mb-px'
          : 'bg-surface text-ink-500 hover:text-ink-700'
      }`}
    >
      {children}
    </button>
  )
}

function Slider({
  label,
  value,
  min,
  max,
  step,
  onChange,
  display,
  hint,
}: {
  label: string
  value: number
  min: number
  max: number
  step: number
  onChange: (v: number) => void
  display: string
  hint?: React.ReactNode
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3 mb-2.5">
        <label className="text-[14px] font-semibold text-ink-900 tracking-[-0.01em]">{label}</label>
        <span className="text-[17px] font-bold text-primary tracking-[-0.02em] tabular-nums">
          {display}
        </span>
      </div>
      <input
        type="range"
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label={label}
        className="w-full accent-primary cursor-pointer"
      />
      {hint && (
        <p className="text-[12.5px] text-ink-500 mt-2 tracking-[-0.01em] leading-[1.6]">{hint}</p>
      )}
    </div>
  )
}

function Small({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div>
      <p className="text-[12.5px] text-white/35 tracking-[-0.01em] mb-1">{label}</p>
      <p
        className={`text-[20px] md:text-[22px] font-bold leading-tight tracking-[-0.03em] tabular-nums ${
          accent ? 'text-primary' : 'text-white'
        }`}
      >
        {value}
      </p>
    </div>
  )
}
