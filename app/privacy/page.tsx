import type { Metadata } from 'next'
import Link from 'next/link'
import {
  COLLECTED,
  PURPOSE,
  RETENTION_TEXT,
  PRIVACY_OFFICER,
  OVERSEAS_TRANSFERS,
  REFUSAL_NOTICE,
} from '@/lib/privacy-config'
import { AGENT } from '@/lib/site-config'

export const metadata: Metadata = {
  title: '개인정보 처리방침',
  description: '인슈픽이 수집하는 개인정보 항목과 이용·보관·파기 방법을 안내합니다.',
  alternates: { canonical: '/privacy' },
}

const EFFECTIVE = '2026년 12월 17일'

export default function PrivacyPage() {
  return (
    <main className="max-w-[760px] mx-auto px-5 md:px-6 py-16 md:py-20">
      <h1 className="text-[30px] md:text-[36px] font-bold text-ink-900 tracking-[-0.03em]">
        개인정보 처리방침
      </h1>
      <p className="text-[14px] text-ink-500 mt-3 tracking-[-0.01em]">시행일 {EFFECTIVE}</p>

      <p className="text-[15px] text-ink-700 leading-[1.85] tracking-[-0.01em] mt-7">
        {AGENT.name}({AGENT.company})은 이용자의 개인정보를 중요하게 생각하며,
        개인정보보호법 등 관련 법령을 지킵니다. 이 방침은 인슈픽(inshupick.kr)에서
        수집하는 개인정보가 무엇이고 어떻게 쓰이는지를 알려드리기 위한 것입니다.
      </p>

      <Section n="1" title="수집하는 개인정보 항목">
        <p>상담 신청 시 아래 항목을 받습니다.</p>
        <Table
          rows={[
            ['필수', COLLECTED.required.join(', ')],
            ['연금 상담 시', COLLECTED.pension.join(', ')],
            ['상속 종신 상담 시', COLLECTED.life.join(', ')],
            ['선택', COLLECTED.optional.join(', ')],
            ['자동 수집', COLLECTED.auto.join(', ')],
          ]}
        />
        <Callout>
          주민등록번호, 계좌·카드번호는 받지 않습니다. 건강 상태나 병력 같은 민감정보도
          홈페이지에서는 수집하지 않습니다. &lsquo;남기실 말씀&rsquo;에 건강 정보를 적지 말아
          주세요. 필요한 경우 상담 중에 따로 안내드립니다.
        </Callout>
      </Section>

      <Section n="2" title="수집·이용 목적">
        <p className="mb-3">{PURPOSE}</p>
        <ul>
          <li>보험 상담 신청 접수 및 연락</li>
          <li>연금 비교요약서 작성 및 발송 — 조건을 남겨주신 경우에 한함</li>
          <li>상담 내용에 맞춘 보험 정보 안내</li>
          <li>광고 성과 측정(메타 픽셀)</li>
          <li>마케팅 정보 발송 — <strong className="text-ink-900">별도로 동의하신 분에 한함</strong></li>
        </ul>
      </Section>

      <Section n="3" title="보유 및 이용 기간">
        <p>{RETENTION_TEXT}</p>
        <p>
          보유 기간이 끝나거나 처리 목적이 달성되면 지체 없이 파기합니다. 다만 다른 법령에서
          보존하도록 정한 경우에는 그 기간 동안 보관합니다.
        </p>
      </Section>

      <Section n="4" title="동의를 거부할 권리">
        <p>{REFUSAL_NOTICE}</p>
        <p>
          마케팅 정보 수신 동의는 선택 사항입니다. 동의하지 않으셔도 상담 신청과 상담 진행에
          아무런 불이익이 없습니다.
        </p>
      </Section>

      <Section n="5" title="제3자 제공">
        <p>
          이용자의 개인정보를 제3자에게 제공하지 않습니다. 다만 상담 과정에서 이용자가 특정
          보험사의 가입을 결정하신 경우, 그 절차에 필요한 범위에서 해당 보험사에 정보가 전달될 수
          있으며 이때는 별도로 안내하고 동의를 받습니다.
        </p>
        <p>법령에 따른 수사기관의 적법한 요구가 있는 경우에는 그에 따릅니다.</p>
      </Section>

      <Section n="6" title="처리 위탁 및 국외 이전">
        <p>서비스 운영을 위해 아래 업체에 개인정보 처리를 맡기고 있습니다.</p>
        <div className="overflow-x-auto mt-4">
          <table className="w-full text-left text-[13.5px] border-t border-border">
            <thead>
              <tr className="bg-surface">
                <th className="py-2.5 px-3 font-semibold text-ink-500 whitespace-nowrap">받는 자</th>
                <th className="py-2.5 px-3 font-semibold text-ink-500 whitespace-nowrap">국가</th>
                <th className="py-2.5 px-3 font-semibold text-ink-500">항목 · 목적</th>
              </tr>
            </thead>
            <tbody>
              {OVERSEAS_TRANSFERS.map((t) => (
                <tr key={t.company} className="border-t border-border align-top">
                  <td className="py-3 px-3 text-ink-900 font-medium whitespace-nowrap">
                    {t.company}
                    <span className="block text-[12px] text-ink-500 font-normal mt-0.5 break-all">
                      {t.contact}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-ink-700 whitespace-nowrap">{t.country}</td>
                  <td className="py-3 px-3 text-ink-700 leading-[1.7]">
                    {t.items}
                    <span className="block text-[12.5px] text-ink-500 mt-1">
                      {t.purpose} · {t.when} · 보유 {t.retention}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4">
          국외 이전을 원하지 않으시면 상담 신청 대신 전화({PRIVACY_OFFICER.phone})로 문의해
          주세요. 다만 홈페이지를 통한 상담 신청은 어렵습니다.
        </p>
      </Section>

      <Section n="7" title="파기 절차 및 방법">
        <ul>
          <li>
            <strong className="text-ink-900">절차</strong> — 보유 기간이 지나거나 처리 목적이
            끝나면 내부 방침에 따라 지체 없이 파기합니다.
          </li>
          <li>
            <strong className="text-ink-900">전자적 파일</strong> — 복구할 수 없는 방법으로
            영구 삭제합니다.
          </li>
          <li>
            <strong className="text-ink-900">종이 출력물</strong> — 분쇄하거나 소각합니다.
          </li>
        </ul>
      </Section>

      <Section n="8" title="안전성 확보 조치">
        <ul>
          <li>개인정보에 접근할 수 있는 사람을 최소한으로 제한합니다.</li>
          <li>데이터베이스는 접근 권한을 통제하고 있으며, 외부에서 목록을 조회할 수 없습니다.</li>
          <li>개인정보를 주고받는 구간은 암호화(HTTPS)합니다.</li>
          <li>서버 기록에 남는 이름·연락처는 가린 뒤 저장합니다.</li>
          <li>비밀번호를 받지 않으므로 비밀번호가 유출될 위험이 없습니다.</li>
        </ul>
      </Section>

      <Section n="9" title="쿠키 등 자동 수집 장치와 거부 방법">
        <p>
          광고 성과를 측정하기 위해 메타 픽셀을 사용합니다. 페이지 방문(PageView)과 상담 신청
          완료(Lead) 시점에 쿠키·광고 식별 정보가 전송되며,{' '}
          <strong className="text-ink-900">이름·연락처 등 개인을 알아볼 수 있는 정보는 보내지
          않습니다.</strong>
        </p>
        <p>쿠키는 브라우저 설정에서 거부하실 수 있습니다.</p>
        <ul>
          <li>
            <strong className="text-ink-900">Chrome</strong> — 설정 › 개인정보 보호 및 보안 ›
            서드 파티 쿠키
          </li>
          <li>
            <strong className="text-ink-900">Safari</strong> — 설정 › Safari › 사이트 간 추적 방지
          </li>
          <li>
            <strong className="text-ink-900">Edge</strong> — 설정 › 쿠키 및 사이트 권한
          </li>
        </ul>
        <p>쿠키를 거부하셔도 상담 신청을 포함한 사이트 이용에는 지장이 없습니다.</p>
      </Section>

      <Section n="10" title="정보주체의 권리와 행사 방법">
        <p>
          이용자는 언제든 본인의 개인정보에 대해 열람·정정·삭제·처리정지를 요구하실 수 있습니다.
          아래 연락처로 알려주시면 지체 없이 처리하고 결과를 알려드립니다.
        </p>
      </Section>

      <Section n="11" title="개인정보 보호책임자">
        <Table
          rows={[
            ['성명', PRIVACY_OFFICER.name],
            ['직책', PRIVACY_OFFICER.role],
            ['연락처', PRIVACY_OFFICER.phone],
            ...(PRIVACY_OFFICER.emailConfirmed && PRIVACY_OFFICER.email
              ? ([['이메일', PRIVACY_OFFICER.email]] as [string, string][])
              : []),
          ]}
        />
      </Section>

      <Section n="12" title="권익침해 구제 방법">
        <p>
          개인정보 침해로 상담이나 피해 구제가 필요하시면 아래 기관에 문의하실 수 있습니다.
        </p>
        <Table
          rows={[
            ['개인정보 침해신고센터', '(국번없이) 118 · privacy.kisa.or.kr'],
            ['개인정보 분쟁조정위원회', '1833-6972 · kopico.go.kr'],
            ['대검찰청 사이버수사과', '(국번없이) 1301 · spo.go.kr'],
            ['경찰청 사이버수사국', '(국번없이) 182 · ecrm.police.go.kr'],
          ]}
        />
      </Section>

      <Section n="13" title="처리방침의 변경">
        <p>
          법령이나 서비스 내용이 바뀌어 이 방침을 고칠 때에는 시행 7일 전부터 홈페이지에
          알립니다. 이용자에게 불리한 변경은 30일 전에 알립니다.
        </p>
        <Table
          rows={[
            [
              '2026년 12월 17일',
              '연금 상담 조건(성별·출생연도·희망 월 납입액·납입기간·연금 개시 희망 나이)과 상속 종신 상담 조건(성별·생년월일·희망 사망보험금) 수집 항목 추가, 수집·이용 목적 문구 정비',
            ],
            ['2026년 12월 17일', '시행 (취급 상품 변경에 따른 전면 개정)'],
          ]}
        />
      </Section>

      <div className="mt-14 pt-8 border-t border-border">
        <Link href="/" className="text-[15px] font-semibold text-primary hover:underline">
          ← 홈으로
        </Link>
      </div>
    </main>
  )
}

/* ── 조각 ──────────────────────────────────────────────── */

function Section({
  n,
  title,
  children,
}: {
  n: string
  title: string
  children: React.ReactNode
}) {
  return (
    <section className="mt-11">
      <h2 className="text-[18px] md:text-[19px] font-bold text-ink-900 tracking-[-0.025em] mb-4">
        {n}. {title}
      </h2>
      <div className="space-y-3 text-[15px] text-ink-700 leading-[1.85] tracking-[-0.01em] [&_ul]:space-y-2 [&_ul]:pl-5 [&_ul]:list-disc [&_li]:leading-[1.8]">
        {children}
      </div>
    </section>
  )
}

function Table({ rows }: { rows: [string, string][] }) {
  return (
    <div className="mt-3 border-t border-border">
      {rows.map(([k, v]) => (
        <div key={k} className="flex flex-col sm:flex-row gap-1 sm:gap-5 py-3 border-b border-border">
          <span className="text-[13.5px] font-semibold text-ink-500 sm:w-[150px] flex-shrink-0">
            {k}
          </span>
          <span className="text-[14.5px] text-ink-900 leading-[1.75]">{v}</span>
        </div>
      ))}
    </div>
  )
}

function Callout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-4 bg-surface-alt border border-border rounded-xl px-5 py-4 text-[14px] text-ink-700 leading-[1.8]">
      {children}
    </div>
  )
}
