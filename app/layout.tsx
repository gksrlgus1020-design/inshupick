import type { Metadata } from 'next'
import './globals.css'
import MetaPixel from '@/components/MetaPixel'
import RootShell from '@/components/RootShell'
import { SITE_URL } from '@/lib/site-config'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: '인슈픽 | 펫보험 무료 상담',
    template: '%s | 인슈픽',
  },
  description: '강아지·고양이 펫보험, 건강할 때만 준비할 수 있습니다. 우리 아이에게 맞는 상품을 무료로 상담받아 보세요.',
  keywords: ['펫보험', '강아지 보험', '고양이 보험', '반려동물 보험', '펫보험 비교', '펫보험 추천', '펫보험 상담'],
  openGraph: {
    type: 'website',
    locale: 'ko_KR',
    url: SITE_URL,
    siteName: '인슈픽',
    title: '인슈픽 | 펫보험 무료 상담',
    description: '강아지·고양이 펫보험, 건강할 때만 준비할 수 있습니다. 무료로 상담받아 보세요.',
  },
  twitter: {
    card: 'summary_large_image',
    title: '인슈픽 | 펫보험 무료 상담',
    description: '강아지·고양이 펫보험, 건강할 때만 준비할 수 있습니다.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <head>
        <meta name="naver-site-verification" content="4a87b9289e7b30914ec5c1af5e2023f9ca9646b9" />
      </head>
      <body className="bg-white font-sans antialiased">
        <MetaPixel />
        <RootShell>{children}</RootShell>
      </body>
    </html>
  )
}
