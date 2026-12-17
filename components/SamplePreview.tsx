import SampleLightbox from '@/components/SampleLightbox'
import { SAMPLE_IMAGES, SAMPLE_POINTS, SAMPLE_CAPTION } from '@/lib/sample-preview'
import { sampleImageExists } from '@/lib/sample-images.server'

/**
 * "신청하시면 받으시는 비교요약서".
 *
 * 안심 문구는 ContactProcess 가 이어서 보여줍니다 — 여기서 또 쓰지 마세요.
 * 숫자는 넣지 않습니다. 이미지 안에 든 금액이 전부입니다.
 */
export default function SamplePreview() {
  const shots = SAMPLE_IMAGES.map((s) => ({ ...s, ready: sampleImageExists(s.src) }))
  const points = SAMPLE_POINTS.filter((p) => p.show)

  return (
    <section className="bg-surface py-14 md:py-20 px-5 md:px-6">
      <div className="max-w-container mx-auto">
        <p className="text-[13px] font-bold text-primary uppercase mb-3">WHAT YOU GET</p>
        <h2 className="text-[24px] lg:text-[32px] font-bold text-ink-900 tracking-[-0.025em] mb-3">
          신청하시면 받으시는 비교요약서
        </h2>
        <p className="text-[14.5px] text-ink-700 leading-[1.8] tracking-[-0.01em] mb-9 max-w-[620px]">
          {SAMPLE_CAPTION}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,420px)_minmax(0,1fr)] gap-8 md:gap-12 items-start">
          <SampleLightbox shots={shots} />

          <ol className="space-y-5">
            {points.map((p, i) => (
              <li key={p.title} className="flex gap-4">
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-primary/10 text-[12px] font-bold text-primary flex-shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-[16.5px] font-semibold text-ink-900 tracking-[-0.02em] mb-1.5">
                    {p.title}
                  </h3>
                  <p className="text-[14.5px] text-ink-700 leading-[1.8] tracking-[-0.01em]">
                    {p.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
