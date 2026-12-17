'use client'

import { useEffect, useState } from 'react'

/**
 * 제목 둘째 줄을 5초마다 바꿉니다.
 *
 * ⚠️ 문구를 추가할 때
 *   · 수익률·원금 보장을 뜻하는 말을 쓰지 마세요. 7% 는 연단리 최저보증 비율입니다.
 *   · "1위 / 추천 / 최고" 같은 말을 쓰지 마세요.
 *   · 제목 바로 아래 조건 줄(연단리 + 기간)이 항상 같이 보여야 합니다.
 *
 * 첫 화면 렌더는 항상 0번입니다 (서버·브라우저가 같아야 하니까).
 * 움직임을 줄이도록 설정한 분에게는 돌리지 않습니다.
 */
export default function RotatingHeadline({
  lines,
  intervalMs = 5000,
}: {
  lines: readonly string[]
  intervalMs?: number
}) {
  const [i, setI] = useState(0)
  const [show, setShow] = useState(true)

  useEffect(() => {
    if (lines.length < 2) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const id = setInterval(() => {
      setShow(false)
      // 사라지는 동안 바꾸고 다시 띄웁니다
      setTimeout(() => {
        setI((n) => (n + 1) % lines.length)
        setShow(true)
      }, 320)
    }, intervalMs)

    return () => clearInterval(id)
  }, [lines.length, intervalMs])

  return (
    <span className="block min-h-[2.4em] md:min-h-[1.25em]">
      <span
        className={`inline-block transition-opacity duration-300 ${show ? 'opacity-100' : 'opacity-0'}`}
      >
        {lines[i]}
      </span>
    </span>
  )
}
