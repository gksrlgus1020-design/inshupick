/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: '**' },
    ],
  },

  /**
   * 펫보험에서 연금·상속·달러로 방향을 바꾸면서 없어진 주소들.
   * 이미 색인됐거나 광고에 걸려 있을 수 있으므로 404 로 두지 않고 넘겨준다.
   */
  async redirects() {
    return [
      // 펫보험 상담 랜딩 → 새 상담 폼
      { source: '/pet', destination: '/consult', permanent: true },

      // 펫보험 블로그 글 (보관 처리) → 블로그 목록
      { source: '/blog/cat-pet-insurance-need', destination: '/blog', permanent: true },
      { source: '/blog/dog-pet-insurance-coverage', destination: '/blog', permanent: true },
      { source: '/blog/pet-insurance-basics-3', destination: '/blog', permanent: true },

      // 예전에 쓰던 진단 페이지
      { source: '/jindan', destination: '/consult', permanent: true },
    ]
  },
}

export default nextConfig
