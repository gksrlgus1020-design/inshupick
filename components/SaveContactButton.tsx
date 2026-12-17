'use client'

import { useState } from 'react'
import { Download } from 'lucide-react'
import { CONTACT_PROCESS } from '@/lib/contact-process'

/**
 * 연락처 저장 — vCard(.vcf) 를 브라우저에서 만들어 내려받습니다.
 *
 * 서버를 거치지 않습니다. 담기는 건 설계사 이름과 전화번호뿐이고,
 * 고객이 입력한 값은 하나도 들어가지 않습니다.
 *
 * 왜 필요한가: 저장해두지 않으면 모르는 번호로 걸려와 안 받습니다.
 */
export default function SaveContactButton() {
  const [saved, setSaved] = useState(false)

  const save = () => {
    const { plannerName, phone } = CONTACT_PROCESS
    const label = `${plannerName} 설계사 (인슈픽)`

    // RFC 6350. 줄바꿈은 CRLF 여야 일부 기기에서 제대로 읽힙니다.
    const vcf = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      `N:${plannerName};;;;`,
      `FN:${label}`,
      'ORG:인슈픽',
      `TEL;TYPE=CELL:${phone}`,
      'END:VCARD',
      '',
    ].join('\r\n')

    try {
      const blob = new Blob([`﻿${vcf}`], { type: 'text/vcard;charset=utf-8' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${plannerName}_설계사.vcf`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      // 즉시 해제하면 일부 브라우저에서 내려받기가 끊깁니다
      setTimeout(() => URL.revokeObjectURL(url), 1000)
      setSaved(true)
    } catch {
      // 내려받기를 막는 환경 — 번호는 화면에 이미 보이므로 조용히 넘어갑니다
    }
  }

  return (
    <button
      type="button"
      onClick={save}
      className="inline-flex items-center justify-center gap-2 h-[44px] px-5 rounded-[10px] border border-border bg-white text-[14px] font-semibold text-ink-700 hover:border-primary hover:text-primary transition-colors flex-shrink-0"
    >
      <Download className="w-4 h-4" />
      {saved ? '저장됨' : '연락처 저장'}
    </button>
  )
}
