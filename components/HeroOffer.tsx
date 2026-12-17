import Link from 'next/link'
import { Coins, FileSpreadsheet } from 'lucide-react'
import LeadForm from '@/components/LeadForm'
import ContactProcess from '@/components/ContactProcess'
import ComplianceBadge from '@/components/ComplianceBadge'
import CompareExample from '@/components/CompareExample'
import HeroProducts from '@/components/HeroProducts'
import { AGENT } from '@/lib/site-config'
import { HERO_OFFER, HERO_LINES, conditionLine, heroNotices } from '@/lib/hero-offer'
import RotatingHeadline from '@/components/RotatingHeadline'
import { SAMPLE_IMAGES } from '@/lib/sample-preview'
import { sampleImageExists } from '@/lib/sample-images.server'

/**
 * 최저보증 히어로.
 *
 * 수치가 다 채워졌을 때만 나갑니다 — app/page.tsx 의 heroOfferReady() 참고.
 * 7% 와 '연단리 + 기간', 하단 고지는 반드시 같은 화면 안에 있어야 합니다.
 * 고지를 접거나 글씨를 더 줄이지 마세요.
 *
 * 세로 순서
 *   모바일 — 제목 → 신청 카드 → 계산서 예시 (카드가 먼저 보여야 합니다)
 *   데스크톱 — 왼쪽에 제목·계산서 예시, 오른쪽에 신청 카드
 */
export default function HeroOffer() {
  const notices = heroNotices()
  const thumb = SAMPLE_IMAGES[0]
  const thumbReady = sampleImageExists(thumb.src)

  return (
    <section
      className="pt-24 pb-12 md:pt-28 md:pb-16 px-5 md:px-6"
      style={{
        background:
          'radial-gradient(ellipse 95% 60% at 50% -10%, rgba(194,65,12,0.20) 0%, #130D09 58%)',
      }}
    >
      <div className="max-w-container mx-auto">
        <div className="flex flex-col lg:grid lg:grid-cols-[minmax(0,1fr)_420px] lg:grid-rows-[auto_1fr] lg:items-start gap-8 lg:gap-12">
          {/* ── 제목 (모바일 1번) ── */}
          <div className="order-1 lg:col-start-1 lg:row-start-1">
            <span className="inline-flex items-center gap-2 bg-white/10 border border-white/15 text-white/70 text-[13px] font-semibold px-4 py-2 rounded-full mb-5">
              <Coins className="w-3.5 h-3.5 text-primary-light" />
              비과세 연금보험 · 최저보증
            </span>

            <h1 className="text-[30px] md:text-[42px] font-bold text-white leading-[1.2] tracking-[-0.04em] mb-3 text-balance">
              최저보증 연 <span className="text-primary-light">{HERO_OFFER.guaranteeRate}</span> 연금,
              <br />
              <RotatingHeadline lines={HERO_LINES} />
            </h1>

            {/* 조건 줄 — 제목에서 떼어놓지 마세요. 7% 만 남으면 과장이 됩니다. */}
            <p className="text-[13px] md:text-[13.5px] text-white/55 leading-[1.7] tracking-[-0.01em] mb-4">
              {conditionLine()}
            </p>

            <p className="text-[15.5px] md:text-[16.5px] text-white/60 leading-[1.75] tracking-[-0.015em] max-w-[520px]">
              나이와 월 납입액만 넣어 보세요. 65세부터 매달 얼마인지, 같은 조건으로 계산해
              비교요약서로 보내드립니다.
            </p>

            <p className="text-[13.5px] text-white/45 tracking-[-0.01em] mt-4">
              {AGENT.name} 설계사 · {AGENT.company}
            </p>

            {/* 우수인증설계사 마크 — 지우지 마세요. 인증번호는 lib/site-config.ts */}
            <div className="flex items-center gap-4 md:gap-5 mt-7 pt-7 border-t border-white/10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/cic-mark.png"
                alt="우수인증설계사 인증 마크"
                className="h-[86px] md:h-[96px] w-auto flex-shrink-0"
              />
              <div className="min-w-0">
                <p className="text-[14px] md:text-[15px] font-semibold text-white/85 leading-[1.5] tracking-[-0.015em]">
                  {AGENT.certLine}
                </p>
                <p className="text-[13.5px] text-white/45 leading-[1.7] tracking-[-0.01em] mt-1.5 max-w-[420px]">
                  특정 보험사에 소속되지 않았습니다. 여러 회사 상품을 나란히 놓고,
                  유의사항까지 같이 말씀드립니다.
                </p>
              </div>
            </div>
          </div>

          {/* ── 신청 카드 (모바일 2번) ── */}
          <div className="order-2 lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:sticky lg:top-24">
            {/* 카드 위 리본 — 무엇을 받는지 먼저 보여줍니다 */}
            <div className="relative flex items-center gap-3 bg-white/[0.07] border border-white/15 border-b-0 rounded-t-[22px] px-5 pt-4 pb-7 -mb-4">
              {thumbReady ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={thumb.src}
                  alt={thumb.alt}
                  className="w-10 h-[52px] object-cover object-top rounded-md border border-white/20 flex-shrink-0"
                />
              ) : (
                /* 예시 이미지가 아직 없을 때 — 비어 보이지 않게 아이콘 칩으로 */
                <span className="w-10 h-10 rounded-lg bg-primary/20 border border-primary/35 flex items-center justify-center flex-shrink-0">
                  <FileSpreadsheet className="w-[18px] h-[18px] text-primary-light" />
                </span>
              )}
              <div className="min-w-0">
                <p className="text-[11px] font-bold text-primary-light tracking-[0.06em] mb-0.5">
                  받으실 자료
                </p>
                <p className="text-[13.5px] text-white/75 leading-[1.5] tracking-[-0.01em]">
                  고객님 비교요약서 · 납입기간별 비교
                </p>
              </div>
              <span className="ml-auto flex-shrink-0 bg-primary text-white text-[11px] font-bold px-2.5 py-1 rounded-full">
                무료
              </span>
            </div>

            <div className="relative">
              <LeadForm
                defaultProduct="비과세 연금보험"
                showProcess={false}
                showConditions
                submitLabel="비교요약서 무료로 받기"
              />
            </div>
          </div>

          {/* ── 계산서 예시 · 연락 안내 · 심의필 (모바일 3번) ── */}
          <div className="order-3 lg:col-start-1 lg:row-start-2 space-y-5">
            <CompareExample />
            <ContactProcess variant="compact" tone="dark" productSlug="pension-tax-free" />
            <div className="pt-3">
              <HeroProducts />
            </div>
            <div>
              <ComplianceBadge />
            </div>
          </div>
        </div>

        {/* ── 하단 고지 — 접지 않습니다 ── */}
        <ul className="mt-10 pt-6 border-t border-white/10 space-y-1.5 max-w-[880px]">
          {notices.map((t) => (
            <li
              key={t}
              className="flex gap-2 text-[12px] md:text-[12.5px] text-white/40 leading-[1.7] tracking-[-0.01em]"
            >
              <span aria-hidden="true" className="flex-shrink-0 select-none">
                ·
              </span>
              <span>{t}</span>
            </li>
          ))}
          <li className="flex gap-2 text-[12px] md:text-[12.5px] text-white/40 leading-[1.7] tracking-[-0.01em]">
            <span aria-hidden="true" className="flex-shrink-0 select-none">
              ·
            </span>
            <span>
              상품의 보장 내용 · 보험료 · 해지환급금은 상담 시{' '}
              <Link
                href="/products/pension-tax-free"
                className="underline underline-offset-2 hover:text-white/60"
              >
                상품 안내
              </Link>
              와 상품설명서로 확인하셔야 합니다.
            </span>
          </li>
        </ul>
      </div>
    </section>
  )
}
