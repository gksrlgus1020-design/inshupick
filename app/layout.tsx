import type { Metadata } from 'next'
import './globals.css'
import MetaPixel from '@/components/MetaPixel'
import RootShell from '@/components/RootShell'
import { SITE_URL } from '@/lib/site-config'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: '인슈픽 | 연금·상속 보험 무료 상담',
    template: '%s | 인슈픽',   // 각 페이지 title 에는 '인슈픽' 을 넣지 말 것
  },
  description: '비과세 연금보험과 상속 종신보험. 특정 보험사에 소속되지 않은 설계사가 비교해서 설명드립니다.',
  keywords: [
    '비과세 연금보험', '연금보험', '개인연금', '노후 준비',
    '상속 종신보험', '상속세 재원', '상속세 현금',
    '종신보험 상담', '보험 비교 상담',
  ],
  openGraph: {
    type: 'website',
    locale: 'ko_KR',
    url: SITE_URL,
    siteName: '인슈픽',
    title: '인슈픽 | 연금·상속 보험 무료 상담',
    description: '연금과 상속, 내 상황에 맞는지부터 확인해 보세요. 무료 상담.',
    images: [{ url: `${SITE_URL}/opengraph-image`, width: 1200, height: 630, alt: '인슈픽 연금·상속 보험 무료 상담' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: '인슈픽 | 연금·상속 보험 무료 상담',
    description: '연금과 상속, 내 상황에 맞는지부터.',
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
