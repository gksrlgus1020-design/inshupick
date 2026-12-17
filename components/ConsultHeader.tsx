import Link from 'next/link'
import { Phone } from 'lucide-react'
import { AGENT } from '@/lib/site-config'

/**
 * 상담 화면 전용 최소 헤더.
 *
 * 이탈을 유도하는 링크는 두지 않습니다. 로고(홈)와 전화 두 개뿐입니다.
 * 공통 헤더를 쓰지 않는 이유 — 메뉴가 있으면 폼을 채우다 말고 나갑니다.
 */
export default function ConsultHeader() {
  return (
    <header className="sticky top-0 z-40 bg-ink border-b border-white/10">
      <div className="max-w-container mx-auto px-5 md:px-6 flex items-center justify-between h-[58px]">
        <Link href="/" className="font-bold text-[21px] tracking-tight text-white">
          인슈<span className="text-primary">픽</span>
        </Link>

        <a
          href={`tel:${AGENT.phone.replace(/-/g, '')}`}
          className="inline-flex items-center gap-2 h-9 px-4 rounded-full border border-white/20 text-white/80 text-[13.5px] font-semibold hover:bg-white/10 transition-colors"
        >
          <Phone className="w-[14px] h-[14px]" />
          {AGENT.phone}
        </a>
      </div>
    </header>
  )
}
