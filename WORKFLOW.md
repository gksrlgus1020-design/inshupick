# 집 ↔ 회사 작업 방법

저장소: https://github.com/gksrlgus1020-design/inshupick
작업 브랜치: **`design-refresh`** (main 아님 — 주의)

---

## 회사 컴퓨터, 처음 한 번만

```bash
git clone https://github.com/gksrlgus1020-design/inshupick.git
cd inshupick
git checkout design-refresh
npm install
```

### `.env.local` 을 따로 가져와야 합니다

비밀키라서 git 에 올라가지 않습니다. 집 컴퓨터의
`C:\inshupick\.env.local` 을 카톡 "나에게 보내기" 등으로 옮긴 뒤
회사 프로젝트 폴더에 같은 이름으로 넣으세요.

안에 들어 있는 것: Supabase 키, 텔레그램 봇 토큰, 사이트 주소.

```bash
npm run dev     # http://localhost:3000
```

---

## 매일 하는 것

| 언제 | 명령 |
|---|---|
| 작업 **시작** 전 | `git pull` |
| 작업 **끝낸** 뒤 | `git add -A` → `git commit -m "무엇을 했는지"` → `git push` |

**끝내면 push, 시작하면 pull.** 이것만 지키면 됩니다.

push 를 안 하고 반대쪽에서 작업하면 충돌이 납니다.
그런 상황이 되면 직접 풀지 마시고 물어보세요.

---

## 배포

```bash
npx vercel --prod --yes
```

회사 컴퓨터에서는 처음에 `npx vercel login` 을 한 번 해야 합니다.

### 더 편하게 — GitHub 자동 배포

vercel.com → inshupick → **Settings → Git → Connect Git Repository**
→ `gksrlgus1020-design/inshupick` 연결

연결해두면 `git push` 만으로 자동 배포됩니다.
집·회사 어디서든 로그인이 필요 없어집니다.

---

## 자주 고치게 되는 파일

| 하고 싶은 것 | 파일 |
|---|---|
| 상품 설명·장단점·세금·비교표 | `lib/products.ts` |
| 예상 연금액 표 (설계서 숫자) | `lib/sample-plan.ts` |
| 설계사 정보·심의번호 | `lib/site-config.ts` |
| 상담 폼 항목 | `components/LeadForm.tsx` |
| 블로그 글 | `content/blog/*.mdx` |

상품을 하나 추가하려면 `lib/products.ts` 에 객체 하나만 넣으면 됩니다.
홈·메뉴·사이트맵·상담 폼이 자동으로 따라옵니다.

---

## 보류해둔 것

| | 어디에 | 비고 |
|---|---|---|
| 노후자금 계산기 | `_unused/` | 다시 만들기로 함. 계산 로직 `lib/pension-calc.ts` 는 남겨둠 |
| 단기납 종신·달러 종신·달러 연금 | — | `lib/products.ts` 주석에 자리 표시 |
| 펫보험 블로그 3편 | `content/_archive/` | 기존 주소는 `/blog` 로 리다이렉트 |

## 아직 안 한 것

- **영진에셋 준법감시 재심의** — 지금 푸터의 심의번호(제2026-581호)는
  펫보험 내용으로 받은 것입니다. 연금·상속 내용으로 다시 받아야 합니다.
  번호를 받으면 `lib/site-config.ts` 와 `components/Footer.tsx` 를 고치면 됩니다.
- 예상 연금액 표에 들어갈 실제 가입설계서 숫자
