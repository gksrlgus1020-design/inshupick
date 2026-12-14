/**
 * 유의사항 고지 블록.
 *
 * 상품을 설명하는 화면에는 반드시 같은 화면 안에 이게 들어가야 한다.
 * 장점만 보이고 위험은 다른 페이지에 있으면 그것 자체가 문제가 된다.
 */
export default function RiskNotice({
  items,
  title = '가입 전 꼭 확인하세요',
}: {
  items: string[]
  title?: string
}) {
  if (items.length === 0) return null

  return (
    <div className="bg-surface-alt border border-border rounded-2xl p-6 md:p-7">
      <p className="flex items-center gap-2 text-[14px] font-bold text-ink-900 tracking-[-0.01em] mb-4">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="text-primary flex-shrink-0">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 8v5M12 16h.01" strokeLinecap="round" />
        </svg>
        {title}
      </p>
      <ul className="space-y-2.5">
        {items.map((t) => (
          <li key={t} className="flex gap-2.5 text-[13.5px] text-ink-700 leading-[1.75] tracking-[-0.01em]">
            <span className="text-ink-400 flex-shrink-0 select-none">·</span>
            <span>{t}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
