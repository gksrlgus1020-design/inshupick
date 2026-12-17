import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight } from 'lucide-react'
import { FadeIn } from '@/components/ui/fade-in'
import RiskNotice from '@/components/RiskNotice'
import SamplePlanTable from '@/components/SamplePlanTable'
import CompareTable from '@/components/CompareTable'
import ContactProcess from '@/components/ContactProcess'
import FAQ from '@/components/FAQ'
import { PRODUCTS, getProduct } from '@/lib/products'
import { AGENT, SITE_URL } from '@/lib/site-config'

/** 예상 연금액 표를 붙일 상품 */
const HAS_PLAN_TABLE = new Set(['pension-tax-free'])

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }))
}

// 취급 상품은 고정 목록이다. 목록에 없는 주소는 바로 404.
export const dynamicParams = false

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const p = getProduct(slug)
  if (!p) return { title: '상품을 찾을 수 없습니다' }

  return {
    title: p.name,
    description: p.meta,
    alternates: { canonical: `/products/${p.slug}` },
    openGraph: {
      title: p.name,
      description: p.meta,
      url: `${SITE_URL}/products/${p.slug}`,
    },
  }
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const p = getProduct(slug)
  if (!p) notFound()

  const others = PRODUCTS.filter((x) => x.slug !== p.slug)

  return (
    <>
      {/* ── 히어로 ── */}
      <section
        className="pt-20 pb-16 md:pt-24 md:pb-20 px-5 md:px-6"
        style={{ background: 'radial-gradient(ellipse 80% 55% at 50% -5%, rgba(194,65,12,0.28) 0%, #130D09 65%)' }}
      >
        <div className="max-w-container mx-auto">
          <FadeIn>
            <nav className="text-[13px] text-white/35 tracking-[-0.01em] mb-6">
              <Link href="/" className="hover:text-white/60 transition-colors">홈</Link>
              <span className="mx-2">›</span>
              <span className="text-white/50">{p.group}</span>
            </nav>

            <div className="max-w-[640px]">
              <span className="inline-flex items-center gap-2 bg-white/10 border border-white/15 text-white/70 text-[13px] font-semibold px-4 py-2 rounded-full mb-6">
                {p.group}
              </span>

              <h1 className="text-[32px] md:text-[44px] font-bold text-white leading-[1.2] tracking-[-0.035em] mb-5 text-balance">
                {p.name}
              </h1>

              <p className="text-[17px] md:text-[19px] text-white/65 leading-[1.7] tracking-[-0.015em] mb-6">
                {p.tagline}
              </p>

              {/* 상품의 성격을 먼저 밝힌다 — 저축으로 오인하지 않게 */}
              <div className="bg-white/[0.06] border border-white/10 rounded-xl px-5 py-4 mb-8">
                <p className="text-[12px] font-bold text-primary/80 tracking-[0.08em] mb-1.5">상품의 성격</p>
                <p className="text-[14.5px] text-white/60 leading-[1.7] tracking-[-0.01em]">{p.nature}</p>
              </div>

              <Link
                href={`/consult?product=${p.slug}`}
                className="inline-flex items-center justify-center gap-2 bg-primary text-white px-9 h-[56px] rounded-[10px] font-semibold text-[17px] hover:bg-primary-hover hover:-translate-y-0.5 transition-all duration-200"
              >
                이 상품으로 상담 신청
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── 애초에 왜 필요한가 ── */}
      {p.why && p.why.length > 0 && (
        <section className="bg-surface-alt py-14 md:py-20 px-5 md:px-6">
          <div className="max-w-container mx-auto">
            <FadeIn>
              <p className="text-[13px] font-bold text-primary uppercase mb-3">WHY</p>
              <h2 className="text-[24px] lg:text-[32px] font-bold text-ink-900 tracking-[-0.025em] mb-8">
                애초에 왜 필요한가
              </h2>
            </FadeIn>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {p.why.map((w, i) => (
                <FadeIn key={w.title} delay={i * 70}>
                  <div className="h-full bg-white border border-border rounded-2xl p-6 md:p-7 shadow-card">
                    <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-primary/10 text-[12px] font-bold text-primary mb-4">
                      {i + 1}
                    </span>
                    <h3 className="text-[17px] md:text-[18px] font-semibold text-ink-900 tracking-[-0.025em] mb-2.5 leading-snug">
                      {w.title}
                    </h3>
                    <p className="text-[14.5px] text-ink-700 leading-[1.85] tracking-[-0.01em]">
                      {w.body}
                    </p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── 이런 분이 찾습니다 ── */}
      <section className="bg-surface py-14 md:py-20 px-5 md:px-6">
        <div className="max-w-container mx-auto">
          <FadeIn>
            <p className="text-[13px] font-bold text-primary uppercase mb-3">WHO</p>
            <h2 className="text-[24px] lg:text-[32px] font-bold text-ink-900 tracking-[-0.025em] mb-8">
              이런 분들이 많이 물어보십니다
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {p.who.map((w, i) => (
              <FadeIn key={w} delay={i * 80}>
                <div className="h-full bg-white border border-border rounded-2xl p-6 shadow-card">
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-primary/10 text-[12px] font-bold text-primary mb-4">
                    {i + 1}
                  </span>
                  <p className="text-[15.5px] text-ink-900 leading-[1.7] tracking-[-0.015em] font-medium">{w}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── 상담에서 짚어드리는 것 ── */}
      <section className="bg-surface-alt py-14 md:py-20 px-5 md:px-6">
        <div className="max-w-container mx-auto">
          <FadeIn>
            <p className="text-[13px] font-bold text-primary uppercase mb-3">WHAT WE CHECK</p>
            <h2 className="text-[24px] lg:text-[32px] font-bold text-ink-900 tracking-[-0.025em] mb-8">
              상담에서 이것부터 봅니다
            </h2>
          </FadeIn>

          <div className="space-y-3">
            {p.points.map((pt, i) => (
              <FadeIn key={pt.title} delay={i * 80}>
                <div className="bg-white border border-border rounded-2xl p-6 md:p-7 flex flex-col sm:flex-row gap-5">
                  <span className="text-[13px] font-bold text-primary/60 tracking-[0.1em] flex-shrink-0 sm:pt-1 sm:w-12">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="text-[18px] md:text-[20px] font-semibold text-ink-900 tracking-[-0.025em] mb-2.5">
                      {pt.title}
                    </h3>
                    <p className="text-[15px] text-ink-700 leading-[1.8] tracking-[-0.01em]">{pt.desc}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>

        </div>
      </section>

      {/* ── 이 상품의 자리 ── */}
      <section className="bg-surface pt-14 md:pt-20 px-5 md:px-6">
        <div className="max-w-container mx-auto">
          <FadeIn>
            <div className="bg-ink rounded-2xl p-7 md:p-10">
              <p className="text-[12px] font-bold text-primary tracking-[0.1em] mb-4">
                {p.edge.label.toUpperCase()}
              </p>
              <h2 className="text-[22px] md:text-[30px] font-bold text-white tracking-[-0.03em] leading-[1.35] mb-5 text-balance max-w-[680px]">
                {p.edge.title}
              </h2>
              <p className="text-[15px] md:text-[16px] text-white/55 leading-[1.85] tracking-[-0.01em] max-w-[620px]">
                {p.edge.desc}
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── 장점과 단점 ── */}
      <section className="bg-surface py-14 md:py-20 px-5 md:px-6">
        <div className="max-w-container mx-auto">
          <FadeIn>
            <p className="text-[13px] font-bold text-primary uppercase mb-3">PROS &amp; CONS</p>
            <h2 className="text-[24px] lg:text-[32px] font-bold text-ink-900 tracking-[-0.025em] mb-3">
              좋은 점과 아쉬운 점
            </h2>
            <p className="text-[15px] text-ink-700 leading-[1.75] tracking-[-0.01em] mb-8 max-w-[540px]">
              단점을 빼고 말씀드리면 나중에 더 큰 문제가 됩니다. 양쪽 다 보시고 정하세요.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FadeIn>
              <div className="h-full bg-white border border-border rounded-2xl p-6 md:p-7">
                <p className="flex items-center gap-2 text-[15px] font-bold text-ink-900 tracking-[-0.02em] mb-5">
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary/10 text-primary text-[13px]">
                    +
                  </span>
                  이런 점이 좋습니다
                </p>
                <ul className="space-y-3.5">
                  {p.pros.map((t) => (
                    <li key={t} className="flex gap-2.5 text-[14.5px] text-ink-700 leading-[1.75] tracking-[-0.01em]">
                      <span className="text-primary font-bold flex-shrink-0 select-none">✓</span>
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>

            <FadeIn delay={80}>
              <div className="h-full bg-ink rounded-2xl p-6 md:p-7">
                <p className="flex items-center gap-2 text-[15px] font-bold text-white tracking-[-0.02em] mb-5">
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white/10 text-white/70 text-[13px]">
                    −
                  </span>
                  이런 점은 감수하셔야 합니다
                </p>
                <ul className="space-y-3.5">
                  {p.cons.map((t) => (
                    <li key={t} className="flex gap-2.5 text-[14.5px] text-white/60 leading-[1.75] tracking-[-0.01em]">
                      <span className="text-white/30 flex-shrink-0 select-none">·</span>
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── 다른 선택지와 비교 ── */}
      <section className="bg-surface-alt py-14 md:py-20 px-5 md:px-6">
        <div className="max-w-container mx-auto">
          <FadeIn>
            <p className="text-[13px] font-bold text-primary uppercase mb-3">COMPARE</p>
            <h2 className="text-[24px] lg:text-[32px] font-bold text-ink-900 tracking-[-0.025em] mb-3">
              다른 방법과 뭐가 다른가
            </h2>
            <p className="text-[15px] text-ink-700 leading-[1.75] tracking-[-0.01em] mb-8 max-w-[560px]">
              이 상품만 보시면 판단이 안 됩니다. 비슷한 선택지와 나란히 놓고 보셔야 합니다.
              저쪽이 나은 경우도 그대로 적었습니다.
            </p>
          </FadeIn>

          <div className="space-y-4">
            {p.compare.map((c, i) => (
              <FadeIn key={c.with} delay={i * 80}>
                <CompareTable block={c} name={p.short} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── 세금 ── */}
      <section className="bg-surface py-14 md:py-20 px-5 md:px-6">
        <div className="max-w-container mx-auto">
          <FadeIn>
            <p className="text-[13px] font-bold text-primary uppercase mb-3">TAX</p>
            <h2 className="text-[24px] lg:text-[32px] font-bold text-ink-900 tracking-[-0.025em] mb-8">
              세금은 이렇게 걸립니다
            </h2>
          </FadeIn>

          <div className="space-y-3">
            {p.tax.map((t, i) => (
              <FadeIn key={t.title} delay={i * 70}>
                <div className="bg-white border border-border rounded-2xl p-6 md:p-7">
                  <h3 className="text-[17px] md:text-[18px] font-semibold text-ink-900 tracking-[-0.025em] mb-2.5">
                    {t.title}
                  </h3>
                  <p className="text-[14.5px] text-ink-700 leading-[1.8] tracking-[-0.01em]">{t.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={240}>
            <p className="text-[12.5px] text-ink-500 leading-[1.75] tracking-[-0.01em] mt-5">
              세법은 개정될 수 있고, 실제 세 부담은 개인의 소득·자산 구성·가족 관계에 따라
              달라집니다. 위 내용은 일반적인 설명이며 구체적인 판단은 세무사 등 전문가의 확인이
              필요합니다.
            </p>
          </FadeIn>

          {/* 유의사항 — 장점과 같은 흐름 안에 둔다 */}
          <FadeIn delay={300}>
            <div className="mt-8">
              <RiskNotice items={p.risks} />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── 예상 연금액 ── */}
      {HAS_PLAN_TABLE.has(p.slug) && (
        <section className="bg-surface-alt py-14 md:py-20 px-5 md:px-6">
          <div className="max-w-container mx-auto">
            <FadeIn>
              <p className="text-[13px] font-bold text-primary uppercase mb-3">EXAMPLE</p>
              <h2 className="text-[24px] lg:text-[32px] font-bold text-ink-900 tracking-[-0.025em] mb-3">
                얼마 넣으면 얼마 나오나
              </h2>
              <p className="text-[15px] text-ink-700 leading-[1.75] tracking-[-0.01em] mb-8 max-w-[540px]">
                나이와 납입 기간에 따라 달라집니다. 아래는 예시이고, 정확한 금액은 가입설계서로
                확인하셔야 합니다.
              </p>
            </FadeIn>
            <FadeIn delay={100}>
              <div className="max-w-[720px]">
                <SamplePlanTable />
              </div>
            </FadeIn>
          </div>
        </section>
      )}

      {/* ── 다른 상품 ── */}
      <section className="bg-surface py-14 md:py-20 px-5 md:px-6">
        <div className="max-w-container mx-auto">
          <FadeIn>
            <h2 className="text-[22px] lg:text-[28px] font-bold text-ink-900 tracking-[-0.025em] mb-7">
              함께 보시는 상품
            </h2>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {others.map((o, i) => (
              <FadeIn key={o.slug} delay={i * 70}>
                <Link
                  href={`/products/${o.slug}`}
                  className="group block h-full bg-white border border-border rounded-2xl p-5 shadow-card hover:-translate-y-1 hover:border-primary/30 transition-all duration-200"
                >
                  <span className="text-[11.5px] font-bold text-primary bg-primary-tint px-2.5 py-0.5 rounded-full">
                    {o.group}
                  </span>
                  <h3 className="text-[16px] font-semibold text-ink-900 tracking-[-0.02em] mt-3 mb-2 group-hover:text-primary transition-colors">
                    {o.short}
                  </h3>
                  <p className="text-[13.5px] text-ink-700 leading-[1.7] tracking-[-0.01em] line-clamp-3">
                    {o.tagline}
                  </p>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <FAQ />

      <ContactProcess variant="full" productSlug={p.slug} />

      {/* ── 하단 CTA ── */}
      <section
        className="py-18 pb-36 md:py-24 md:pb-28 px-5 md:px-6"
        style={{ background: 'radial-gradient(ellipse 70% 60% at 50% 110%, rgba(194,65,12,0.25) 0%, #130D09 65%)' }}
      >
        <FadeIn>
          <div className="max-w-[680px] mx-auto text-center">
            <h2 className="text-[26px] md:text-[38px] font-bold text-white tracking-[-0.03em] mb-5 text-balance leading-[1.25]">
              맞는지부터 확인해 보세요
            </h2>
            <p className="text-[16px] text-white/50 mb-9 leading-[1.7] tracking-[-0.01em]">
              {AGENT.name} 설계사가 직접 연락드립니다.
              <br />
              가입을 권하지 않습니다. 비교해 보시고 정하세요.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href={`/consult?product=${p.slug}`}
                className="inline-flex items-center justify-center bg-primary text-white px-8 h-[56px] rounded-[10px] font-semibold text-[17px] hover:bg-primary-hover transition-all hover:-translate-y-0.5"
              >
                무료 상담 신청하기
              </Link>
              <a
                href="https://pf.kakao.com/_jYxaPX/chat"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-[#FAE100] text-[#3A1D1D] px-8 h-[56px] rounded-[10px] font-bold text-[17px] hover:brightness-95 transition-all hover:-translate-y-0.5"
              >
                카카오톡으로 문의하기
              </a>
            </div>
          </div>
        </FadeIn>
      </section>
    </>
  )
}
