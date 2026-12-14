'use client'

import Link from 'next/link'
import { useState } from 'react'

const NAV_LINKS = [
  { href: '/#products', label: '취급 상품' },
  { href: '/blog', label: '블로그' },
  { href: '/about', label: '설계사 소개' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-ink border-b border-white/10">
      <div className="max-w-container mx-auto px-5 md:px-6 flex items-center justify-between h-[68px]">

        <Link href="/" className="font-bold text-2xl tracking-tight text-white">
          인슈<span className="text-primary">픽</span>
        </Link>

        <nav className="hidden md:flex items-center gap-10">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-[15px] text-white/60 font-medium tracking-[-0.01em] hover:text-white transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center">
          <Link
            href="/consult"
            className="inline-flex items-center justify-center bg-primary text-white px-5 h-10 rounded-[10px] text-sm font-semibold hover:bg-primary-hover transition-colors"
          >
            무료 상담 신청
          </Link>
        </div>

        <button
          className="md:hidden p-2 text-white/70 rounded-lg hover:text-white transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="메뉴"
        >
          {menuOpen ? (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          ) : (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M3 12h18M3 6h18M3 18h18" />
            </svg>
          )}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-ink border-t border-white/10 px-5 py-5 flex flex-col gap-1">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-[17px] text-white/70 font-medium tracking-[-0.01em] py-3 border-b border-white/10 last:border-0 hover:text-white transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/consult"
            className="mt-4 flex items-center justify-center bg-primary text-white py-3.5 rounded-[10px] font-semibold text-[17px] hover:bg-primary-hover transition-colors"
            onClick={() => setMenuOpen(false)}
          >
            무료 상담 신청
          </Link>
        </div>
      )}
    </header>
  )
}
