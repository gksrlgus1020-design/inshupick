/**
 * 개인정보 관련 고정값.
 *
 * 처리방침(`/privacy`)과 상담 폼 동의 문구가 **같은 값을 쓰도록** 여기 모았습니다.
 * 두 곳이 어긋나면 그 자체가 개인정보보호법 위반입니다(제15조 제2항).
 * 수집 항목을 늘리거나 줄이면 반드시 이 파일부터 고치세요.
 */

/**
 * 폼에서 실제로 받는 항목 — 화면에 그대로 보여줍니다.
 *
 * 폼이 1단계(접수)와 2단계(선택)로 나뉘어 있습니다.
 * required 는 1단계에서 반드시 받는 것, optional 은 접수 뒤 2단계에서
 * 받되 안 쓰고 넘어갈 수 있는 것입니다.
 *
 * ⚠️ 폼에 입력칸을 하나라도 추가하면 여기부터 고치세요.
 *    여기 없는 항목을 받으면 그 자체가 개인정보보호법 위반입니다.
 *    (components/LeadForm.tsx = 1단계, components/LeadDetailForm.tsx = 2단계)
 */
export const COLLECTED = {
  /** 1단계 — 이것만 있으면 접수됩니다 */
  required: [
    '이름',
    '연락처(휴대전화번호)',
    '연락 방법(문자·카카오톡·전화)',
    '관심 상품',
  ],
  /**
   * 연금 비교요약서를 뽑을 때만 받는 조건.
   * 홈 첫 화면 카드에서 받습니다. 상속 종신 상담에는 나오지 않고 저장도 되지 않습니다.
   */
  pension: [
    '성별',
    '출생연도',
    '희망 월 납입액',
    '납입기간',
    '연금 개시 희망 나이',
  ],
  /**
   * 상속 종신 상담에서만 받는 조건.
   * 종신은 보험나이로 보험료가 갈려서 생년월일을 받습니다.
   * 연금 상담에는 나오지 않고 저장도 되지 않습니다.
   */
  life: [
    '성별',
    '생년월일',
    '희망 사망보험금',
  ],
  /** 2단계 — 접수 뒤에 여쭙고, 안 쓰셔도 됩니다 */
  optional: [
    '준비 목적',
    '연령대',
    '생각하시는 규모(월 납입 수준)',
    '통화하기 편한 시간',
    '남기실 말씀',
  ],
  auto: ['접속 기록', '쿠키', '광고 식별 정보(메타 픽셀)'],
} as const

/**
 * 수집·이용 목적.
 *
 * ⚠️ 화면 세 곳(동의 문구 · /privacy · 이 파일)이 같은 문장을 쓰도록
 *    여기 한 곳에만 둡니다. 어느 한 곳만 고치지 마세요.
 */
export const PURPOSE = '연금·종신 비교 자료 작성 및 발송, 상담 신청 접수 및 상담 연락' as const

/**
 * 보유·이용 기간.
 *
 * TODO(운영자 확인) — 운영자가 확정해 주시면 이 값만 고치면
 *                     처리방침과 폼 동의 문구가 함께 바뀝니다.
 * 확정 전까지는 화면에 "확인 중"으로 표시되고, 임의의 기간을 적지 않습니다.
 */
export const RETENTION: { label: string; confirmed: boolean } = {
  label: '',
  confirmed: false,
}

export const RETENTION_TEXT = RETENTION.confirmed
  ? RETENTION.label
  : '보유 기간을 확정하는 중입니다. 확정 전까지는 상담 목적이 끝나는 대로 지체 없이 파기합니다.'

/**
 * 개인정보 보호책임자.
 *
 * TODO(운영자 확인) — 이메일을 받으면 email 을 채우고 emailConfirmed 를 true 로.
 * 비어 있으면 화면에서 이메일 줄이 아예 나오지 않습니다 (빈칸·가짜값 노출 방지).
 */
export const PRIVACY_OFFICER = {
  name: '한기현',
  role: '개인정보 보호책임자',
  phone: '010-9870-9138',
  email: '',
  emailConfirmed: false,
} as const

/** 국외 이전 — 개인정보보호법 제28조의8, 2023.9.15 개정 기준 공개 항목 */
export const OVERSEAS_TRANSFERS = [
  {
    company: 'Supabase, Inc.',
    country: '미국',
    items: '상담 신청 정보(이름, 연락처, 상담 내용)',
    when: '상담 신청 시점에 네트워크를 통해 전송',
    purpose: '상담 신청 내역 저장·관리',
    retention: '위 보유 기간과 같음',
    contact: 'privacy@supabase.io',
    // TODO(운영자 확인) — Supabase 프로젝트의 실제 데이터 리전.
    // 서울(ap-northeast-2)이면 국내 저장이므로 이 항목을 고쳐야 합니다.
    regionConfirmed: false,
  },
  {
    company: 'Meta Platforms, Inc.',
    country: '미국',
    items: '쿠키, 광고 식별 정보, 페이지 방문·상담 신청 발생 여부',
    when: '해당 페이지 방문·행동 발생 시 실시간 전송',
    purpose: '광고 성과 측정',
    retention: 'Meta 의 정책에 따름',
    contact: 'https://www.facebook.com/privacy/policy',
    regionConfirmed: true,
  },
] as const

/** 거부 방법 안내 — 법상 필수 고지 */
export const REFUSAL_NOTICE =
  '개인정보 수집·이용에 동의하지 않으실 수 있습니다. 다만 이름과 연락처는 상담 연락에 반드시 필요하여, ' +
  '동의하지 않으시면 상담 신청이 어렵습니다. 전화(010-9870-9138)로는 동의 없이도 문의하실 수 있습니다.'

export const MARKETING_NOTICE =
  '보험 관련 정보나 안내를 문자·카카오톡으로 받아보실 수 있습니다. ' +
  '동의하지 않으셔도 상담 신청에는 아무 지장이 없습니다. 언제든 수신을 거부하실 수 있습니다.'
