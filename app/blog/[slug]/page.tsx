import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { MDXRemote } from 'next-mdx-remote/rsc'
import { getPost, getAllSlugs } from '@/lib/blog'

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string }
}): Promise<Metadata> {
  const post = getPost(params.slug)
  if (!post) return {}
  return {
    title: post.title,
    alternates: { canonical: `/blog/${params.slug}` },
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: 'article',
      publishedTime: post.date,
    },
  }
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getPost(params.slug)
  if (!post) notFound()

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    author: { '@type': 'Person', name: '한기현' },
    publisher: { '@type': 'Organization', name: '인슈픽' },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="max-w-2xl mx-auto px-6 py-14">
        {/* 헤더 */}
        <div className="mb-10">
          <Link href="/blog" className="inline-flex items-center gap-1 text-[14px] text-ink-700 hover:text-ink transition-colors mb-6">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M15 18l-6-6 6-6" /></svg>
            블로그 목록
          </Link>
          <div className="flex items-center gap-2 mb-4">
            <span className="text-[12px] font-bold text-primary bg-primary-tint px-2.5 py-0.5 rounded-full">
              {post.category}
            </span>
            <span className="text-[13px] text-ink-500">{post.date}</span>
          </div>
          <h1 className="text-[28px] sm:text-[34px] font-extrabold text-ink leading-tight text-balance mb-4">
            {post.title}
          </h1>
          <p className="text-[16px] text-ink-700 leading-relaxed">{post.description}</p>
        </div>

        <div className="h-px bg-border mb-10" />

        {/* 본문 */}
        <div className="prose prose-slate max-w-none
          prose-headings:font-extrabold prose-headings:text-ink
          prose-h2:text-[22px] prose-h2:mt-10 prose-h2:mb-4
          prose-h3:text-[18px] prose-h3:mt-8 prose-h3:mb-3
          prose-p:text-[16px] prose-p:text-ink-700 prose-p:leading-[1.85]
          prose-strong:text-ink prose-strong:font-bold
          prose-a:text-primary prose-a:no-underline hover:prose-a:underline
          prose-hr:border-border prose-hr:my-8
          prose-ul:text-ink-700 prose-li:text-[16px] prose-li:leading-relaxed
          prose-blockquote:border-primary prose-blockquote:text-ink-700">
          <MDXRemote source={post.content} />
        </div>

        {/* 하단 CTA 배너 */}
        <div className="mt-14 bg-surface-alt rounded-2xl p-7 text-center border border-border">
          <p className="text-[15px] text-ink-700 mb-1">글로 읽는 것보다 물어보는 게 빠릅니다</p>
          <p className="text-[20px] font-extrabold text-ink mb-5">내 상황에 맞는지, 무료로 확인해 보세요</p>
          <Link
            href="/consult"
            className="inline-flex items-center justify-center bg-primary text-white px-8 h-[52px] rounded-[10px] font-semibold text-[16px] shadow-card hover:bg-primary-hover transition-colors"
          >
            무료 상담 신청 →
          </Link>
        </div>
      </article>
    </>
  )
}
