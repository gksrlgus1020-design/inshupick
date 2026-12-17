import type { Metadata } from 'next'
import Link from 'next/link'
import { Coins, Landmark, Clock, ArrowRight } from 'lucide-react'
import { getAllPosts } from '@/lib/blog'
import { FadeIn } from '@/components/ui/fade-in'
import RiskNotice from '@/components/RiskNotice'
import ContactProcess from '@/components/ContactProcess'
import ComplianceBadge from '@/components/ComplianceBadge'
import HeroOffer from '@/components/HeroOffer'
import SamplePreview from '@/components/SamplePreview'
import FAQ from '@/components/FAQ'
import { heroOfferReady } from '@/lib/hero-offer'
import { AGENT } from '@/lib/site-config'
import { PRODUCT_GROUPS, COMMON_RISKS, productsByGroup } from '@/lib/products'

export const metadata: Metadata = {
  title: { absolute: '인슈픽 | 연금·상속 보험 무료 상담' },
  alternates: { canonical: '/' },
  description:
    '비과세 연금보험과 상속 종신보험. 특정 보험사에 소속되지 않은 설계사가 비교해서 설명드립니다.',
}

const REASONS = [
  {
    Icon: Coins,
    title: '모아둔 돈이 줄어들고 있습니다',
    desc: '물가가 오르면 통장에 그대로 둔 돈의 가치는 해마다 조금씩 깎입니다. 오래 둘 돈일수록 어디에 두느냐가 달라집니다.',
  },
  {
    Icon: Landmark,
    title: '남길 때 현금이 필요합니다',
    desc: '상속세는 원칙적으로 현금으로 냅니다. 자산이 부동산에 묶여 있으면 급하게 처분해야 하는 상황이 생깁니다.',
  },
  {
    Icon: Clock,
    title: '준비는 건강할 때만 가능합니다',
    desc: '보험은 나이와 건강 상태에 따라 보험료가 달라지고, 때로는 가입 자체가 어려워집니다.',
  },
]

export default function HomePage() {
  const posts = getAllPosts().slice(0, 3)

  return (
    <>
      {/* ──────────────────────────────────────────────────────────────
          히어로.

          최저보증 수치(기간·기준일)가 다 채워지면 HeroOffer 가 나가고,
          하나라도 비어 있으면 아래 기존 히어로가 그대로 나갑니다.
          7% 만 띄우고 조건을 빼는 상태가 생기지 않게 하려는 장치입니다.
          → lib/hero-offer.ts
         ────────────────────────────────────────────────────────────── */}
      {heroOfferReady() ? <HeroOffer /> : (
      <section
        className="pt-24 pb-20 md:pt-28 md:pb-24 px-5 md:px-6"
        style={{ background: 'radial-gradient(ellipse 80% 55% at 50% -5%, rgba(194,65,12,0.30) 0%, #130D09 65%)' }}
      >
        <div className="max-w-container mx-auto">
          <FadeIn>
            <div className="max-w-[720px]">
              <span className="inline-flex items-center gap-2 bg-white/10 border border-white/15 text-white/70 text-[13px] font-semibold px-4 py-2 rounded-full mb-8">
                <Coins className="w-3.5 h-3.5 text-primary" />
                연금 · 상속
              </span>

              <h1 className="text-[34px] md:text-[52px] font-bold text-white leading-[1.18] tracking-[-0.04em] mb-6 text-balance">
                좋은 상품인지보다
                <br />
                <span className="text-primary">나한테 맞는지</span>가 먼저입니다
              </h1>

              <p className="text-[16px] md:text-[18px] text-white/55 leading-[1.75] tracking-[-0.015em] mb-10 max-w-[560px]">
                은퇴 후 내가 쓸 돈과, 가족에게 남길 돈.
                <br />
                목적이 다르면 맞는 준비도 다릅니다. 먼저 목적부터 정리해 드립니다.
              </p>

              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  id="hero-cta"
                  href="/consult"
                  className="inline-flex items-center justify-center gap-2 bg-primary text-white px-9 h-[56px] rounded-[10px] font-semibold text-[17px] hover:bg-primary-hover hover:-translate-y-0.5 transition-all duration-200"
                >
                  무료 상담 신청
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="#products"
                  className="inline-flex items-center justify-center bg-white/[0.08] border border-white/15 text-white px-8 h-[56px] rounded-[10px] font-semibold text-[17px] hover:bg-white/[0.14] transition-all"
                >
                  취급 상품 보기
                </Link>
              </div>

              {/* 심의필 뱃지 — 지우거나 옮기지 마세요 */}
              <div className="mt-6">
                <ComplianceBadge />
              </div>
            </div>
          </FadeIn>

          {/* 신뢰 바 */}
          <FadeIn delay={250}>
            <div className="mt-14 pt-10 border-t border-white/10 flex flex-col md:flex-row items-center gap-8 md:gap-10">
              <div className="flex-shrink-0">
                <img src="/cic-mark.png" alt="우수인증설계사" className="h-[104px] w-auto" />
              </div>
              <div className="flex-1 text-center md:text-left">
                <p className="text-[17px] md:text-[19px] font-semibold text-white tracking-[-0.02em] leading-[1.6]">
                  특정 보험사에 소속되지 않았습니다.
                </p>
                <p className="text-[14.5px] text-white/45 leading-[1.75] tracking-[-0.01em] mt-2 max-w-[460px]">
                  그래서 특정 상품을 권할 이유가 없습니다. 여러 회사 상품을 나란히 놓고,
                  유의사항까지 같이 말씀드립니다.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
      )}

      {/* ── 취급 상품 ──
          히어로가 켜져 있으면 히어로 왼쪽 아래(HeroProducts)에서 보여 줍니다.
          두 곳에 같은 내용을 두지 않으려고 여기서는 히어로가 꺼졌을 때만 그립니다. */}
      {!heroOfferReady() && (
        <section id="products" className="bg-surface py-16 md:py-24 px-5 md:px-6 scroll-mt-20">
          <div className="max-w-container mx-auto">
            <FadeIn>
              <p className="text-[13px] font-bold text-primary uppercase mb-3">PRODUCTS</p>
              <h2 className="text-[26px] lg:text-[36px] font-bold text-ink-900 tracking-[-0.025em] mb-3">
                목적에 따라 나눠 봤습니다
              </h2>
              <p className="text-[15px] text-ink-700 leading-[1.75] tracking-[-0.01em] mb-10 max-w-[520px]">
                같은 보험이라도 무엇을 준비하려는지에 따라 맞는 상품이 달라집니다.
              </p>
            </FadeIn>

            <div className="space-y-10">
              {PRODUCT_GROUPS.map((g, gi) => {
                const items = productsByGroup(g.group)
                return (
                  <FadeIn key={g.group} delay={gi * 80}>
                    <div>
                      <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-4 mb-4">
                        <h3 className="text-[19px] font-bold text-ink-900 tracking-[-0.025em]">{g.group}</h3>
                        <p className="text-[13.5px] text-ink-500 tracking-[-0.01em]">{g.desc}</p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {items.map((p) => (
                          <Link
                            key={p.slug}
                            href={`/products/${p.slug}`}
                            className="group block bg-white border border-border rounded-2xl p-6 shadow-card hover:-translate-y-1 hover:border-primary/30 transition-all duration-200"
                          >
                            <div className="flex items-start justify-between gap-4">
                              <h4 className="text-[18px] font-semibold text-ink-900 tracking-[-0.025em] group-hover:text-primary transition-colors">
                                {p.name}
                              </h4>
                              <ArrowRight className="w-4 h-4 text-ink-400 group-hover:text-primary group-hover:translate-x-0.5 transition-all flex-shrink-0 mt-1" />
                            </div>
                            <p className="text-[14.5px] text-ink-700 leading-[1.75] tracking-[-0.01em] mt-2.5">
                              {p.tagline}
                            </p>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </FadeIn>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* ── 왜 지금인가 ── */}
      <section className="bg-surface-alt py-16 md:py-24 px-5 md:px-6">
        <div className="max-w-container mx-auto">
          <FadeIn>
            <p className="text-[13px] font-bold text-primary uppercase mb-3">WHY NOW</p>
            <h2 className="text-[26px] lg:text-[36px] font-bold text-ink-900 tracking-[-0.025em] mb-10">
              미루면 선택지가 줄어듭니다
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {REASONS.map((r, i) => (
              <FadeIn key={r.title} delay={i * 80}>
                <div className="h-full bg-white border border-border rounded-2xl p-6 md:p-7 shadow-card hover:border-primary/30 transition-colors">
                  <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-primary/10 mb-5">
                    <r.Icon className="w-5 h-5 text-primary" />
                  </span>
                  <h3 className="text-[18px] font-semibold text-ink-900 tracking-[-0.025em] mb-3">{r.title}</h3>
                  <p className="text-[14.5px] text-ink-700 leading-[1.8] tracking-[-0.01em]">{r.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────────────────
          설계사 소개 · 공통 유의사항.

          4단계 '상담 프로세스' 카드는 여기서 뺐습니다.
          ContactProcess 3단계와 내용이 겹쳐서 같은 페이지에 두 번 나왔습니다.
          (/consult 에는 4단계가 그대로 있습니다)
         ────────────────────────────────────────────────────────────── */}
      <section className="py-16 md:py-24 bg-surface px-5 md:px-6">
        <div className="max-w-container mx-auto">
          {/* 설계사 프로필 */}
          <FadeIn delay={320}>
            <div className="mt-4 bg-white border border-border rounded-2xl p-6 md:p-8 flex flex-col sm:flex-row items-start sm:items-center gap-5 shadow-card">
              <div className="w-14 h-14 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                <span className="text-[18px] font-bold text-primary tracking-[-0.02em]">한</span>
              </div>
              <div className="flex-1">
                <p className="font-semibold text-ink-900 text-[16px] tracking-[-0.02em]">{AGENT.name}</p>
                <p className="text-[13px] text-ink-500 tracking-[-0.01em] mt-0.5">{AGENT.certLine}</p>
                <p className="text-[14px] text-ink-700 leading-[1.7] tracking-[-0.01em] mt-3">
                  특정 보험사에 소속되지 않아, 특정 상품을 권할 이유가 없습니다.
                </p>
              </div>
              <Link href="/about" className="flex-shrink-0 text-[14px] font-semibold text-primary hover:text-primary-hover transition-colors">
                소개 보기 →
              </Link>
            </div>
          </FadeIn>

          {/* 공통 유의사항 */}
          <FadeIn delay={400}>
            <div className="mt-4">
              <RiskNotice items={COMMON_RISKS} title="어떤 상품이든 공통으로 확인하셔야 합니다" />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── 블로그 ── */}
      {posts.length > 0 && (
        <section className="py-16 md:py-24 bg-surface-alt px-5 md:px-6">
          <div className="max-w-container mx-auto">
            <FadeIn>
              <div className="flex items-end justify-between mb-10">
                <div>
                  <p className="text-[13px] font-bold text-primary uppercase mb-2">BLOG</p>
                  <h2 className="text-[26px] lg:text-[36px] font-bold text-ink-900 tracking-[-0.025em]">
                    알아두면 좋은 이야기
                  </h2>
                </div>
                <Link href="/blog" className="text-[14px] text-ink-700 hover:text-ink-900 transition-colors font-semibold tracking-[-0.01em]">
                  전체 보기 →
                </Link>
              </div>
            </FadeIn>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {posts.map((post, i) => (
                <FadeIn key={post.slug} delay={i * 80}>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group block bg-white rounded-2xl p-6 shadow-card hover:-translate-y-1 transition-all duration-200 border border-border"
                  >
                    <span className="text-[12px] font-bold text-primary bg-primary-tint px-2.5 py-0.5 rounded-full">
                      {post.category}
                    </span>
                    <h3 className="text-[17px] font-semibold text-ink-900 tracking-[-0.02em] mt-3 mb-2 leading-snug group-hover:text-primary transition-colors line-clamp-2 text-balance">
                      {post.title}
                    </h3>
                    <p className="text-[14px] text-ink-700 tracking-[-0.01em] line-clamp-2 leading-[1.7]">{post.description}</p>
                    <p className="text-[12px] text-ink-500 tracking-[-0.01em] mt-4">{post.date}</p>
                  </Link>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>
      )}

      <FAQ />

      <SamplePreview />

      <ContactProcess variant="full" />

      {/* ── 하단 CTA ── */}
      <section
        className="py-20 pb-36 md:py-28 md:pb-28 px-5 md:px-6"
        style={{ background: 'radial-gradient(ellipse 70% 60% at 50% 110%, rgba(194,65,12,0.25) 0%, #130D09 65%)' }}
      >
        <FadeIn>
          <div className="max-w-[720px] mx-auto text-center">
            <h2 className="text-[28px] md:text-[42px] font-bold text-white tracking-[-0.03em] mb-5 text-balance leading-[1.2]">
              지금 상황부터
              <br />
              정리해 보시죠
            </h2>
            <p className="text-[16px] text-white/50 mb-10 leading-[1.7] tracking-[-0.01em]">
              가입을 권하려고 연락드리는 게 아닙니다.
              <br />
              안 맞으면 안 맞는다고 말씀드립니다.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/consult"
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
            <p className="text-[13px] text-white/30 tracking-[-0.01em] mt-5">
              무료 · 강요 없음 · 선택은 항상 고객이
            </p>
          </div>
        </FadeIn>
      </section>
    </>
  )
}
