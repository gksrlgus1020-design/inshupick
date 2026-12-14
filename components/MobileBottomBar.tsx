'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

export default function MobileBottomBar() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const hero = document.getElementById('hero-cta')
    if (!hero) {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting),
      { threshold: 0 }
    )
    observer.observe(hero)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      className={`md:hidden fixed bottom-0 left-0 right-0 z-40 bg-ink border-t border-white/10 px-4 py-3 flex gap-3 transition-all duration-300 shadow-mobile-bar ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
      }`}
      style={{ paddingBottom: 'calc(0.75rem + env(safe-area-inset-bottom))' }}
    >
      <Link
        href="/consult"
        className="flex-1 bg-primary text-white text-center py-3 rounded-[10px] font-semibold text-[15px] hover:bg-primary-hover transition-colors"
      >
        무료 상담 신청
      </Link>
      <a
        href="https://pf.kakao.com/_jYxaPX/chat"
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 bg-white/10 text-white text-center py-3 rounded-[10px] font-semibold text-[15px] hover:bg-white/20 transition-colors border border-white/20"
      >
        카톡 문의
      </a>
    </div>
  )
}
