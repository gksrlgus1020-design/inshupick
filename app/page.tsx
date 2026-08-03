import type { Metadata } from 'next'
import Link from 'next/link'
import { getAllPosts } from '@/lib/blog'
import { FadeIn } from '@/components/ui/fade-in'
import { AGENT } from '@/lib/site-config'

export const metadata: Metadata = {
  title: { absolute: '인슈픽 | 강아지·고양이 펫보험 무료 상담' },
  description: '강아지·고양이 펫보험, 건강할 때만 준비할 수 있습니다. 우리 아이에게 맞는 상품을 무료로 상담받아 보세요.',
}

const REASONS = [
  {
    icon: '🏥',
    title: '치료비가 생각보다 큽니다',
    desc: '중증 질환이나 수술이 필요한 경우 단기간에 수백만 원의 치료비가 발생할 수 있습니다.',
  },
  {
    icon: '⏰',
    title: '건강할 때만 가입할 수 있습니다',
    desc: '병력이 생기거나 나이가 들면 가입이 거절되거나 보험료가 크게 올라갑니다.',
  },
  {
    icon: '📊',
    title: '국내 가입률은 아직 3.2%',
    desc: '대부분의 반려동물이 보험 없이 치료받고 있습니다. 준비한 보호자와 그렇지 않은 보호자의 차이가 큽니다.',
  },
]

const PROCESS = [
  { num: '01', title: '상담 신청', desc: '반려동물 종류, 나이, 병력 여부와 연락처만 입력하세요.' },
  { num: '02', title: '1:1 맞춤 안내', desc: '설계사가 직접 연락해 우리 아이에게 맞는 상품을 안내합니다.' },
  { num: '03', title: '상품 비교 설명', desc: '여러 보험사 상품을 비교해 객관적으로 설명드립니다.' },
  { num: '04', title: '가입 여부는 고객 결정', desc: '강요 없이, 정보만 드립니다. 선택은 항상 보호자님이 합니다.' },
]

export default function HomePage() {
  const posts = getAllPosts().slice(0, 3)

  return (
    <>
      {/* ── 히어로 (다크 네이비) ── */}
      <section className="bg-ink pt-20 pb-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-16">

            <div className="flex-1 text-center lg:text-left">
              <FadeIn>
                <span className="inline-flex items-center gap-1.5 bg-white/10 border border-white/20 text-white/80 text-[13px] font-bold px-4 py-1.5 rounded-full mb-6">
                  <span className="w-2 h-2 rounded-full bg-orange-brand inline-block" />
                  🐾 강아지 · 고양이 펫보험
                </span>
                <h1 className="text-[32px] sm:text-[42px] lg:text-[50px] font-extrabold text-white leading-tight mb-5 text-balance">
                  우리 아이 치료비,<br />
                  준비하셨나요?
                </h1>
                <p className="text-[17px] text-white/60 leading-relaxed mb-2 max-w-md mx-auto lg:mx-0">
                  반려동물 100마리 중 97마리는 보험이 없습니다.<br />
                  아프고 나면 가입이 어렵습니다.
                </p>
                <p className="text-[13px] text-white/35 mb-10 max-w-md mx-auto lg:mx-0">
                  국내 펫보험 가입률 3.2% (보험연구원, 2025년 말 기준)
                </p>
                <Link
                  href="/pet"
                  className="inline-block bg-orange-brand text-white px-10 py-4 rounded-full font-bold text-[18px] shadow-cta hover:bg-orange-hover hover:-translate-y-0.5 transition-all duration-200"
                >
                  무료 상담 신청하기
                </Link>
              </FadeIn>
            </div>

            {/* 통계 카드 */}
            <div className="hidden lg:block flex-shrink-0 w-[280px]">
              <FadeIn delay={200}>
                <div className="bg-white/8 border border-white/15 rounded-3xl p-6 backdrop-blur-sm" style={{ background: 'rgba(255,255,255,0.07)' }}>
                  <p className="text-[11px] font-bold text-white/40 tracking-widest uppercase mb-5">펫보험 현황</p>
                  <div className="space-y-4">
                    <div className="bg-white/10 rounded-2xl p-4">
                      <p className="text-[12px] text-white/50 mb-1">국내 펫보험 가입률</p>
                      <p className="text-[34px] font-extrabold text-orange-brand leading-none">3.2<span className="text-[18px]">%</span></p>
                      <p className="text-[11px] text-white/30 mt-1">보험연구원, 2025년 말 기준</p>
                    </div>
                    <div className="bg-white/10 rounded-2xl p-4">
                      <p className="text-[12px] text-white/50 mb-1">원수보험료 전년 대비 성장</p>
                      <p className="text-[34px] font-extrabold text-orange-brand leading-none">+61<span className="text-[18px]">%</span></p>
                      <p className="text-[11px] text-white/30 mt-1">보험연구원, 2025년</p>
                    </div>
                    <div className="bg-orange-brand/20 border border-orange-brand/30 rounded-xl px-3 py-2.5">
                      <p className="text-[13px] text-orange-brand font-semibold">지금이 준비할 타이밍입니다</p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            </div>

          </div>
        </div>
      </section>

      {/* ── 왜 펫보험인가 ── */}
      <section className="bg-surface py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <p className="text-[13px] font-bold tracking-widest text-orange-brand uppercase mb-3">WHY NOW</p>
            <h2 className="text-[26px] sm:text-[32px] font-extrabold text-ink mb-10">지금 준비해야 하는 이유</h2>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {REASONS.map((r, i) => (
              <FadeIn key={r.title} delay={i * 80}>
                <div className="bg-white border border-border rounded-3xl p-6 hover:border-orange-brand/40 hover:shadow-card transition-all duration-200">
                  <div className="text-2xl mb-4">{r.icon}</div>
                  <h3 className="text-[16px] font-extrabold text-ink mb-2">{r.title}</h3>
                  <p className="text-[14px] text-ink-2 leading-relaxed">{r.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── 상담 프로세스 (다크 네이비) ── */}
      <section className="py-20 bg-ink px-6">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <p className="text-[13px] font-bold tracking-widest text-orange-brand uppercase mb-3">HOW IT WORKS</p>
            <h2 className="text-[26px] sm:text-[34px] font-extrabold text-white mb-10">상담 프로세스</h2>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {PROCESS.map((s, i) => (
              <FadeIn key={s.num} delay={i * 80}>
                <div className="border border-white/15 rounded-3xl p-6 hover:border-orange-brand/40 hover:bg-white/5 transition-all duration-200">
                  <span className="text-[13px] font-bold text-orange-brand block mb-3">{s.num}</span>
                  <h3 className="text-[17px] font-extrabold text-white mb-2">{s.title}</h3>
                  <p className="text-[14px] text-white/55 leading-relaxed">{s.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>

          {/* 설계사 프로필 */}
          <FadeIn delay={320}>
            <div className="mt-6 bg-white/8 border border-white/15 rounded-3xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5" style={{ background: 'rgba(255,255,255,0.06)' }}>
              <div className="w-14 h-14 rounded-full bg-white/10 border border-white/20 flex items-center justify-center flex-shrink-0">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5">
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
                </svg>
              </div>
              <div className="flex-1">
                <p className="font-extrabold text-white text-[16px]">{AGENT.name}</p>
                <p className="text-[13px] text-white/50 mt-0.5">{AGENT.certLine}</p>
                <p className="text-[14px] text-white/50 mt-3 leading-relaxed">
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

      {/* ── 블로그 ── */}
      {posts.length > 0 && (
        <section className="py-20 bg-surface px-6">
          <div className="max-w-5xl mx-auto">
            <FadeIn>
              <div className="flex items-end justify-between mb-10">
                <div>
                  <p className="text-[13px] font-bold tracking-widest text-orange-brand uppercase mb-2">BLOG</p>
                  <h2 className="text-[26px] font-extrabold text-ink">펫보험 이야기</h2>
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
                    className="group block bg-white rounded-3xl p-6 hover:shadow-card-hover hover:-translate-y-1 transition-all duration-200 border border-border"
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

      {/* ── 하단 CTA (다크 네이비) ── */}
      <section className="bg-ink py-20 px-6">
        <FadeIn>
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-2xl mb-5">🐾</p>
            <h2 className="text-[28px] sm:text-[36px] font-extrabold text-white mb-5 text-balance leading-tight">
              우리 아이, 건강할 때<br />준비하세요
            </h2>
            <p className="text-[16px] text-white/55 mb-10 leading-relaxed">
              아프고 나면 가입이 어렵습니다.<br />
              지금 무료로 상담받아 보세요.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/pet"
                className="bg-orange-brand text-white px-8 py-4 rounded-full font-bold text-[17px] hover:bg-orange-hover transition-all hover:-translate-y-0.5 shadow-cta"
              >
                무료 상담 신청하기
              </Link>
              <a
                href="https://pf.kakao.com/_jYxaPX/chat"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#FAE100] text-[#3A1D1D] px-8 py-4 rounded-full font-bold text-[17px] hover:brightness-95 transition-all hover:-translate-y-0.5"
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
