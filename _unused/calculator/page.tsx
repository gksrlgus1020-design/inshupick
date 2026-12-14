import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import PensionCalculator from '@/components/PensionCalculator'
import SamplePlanTable from '@/components/SamplePlanTable'
import { FadeIn } from '@/components/ui/fade-in'
import { SITE_URL } from '@/lib/site-config'
import { PRODUCTS } from '@/lib/products'

export const metadata: Metadata = {
  title: '노후자금 계산기 | 인슈픽',
  description:
    '은퇴 후 매달 얼마가 부족한지 직접 계산해 보세요. 물가와 국민연금을 반영한 단순 계산기입니다.',
  alternates: { canonical: '/calculator' },
  openGraph: {
    title: '노후자금 계산기 | 인슈픽',
    description: '은퇴 후 매달 얼마가 부족한지 1분 만에 계산해 보세요.',
    url: `${SITE_URL}/calculator`,
  },
}

const pensionProducts = PRODUCTS.filter((p) => p.slug.includes('pension'))

export default function CalculatorPage() {
  return (
    <>
      {/* ── 히어로 ── */}
      <section
        className="pt-20 pb-14 md:pt-24 md:pb-16 px-5 md:px-6"
        style={{ background: 'radial-gradient(ellipse 80% 55% at 50% -5%, rgba(194,65,12,0.28) 0%, #130D09 65%)' }}
      >
        <div className="max-w-container mx-auto">
          <FadeIn>
            <div className="max-w-[620px]">
              <span className="inline-flex items-center gap-2 bg-white/10 border border-white/15 text-white/70 text-[13px] font-semibold px-4 py-2 rounded-full mb-7">
                노후자금 계산기
              </span>
              <h1 className="text-[32px] md:text-[44px] font-bold text-white leading-[1.2] tracking-[-0.035em] mb-5 text-balance">
                은퇴하면 매달
                <br />
                얼마가 비는지 아세요?
              </h1>
              <p className="text-[16px] md:text-[17px] text-white/55 leading-[1.75] tracking-[-0.015em]">
                국민연금만으로는 부족하다는 말은 많이 듣습니다.
                <br />
                그런데 <b className="text-white/80">얼마나</b> 부족한지는 계산해 보기 전엔 모릅니다.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── 계산기 ── */}
      <section className="bg-surface py-12 md:py-16 px-5 md:px-6">
        <div className="max-w-[720px] mx-auto">
          <FadeIn>
            <PensionCalculator />
          </FadeIn>

          <FadeIn delay={80}>
            <div className="mt-5">
              <SamplePlanTable />
            </div>
          </FadeIn>

          <FadeIn delay={120}>
            <div className="mt-10">
              <h2 className="text-[19px] font-bold text-ink-900 tracking-[-0.025em] mb-4">
                계산 결과가 생각보다 크다면
              </h2>
              <p className="text-[15px] text-ink-700 leading-[1.8] tracking-[-0.01em] mb-6">
                당연합니다. 20~30년을 쓸 돈이니까요. 중요한 건 금액 자체가 아니라
                <b className="text-ink-900"> 지금부터 매달 얼마씩이면 되는지</b>입니다.
                그 금액이 감당 가능한 수준이라면, 시작하는 쪽이 낫습니다.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {pensionProducts.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/products/${p.slug}`}
                    className="group block bg-white border border-border rounded-2xl p-6 shadow-card hover:-translate-y-1 hover:border-primary/30 transition-all duration-200"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-[17px] font-semibold text-ink-900 tracking-[-0.025em] group-hover:text-primary transition-colors">
                        {p.name}
                      </h3>
                      <ArrowRight className="w-4 h-4 text-ink-400 group-hover:text-primary group-hover:translate-x-0.5 transition-all flex-shrink-0 mt-1" />
                    </div>
                    <p className="text-[14px] text-ink-700 leading-[1.7] tracking-[-0.01em] mt-2">
                      {p.tagline}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── CTA ── */}
      <section
        className="py-16 pb-36 md:py-20 md:pb-24 px-5 md:px-6"
        style={{ background: 'radial-gradient(ellipse 70% 60% at 50% 110%, rgba(194,65,12,0.25) 0%, #130D09 65%)' }}
      >
        <FadeIn>
          <div className="max-w-[620px] mx-auto text-center">
            <h2 className="text-[26px] md:text-[34px] font-bold text-white tracking-[-0.03em] mb-5 text-balance leading-[1.25]">
              숫자를 보고 나면
              <br />
              질문이 생기실 겁니다
            </h2>
            <p className="text-[16px] text-white/50 mb-9 leading-[1.7] tracking-[-0.01em]">
              이미 들고 있는 연금은 어떻게 치는지, 지금 나이에 시작해도 되는지.
              <br />
              물어보시면 답해 드립니다.
            </p>
            <Link
              href="/consult?product=pension-tax-free"
              className="inline-flex items-center justify-center bg-primary text-white px-9 h-[56px] rounded-[10px] font-semibold text-[17px] hover:bg-primary-hover transition-all hover:-translate-y-0.5"
            >
              무료 상담 신청하기
            </Link>
          </div>
        </FadeIn>
      </section>
    </>
  )
}
