import type { Metadata } from 'next'
import LeadForm from '@/components/LeadForm'
import RiskNotice from '@/components/RiskNotice'
import { FadeIn } from '@/components/ui/fade-in'
import { AGENT } from '@/lib/site-config'
import { COMMON_RISKS, getProduct } from '@/lib/products'

export const metadata: Metadata = {
  title: '무료 상담 신청 | 인슈픽',
  description: '연금·상속 보험 무료 상담. 가입 강요 없이 정보만 드립니다.',
  robots: { index: false },
  openGraph: { url: '/consult' },
}

const STEPS = [
  { num: '01', title: '신청서 작성', desc: '관심 상품과 연락처만 남기면 됩니다' },
  { num: '02', title: '설계사 확인', desc: `${AGENT.name} 설계사가 당일 또는 다음 영업일 안에 확인` },
  { num: '03', title: '1:1 상담', desc: '선택하신 방법(문자·카카오톡·전화)으로 진행' },
  { num: '04', title: '결정은 고객이', desc: '강요 없음 · 비교해 보시고 천천히 정하세요' },
]

export default async function ConsultPage({
  searchParams,
}: {
  searchParams: Promise<{ product?: string }>
}) {
  const sp = await searchParams
  const picked = sp.product ? getProduct(sp.product) : undefined

  return (
    <div className="min-h-screen bg-surface-alt">
      {/* ── 히어로 ── */}
      <section
        className="px-5 md:px-6 pt-20 pb-14 text-center"
        style={{ background: 'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(194,65,12,0.28) 0%, #130D09 65%)' }}
      >
        <div className="max-w-[640px] mx-auto">
          <span className="inline-flex items-center gap-1.5 bg-white/10 border border-white/20 text-white/80 text-[13px] font-bold px-4 py-1.5 rounded-full mb-6">
            <span className="w-2 h-2 rounded-full bg-primary inline-block" />
            상담 신청 가능
          </span>

          <h1 className="text-[30px] md:text-[38px] font-bold text-white leading-[1.25] tracking-[-0.03em] mb-4 text-balance">
            {picked ? (
              <>
                {picked.name},
                <br />
                먼저 따져보고 정하세요
              </>
            ) : (
              <>
                연금과 상속,
                <br />
                내 상황에 맞는지부터
              </>
            )}
          </h1>

          <p className="text-[16px] text-white/60 leading-[1.7] tracking-[-0.01em] mb-8">
            {picked
              ? picked.tagline
              : '좋은 상품인지보다, 나한테 맞는지가 먼저입니다.'}
            <br />
            강요 없이 정보만 드립니다.
          </p>

          <div className="flex items-center justify-center gap-5 flex-wrap">
            {['특정 보험사 소속 아님', '가입 강요 없음', '무료 상담'].map((t) => (
              <span key={t} className="flex items-center gap-1.5 text-[13px] text-white/50 font-medium tracking-[-0.01em]">
                <span className="text-primary font-bold">✓</span>
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── 폼 ── */}
      <section className="px-5 md:px-6 py-12 md:py-16">
        <div className="max-w-[720px] mx-auto">
          <FadeIn>
            <LeadForm defaultProduct={picked?.name} />
          </FadeIn>

          {/* 진행 방식 */}
          <FadeIn delay={120}>
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {STEPS.map((s) => (
                <div key={s.num} className="bg-white border border-border rounded-2xl p-5">
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-primary/10 text-[11px] font-bold text-primary mb-3">
                    {s.num}
                  </span>
                  <h3 className="text-[16px] font-semibold text-ink-900 tracking-[-0.02em] mb-1.5">{s.title}</h3>
                  <p className="text-[13.5px] text-ink-700 leading-[1.7] tracking-[-0.01em]">{s.desc}</p>
                </div>
              ))}
            </div>
          </FadeIn>

          {/* 유의사항 */}
          <FadeIn delay={200}>
            <div className="mt-8">
              <RiskNotice items={picked ? picked.risks : COMMON_RISKS} />
            </div>
          </FadeIn>

          <p className="text-[12.5px] text-ink-500 leading-[1.75] tracking-[-0.01em] mt-6 text-center">
            이 페이지는 특정 보험상품의 광고가 아니며, 상담 신청을 받기 위한 안내입니다.
            <br className="hidden sm:block" />
            상품의 보장 내용·보험료·해지환급금은 상담 시 상품설명서와 가입설계서로 확인하셔야 합니다.
          </p>
        </div>
      </section>
    </div>
  )
}
