import type { Metadata } from 'next'
import Link from 'next/link'
import { getAllPosts } from '@/lib/blog'
import { FadeIn } from '@/components/ui/fade-in'
import { AGENT } from '@/lib/site-config'

export const metadata: Metadata = {
  title: { absolute: '인슈픽 | 내 보험을 숫자로 진단하는 곳' },
  description: '2010년의 1억과 지금의 1억은 다릅니다. 내 사망보장의 진짜 가치, 30초면 확인됩니다.',
}

const SERVICES = [
  {
    icon: '🔍',
    badge: '무료',
    badgeClass: 'bg-orange-light text-orange-brand',
    title: '사망보장 진단',
    desc: '가입 연도와 보험금만 입력하면 현재 실질가치를 30초 안에 바로 확인합니다.',
    href: '/jindan',
  },
  {
    icon: '🐾',
    badge: '신청 가능',
    badgeClass: 'bg-blue-50 text-blue-600',
    title: '펫보험 상담',
    desc: '아프고 나면 가입이 어렵습니다. 건강할 때 우리 아이에게 맞는 상품을 찾아드립니다.',
    href: '/pet',
  },
  {
    icon: '📋',
    badge: '1:1 상담',
    badgeClass: 'bg-surface text-ink-2',
    title: '보험 분석 상담',
    desc: '지금 가입된 보험 구조를 분석하고 카테고리별 선택지를 함께 살펴봅니다.',
    href: '/about',
  },
]

const STEPS = [
  { num: '01', title: '30초 진단', desc: '가입 연도와 보험금만 입력하면 현재 실질가치를 바로 확인할 수 있습니다.' },
  { num: '02', title: '현재 보험 분석', desc: '지금 가입된 보험이 어떤 구조인지, 어떤 보장이 있는지 함께 살펴봅니다.' },
  { num: '03', title: '카테고리별 비교', desc: '같은 목적의 보장을 어떤 방식으로 준비할 수 있는지 선택지를 설명합니다.' },
  { num: '04', title: '선택은 고객이', desc: '어떤 상품도 강요하지 않습니다. 정보를 드리고, 결정은 고객님이 합니다.' },
]

export default function HomePage() {
  const posts = getAllPosts().slice(0, 3)

  return (
    <>
      {/* ── 히어로 ── */}
      <section className="bg-white pt-20 pb-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-16">

            {/* 텍스트 */}
            <div className="flex-1 text-center lg:text-left">
              <FadeIn>
                <span className="inline-block bg-orange-light text-orange-brand text-[13px] font-bold px-3 py-1 rounded-full mb-6 tracking-wide">
                  보장가치 무료 진단
                </span>
                <h1 className="text-[32px] sm:text-[42px] lg:text-[48px] font-extrabold text-ink leading-tight mb-5 text-balance">
                  2010년의 1억과<br />
                  지금의 1억은 다릅니다
                </h1>
                <p className="text-[17px] text-ink-2 leading-relaxed mb-10 max-w-md mx-auto lg:mx-0">
                  내 사망보장의 진짜 가치, 30초면 확인됩니다
                </p>
                <Link
                  href="/jindan"
                  className="inline-block bg-orange-brand text-white px-10 py-4 rounded-2xl font-bold text-[18px] shadow-cta hover:bg-orange-hover hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200"
                >
                  무료로 진단하기
                </Link>
              </FadeIn>
            </div>

            {/* 진단 결과 미리보기 카드 (데스크탑) */}
            <div className="hidden lg:block flex-shrink-0 w-[280px]">
              <FadeIn delay={200}>
                <div className="bg-white border border-border rounded-3xl p-6 shadow-card">
                  <p className="text-[11px] font-bold text-ink-2/60 mb-5 tracking-widest uppercase">진단 결과 예시</p>
                  <div className="space-y-3 mb-4">
                    <div className="flex justify-between items-center text-[14px]">
                      <span className="text-ink-2">가입 연도</span>
                      <span className="font-bold text-ink">2010년</span>
                    </div>
                    <div className="flex justify-between items-center text-[14px]">
                      <span className="text-ink-2">계약 보험금</span>
                      <span className="font-bold text-ink">1억원</span>
                    </div>
                  </div>
                  <div className="h-px bg-border mb-4" />
                  <div className="bg-surface rounded-2xl p-4 mb-3">
                    <p className="text-[12px] text-ink-2 mb-1">현재 실질가치</p>
                    <p className="text-[30px] font-extrabold text-orange-brand leading-none">6,840<span className="text-[18px] ml-1">만원</span></p>
                    <p className="text-[11px] text-ink-2 mt-1.5">소비자물가지수 기준</p>
                  </div>
                  <div className="bg-orange-light rounded-xl px-3 py-2.5">
                    <p className="text-[13px] text-orange-brand font-semibold">⚠ 보장이 3,160만원 부족합니다</p>
                  </div>
                </div>
              </FadeIn>
            </div>

          </div>
        </div>
      </section>

      <div className="h-px bg-border" />

      {/* ── 주요 서비스 ── */}
      <section className="bg-surface py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <p className="text-[13px] font-bold tracking-widest text-orange-brand uppercase mb-3">SERVICES</p>
            <h2 className="text-[26px] sm:text-[32px] font-extrabold text-ink mb-10">어떤 도움이 필요하세요?</h2>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {SERVICES.map((s, i) => (
              <FadeIn key={s.href} delay={i * 80}>
                <Link
                  href={s.href}
                  className="group block bg-white border border-border rounded-3xl p-6 hover:border-orange-brand/40 hover:shadow-card-hover hover:-translate-y-1 transition-all duration-200"
                >
                  <div className="flex items-start justify-between mb-5">
                    <span className={`text-[12px] font-bold px-2.5 py-0.5 rounded-full ${s.badgeClass}`}>
                      {s.badge}
                    </span>
                    <svg
                      className="w-5 h-5 text-ink-2/20 group-hover:text-orange-brand group-hover:translate-x-0.5 transition-all duration-200"
                      viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                    >
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </div>
                  <div className="text-2xl mb-3">{s.icon}</div>
                  <h3 className="text-[17px] font-extrabold text-ink mb-2 group-hover:text-orange-brand transition-colors">
                    {s.title}
                  </h3>
                  <p className="text-[14px] text-ink-2 leading-relaxed">{s.desc}</p>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <div className="h-px bg-border" />

      {/* ── 상담 프로세스 ── */}
      <section className="py-20 bg-white px-6">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <p className="text-[13px] font-bold tracking-widest text-orange-brand uppercase mb-3">HOW IT WORKS</p>
            <h2 className="text-[26px] sm:text-[34px] font-extrabold text-ink mb-10">상담 프로세스 4단계</h2>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {STEPS.map((s, i) => (
              <FadeIn key={s.num} delay={i * 80}>
                <div className="border border-border rounded-3xl p-6 hover:border-orange-brand/30 hover:bg-orange-light/20 transition-all duration-200">
                  <span className="text-[13px] font-bold text-orange-brand/70 block mb-3">{s.num}</span>
                  <h3 className="text-[17px] font-extrabold text-ink mb-2">{s.title}</h3>
                  <p className="text-[14px] text-ink-2 leading-relaxed">{s.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>

          {/* 설계사 프로필 */}
          <FadeIn delay={320}>
            <div className="mt-6 bg-white border border-border rounded-3xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5">
              <div className="w-14 h-14 rounded-full bg-surface border border-border flex items-center justify-center flex-shrink-0">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#64748B" strokeWidth="1.5">
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
                </svg>
              </div>
              <div className="flex-1">
                <p className="font-extrabold text-ink text-[16px]">{AGENT.name}</p>
                <p className="text-[13px] text-ink-2 mt-0.5">{AGENT.certLine}</p>
                <p className="text-[14px] text-ink-2 mt-3 leading-relaxed">
                  특정 보험사에 소속되지 않아, 특정 상품을 권할 이유가 없습니다.
                </p>
              </div>
              <Link
                href="/about"
                className="flex-shrink-0 text-[14px] font-semibold text-orange-brand hover:text-orange-hover transition-colors"
              >
                소개 보기 →
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      <div className="h-px bg-border" />

      {/* ── 최신 블로그 글 ── */}
      {posts.length > 0 && (
        <section className="py-20 bg-surface px-6">
          <div className="max-w-5xl mx-auto">
            <FadeIn>
              <div className="flex items-end justify-between mb-10">
                <div>
                  <p className="text-[13px] font-bold tracking-widest text-orange-brand uppercase mb-2">BLOG</p>
                  <h2 className="text-[26px] font-extrabold text-ink">보험 이야기</h2>
                </div>
                <Link href="/blog" className="text-[14px] text-ink-2 hover:text-ink transition-colors font-semibold">
                  전체 보기 →
                </Link>
              </div>
            </FadeIn>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {posts.map((post, i) => (
                <FadeIn key={post.slug} delay={i * 80}>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group block bg-white rounded-3xl p-6 hover:shadow-card-hover hover:-translate-y-1 transition-all duration-200 border border-border/60"
                  >
                    <span className="text-[12px] font-bold text-orange-brand bg-orange-light px-2.5 py-0.5 rounded-full">
                      {post.category}
                    </span>
                    <h3 className="text-[15px] font-bold text-ink mt-3 mb-2 leading-snug group-hover:text-orange-brand transition-colors line-clamp-2 text-balance">
                      {post.title}
                    </h3>
                    <p className="text-[13px] text-ink-2 line-clamp-2 leading-relaxed">{post.description}</p>
                    <p className="text-[12px] text-ink-2/50 mt-4">{post.date}</p>
                  </Link>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── 하단 CTA ── */}
      <section className="bg-ink py-20 px-6">
        <FadeIn>
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-[13px] font-bold tracking-widest text-orange-brand uppercase mb-4">무료 상담</p>
            <h2 className="text-[28px] sm:text-[36px] font-extrabold text-white mb-5 text-balance leading-tight">
              내 보험, 지금 제대로 알고 계신가요?
            </h2>
            <p className="text-[16px] text-white/60 mb-10 leading-relaxed">
              30초 진단으로 시작해보세요. 가입 강요 없이, 정보만 드립니다.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/jindan"
                className="bg-orange-brand text-white px-8 py-4 rounded-2xl font-bold text-[17px] hover:bg-orange-hover transition-all hover:-translate-y-0.5 shadow-cta"
              >
                무료 진단 시작하기
              </Link>
              <a
                href="https://pf.kakao.com/_jYxaPX/chat"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#FAE100] text-[#3A1D1D] px-8 py-4 rounded-2xl font-bold text-[17px] hover:brightness-95 transition-all hover:-translate-y-0.5"
              >
                카카오톡 상담
              </a>
            </div>
          </div>
        </FadeIn>
      </section>
    </>
  )
}
