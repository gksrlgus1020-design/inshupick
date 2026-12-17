'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  COLLECTED,
  PURPOSE,
  RETENTION_TEXT,
  REFUSAL_NOTICE,
  MARKETING_NOTICE,
} from '@/lib/privacy-config'

/**
 * 동의 영역 — 필수와 선택을 분리합니다.
 *
 * 개인정보보호법 제15조 제2항은 동의를 받을 때 ①목적 ②항목 ③보유 기간
 * ④거부할 권리와 거부 시 불이익을 알리도록 정하고 있습니다. 네 가지가 모두
 * 펼침 영역 안에 들어 있습니다.
 *
 * 지켜야 할 것
 *  - 기본값은 둘 다 체크 해제 (미리 체크해 두면 동의로 보지 않습니다)
 *  - 필수와 선택을 하나로 묶지 않기
 *  - 여기 적는 항목은 lib/privacy-config.ts 에서 가져옵니다.
 *    폼 필드를 늘리면 그 파일을 먼저 고쳐야 처리방침과 어긋나지 않습니다.
 */
export default function ConsentFields({
  privacyAgreed,
  onPrivacyChange,
  marketingAgreed,
  onMarketingChange,
  showPension = false,
  showLife = false,
}: {
  privacyAgreed: boolean
  onPrivacyChange: (v: boolean) => void
  marketingAgreed: boolean
  onMarketingChange: (v: boolean) => void
  /** 연금 조건(성별·연령대·월 납입·납입기간·개시 나이)을 함께 받는 폼이면 true */
  showPension?: boolean
  showLife?: boolean
}) {
  const [open, setOpen] = useState(false)

  return (
    <div className="border border-border rounded-xl overflow-hidden mb-5">
      {/* 필수 */}
      <div className="p-4 bg-surface">
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={privacyAgreed}
            onChange={(e) => onPrivacyChange(e.target.checked)}
            className="mt-0.5 w-[18px] h-[18px] accent-primary flex-shrink-0"
            aria-describedby="consent-detail"
          />
          <span className="text-[14.5px] text-ink-900 leading-[1.6] tracking-[-0.01em]">
            <strong className="text-primary">[필수]</strong> 개인정보 수집·이용에 동의합니다.
          </span>
        </label>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="ml-[30px] mt-2 text-[13px] font-semibold text-ink-500 hover:text-primary transition-colors"
          aria-expanded={open}
        >
          {open ? '내용 접기 ▲' : '어떤 정보를, 왜, 얼마나 보관하나요 ▼'}
        </button>

        {open && (
          <div
            id="consent-detail"
            className="ml-[30px] mt-3 space-y-3 text-[13px] text-ink-700 leading-[1.8] tracking-[-0.01em]"
          >
            <Row label="목적">{PURPOSE}</Row>
            <Row label="필수 항목">
              {COLLECTED.required.join(', ')}
              {showPension && <>, {COLLECTED.pension.join(', ')}</>}
              {showLife && <>, {COLLECTED.life.join(', ')}</>}
            </Row>
            <Row label="선택 항목">
              {COLLECTED.optional.join(', ')}
              <span className="block text-ink-500 mt-0.5">
                접수한 뒤에 여쭤보며, 쓰지 않고 넘어가셔도 됩니다.
              </span>
            </Row>
            <Row label="보유 기간">{RETENTION_TEXT}</Row>
            <Row label="거부 권리">{REFUSAL_NOTICE}</Row>
            <p className="pt-1">
              <Link href="/privacy" className="text-primary underline underline-offset-2">
                개인정보 처리방침 전문 보기
              </Link>
            </p>
          </div>
        )}
      </div>

      {/* 선택 */}
      <div className="p-4 border-t border-border">
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={marketingAgreed}
            onChange={(e) => onMarketingChange(e.target.checked)}
            className="mt-0.5 w-[18px] h-[18px] accent-primary flex-shrink-0"
          />
          <span className="text-[14.5px] text-ink-700 leading-[1.6] tracking-[-0.01em]">
            <span className="text-ink-500 font-semibold">[선택]</span> 보험 정보를 문자·카카오톡으로
            받아보겠습니다.
          </span>
        </label>
        <p className="ml-[30px] mt-1.5 text-[12.5px] text-ink-500 leading-[1.7] tracking-[-0.01em]">
          {MARKETING_NOTICE}
        </p>
      </div>
    </div>
  )
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col sm:flex-row sm:gap-3">
      <span className="font-semibold text-ink-900 sm:w-[70px] flex-shrink-0">{label}</span>
      <span>{children}</span>
    </div>
  )
}
