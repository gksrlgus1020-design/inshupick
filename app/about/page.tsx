import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { AGENT } from '@/lib/site-config'
import { PROFILE, PRINCIPLES } from '@/lib/agent-profile'

export const metadata: Metadata = {
  title: '설계사 소개',
  description: '인슈픽 한기현 설계사의 상담 원칙과 진행 방식을 소개합니다.',
  alternates: { canonical: '/about' },
}

const STEPS = [
  {
    title: '진단',
    desc: '현재 가입된 보험의 보장 내용과 실질 가치를 함께 확인합니다. 과잉 보장과 공백 모두 파악합니다.',
  },
  {
    title: '분석',
    desc: '고객의 연령, 가족 구성, 부채, 소득 등 실제 상황을 기반으로 필요한 보장 수준을 산출합니다.',
  },
  {
    title: '비교',
    desc: '목적에 맞는 보장 카테고리를 설명하고, 어떤 선택지가 있는지 중립적으로 안내드립니다.',
  },
  {
    title: '결정',
    desc: '선택은 고객님이 합니다. 서두르지 않습니다. 충분히 이해한 뒤 결정하실 수 있도록 돕습니다.',
  },
]

export default function AboutPage() {
  return (
    <div className="max-w-[720px] mx-auto px-5 md:px-6 py-16 md:py-24">

      {/* 프로필 — 값이 비어 있는 항목은 아예 나오지 않습니다 */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-8">
        {PROFILE.photo ? (
          <div className="relative w-20 h-20 rounded-full overflow-hidden flex-shrink-0 border border-border">
            <Image src={PROFILE.photo} alt={`${AGENT.name} 설계사`} fill sizes="80px" className="object-cover" />
          </div>
        ) : (
          <div className="w-20 h-20 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
            <span className="text-[28px] font-bold text-primary tracking-[-0.02em]">한</span>
          </div>
        )}
        <div>
          <h1 className="text-[34px] font-bold text-ink-900 tracking-[-0.03em]">{AGENT.name}</h1>
          <p className="text-[15px] text-ink-700 tracking-[-0.01em] mt-1">{AGENT.certLine}</p>
          <p className="text-[14px] text-ink-500 tracking-[-0.01em] mt-1">{AGENT.company}</p>
        </div>
      </div>

      {PROFILE.intro && (
        <p className="text-[16px] text-ink-700 leading-[1.85] tracking-[-0.01em] mb-8">
          {PROFILE.intro}
        </p>
      )}

      {(PROFILE.yearsOfExperience > 0 || PROFILE.certifications.length > 0) && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-14">
          {PROFILE.yearsOfExperience > 0 && (
            <div className="bg-surface-alt border border-border rounded-2xl p-5">
              <p className="text-[12.5px] text-ink-500 tracking-[-0.01em] mb-1">상담 경력</p>
              <p className="text-[26px] font-bold text-ink-900 tracking-[-0.03em] tabular-nums">
                {PROFILE.yearsOfExperience}<span className="text-[16px] font-semibold">년</span>
              </p>
            </div>
          )}
          {PROFILE.certifications.length > 0 && (
            <div className="bg-surface-alt border border-border rounded-2xl p-5">
              <p className="text-[12.5px] text-ink-500 tracking-[-0.01em] mb-2">보유 자격</p>
              <ul className="flex flex-wrap gap-1.5">
                {PROFILE.certifications.map((c) => (
                  <li key={c} className="text-[13px] font-medium text-ink-700 bg-white border border-border rounded-full px-3 py-1">
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* 상담 원칙 */}
      <div className="mb-14">
        <h2 className="text-[22px] font-bold text-ink-900 tracking-[-0.025em] mb-5">상담 원칙</h2>
        <div className="space-y-3">
          {PRINCIPLES.map((p) => (
            <div key={p.title} className="bg-white border border-border rounded-2xl p-5 shadow-card">
              <h3 className="text-[16px] font-semibold text-ink-900 tracking-[-0.02em] mb-2">{p.title}</h3>
              <p className="text-[14.5px] text-ink-700 leading-[1.8] tracking-[-0.01em]">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 철학 */}
      <div className="mb-14">
        <h2 className="text-[26px] font-bold text-ink-900 tracking-[-0.025em] mb-4">상담 철학</h2>
        <div className="bg-surface-alt rounded-xl p-6">
          <p className="text-[18px] font-semibold text-ink-900 tracking-[-0.02em] mb-3">
            &ldquo;상품이 아니라 문제에서 시작합니다.&rdquo;
          </p>
          <p className="text-[16px] text-ink-700 leading-[1.7] tracking-[-0.01em]">
            보험 상담은 상품을 파는 것이 아니라 고객의 상황을 이해하는 것에서 출발합니다.
            어떤 보험이 필요한지 판단하려면 현재 보험이 무엇인지, 실제로 어떤 위험을 감당해야 하는지를
            먼저 파악해야 합니다. 그래서 첫 상담은 항상 진단에서 시작합니다.
          </p>
        </div>
      </div>

      <div className="mb-14">
        <p className="text-[13px] font-bold text-primary mb-2">중립성</p>
        <p className="text-[16px] text-ink-700 leading-[1.7] tracking-[-0.01em]">
          특정 보험사에 소속되지 않았습니다. GA(법인보험대리점) 소속 설계사로서 여러 보험사의
          상품을 취급할 수 있습니다. 특정 보험사 상품을 권할 구조적 이유가 없습니다.
          추천의 기준은 고객의 상황에 맞는가 하나입니다.
        </p>
      </div>

      {/* 4단계 프로세스 */}
      <div className="mb-14">
        <h2 className="text-[26px] font-bold text-ink-900 tracking-[-0.025em] mb-6">상담 프로세스</h2>
        <div className="space-y-4">
          {STEPS.map((s, i) => (
            <div key={s.title} className="flex gap-5 items-start">
              <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-[13px] font-bold text-primary">0{i + 1}</span>
              </div>
              <div>
                <p className="font-semibold text-ink-900 text-[18px] tracking-[-0.02em] mb-1">{s.title}</p>
                <p className="text-[16px] text-ink-700 leading-[1.7] tracking-[-0.01em]">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="text-center">
        <Link
          href="/consult"
          className="inline-flex items-center justify-center bg-primary text-white px-10 h-[52px] rounded-[10px] font-semibold text-[17px] hover:bg-primary-hover transition-colors"
        >
          무료 상담 신청하기
        </Link>
      </div>
    </div>
  )
}
