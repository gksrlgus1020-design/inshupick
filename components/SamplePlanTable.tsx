'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { SAMPLE_PLAN, planReady, planStale } from '@/lib/sample-plan'
import { won } from '@/lib/pension-calc'

/**
 * 예상 연금액 — 나이대를 고르면 설계서 금액이 바로 나온다.
 *
 * 숫자가 안 채워져 있으면 표 대신 안내만 보여준다.
 * 그래서 설계서 없이 배포해도 잘못된 금액이 나가지 않는다.
 */
export default function SamplePlanTable() {
  const p = SAMPLE_PLAN
  const ready = planReady(p)
  const [idx, setIdx] = useState(0)

  if (!ready) return <NotReady />

  const plan = p.plans[Math.min(idx, p.plans.length - 1)]
  const stale = planStale(p)

  return (
    <div className="bg-white border border-border rounded-2xl overflow-hidden shadow-card">
      {/* 머리말 */}
      <div className="p-6 md:p-8 pb-5">
        <p className="text-[13px] font-bold text-primary tracking-[0.08em] mb-2">예시 설계</p>
        <h3 className="text-[19px] md:text-[21px] font-bold text-ink-900 tracking-[-0.025em]">
          {p.insurer} {p.productName}
        </h3>
      </div>

      {/* 나이대 선택 */}
      <div className="px-6 md:px-8 pb-5">
        <p className="text-[13px] font-semibold text-ink-500 tracking-[-0.01em] mb-2.5">
          나이를 골라 보세요
        </p>
        <div className="flex flex-wrap gap-2">
          {p.plans.map((a, i) => (
            <button
              key={`${a.age}-${a.gender}`}
              type="button"
              onClick={() => setIdx(i)}
              aria-pressed={i === idx}
              className={`h-[42px] px-5 rounded-full border text-[15px] font-semibold tracking-[-0.01em] transition-colors ${
                i === idx
                  ? 'bg-primary border-primary text-white'
                  : 'bg-surface border-border text-ink-700 hover:border-primary/40'
              }`}
            >
              {a.age}세 {a.gender}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3.5">
          {[plan.payTerm, plan.payout, p.rate].filter(Boolean).map((t) => (
            <span key={t} className="text-[13px] text-ink-500 tracking-[-0.01em]">
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* 금액 표 */}
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-surface border-y border-border">
              <th className="px-6 md:px-8 py-3 text-[13px] font-semibold text-ink-500 tracking-[-0.01em] whitespace-nowrap">
                매달 내는 돈
              </th>
              <th className="px-4 py-3 text-[13px] font-semibold text-ink-500 tracking-[-0.01em] whitespace-nowrap">
                총 납입
              </th>
              <th className="px-6 md:px-8 py-3 text-[13px] font-semibold text-ink-500 tracking-[-0.01em] text-right whitespace-nowrap">
                연금 개시 후 매달
              </th>
            </tr>
          </thead>
          <tbody>
            {plan.rows.map((r) => (
              <tr key={r.premium} className="border-b border-border last:border-0">
                <td className="px-6 md:px-8 py-4 text-[16px] font-semibold text-ink-900 tabular-nums whitespace-nowrap">
                  {won(r.premium)}
                </td>
                <td className="px-4 py-4 text-[14px] text-ink-500 tabular-nums whitespace-nowrap">
                  {r.totalPaid > 0 ? won(r.totalPaid) : '-'}
                </td>
                <td className="px-6 md:px-8 py-4 text-right">
                  <span className="text-[20px] md:text-[23px] font-bold text-primary tabular-nums tracking-[-0.03em] whitespace-nowrap">
                    {won(r.monthlyPension)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* CTA */}
      <div className="bg-ink px-6 md:px-8 py-6">
        <p className="text-[15px] text-white/60 leading-[1.75] tracking-[-0.01em] mb-5">
          위 금액은 <b className="text-white">{plan.age}세 {plan.gender}, {plan.payTerm}</b> 기준
          입니다.
          <br />
          나이와 납입 기간이 다르면 금액도 달라집니다.
        </p>
        <Link
          href="/consult?product=pension-tax-free"
          className="inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-primary text-white px-7 h-[52px] rounded-[10px] font-semibold text-[16px] hover:bg-primary-hover transition-colors"
        >
          내 나이로 계산해서 받아보기
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* 고지 — 보험안내자료 필수 기재사항 */}
      <div className="bg-surface-alt px-6 md:px-8 py-5 border-t border-border space-y-2">
        <p className="text-[12.5px] text-ink-500 leading-[1.75] tracking-[-0.01em]">
          위 금액은 <b className="text-ink-700">{p.basisDate} {p.rate} 기준</b>으로 산출한
          예시이며 확정된 금액이 아닙니다. 최저보증이율을 초과하는 부분은 변동될 수 있어 실제
          연금액은 달라질 수 있습니다. 계약을 중도에 해지할 경우 해지환급금은 납입한 보험료보다 적거나 없을 수
          있습니다. 자세한 내용은 상품설명서와 가입설계서를 확인하시기 바랍니다.
        </p>
        {p.reviewNo && <p className="text-[12px] text-ink-400 tracking-[-0.01em]">{p.reviewNo}</p>}
        {stale && (
          <p className="text-[12px] text-primary font-semibold tracking-[-0.01em]">
            ⚠ 설계서 기준일이 3개월 이상 지났습니다. lib/sample-plan.ts 를 갱신해 주세요.
          </p>
        )}
      </div>
    </div>
  )
}

function NotReady() {
  return (
    <div className="bg-white border border-border rounded-2xl p-7 md:p-9 shadow-card">
      <h3 className="text-[19px] font-bold text-ink-900 tracking-[-0.025em] mb-3">
        예상 연금액은 상담에서 알려드립니다
      </h3>
      <p className="text-[15px] text-ink-700 leading-[1.8] tracking-[-0.01em] mb-6">
        연금액은 나이·납입 기간·적용 이율에 따라 달라집니다. 숫자 하나를 박아두면 조건이 다른 분께는
        틀린 정보가 됩니다.
        <br />
        연락처를 남겨 주시면 <b className="text-ink-900">조건에 맞춘 가입설계서</b>를 만들어
        보내드립니다.
      </p>
      <Link
        href="/consult?product=pension-tax-free"
        className="inline-flex items-center justify-center gap-2 bg-primary text-white px-7 h-[52px] rounded-[10px] font-semibold text-[16px] hover:bg-primary-hover transition-colors"
      >
        내 조건으로 예상 연금액 받아보기
        <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  )
}
