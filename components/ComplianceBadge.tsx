/**
 * 광고심의 고지 뱃지.
 *
 * ⚠️ 지우거나 다른 섹션으로 옮기지 마세요. 글씨를 더 줄이거나 대비를 낮추지도 마세요.
 *    번호는 lib/site-config.ts 가 아니라 여기와 Footer 두 곳에 있습니다.
 *    재심의 번호를 받으시면 두 곳을 같이 고쳐야 합니다.
 */
export default function ComplianceBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 bg-white/[0.06] border border-white/10 text-white/40 text-[11px] font-medium px-3 py-1.5 rounded-full tracking-[-0.01em]">
      <svg
        width="12"
        height="12"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
        className="text-primary-light/80 flex-shrink-0"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
      영진에셋 준법감시 심의필 제2026-581호
    </span>
  )
}
