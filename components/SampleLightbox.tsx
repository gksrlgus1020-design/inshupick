'use client'

import { useCallback, useEffect, useState } from 'react'
import { X, ZoomIn } from 'lucide-react'

type Shot = { src: string; alt: string; ready: boolean }

/**
 * 비교요약서 예시 이미지 썸네일 + 크게 보기.
 *
 * 파일이 아직 없으면 같은 비율의 회색 자리표시 박스를 보여줍니다.
 * 가짜 요약서를 그려 넣지 않습니다 — 예시라도 금액이 들어가면 심의 대상입니다.
 */
export default function SampleLightbox({ shots }: { shots: Shot[] }) {
  const [open, setOpen] = useState<number | null>(null)
  const close = useCallback(() => setOpen(null), [])

  useEffect(() => {
    if (open === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open, close])

  return (
    <>
      <div className="grid grid-cols-2 gap-3">
        {shots.map((s, i) =>
          s.ready ? (
            <button
              key={s.src}
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`${s.alt} — 크게 보기`}
              className="group relative block w-full aspect-[1/1.414] overflow-hidden rounded-xl border border-border bg-white shadow-card"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.src} alt={s.alt} className="w-full h-full object-cover object-top" />
              <span className="absolute inset-0 bg-ink-900/0 group-hover:bg-ink-900/15 transition-colors" />
              <span className="absolute bottom-2.5 right-2.5 inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/90 text-ink-900 shadow-card">
                <ZoomIn className="w-4 h-4" />
              </span>
            </button>
          ) : (
            <div
              key={s.src}
              className="w-full aspect-[1/1.414] rounded-xl border border-dashed border-border bg-surface-alt flex items-center justify-center px-3"
            >
              <p className="text-[12.5px] text-ink-500 text-center leading-[1.7] tracking-[-0.01em]">
                예시 이미지
                <br />
                준비 중
              </p>
            </div>
          ),
        )}
      </div>

      {open !== null && shots[open]?.ready && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={shots[open].alt}
          onClick={close}
          className="fixed inset-0 z-[70] bg-ink-900/85 flex items-center justify-center p-4 md:p-8"
        >
          <button
            type="button"
            onClick={close}
            aria-label="닫기"
            className="absolute top-4 right-4 inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={shots[open].src}
            alt={shots[open].alt}
            onClick={(e) => e.stopPropagation()}
            className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
          />
          <p className="absolute bottom-4 inset-x-0 text-center text-[12.5px] text-white/50 tracking-[-0.01em]">
            Esc 를 누르거나 바깥을 클릭하면 닫힙니다
          </p>
        </div>
      )}
    </>
  )
}
