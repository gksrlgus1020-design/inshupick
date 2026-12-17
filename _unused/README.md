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

## 예전 디자인 컴포넌트 (2026-12-17)

`_unused/old-design/` — violet/orange 시절 컴포넌트. 지금 아무 데서도 쓰지 않습니다.
tailwind.config 에서 `orange-brand`, `pink-brand`, `violet-*`, `shadow-cta` 가
없어져서 **되살리려면 색상부터 다시 정의**해야 합니다.

| 파일 | 비고 |
|---|---|
| `HowItWorks.tsx` | 상담 프로세스 — 지금은 각 페이지에 직접 들어 있음 |
| `Testimonials.tsx` | 후기 — 실제 후기가 없어 쓰지 않음. 가짜 후기를 넣지 말 것 |
| `TrustSection.tsx` | 신뢰 섹션 |
| `LogoMarquee.tsx` | 보험사 로고 흐름 |
| `FAQSection.tsx` | FAQ — P1 에서 새로 만들 예정 |
| `animated-hero.tsx` | 예전 히어로 |
