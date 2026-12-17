import { COMPARE_EXAMPLE, compareExampleReady } from '@/lib/compare-example'

/**
 * 계산서 예시 박스.
 *
 * ⚠️ 순위·추천·메달·"1위보다 ○원 적음" 같은 표시를 넣지 마세요.
 * ⚠️ 각주는 접지 마세요. 금액 바로 아래 항상 보여야 합니다.
 * ⚠️ 숫자는 lib/compare-example.ts 값만 씁니다. 여기서 계산하지 마세요.
 */
export default function CompareExample() {
  if (!compareExampleReady()) return null
  const c = COMPARE_EXAMPLE

  return (
    <div className="bg-white/[0.04] border border-white/12 rounded-2xl p-5 md:p-6">
      {/* 조건 */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 pb-4 border-b border-white/10">
        <span className="inline-flex items-center bg-white/10 text-white/75 text-[11px] font-bold px-2.5 py-1 rounded-md tracking-[-0.01em]">
          계산서 예시
        </span>
        <span className="text-[13px] text-white/50 tracking-[-0.01em]">{c.conditionLabel}</span>
      </div>

      {/* 상품 행 */}
      <ul>
        {c.rows.map((r) => (
          <li
            key={r.name}
            className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2 py-4 border-b border-white/10"
          >
            <div className="min-w-0">
              <p className="text-[14.5px] font-semibold text-primary tracking-[-0.02em]">{r.name}</p>
              <p className="text-[12.5px] text-white/40 leading-[1.6] tracking-[-0.01em] mt-1">
                {r.payout}
              </p>
            </div>
            <div className="text-right flex-shrink-0">
              <p className="text-[26px] md:text-[30px] font-bold text-white leading-none tracking-[-0.03em]">
                {r.monthly}
              </p>
              <p className="text-[12px] text-white/45 tracking-[-0.01em] mt-1.5">{r.monthlyNote}</p>
              <p className="text-[12.5px] text-white/55 tracking-[-0.01em] mt-1">
                {r.annual} · {r.totalTo99}
              </p>
            </div>
          </li>
        ))}
      </ul>

      {/* 낸 보험료 */}
      <div className="bg-white/[0.05] rounded-xl px-4 py-3 mt-4">
        <p className="text-[13.5px] font-semibold text-white/80 tracking-[-0.01em]">{c.paidTotal}</p>
      </div>

      {/* 각주 — 접지 않습니다 */}
      <ul className="mt-4 space-y-1.5">
        {c.footnotes.map((t) => (
          <li
            key={t}
            className="flex gap-1.5 text-[11.5px] text-white/35 leading-[1.65] tracking-[-0.01em]"
          >
            <span aria-hidden="true" className="flex-shrink-0 select-none">
              ·
            </span>
            <span>{t}</span>
          </li>
        ))}
      </ul>

      <p className="text-[12.5px] text-white/50 leading-[1.7] tracking-[-0.01em] mt-4 pt-4 border-t border-white/10">
        {c.tail}
      </p>
    </div>
  )
}
