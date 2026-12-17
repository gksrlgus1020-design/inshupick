/**
 * 히어로 오른쪽 카드의 문장형 조건 입력 선택지.
 *
 * 생년월일 대신 5세 단위 연령대를 받습니다.
 * 비교요약서를 만드는 데는 연령대면 충분하고, 생년월일은 그만큼 민감합니다.
 * 받는 항목을 늘리면 lib/privacy-config.ts 의 COLLECTED 도 같이 고쳐야 합니다.
 */

export const GENDERS = ['남자', '여자'] as const

/** 5세 단위 */
export const AGE_BANDS = [
  '30~34세',
  '35~39세',
  '40~44세',
  '45~49세',
  '50~54세',
  '55~59세',
  '60~64세',
  '65세 이상',
] as const

export const PREMIUMS = ['30만원', '50만원', '100만원', '200만원', '상담 시 결정'] as const

export const PAY_YEARS = ['5년', '7년', '10년', '12년', '15년', '20년'] as const

export const START_AGES = ['60세', '65세', '70세', '상담 시 결정'] as const

export const DEFAULTS = {
  premium: '50만원',
  payYears: '10년',
  startAge: '65세',
} as const
