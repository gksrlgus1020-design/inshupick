import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-surface-alt flex items-center justify-center px-4">
      <div className="text-center">
        <div className="text-6xl font-bold text-ink-900 opacity-10 mb-4">404</div>
        <h1 className="text-xl font-bold text-ink-900 tracking-[-0.02em] mb-2">페이지를 찾을 수 없어요</h1>
        <p className="text-ink-500 text-sm tracking-[-0.01em] mb-6">주소를 확인하거나 홈으로 돌아가주세요.</p>
        <Link href="/" className="inline-flex items-center justify-center bg-primary text-white px-6 h-11 rounded-[10px] font-semibold text-sm hover:bg-primary-hover transition-colors">
          홈으로 돌아가기
        </Link>
      </div>
    </div>
  )
}
