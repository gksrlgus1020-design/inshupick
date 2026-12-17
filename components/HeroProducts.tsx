import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { PRODUCT_GROUPS, productsByGroup } from '@/lib/products'

/**
 * 히어로 왼쪽 아래의 취급 상품 블록.
 *
 * 신청 카드가 왼쪽 글보다 길어서 생기던 빈 자리를 채웁니다.
 * 헤더·푸터의 "취급 상품" 링크(/#products)가 여기로 옵니다.
 * 히어로가 꺼져 있을 때는 app/page.tsx 의 밝은 섹션이 대신 나옵니다.
 */
export default function HeroProducts() {
  return (
    <div id="products" className="scroll-mt-24">
      <p className="text-[11px] font-bold text-primary-light tracking-[0.06em] mb-2">PRODUCTS</p>
      <h2 className="text-[20px] md:text-[22px] font-bold text-white tracking-[-0.03em]">
        목적에 따라 나눠 봤습니다
      </h2>
      <p className="text-[13.5px] text-white/45 leading-[1.7] tracking-[-0.01em] mt-2">
        같은 보험이라도 무엇을 준비하려는지에 따라 맞는 상품이 달라집니다.
      </p>

      <div className="mt-5 space-y-5">
        {PRODUCT_GROUPS.map((g) => (
          <div key={g.group}>
            <div className="flex items-baseline gap-2.5 flex-wrap">
              <span className="text-[13px] font-bold text-white/85 tracking-[-0.02em]">
                {g.group}
              </span>
              <span className="text-[12.5px] text-white/40 tracking-[-0.01em]">{g.desc}</span>
            </div>

            <div className="mt-2.5 space-y-2.5">
              {productsByGroup(g.group).map((p) => (
                <Link
                  key={p.slug}
                  href={`/products/${p.slug}`}
                  className="group block bg-white/[0.05] border border-white/12 rounded-xl px-4 py-3.5 hover:bg-white/[0.08] hover:border-white/25 transition-colors"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="text-[15px] font-semibold text-white tracking-[-0.025em]">
                      {p.name}
                    </span>
                    <ArrowRight className="w-4 h-4 text-white/35 group-hover:text-primary-light group-hover:translate-x-0.5 transition-all flex-shrink-0 mt-0.5" />
                  </div>
                  <p className="text-[13px] text-white/45 leading-[1.7] tracking-[-0.01em] mt-1.5">
                    {p.tagline}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
