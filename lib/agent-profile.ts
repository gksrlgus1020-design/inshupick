/**
 * 설계사 소개에 들어갈 신뢰 요소.
 *
 * ⚠️ 비어 있는 값은 화면에 아예 나오지 않습니다.
 *    빈 자리나 가짜 값이 공개되면 안 되기 때문입니다.
 *    실제 값을 채우면 그 블록이 저절로 나타납니다.
 *
 * TODO(운영자 입력) — 아래 값을 채워 주세요.
 */

export const PROFILE = {
  /** 프로필 사진 — public/ 에 넣고 '/파일명' 으로. 예: '/agent.jpg' */
  photo: '',

  /** 경력 — 숫자만. 예: 12 (년). 0 이면 안 나옵니다. */
  yearsOfExperience: 0,

  /**
   * 보유 자격 — 실제로 가지고 계신 것만.
   * 예: ['생명보험 설계사', '손해보험 설계사', '변액보험 판매관리사']
   */
  certifications: [] as string[],

  /**
   * 한 줄 소개 — 어떤 상담을 주로 하시는지.
   * 예: '은퇴를 앞둔 분들의 노후 현금흐름과 자산 이전을 주로 다룹니다.'
   */
  intro: '',
} as const

/** 상담 원칙 — 이건 이미 사이트 곳곳에서 쓰는 내용이라 채워 둡니다 */
export const PRINCIPLES = [
  {
    title: '맞지 않으면 맞지 않는다고 말합니다',
    desc: '특정 보험사에 소속되지 않아, 한 상품을 밀어야 할 이유가 없습니다. 다른 방법이 나으면 그쪽을 안내합니다.',
  },
  {
    title: '단점을 먼저 말씀드립니다',
    desc: '중도 해지 손실, 유지 부담처럼 나중에 문제가 되는 것부터 설명합니다. 좋은 점만 듣고 결정하면 오래 못 갑니다.',
  },
  {
    title: '결정은 재촉하지 않습니다',
    desc: '그 자리에서 정하지 않으셔도 됩니다. 비교해 보시고 편하실 때 알려주세요.',
  },
] as const

export function hasProfileExtras(): boolean {
  return Boolean(
    PROFILE.photo ||
      PROFILE.yearsOfExperience > 0 ||
      PROFILE.certifications.length > 0 ||
      PROFILE.intro
  )
}
