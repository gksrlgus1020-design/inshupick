# 쓰지 않는 컴포넌트

펫보험 → 연금·상속·달러로 방향을 바꾸면서 쓰이지 않게 된 것들.
지워도 빌드에 영향이 없습니다.

| 파일 | 설명 |
|---|---|
| `HeroPhoto.tsx` | 강아지·고양이 사진 슬라이드. 새 히어로는 사진을 쓰지 않습니다. |
| `HeroHeadline.tsx` | 펫보험용 히어로 문구 애니메이션. 새 히어로에 문구가 직접 들어갑니다. |

펫보험 블로그 글 3편은 `content/_archive/` 에 있습니다.

## 노후자금 계산기 (2026-12-14 보류)

다시 만들기로 해서 잠시 빼놓음. 되살리려면:

| 파일 | 되돌릴 위치 |
|---|---|
| `PensionCalculator.tsx` | `components/` |
| `calculator/page.tsx` | `app/calculator/page.tsx` |

그리고 링크를 다시 걸어야 함 — `components/Header.tsx` 네비, `components/Footer.tsx`,
`app/sitemap.ts`, `app/page.tsx` 히어로 버튼.

계산 로직 `lib/pension-calc.ts` 는 **지우지 않았음**.
`won()` 을 `SamplePlanTable` 이 쓰고 있고, 계산식은 검산까지 끝난 상태라 그대로 재사용 가능.

검산 결과 (실질 2% 가정, 65세 은퇴, 90세까지)
  35세 시작 → 매달 113만 원
  45세 시작 → 매달 188만 원
  55세 시작 → 매달 418만 원
  수익률 0% 로 두면 단순합산과 정확히 일치함
