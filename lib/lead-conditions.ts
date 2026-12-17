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

/** 마지막 항목은 직접 입력칸을 엽니다. 최소 금액은 PREMIUM_MIN_TEXT 참고. */
export const PREMIUM_CUSTOM = '직접 입력'
export const PREMIUMS = ['30만원', '50만원', '100만원', '150만원', '200만원', PREMIUM_CUSTOM] as const
/** 상품 최소 보험료. 바뀌면 이 한 줄만 고치세요. */
export const PREMIUM_MIN_TEXT = '최소 10만원부터 넣으실 수 있습니다'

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

/* ── 상속 종신보험 ──────────────────────────────────────── */

/**
 * 희망 사망보험금.
 * 종신은 연금처럼 '매달 얼마'가 아니라 '한 번에 얼마'를 정하는 상품이라
 * 금액 단위를 연금 쪽과 따로 둡니다.
 */
export const DEATH_BENEFITS = ['5천만원', '1억원', '2억원', '3억원 이상'] as const

/** 위 보기에 없으면 직접 적게 합니다. */
export const DEATH_BENEFIT_CUSTOM = '직접 입력'

/**
 * 생년월일 — 종신은 보험나이로 보험료가 갈려서 연·월·일을 다 받습니다.
 * (연금은 출생연도만 받습니다. 비교요약서를 뽑는 데 그만큼이면 충분합니다.)
 */
export function validBirthDate(y: string, m: string, d: string): boolean {
  if (!/^\d{4}$/.test(y) || !/^\d{1,2}$/.test(m) || !/^\d{1,2}$/.test(d)) return false
  const Y = Number(y), M = Number(m), D = Number(d)
  if (Y < BIRTH_YEAR_MIN || Y > birthYearMax()) return false
  if (M < 1 || M > 12 || D < 1 || D > 31) return false
  // 2월 30일 같은 날짜를 걸러냅니다
  const dt = new Date(Y, M - 1, D)
  return dt.getFullYear() === Y && dt.getMonth() === M - 1 && dt.getDate() === D
}

/** YYYY-MM-DD 로 맞춥니다. */
export function toBirthDate(y: string, m: string, d: string): string {
  return `${y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}`
}
