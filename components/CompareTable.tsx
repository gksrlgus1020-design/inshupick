import type { CompareBlock } from '@/lib/products'

/** 앞 글자 받침에 따라 '과/와' 를 고른다. 한글이 아니면 '와'. */
function gwa(word: string): string {
  const last = word.trim().slice(-1)
  const code = last.charCodeAt(0)
  if (code < 0xac00 || code > 0xd7a3) return '와'
  return (code - 0xac00) % 28 === 0 ? '와' : '과'
}

/**
 * 다른 선택지와의 비교.
 *
 * verdict 에 "저쪽이 낫다"는 결론이 들어가는 경우가 있습니다. 일부러 그렇게 뒀습니다.
 * 모든 비교에서 우리 상품이 이기면 아무도 안 믿습니다.
 */
export default function CompareTable({ block, name }: { block: CompareBlock; name: string }) {
  return (
    <div className="bg-white border border-border rounded-2xl overflow-hidden shadow-card">
      <div className="p-6 md:p-7 pb-5">
        <h3 className="text-[18px] md:text-[20px] font-bold text-ink-900 tracking-[-0.025em] mb-2">
          {block.with}{gwa(block.with)} 뭐가 다른가
        </h3>
        <p className="text-[14.5px] text-ink-700 leading-[1.75] tracking-[-0.01em]">
          {block.summary}
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-t border-border">
          <thead>
            <tr className="bg-surface">
              <th className="px-5 md:px-7 py-3 text-[12.5px] font-semibold text-ink-500 tracking-[-0.01em] w-[26%]">
                항목
              </th>
              <th className="px-3 py-3 text-[12.5px] font-bold text-primary tracking-[-0.01em]">
                {name}
              </th>
              <th className="px-5 md:px-7 py-3 text-[12.5px] font-semibold text-ink-500 tracking-[-0.01em]">
                {block.with}
              </th>
            </tr>
          </thead>
          <tbody>
            {block.rows.map((r) => (
              <tr key={r.point} className="border-t border-border">
                <th className="px-5 md:px-7 py-3.5 text-[13.5px] font-semibold text-ink-900 tracking-[-0.01em] align-top">
                  {r.point}
                </th>
                <td className="px-3 py-3.5 text-[13.5px] text-ink-900 leading-[1.65] tracking-[-0.01em] align-top">
                  {r.mine}
                </td>
                <td className="px-5 md:px-7 py-3.5 text-[13.5px] text-ink-500 leading-[1.65] tracking-[-0.01em] align-top">
                  {r.theirs}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="bg-surface-alt px-5 md:px-7 py-5 border-t border-border">
        <p className="text-[13px] font-bold text-primary tracking-[0.06em] mb-2">정리하면</p>
        <p className="text-[14.5px] text-ink-700 leading-[1.8] tracking-[-0.01em]">
          {block.verdict}
        </p>
      </div>
    </div>
  )
}
