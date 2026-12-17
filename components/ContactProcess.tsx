import Link from 'next/link'
import { UserCheck, Send, MessageCircle } from 'lucide-react'
import { CONTACT_PROCESS, steps, REASSURANCE } from '@/lib/contact-process'

/**
 * "신청하시면 이렇게 연락드려요".
 *
 * 신청 버튼 바로 위에 둡니다. "신청하면 영업 전화가 쏟아지는 거 아냐?" 를
 * 누르기 직전에 풀어주는 게 목적입니다.
 *
 * 가짜 카카오톡 대화 캡처나 예시 수치 이미지는 만들지 않습니다.
 * 예시라도 수치가 들어가면 심의 대상이 되고, 유지 부담이 생깁니다.
 */

const ICONS = [UserCheck, Send, MessageCircle]

export default function ContactProcess({
  variant = 'full',
  productSlug,
  tone = 'light',
}: {
  variant?: 'full' | 'compact'
  productSlug?: string
  /** dark — 어두운 히어로 위에 올릴 때. 문구는 그대로, 색만 바뀝니다. */
  tone?: 'light' | 'dark'
}) {
  const list = steps(productSlug)

  if (variant === 'compact') {
    const dark = tone === 'dark'
    return (
      <div
        className={
          dark
            ? 'bg-white/[0.06] border border-white/12 rounded-xl px-4 py-3'
            : 'bg-surface-alt border border-border rounded-xl px-4 py-3 mb-5'
        }
      >
        <ol
          className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] tracking-[-0.01em] ${
            dark ? 'text-white/60' : 'text-ink-700'
          }`}
        >
          <li className={dark ? 'font-semibold text-white' : 'font-semibold text-ink-900'}>신청</li>
          <Arrow dark={dark} />
          <li>
            <b className={`font-semibold ${dark ? 'text-primary-light' : 'text-primary'}`}>
              {CONTACT_PROCESS.timing}
            </b>{' '}
            먼저 인사·자료 발송
          </li>
          <Arrow dark={dark} />
          <li>통화·만남은 원하실 때만</li>
        </ol>
      </div>
    )
  }

  return (
    <section className="bg-surface-alt py-14 md:py-20 px-5 md:px-6">
      <div className="max-w-container mx-auto">
        <p className="text-[13px] font-bold text-primary uppercase mb-3">AFTER YOU APPLY</p>
        <h2 className="text-[24px] lg:text-[32px] font-bold text-ink-900 tracking-[-0.025em] mb-3">
          신청하시면 이렇게 연락드려요
        </h2>
        <p className="text-[15px] text-ink-700 leading-[1.75] tracking-[-0.01em] mb-9 max-w-[520px]">
          콜센터를 거치지 않고, {CONTACT_PROCESS.plannerName} 설계사가 직접 연락드립니다.
        </p>

        {/* 3단계 */}
        <ol className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
          {list.map((s, i) => {
            const Icon = ICONS[i]
            return (
              <li key={s.title} className="relative">
                {/* 모바일 세로 연결선 */}
                {i < list.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="md:hidden absolute left-[19px] top-[46px] bottom-[-12px] w-px bg-border"
                  />
                )}
                <div className="h-full bg-white border border-border rounded-2xl p-6 shadow-card">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="relative z-10 inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 text-primary flex-shrink-0">
                      <Icon className="w-[18px] h-[18px]" />
                    </span>
                    <span className="text-[12px] font-bold text-ink-400 tracking-[0.1em]">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="text-[17px] font-semibold text-ink-900 tracking-[-0.025em] mb-2.5">
                    {s.title}
                  </h3>
                  <p className="text-[14.5px] text-ink-700 leading-[1.85] tracking-[-0.01em]">
                    {s.body}
                  </p>
                </div>
              </li>
            )
          })}
        </ol>

        {/* 안심 문구 */}
        <ul className="mt-6 space-y-2">
          {REASSURANCE.map((t, i) => (
            <li
              key={t}
              className="flex gap-2.5 text-[13.5px] text-ink-700 leading-[1.8] tracking-[-0.01em]"
            >
              <span className="text-primary flex-shrink-0 select-none">·</span>
              <span>
                {i === 1 ? (
                  <>
                    {t.split('개인정보처리방침')[0]}
                    <Link href="/privacy" className="text-primary underline underline-offset-2">
                      개인정보처리방침
                    </Link>
                    {t.split('개인정보처리방침')[1]}
                  </>
                ) : (
                  t
                )}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Arrow({ dark = false }: { dark?: boolean }) {
  return (
    <li aria-hidden="true" className={`select-none ${dark ? 'text-white/30' : 'text-ink-400'}`}>
      ›
    </li>
  )
}
