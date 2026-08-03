'use client'

import { useState, useRef } from 'react'
import Link from 'next/link'
import { useEffect } from 'react'

type PetType = '강아지' | '고양이' | null
type PetAge  = '1살 미만' | '1~3살' | '4~6살' | '7살 이상' | null
type Medical = '없음' | '있음' | null

function formatPhone(v: string) {
  const n = v.replace(/\D/g, '').slice(0, 11)
  if (n.length <= 3) return n
  if (n.length <= 7) return `${n.slice(0, 3)}-${n.slice(3)}`
  return `${n.slice(0, 3)}-${n.slice(3, 7)}-${n.slice(7)}`
}

const AGE_OPTIONS: { value: PetAge; label: string }[] = [
  { value: '1살 미만', label: '1살 미만' },
  { value: '1~3살',   label: '1~3살' },
  { value: '4~6살',   label: '4~6살' },
  { value: '7살 이상', label: '7살 이상' },
]

export default function PetPage() {
  const formRef = useRef<HTMLDivElement>(null)

  const [petType, setPetType] = useState<PetType>(null)
  const [petBreed, setPetBreed] = useState('')
  const [petAge,   setPetAge]   = useState<PetAge>(null)
  const [medical,  setMedical]  = useState<Medical>(null)
  const [name,     setName]     = useState('')
  const [phone,    setPhone]    = useState('')
  const [agreed,   setAgreed]   = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [submitted,  setSubmitted]  = useState(false)
  const [errorMsg,   setErrorMsg]   = useState('')
  const [utms, setUtms] = useState<Record<string, string>>({})

  useEffect(() => {
    const p = new URLSearchParams(window.location.search)
    const keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content']
    const obj: Record<string, string> = {}
    keys.forEach((k) => { if (p.get(k)) obj[k] = p.get(k)! })
    setUtms(obj)
  }, [])

  const scrollToForm = () =>
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMsg('')

    if (!petType)                               { setErrorMsg('반려동물 종류를 선택해주세요.'); return }
    if (!petAge)                                { setErrorMsg('나이를 선택해주세요.'); return }
    if (!medical)                               { setErrorMsg('병력 여부를 선택해주세요.'); return }
    if (!name.trim())                           { setErrorMsg('보호자 이름을 입력해주세요.'); return }
    if (phone.replace(/\D/g, '').length < 10)  { setErrorMsg('연락처를 확인해주세요.'); return }
    if (!agreed)                                { setErrorMsg('개인정보 수집·이용에 동의해주세요.'); return }

    setSubmitting(true)
    try {
      await fetch('/api/pet', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(), phone,
          pet_type: petType, pet_breed: petBreed.trim() || null,
          pet_age: petAge, pet_medical_history: medical,
          ...utms,
        }),
      })
    } catch { /* ignore — 성공 화면으로 */ }
    finally {
      setSubmitting(false)
      setSubmitted(true)
      if (typeof window !== 'undefined' && (window as any).fbq) {
        ;(window as any).fbq('track', 'Lead')
      }
    }
  }

  return (
    <div className="min-h-screen" style={{ background: '#F7F4EF', fontFamily: "'Pretendard Variable', 'Apple SD Gothic Neo', sans-serif" }}>

      {/* ── 히어로 ── */}
      <section style={{ background: 'radial-gradient(120% 80% at 50% -10%, #ffffff 0%, #FFF5EE 55%, #FFE8D8 100%)' }}
        className="px-5 pt-16 pb-14 text-center"
      >
        <div className="max-w-xl mx-auto">
          {/* 상태 배지 */}
          <span className="inline-flex items-center gap-1.5 bg-white border border-[#F0D6C4] text-orange-brand text-[13px] font-bold px-4 py-1.5 rounded-full mb-6 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-orange-brand inline-block" />
            상담 신청 가능
          </span>

          <h1 className="text-[28px] sm:text-[36px] font-extrabold text-[#1A1A1A] leading-tight mb-4 text-balance">
            우리 아이에게 맞는<br />펫보험, 찾아드립니다
          </h1>
          <p className="text-[16px] text-[#5A6B82] leading-relaxed mb-8">
            강아지·고양이 펫보험 무료 상담<br />
            강요 없이 정보만 드립니다
          </p>

          {/* 신뢰 지표 */}
          <div className="flex items-center justify-center gap-6 flex-wrap mb-10">
            {[
              { icon: '✓', text: '특정 보험사 소속 아님' },
              { icon: '✓', text: '가입 강요 없음' },
              { icon: '✓', text: '무료 상담' },
            ].map((t) => (
              <span key={t.text} className="flex items-center gap-1.5 text-[13px] text-[#5A6B82] font-medium">
                <span className="text-orange-brand font-bold">{t.icon}</span>
                {t.text}
              </span>
            ))}
          </div>

          <button
            onClick={scrollToForm}
            className="inline-block bg-orange-brand text-white font-bold text-[17px] px-10 py-4 rounded-full shadow-cta hover:bg-orange-hover hover:-translate-y-0.5 transition-all duration-200"
          >
            지금 바로 신청하기
          </button>
        </div>
      </section>

      {/* ── 폼 ── */}
      <section ref={formRef} className="px-5 py-14">
        <div className="max-w-lg mx-auto">

          {submitted ? (
            /* 완료 화면 */
            <div className="bg-white rounded-3xl border border-[#E7DFCE] shadow-sm p-10 text-center">
              <div className="w-16 h-16 rounded-full bg-orange-light flex items-center justify-center mx-auto mb-6">
                <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
                  <path d="M5 15l7 7 13-13" stroke="#E8600A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h2 className="text-[24px] font-extrabold text-[#1A1A1A] mb-3">상담 접수 완료!</h2>
              <p className="text-[15px] text-[#5A6B82] leading-relaxed mb-8">
                신청해 주셔서 감사합니다.<br />
                빠른 시일 내에 설계사가 직접 연락드리겠습니다.
              </p>
              <Link href="/" className="text-[14px] text-orange-brand font-semibold hover:text-orange-hover transition-colors">
                홈으로 돌아가기 →
              </Link>
            </div>
          ) : (
            /* 신청 폼 */
            <div className="bg-white rounded-3xl border border-[#E7DFCE] shadow-sm overflow-hidden">

              {/* 폼 헤더 */}
              <div className="px-7 pt-8 pb-6 border-b border-[#F0EAE0]">
                <p className="text-[13px] font-bold text-orange-brand tracking-widest uppercase mb-1">CONSULT</p>
                <h2 className="text-[22px] font-extrabold text-[#1A1A1A]">무료 상담 신청</h2>
                <p className="text-[13px] text-[#8A9AB0] mt-1">작성하신 정보는 상담 목적으로만 사용됩니다</p>
              </div>

              <form onSubmit={handleSubmit} className="px-7 py-8 space-y-8" noValidate>

                {/* 반려동물 종류 */}
                <div>
                  <label className="block text-[14px] font-bold text-[#1A1A1A] mb-3">
                    반려동물 종류 <span className="text-orange-brand">*</span>
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { value: '강아지' as PetType, emoji: '🐕', label: '강아지' },
                      { value: '고양이' as PetType, emoji: '🐈', label: '고양이' },
                    ].map((t) => (
                      <button
                        key={t.value}
                        type="button"
                        onClick={() => setPetType(t.value)}
                        className={`flex flex-col items-center justify-center gap-2 py-5 rounded-2xl border-2 font-bold text-[15px] transition-all duration-150 ${
                          petType === t.value
                            ? 'bg-[#FFF0E8] border-orange-brand text-orange-brand'
                            : 'bg-white border-[#E7DFCE] text-[#5A6B82] hover:border-[#C0B0A0]'
                        }`}
                      >
                        <span className="text-[28px]">{t.emoji}</span>
                        {t.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 나이 */}
                <div>
                  <label className="block text-[14px] font-bold text-[#1A1A1A] mb-3">
                    나이 <span className="text-orange-brand">*</span>
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {AGE_OPTIONS.map((a) => (
                      <button
                        key={a.value}
                        type="button"
                        onClick={() => setPetAge(a.value)}
                        className={`py-3.5 rounded-2xl border-2 font-semibold text-[14px] transition-all duration-150 ${
                          petAge === a.value
                            ? 'bg-[#FFF0E8] border-orange-brand text-orange-brand'
                            : 'bg-white border-[#E7DFCE] text-[#5A6B82] hover:border-[#C0B0A0]'
                        }`}
                      >
                        {a.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 병력 여부 */}
                <div>
                  <label className="block text-[14px] font-bold text-[#1A1A1A] mb-1">
                    진단받은 병력 <span className="text-orange-brand">*</span>
                  </label>
                  <p className="text-[12px] text-[#8A9AB0] mb-3">상담 우선순위 파악을 위한 질문입니다</p>
                  <div className="grid grid-cols-2 gap-3">
                    {(['없음', '있음'] as Medical[]).map((m) => (
                      <button
                        key={m!}
                        type="button"
                        onClick={() => setMedical(m)}
                        className={`py-3.5 rounded-2xl border-2 font-semibold text-[14px] transition-all duration-150 ${
                          medical === m
                            ? 'bg-[#FFF0E8] border-orange-brand text-orange-brand'
                            : 'bg-white border-[#E7DFCE] text-[#5A6B82] hover:border-[#C0B0A0]'
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 품종 (선택) */}
                <div>
                  <label className="block text-[14px] font-bold text-[#1A1A1A] mb-1.5">
                    품종 <span className="text-[12px] text-[#8A9AB0] font-normal">선택사항</span>
                  </label>
                  <input
                    type="text"
                    value={petBreed}
                    onChange={(e) => setPetBreed(e.target.value)}
                    placeholder="예: 말티즈, 페르시안"
                    className="w-full px-4 py-3.5 text-[15px] text-[#1A1A1A] bg-white border border-[#E7DFCE] rounded-[14px] focus:outline-none focus:ring-2 focus:ring-orange-brand/20 focus:border-orange-brand transition-all placeholder:text-[#B0BCCC]"
                  />
                </div>

                {/* 보호자 이름 */}
                <div>
                  <label className="block text-[14px] font-bold text-[#1A1A1A] mb-1.5">
                    보호자 이름 <span className="text-orange-brand">*</span>
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="이름"
                    className="w-full px-4 py-3.5 text-[15px] text-[#1A1A1A] bg-white border border-[#E7DFCE] rounded-[14px] focus:outline-none focus:ring-2 focus:ring-orange-brand/20 focus:border-orange-brand transition-all placeholder:text-[#B0BCCC]"
                  />
                </div>

                {/* 연락처 */}
                <div>
                  <label className="block text-[14px] font-bold text-[#1A1A1A] mb-1.5">
                    연락처 <span className="text-orange-brand">*</span>
                  </label>
                  <input
                    type="tel"
                    inputMode="numeric"
                    value={phone}
                    onChange={(e) => setPhone(formatPhone(e.target.value))}
                    placeholder="010-0000-0000"
                    className="w-full px-4 py-3.5 text-[15px] text-[#1A1A1A] bg-white border border-[#E7DFCE] rounded-[14px] focus:outline-none focus:ring-2 focus:ring-orange-brand/20 focus:border-orange-brand transition-all placeholder:text-[#B0BCCC]"
                  />
                </div>

                {/* 동의 */}
                <label className="flex items-start gap-3 cursor-pointer select-none">
                  <button
                    type="button"
                    onClick={() => setAgreed(!agreed)}
                    className={`mt-0.5 w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 transition-all duration-150 ${
                      agreed ? 'bg-orange-brand border-orange-brand' : 'bg-white border-[#E7DFCE]'
                    }`}
                  >
                    {agreed && (
                      <svg width="11" height="9" viewBox="0 0 11 9" fill="none">
                        <path d="M1 4l3 3 6-6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </button>
                  <p className="text-[13px] text-[#5A6B82] leading-relaxed">
                    <span className="text-orange-brand font-bold">[필수]</span>{' '}
                    개인정보(이름, 연락처) 수집·이용에 동의합니다.
                    수집 목적: 보험 상담 신청 접수 및 연락. 보유 기간: 상담 완료 후 1년.
                  </p>
                </label>

                {/* 에러 */}
                {errorMsg && (
                  <p className="text-[13px] text-red-500 bg-red-50 border border-red-100 px-4 py-3 rounded-2xl">
                    {errorMsg}
                  </p>
                )}

                {/* 제출 버튼 */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-orange-brand text-white font-bold text-[17px] py-4.5 rounded-full shadow-cta hover:bg-orange-hover transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
                  style={{ paddingTop: '18px', paddingBottom: '18px' }}
                >
                  {submitting ? '신청 중...' : '무료 상담 신청하기'}
                </button>

                <p className="text-center text-[12px] text-[#8A9AB0]">
                  가입 강요 없이 정보만 드립니다
                </p>

              </form>
            </div>
          )}
        </div>
      </section>

      {/* ── 하단 고지 ── */}
      <section className="px-5 py-10 border-t border-[#E7DFCE]">
        <div className="max-w-lg mx-auto space-y-2 text-[11px] text-[#8A9AB0] leading-relaxed">
          <p>본 페이지는 보험 상담 신청 접수를 위한 것이며, 특정 보험사의 상품 판매 페이지가 아닙니다.</p>
          <p>생명·손해보험협회 등록번호 : 202111-1710-1032 &nbsp;|&nbsp; 영진에셋 보험대리점 등록번호 : 2005058036</p>
          <p>
            보험계약자가 기존 보험계약을 해지하고 새로운 보험계약을 체결하는 과정에서 질병이력, 연령증가 등으로
            가입 가능한 담보와 가입금액, 보험료는 달라질 수 있습니다. 가입 상품에 따라 새로운 면책기간 적용 및
            보장 제한 등 기타 불이익이 발생할 수 있습니다. 내부 심사기준에 따라 가입이 거절될 수 있습니다.
          </p>
          <p>상기 내용은 모집종사자 개인의 의견이며, 계약 체결에 따른 이익 또는 손실은 보험 계약자 등에게 귀속됩니다.</p>
          <p>한기현 &nbsp;|&nbsp; 영진에셋 보험대리점 &nbsp;|&nbsp; ☎ 010-9870-9138</p>
          <p>
            <Link href="/privacy" className="underline hover:text-[#5A6B82] transition-colors">개인정보처리방침</Link>
          </p>
        </div>
      </section>

    </div>
  )
}
