/**
 * 홈 첫 화면에 쓰는 상품 수치 — 여기 한 곳에만 적습니다.
 *
 * ┌────────────────────────────────────────────────────────────────┐
 * │  7% 는 수익률도 이자율도 아닙니다.                                │
 * │  "연금기준금액을 계산할 때 쓰는 연단리 이율" 입니다.               │
 * │  그래서 7% 가 보이는 화면에는 아래가 반드시 같이 보여야 합니다.     │
 * │    · 연단리라는 것 + 적용 기간                                   │
 * │    · 중도 해지하면 적용되지 않는다는 고지                         │
 * │    · 기준일                                                     │
 * └────────────────────────────────────────────────────────────────┘
 *
 * ⚠️ 값을 지어내지 마세요. 전부 상품안내장에서 그대로 옮겨 적습니다.
 *    TODO 가 남은 항목은 화면에 아예 나오지 않습니다(빈 괄호 노출 방지).
 *    필수값(guaranteePeriod·referenceDate)이 하나라도 비어 있으면
 *    7% 히어로 자체가 꺼지고 기존 히어로가 나옵니다. → heroOfferReady()
 *
 * ⚠️ 이 화면 문구를 바꾸면 영진에셋 준법감시 재심의 대상입니다.
 *    현재 심의필 제2026-581호는 '지금 문구'에 대한 것입니다.
 *    동료 설계사의 심의는 그분 사이트에만 적용됩니다.
 */

export const HERO_OFFER = {
  /** 가입제안서 19쪽 — 금리연동형 저축성보험 */
  productType: '비변액(금리연동형) 연금보험',

  /** 최저보증 이율 */
  guaranteeRate: '7%',

  /** 무엇에 적용되는 이율인지. 이 문구를 빼면 수익률로 오인됩니다. */
  guaranteeBasis: '최저연금기준금액 연단리',

  /** 적용 기간 — 전체. 하단 고지에 그대로 들어갑니다. 가입제안서 3·12쪽 */
  guaranteePeriod: '계약일부터 20년까지 연단리 7%, 이후 연금개시까지 5%',

  /**
   * 제목 아래 조건 줄에 쓰는 짧은 기간 표기.
   * 7% 가 언제까지인지는 제목과 같은 화면에 반드시 있어야 합니다.
   * 이 값을 비우지 마세요. 비우면 7% 만 남습니다.
   */
  guaranteePeriodShort: '계약일부터 20년까지',

  /** 기준일. 이율이 바뀌면 같이 갱신해야 합니다.
   *  받은 자료가 상품안내장이 아니라 가입제안서라 그대로 적습니다. */
  referenceDate: '2026년 12월 17일 가입제안서 기준',

  /** 가입 가능 나이 — 제안서에 가입나이 범위가 없습니다(연금개시나이 55~80세만 있음).
   *  화면에 아직 안 씁니다. */
  entryAge: 'TODO(운영자 확인: 상품안내장의 가입 가능 나이)',

  /** 변액이면 true → "실제 연금액은 투자수익률에 따라 달라질 수 있음" 고지가 붙습니다. */
  isVariable: false,
} as const

/**
 * 제목 둘째 줄 — 5초마다 돌아갑니다.
 *
 * ⚠️ 여기에 수익률·원금 보장을 뜻하는 말을 쓰지 마세요.
 *    "1위 / 추천 / 최고" 같은 말도 안 됩니다.
 *    둘째 줄이 뭐로 바뀌든 바로 아래 조건 줄(연단리 + 기간)은 그대로 있습니다.
 */
export const HERO_LINES = [
  '나는 매달 얼마나 받을까?',
  '같은 7%인데 금액이 다릅니다',
  '65세부터 매달, 얼마일까요?',
  '비교해 보기 전엔 모릅니다',
] as const

/** TODO 이거나 비어 있으면 '없는 값'으로 봅니다. */
function missing(v: string): boolean {
  const s = v.trim()
  return s === '' || s.startsWith('TODO')
}

/** 화면에 쓸 값. 없으면 null — 호출하는 쪽에서 그 줄을 통째로 빼세요. */
export function heroField(v: string): string | null {
  return missing(v) ? null : v.trim()
}

/**
 * 7% 히어로를 켜도 되는지.
 *
 * 기간과 기준일이 없으면 7% 를 띄울 수 없습니다. 숫자만 띄우고
 * 조건을 빼면 그게 과장 광고가 됩니다. 그래서 둘 다 채워질 때까지는
 * 기존 히어로가 나갑니다.
 */
export function heroOfferReady(): boolean {
  return !missing(HERO_OFFER.guaranteePeriod) && !missing(HERO_OFFER.referenceDate)
}

/** 제목 바로 아래 조건 줄. 있는 값만 이어 붙입니다. */
export function conditionLine(): string {
  const o = HERO_OFFER
  const parts = [`${o.guaranteeBasis} ${o.guaranteeRate}`]
  const period = heroField(o.guaranteePeriodShort)
  if (period) parts.push(period)
  return parts.join(' · ')
}

/** 히어로 하단 고지. 접지 않고 항상 보이게 둡니다. */
export function heroNotices(): string[] {
  const o = HERO_OFFER
  const out: string[] = []
  const period = heroField(o.guaranteePeriod)
  if (period) out.push(`최저보증이율은 ${period}가 적용됩니다.`)
  out.push(
    '최저보증은 연금 개시 시 연금기준금액에 적용되며, 중도 해지 시에는 적용되지 않고 ' +
      '해지환급금이 납입보험료보다 적을 수 있습니다.',
  )
  if (o.isVariable) {
    out.push('변액보험으로, 실제 연금액은 투자수익률에 따라 달라질 수 있습니다.')
  }
  out.push('비과세는 세법에서 정한 요건(납입·유지 기간 등)을 충족해야 적용됩니다.')
  const ref = heroField(o.referenceDate)
  if (ref) out.push(`${ref}. 자세한 내용은 상품설명서와 약관을 확인하세요.`)
  return out
}
