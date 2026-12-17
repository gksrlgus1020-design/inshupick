import type { Metadata } from 'next'
import ConsultHeader from '@/components/ConsultHeader'
import LeadDetailForm from '@/components/LeadDetailForm'

export const metadata: Metadata = {
  title: '상담 신청 완료',
  // 전환 측정을 위해 주소는 따로 두되, 검색에는 올리지 않습니다
  robots: { index: false, follow: false },
}

export default function ConsultDonePage() {
  return (
    <div className="min-h-screen bg-surface-alt">
      <ConsultHeader />
      <main className="px-5 md:px-6 py-10 md:py-14">
        <div className="max-w-[640px] mx-auto">
          <LeadDetailForm />
        </div>
      </main>
    </div>
  )
}
