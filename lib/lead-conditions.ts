/**
 * 히어로 오른쪽 카드의 문장형 조건 입력.
 *
 * 나이는 출생연도(네 자리)로 받습니다. 생년월일까지는 받지 않습니다.
 * 비교요약서를 뽑는 데는 몇 년생인지면 충분하고, 월·일은 그만큼 더 민감합니다.
 * 받는 항목을 늘리면 lib/privacy-config.ts 의 COLLECTED 도 같이 고쳐야 합니다.
 */

export const GENDERS = ['남자', '여자'] as const

/** 출생연도 입력 범위. 만 15세 미만은 받지 않습니다. */
export const BIRTH_YEAR_MIN = 1930
export const birthYearMax = () => new Date().getFullYear() - 15

/** 네 자리 숫자이고 범위 안이면 참 */
export function validBirthYear(v: string): boolean {
  if (!/^\d{4}$/.test(v)) return false
  const n = Number(v)
  return n >= BIRTH_YEAR_MIN && n <= birthYearMax()
}

export const PREMIUMS = ['30만원', '50만원', '100만원', '150만원', '200만원', '상담 시 결정'] as const

export const PAY_YEARS = ['5년', '7년', '10년', '12년', '15년', '20년'] as const

/** 연금 개시 나이 — 60세부터 75세까지 */
export const START_AGES = Array.from({ length: 16 }, (_, i) => `${60 + i}세`)

export const DEFAULTS = {
  premium: '50만원',
  payYears: '10년',
  startAge: '65세',
} as const

/**
 * 2단계(완료 화면)에서 쓰는 연령대.
 * 1단계에서 출생연도를 이미 받았다면 2단계에서는 묻지 않습니다.
 */
export const AGE_BANDS = ['30대 이하', '40대', '50대', '60대 이상'] as const
