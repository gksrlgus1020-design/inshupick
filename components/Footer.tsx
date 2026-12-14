import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-ink text-white/50 pt-14 pb-8 border-t border-white/5">
      <div className="max-w-container mx-auto px-5 md:px-6">
        <div className="flex flex-col md:flex-row gap-10 mb-12">

          <div className="flex-shrink-0">
            <div className="text-white font-bold text-2xl mb-3">
              인슈<span className="text-primary">픽</span>
            </div>
            <p className="text-[15px] text-white/40 max-w-[200px] leading-[1.7] tracking-[-0.01em]">
              연금과 상속, 내 상황에 맞는지부터
            </p>
          </div>

          <div className="flex-1 grid grid-cols-2 md:grid-cols-2 gap-8 text-[15px]">
            <div>
              <p className="text-white font-semibold mb-4 tracking-[-0.01em]">서비스</p>
              <ul className="space-y-3">
                <li><Link href="/consult" className="hover:text-white transition-colors tracking-[-0.01em]">무료 상담 신청</Link></li>
                <li><Link href="/blog" className="hover:text-white transition-colors tracking-[-0.01em]">블로그</Link></li>
                <li><Link href="/#products" className="hover:text-white transition-colors tracking-[-0.01em]">취급 상품</Link></li>
                <li><Link href="/about" className="hover:text-white transition-colors tracking-[-0.01em]">설계사 소개</Link></li>
              </ul>
            </div>
            <div>
              <p className="text-white font-semibold mb-4 tracking-[-0.01em]">고객 지원</p>
              <ul className="space-y-3">
                <li>
                  <a href="https://pf.kakao.com/_jYxaPX/chat" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors tracking-[-0.01em]">
                    카카오톡 상담
                  </a>
                </li>
                <li><Link href="/privacy" className="hover:text-white transition-colors tracking-[-0.01em]">개인정보처리방침</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 space-y-3 text-[13px] text-white/30">
          <p className="leading-[1.7] tracking-[-0.01em] text-white/50">
            본 사이트는 특정 보험상품의 광고가 아닙니다.
            보험상품의 세부 내용은 상담 시 상품설명서 및 가입설계서를 통해 확인하시기 바랍니다.
          </p>
          <p className="tracking-[-0.01em]">
            한기현 &nbsp;|&nbsp; 우수인증 설계사/대리점 · 인증번호 2026-26071
          </p>
          <p className="tracking-[-0.01em]">
            영진에셋 준법감시 심의필 제2026-581호 &nbsp;|&nbsp; 심의일 2026.08.10 &nbsp;|&nbsp; 유효기간 2026.08.10 ~ 2027.08.09
          </p>
          <p className="tracking-[-0.01em]">© 2026 인슈픽. All rights reserved.</p>
        </div>

        <div className="border-t border-white/5 pt-6 mt-4 space-y-3 text-[11px] text-white/20 leading-[1.7]">
          <p>
            생명·손해보험협회 등록번호 : 202111-1710-1032 &nbsp;|&nbsp; 영진에셋 보험대리점 등록번호 : 2005058036
          </p>
          <p>
            보험계약자가 기존 보험계약을 해지하고 새로운 보험계약을 체결하는 과정에서
            질병이력, 연령증가 등으로 가입 가능한 담보와 가입금액, 보험료는 달라질 수 있습니다.
            가입 상품에 따라 새로운 면책기간 적용 및 보장 제한 등 기타 불이익이 발생할 수 있습니다.
            내부 심사기준에 따라 가입이 거절될 수 있습니다.
          </p>
          <p>
            상기 내용은 모집종사자 개인의 의견이며, 계약 체결에 따른 이익 또는 손실은 보험 계약자 등에게 귀속됩니다.
            위 내용은 요약된 것으로 보다 자세한 내용은 보험약관 및 상품설명서를 반드시 확인하시기 바랍니다.
          </p>
          <p>
            한기현 &nbsp;|&nbsp; 영진에셋 보험대리점 &nbsp;|&nbsp; ☎ 010-9870-9138
          </p>
        </div>
      </div>
    </footer>
  )
}
