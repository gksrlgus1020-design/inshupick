/**
 * "신청하시면 이렇게 연락드려요" 안내 — 문구와 값을 여기 한 곳에 둡니다.
 *
 * ⚠️ 여기 적는 건 전부 고객에게 하는 약속입니다.
 *    지킬 수 있는 것만 적으세요. 못 지킬 약속은 안 쓰느니만 못합니다.
 *
 * 운영자 확인(2026-12-17)
 *   · 연락 시점 — 구체적인 시각(예: "평일 17시")은 쓰지 않기로 함.
 *     지킬 수 있는 선에서 "보통 하루 안에" 로 표현.
 *   · 카카오 — pf.kakao.com 채널이므로 '친구 아님' 안내 불필요.
 */

import { AGENT } from './site-config'

export const CONTACT_PROCESS = {
  plannerName: AGENT.name,
  phone: AGENT.phone,
  kakaoUrl: 'https://pf.kakao.com/_jYxaPX/chat',

  /** 언제 연락하는지. 시각을 박지 않는다. */
  timing: '보통 하루 안에',
  /** 늦어질 때의 상한 */
  timingLatest: '늦어도 다음 영업일 안에는',

  /** 개인 카카오톡이면 true → '친구 아님' 안내가 붙습니다. 지금은 채널이라 false. */
  isPersonalKakao: false,

  /** 첫 연락 때 보내는 자료 — 상품별 */
  materials: {
    'pension-tax-free': '납입 기간별 비교표',
    'inheritance-life': '상속 준비 체크리스트',
    default: '조건에 맞춘 안내 자료',
  } as Record<string, string>,
} as const

export function materialFor(slug?: string): string {
  if (!slug) return CONTACT_PROCESS.materials.default
  return CONTACT_PROCESS.materials[slug] ?? CONTACT_PROCESS.materials.default
}

/** 3단계 안내 문구 */
export function steps(slug?: string) {
  const c = CONTACT_PROCESS
  return [
    {
      title: '신청 직후',
      body:
        '접수 화면에 담당 설계사 이름과 연락처가 바로 보입니다. ' +
        '모르는 번호로 오해하지 않으시도록 저장해 두시면 편합니다.' +
        (c.isPersonalKakao
          ? " 개인 카카오톡이라 처음에는 '친구 아님'으로 보일 수 있습니다."
          : ''),
    },
    {
      title: c.timing,
      body:
        `고르신 방법(문자·카카오톡·전화)으로 먼저 인사드리고, 말씀하신 조건에 맞춰 준비한 ` +
        `${materialFor(slug)}를 보내드립니다. 신청이 늦은 시간이거나 주말이면 ` +
        `${c.timingLatest} 연락드립니다.`,
    },
    {
      title: '자료를 보신 뒤',
      body:
        '궁금한 점은 편하신 방법으로 물어보세요. ' +
        '통화나 만남은 원하실 때만, 편하신 시간에 맞춰 드립니다.',
    },
  ]
}

export const REASSURANCE = [
  '상담은 무료이고, 가입 여부는 상담 후 고객님이 정하십니다.',
  "'그만'이라고 보내주시면 더 연락드리지 않습니다. 신청 정보의 보관·삭제는 개인정보처리방침에 따릅니다.",
] as const
