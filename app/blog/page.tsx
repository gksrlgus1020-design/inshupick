import type { Metadata } from 'next'
import Link from 'next/link'
import { getAllPosts } from '@/lib/blog'

export const metadata: Metadata = {
  title: '보험 이야기',
  description: '노후 준비, 보장 분석, 보험 상식. 상품을 권하지 않고 판단에 필요한 정보만 정리합니다.',
  alternates: { canonical: '/blog' },
}

const CATEGORIES = ['전체', '노후준비', '보장분석', '보험상식']

export default function BlogPage({
  searchParams,
}: {
  searchParams: { category?: string }
}) {
  const all = getAllPosts()
  const selected = searchParams.category ?? '전체'
  const posts = selected === '전체' ? all : all.filter((p) => p.category === selected)

  return (
    <div className="max-w-container mx-auto px-5 md:px-6 py-16 md:py-24">
      <div className="mb-10">
        <p className="text-[13px] font-bold text-primary uppercase mb-2">BLOG</p>
        <h1 className="text-[34px] font-bold text-ink-900 tracking-[-0.03em]">보험 이야기</h1>
      </div>

      {/* 카테고리 필터 */}
      <div className="flex flex-wrap gap-2 mb-10">
        {CATEGORIES.map((cat) => (
          <Link
            key={cat}
            href={cat === '전체' ? '/blog' : `/blog?category=${encodeURIComponent(cat)}`}
            className={`px-4 py-2 rounded-full text-[14px] font-semibold border-2 transition-colors ${
              selected === cat
                ? 'bg-ink-900 text-white border-ink-900'
                : 'bg-white text-ink-700 border-border hover:border-ink-900'
            }`}
          >
            {cat}
          </Link>
        ))}
      </div>

      {posts.length === 0 ? (
        <p className="text-ink-700 text-[16px] tracking-[-0.01em]">글이 없습니다.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group block bg-white rounded-xl p-6 border border-border shadow-card transition-colors"
            >
              <span className="text-[12px] font-bold text-primary bg-primary-tint px-2.5 py-0.5 rounded-full">
                {post.category}
              </span>
              <h2 className="text-[18px] font-semibold text-ink-900 tracking-[-0.02em] mt-3 mb-2 leading-snug group-hover:text-primary transition-colors text-balance">
                {post.title}
              </h2>
              <p className="text-[16px] text-ink-700 tracking-[-0.01em] leading-[1.7] line-clamp-2">{post.description}</p>
              <p className="text-[13px] text-ink-500 tracking-[-0.01em] mt-4">{post.date}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
