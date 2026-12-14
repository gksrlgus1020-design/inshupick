/**
 * 노후 부족자금 계산.
 *
 * ⚠️ 이 계산기가 하지 않는 것 — 의도적입니다.
 *   특정 보험상품에 얼마를 넣으면 연금을 얼마 받는지는 계산하지 않습니다.
 *   그건 보험사의 공시이율·적용이율이 들어간 "가입설계서"에서만 나올 수 있고,
 *   웹사이트에서 예상 수령액을 보여주는 것은 광고 규제 대상입니다.
 *
 * 이 계산기가 하는 것
 *   고객 본인의 희망 생활비와 국민연금 예상액만 가지고
 *   "은퇴 후 매달 얼마가 비는지"를 계산합니다. 상품과 무관한 숫자입니다.
 *
 * 계산은 전부 실질(현재 가치) 기준입니다.
 *   물가상승률을 따로 더하지 않는 대신 수익률도 실질수익률을 씁니다.
 *   그래야 "지금 돈으로 월 300만 원"이라는 감각이 그대로 유지됩니다.
 */

/** 통계청 소비자물가지수 장기 평균 근사치 */
export const INFLATION_RATE = 0.025

/** 기본 실질수익률 가정 — 보수적으로 잡는다. 사용자가 바꿀 수 있다. */
export const DEFAULT_REAL_RETURN = 0.02

/** 통계청 생명표 기준 기대수명을 감안한 기본값 */
export const DEFAULT_LIFE_END = 90

/** 국민연금공단 노령연금 평균 수급액 근사치 (월, 원) */
export const DEFAULT_NPS = 650_000

export interface CalcInput {
  /** 현재 나이 */
  age: number
  /** 은퇴 희망 나이 */
  retireAge: number
  /** 몇 살까지 쓸 돈을 준비할지 */
  lifeEnd: number
  /** 은퇴 후 희망하는 월 생활비 — 지금 돈 기준 */
  monthlyWant: number
  /** 국민연금 등 이미 확보된 월 수입 — 지금 돈 기준 */
  monthlyFixed: number
  /** 실질수익률 가정 (연, 소수) */
  realReturn: number
}

export interface CalcResult {
  /** 은퇴까지 남은 햇수 */
  yearsToRetire: number
  /** 은퇴 후 쓰는 기간(년) */
  yearsInRetirement: number
  /** 매달 비는 금액 — 지금 돈 기준 */
  monthlyGap: number
  /** 은퇴 시점에 모여 있어야 하는 돈 — 지금 돈 기준 */
  lumpNeeded: number
  /** 지금부터 은퇴까지 매달 모아야 하는 금액 */
  monthlySave: number
  /** 물가만 반영했을 때 은퇴 시점의 체감 생활비 (명목) */
  monthlyWantAtRetire: number
  /** 계산이 성립하지 않는 입력이면 사유 */
  issue: string | null
}

export function calcRetirement(input: CalcInput): CalcResult {
  const { age, retireAge, lifeEnd, monthlyWant, monthlyFixed, realReturn } = input

  const yearsToRetire = retireAge - age
  const yearsInRetirement = lifeEnd - retireAge

  const base: CalcResult = {
    yearsToRetire,
    yearsInRetirement,
    monthlyGap: 0,
    lumpNeeded: 0,
    monthlySave: 0,
    monthlyWantAtRetire: 0,
    issue: null,
  }

  if (yearsToRetire <= 0) {
    return { ...base, issue: '은퇴 나이를 현재 나이보다 크게 잡아 주세요.' }
  }
  if (yearsInRetirement <= 0) {
    return { ...base, issue: '준비 기간을 은퇴 나이보다 뒤로 잡아 주세요.' }
  }

  const monthlyGap = Math.max(0, monthlyWant - monthlyFixed)

  // 은퇴 시점의 체감 생활비 — 물가만 반영한 명목 금액
  const monthlyWantAtRetire = Math.round(
    monthlyWant * Math.pow(1 + INFLATION_RATE, yearsToRetire)
  )

  if (monthlyGap === 0) {
    return {
      ...base,
      monthlyGap: 0,
      monthlyWantAtRetire,
      issue: null,
    }
  }

  const rm = realReturn / 12
  const nRetire = yearsInRetirement * 12
  const nSave = yearsToRetire * 12

  // 은퇴 시점에 있어야 하는 돈 (연금현가)
  const lumpNeeded =
    rm === 0
      ? monthlyGap * nRetire
      : (monthlyGap * (1 - Math.pow(1 + rm, -nRetire))) / rm

  // 그 돈을 만들기 위해 지금부터 매달 모아야 하는 금액 (적립형)
  const monthlySave =
    rm === 0 ? lumpNeeded / nSave : (lumpNeeded * rm) / (Math.pow(1 + rm, nSave) - 1)

  return {
    yearsToRetire,
    yearsInRetirement,
    monthlyGap: Math.round(monthlyGap),
    lumpNeeded: Math.round(lumpNeeded),
    monthlySave: Math.round(monthlySave),
    monthlyWantAtRetire,
    issue: null,
  }
}

/** 1_234_000 → "123만 원" / 345_000_000 → "3억 4,500만 원" */
export function won(n: number): string {
  if (n <= 0) return '0원'
  const uk = Math.floor(n / 100_000_000)
  const man = Math.round((n % 100_000_000) / 10_000)

  if (uk > 0 && man > 0) return `${uk}억 ${man.toLocaleString('ko-KR')}만 원`
  if (uk > 0) return `${uk}억 원`
  if (man > 0) return `${man.toLocaleString('ko-KR')}만 원`
  return `${n.toLocaleString('ko-KR')}원`
}

/* ──────────────────────────────────────────────────────────────
 * 반대 방향 계산 — "매달 ○○만 원씩 넣으면 은퇴 후 월 얼마"
 *
 * ⚠️ 이것도 특정 상품의 수익률이 아닙니다.
 *    사용자가 직접 고른 실질수익률로 돌리는 단순 복리 계산입니다.
 *    보험사의 공시이율·환급률을 쓰면 그 순간 보험안내자료가 되어
 *    준법감시 심의 대상이 됩니다. 그래서 가정값은 화면에 드러내고,
 *    사용자가 바꿀 수 있게 둡니다.
 * ────────────────────────────────────────────────────────────── */

export interface ReverseInput {
  age: number
  retireAge: number
  lifeEnd: number
  /** 지금부터 매달 넣을 금액 */
  monthlySave: number
  realReturn: number
}

export interface ReverseResult {
  yearsToRetire: number
  yearsInRetirement: number
  /** 은퇴 시점에 모이는 돈 — 지금 돈 기준 */
  lumpAtRetire: number
  /** 그 돈으로 받을 수 있는 월 연금 — 지금 돈 기준 */
  monthlyIncome: number
  /** 실제로 넣는 원금 합계 */
  totalPaid: number
  issue: string | null
}

export function calcReverse(input: ReverseInput): ReverseResult {
  const { age, retireAge, lifeEnd, monthlySave, realReturn } = input

  const yearsToRetire = retireAge - age
  const yearsInRetirement = lifeEnd - retireAge

  const base: ReverseResult = {
    yearsToRetire,
    yearsInRetirement,
    lumpAtRetire: 0,
    monthlyIncome: 0,
    totalPaid: 0,
    issue: null,
  }

  if (yearsToRetire <= 0) {
    return { ...base, issue: '은퇴 나이를 현재 나이보다 크게 잡아 주세요.' }
  }
  if (yearsInRetirement <= 0) {
    return { ...base, issue: '준비 기간을 은퇴 나이보다 뒤로 잡아 주세요.' }
  }

  const rm = realReturn / 12
  const nSave = yearsToRetire * 12
  const nRetire = yearsInRetirement * 12

  const lumpAtRetire =
    rm === 0 ? monthlySave * nSave : (monthlySave * (Math.pow(1 + rm, nSave) - 1)) / rm

  const monthlyIncome =
    rm === 0
      ? lumpAtRetire / nRetire
      : (lumpAtRetire * rm) / (1 - Math.pow(1 + rm, -nRetire))

  return {
    yearsToRetire,
    yearsInRetirement,
    lumpAtRetire: Math.round(lumpAtRetire),
    monthlyIncome: Math.round(monthlyIncome),
    totalPaid: monthlySave * nSave,
    issue: null,
  }
}
