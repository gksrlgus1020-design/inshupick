'use client'

import { usePathname } from 'next/navigation'
import Header from './Header'
import Footer from './Footer'
import FloatingButtons from './FloatingButtons'
import MobileBottomBar from './MobileBottomBar'

// 공통 껍데기를 쓰지 않는 화면.
// 상담 흐름에서는 이탈 링크를 줄여야 해서 전용 헤더(ConsultHeader)만 씁니다.
const BARE_ROUTES = ['/consult']

export default function RootShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const bare = BARE_ROUTES.some((r) => pathname === r || pathname.startsWith(r + '/'))

  if (bare) return <>{children}</>

  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
      <FloatingButtons />
      <MobileBottomBar />
    </>
  )
}
