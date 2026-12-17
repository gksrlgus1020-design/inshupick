import { COMPARE_EXAMPLE, compareRows, compareExampleReady, stepNoteReady } from '@/lib/compare-example'

/**
 * 계산서 예시 박스.
 *
 * ⚠️ 순위·추천·메달 표시를 넣지 마세요.
 * ⚠️ 숫자는 lib/compare-example.ts 값만 씁니다. 여기서 계산하지 마세요.
 * ⚠️ 맨 아래 작은 글씨(note)는 접지 마세요. 금액과 같은 화면에 있어야 합니다.
 */
export default function CompareExample() {
  if (!compareExampleReady()) return null
  const c = COMPARE_EXAMPLE
  const rows = compareRows()

  return (
    <div className="bg-white/[0.04] border border-white/12 rounded-2xl p-5 md:p-6">
      {/* 조건 */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 pb-4 border-b border-white/10">
        <span className="inline-flex items-center bg-white/10 text-white/75 text-[11px] font-bold px-2.5 py-1 rounded-md tracking-[-0.01em]">
          계산서 예시
        </span>
        <span className="text-[13px] text-white/50 tracking-[-0.01em]">{c.conditionLabel}</span>
      </div>

      {/* 납입액별 줄 */}
      <ul>
        {rows.map((r) => (
          <li
            key={r.premium}
            className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2 py-4 border-b border-white/10"
          >
            <div className="min-w-0">
              <p className="text-[15px] font-bold text-primary tracking-[-0.02em]">{r.premium}</p>
              <p className="text-[12.5px] text-white/40 leading-[1.6] tracking-[-0.01em] mt-1">
                {r.paid}
              </p>
            </div>
            <div className="text-right flex-shrink-0">
              <p className="text-[28px] md:text-[32px] font-bold text-white leading-none tracking-[-0.03em]">
                {r.monthly}
              </p>
              <p className="text-[12px] text-white/45 tracking-[-0.01em] mt-1.5">
                65세부터 매달 · {r.monthlyBasis}
              </p>
              <p className="text-[12.5px] text-white/55 tracking-[-0.01em] mt-1">{r.totalTo99}</p>
            </div>
          </li>
        ))}
      </ul>

      {/* 차액 — 줄이 둘 이상일 때만 */}
      {stepNoteReady() && (
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 bg-white/[0.06] rounded-xl px-4 py-3.5 mt-4">
          <p className="text-[13.5px] font-semibold text-white/75 tracking-[-0.01em]">
            {c.stepNote.label}
          </p>
          <p className="text-[18px] font-bold text-primary tracking-[-0.02em]">
            {c.stepNote.value}
          </p>
        </div>
      )}

      {/* 작은 글씨 — 접지 마세요 */}
      <p className="text-[11.5px] text-white/35 leading-[1.7] tracking-[-0.01em] mt-4">{c.note}</p>
    </div>
  )
}
