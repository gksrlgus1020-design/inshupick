'use client'

import { usePathname } from 'next/navigation'
import Header from './Header'
import Footer from './Footer'
import FloatingButtons from './FloatingButtons'
import MobileBottomBar from './MobileBottomBar'

// 헤더·푸터 없이 그 자체로 완결되는 광고 랜딩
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
