/**
 * 예상 연금액 — 나이대별 가입설계서 숫자를 담는 곳.
 *
 * ┌──────────────────────────────────────────────────────────┐
 * │  숫자는 전부 실제 가입설계서에서 그대로 옮겨 적습니다.         │
 * │  중간값을 계산하거나 추정해서 채우지 않습니다.                │
 * └──────────────────────────────────────────────────────────┘
 *
 * plans 가 비어 있으면 화면에 표 대신 "상담에서 알려드립니다" 안내만 나옵니다.
 * 그래서 숫자 없이 배포해도 잘못된 금액이 노출되지 않습니다.
 *
 * ── 채우기 전 확인 ────────────────────────────────────────────
 *  1. 영진에셋 준법감시 심의를 이 내용으로 받으셨는지
 *     (예상 연금액 표는 보험안내자료에 해당합니다)
 *  2. 해당 보험사의 광고 심의가 따로 필요한지
 *  3. basisDate 에 설계서 작성 기준일을 적었는지
 *     → 적용 이율이 바뀌면 금액과 기준일을 같이 갱신해야 합니다
 *     → 3개월 넘게 안 고치면 화면에 경고가 뜹니다
 *  4. rate 에 단리인지 복리인지 반드시 적었는지
 *     → '최저보증 연단리 5%' 처럼. 이걸 빼면 복리로 오인됩니다.
 */

export interface PlanRow {
  /** 매달 내는 보험료 (원) */
  premium: number
  /** 설계서상 연금 개시 후 받는 월 연금액 (원) */
  monthlyPension: number
  /** 설계서상 총 납입 보험료 (원). 모르면 0 */
  totalPaid: number
}

export interface AgePlan {
  /** 설계 기준 나이 */
  age: number
  /** '남' | '여' — 설계서 기준 */
  gender: string
  /** 예: '10년납' */
  payTerm: string
  /** 예: '65세 개시 · 20년 확정형' */
  payout: string
  /** 같은 조건에서 보험료만 다른 줄들 */
  rows: PlanRow[]
}

export interface SamplePlan {
  /** 화면에 표시할지 — 심의 전에는 false */
  enabled: boolean
  /** 보험사명 */
  insurer: string
  /** 상품 정식 명칭 — 설계서에 적힌 그대로 */
  productName: string
  /** 예: '최저보증 연단리 5% 적용' — 단리/복리를 반드시 밝힙니다 */
  rate: string
  /** 설계서 기준일 'YYYY-MM-DD' */
  basisDate: string
  /** 나이대별 설계 */
  plans: AgePlan[]
  /** 이 표에 대한 심의 번호 */
  reviewNo?: string
}

/* ════════════════════════════════════════════════════════════
 *  ↓↓↓  여기만 채우시면 됩니다  ↓↓↓
 * ════════════════════════════════════════════════════════════ */

export const SAMPLE_PLAN: SamplePlan = {
  enabled: false, // 숫자 다 채우고 심의 끝나면 true

  insurer: '',
  productName: '',
  rate: '',
  basisDate: '',

  plans: [
    // 설계서대로 그대로 옮겨 적으세요. 보기:
    //
    // {
    //   age: 40,
    //   gender: '남',
    //   payTerm: '10년납',
    //   payout: '65세 개시 · 20년 확정형',
    //   rows: [
    //     { premium: 300_000,   monthlyPension: 0, totalPaid: 0 },
    //     { premium: 500_000,   monthlyPension: 0, totalPaid: 0 },
    //     { premium: 1_000_000, monthlyPension: 0, totalPaid: 0 },
    //   ],
    // },
  ],

  reviewNo: '',
}

/* ════════════════════════════════════════════════════════════ */

/** 보여줄 수 있는 상태인지 */
export function planReady(p: SamplePlan = SAMPLE_PLAN): boolean {
  return (
    p.enabled &&
    Boolean(p.insurer && p.productName && p.basisDate) &&
    p.plans.length > 0 &&
    p.plans.every(
      (a) =>
        a.rows.length > 0 && a.rows.every((r) => r.premium > 0 && r.monthlyPension > 0)
    )
  )
}

/** 설계서 기준일이 오래됐는지 — 갱신을 잊지 않게 화면에 경고를 띄운다 */
export function planStale(p: SamplePlan = SAMPLE_PLAN, months = 3): boolean {
  if (!p.basisDate) return false
  const d = new Date(p.basisDate)
  if (Number.isNaN(d.getTime())) return false
  const limit = new Date()
  limit.setMonth(limit.getMonth() - months)
  return d < limit
}

/** 가장 가까운 나이대 설계를 고른다 — 없는 나이를 만들어내지 않는다 */
export function nearestPlan(age: number, p: SamplePlan = SAMPLE_PLAN): AgePlan | null {
  if (p.plans.length === 0) return null
  return p.plans.reduce((best, cur) =>
    Math.abs(cur.age - age) < Math.abs(best.age - age) ? cur : best
  )
}
