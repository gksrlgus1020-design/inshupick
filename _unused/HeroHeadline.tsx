'use client'

import { useState, useEffect } from 'react'

const HEADLINES = [
  { line1: '우리 아이 치료비,',    line2: '준비하셨나요?' },
  { line1: '갑자기 아프면',        line2: '어떡하시겠어요?' },
  { line1: '사랑하니까,',          line2: '미리 준비합니다' },
  { line1: '건강할 때만',          line2: '가입할 수 있습니다' },
  { line1: '곁에 오래',            line2: '있어주고 싶으니까요' },
  { line1: '아프고 나서는',        line2: '이미 늦습니다' },
]

export default function HeroHeadline() {
  const [index,   setIndex]   = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const timer = setInterval(() => {
      setVisible(false)
      setTimeout(() => {
        setIndex(prev => (prev + 1) % HEADLINES.length)
        setVisible(true)
      }, 450)
    }, 5500)
    return () => clearInterval(timer)
  }, [])

  const { line1, line2 } = HEADLINES[index]

  return (
    <h1
      className="text-[48px] sm:text-[58px] md:text-[64px] lg:text-[76px] font-bold text-white leading-[1.1] tracking-[-0.04em] mb-6"
      style={{ opacity: visible ? 1 : 0, transition: 'opacity 0.45s ease-in-out' }}
    >
      {line1}<br />{line2}
    </h1>
  )
}
