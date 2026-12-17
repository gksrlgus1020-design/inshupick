import { FAQS } from '@/lib/faq'
import { SITE_URL } from '@/lib/site-config'

/**
 * FAQ — 신청 직전의 망설임을 푸는 자리입니다.
 *
 * <details> 를 씁니다. 자바스크립트 없이 접히고, 검색엔진이 답변까지 읽습니다.
 * FAQPage 구조화 데이터도 같이 내보냅니다.
 */
export default function FAQ({ className = '' }: { className?: string }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }

  return (
    <section className={`bg-surface py-14 md:py-20 px-5 md:px-6 ${className}`}>
      <script
        type="application/ld+json"
        // 우리가 만든 고정 데이터만 들어갑니다. 사용자 입력은 없습니다.
        dangerouslySetInnerHTML={{ __html: JSON.stringify({ ...jsonLd, url: `${SITE_URL}/` }) }}
      />

      <div className="max-w-container mx-auto">
        <p className="text-[13px] font-bold text-primary uppercase mb-3">FAQ</p>
        <h2 className="text-[24px] lg:text-[32px] font-bold text-ink-900 tracking-[-0.025em] mb-9">
          자주 묻는 질문
        </h2>

        <div className="max-w-[760px]">
          {FAQS.map((f) => (
            <details
              key={f.q}
              className="group border-b border-border first:border-t [&_summary::-webkit-details-marker]:hidden"
            >
              <summary className="flex items-start justify-between gap-4 cursor-pointer py-5 list-none">
                <span className="text-[16px] md:text-[17px] font-semibold text-ink-900 tracking-[-0.02em] leading-[1.6]">
                  {f.q}
                </span>
                <span
                  aria-hidden="true"
                  className="flex-shrink-0 mt-1 w-5 h-5 text-ink-400 transition-transform group-open:rotate-45"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </span>
              </summary>
              <p className="text-[15px] text-ink-700 leading-[1.85] tracking-[-0.01em] pb-5 pr-8">
                {f.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
