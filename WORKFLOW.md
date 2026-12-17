# 집 ↔ 회사 작업 방법

저장소: https://github.com/gksrlgus1020-design/inshupick

## 브랜치가 두 개입니다 (2026-12-17 ~ 심의 끝날 때까지)

| 브랜치 | 쓰임 | 배포 |
|---|---|---|
| **`design-refresh`** | 작업은 전부 여기 | ❌ 안 됨 |
| **`main`** | 지금 라이브와 같은 내용 | ✅ 여기서만 |

**작업은 `design-refresh` 에서만 하세요.** `main` 은 손대지 마세요.

준법감시 심의를 받지 않은 문구가 사람 손을 안 거치고 라이브로
나가지 않게 하려고 나눠둔 것입니다. 심의 번호를 받으시면
`design-refresh` 를 `main` 에 합치고, 그때 배포합니다.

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

### 자동동기화 훅은 꺼두었습니다

전에는 세션이 끝날 때마다 알아서 커밋·push 하는 훅이 있었습니다.
지금은 꺼져 있습니다 — GitHub 와 Vercel 을 연결하면 그 자동 push 가
그대로 배포로 이어지기 때문입니다. 심의 전 문구가 라이브로 나갈 수
있는 길이라 막았습니다.

| | |
|---|---|
| 꺼진 설정 | `.claude/settings.json` (훅 비어 있음) |
| 원래 설정 | `.claude/sync-hooks.disabled.json` |
| 스크립트 | `.claude/sync-pull.sh` · `sync-push.sh` (안 지웠습니다) |

심의가 끝나면 `sync-hooks.disabled.json` 내용을 `settings.json` 에
도로 붙이면 다시 켜집니다. 그 전까지는 위의 `pull` / `push` 를
손으로 해주세요.

---

## 배포

> ⚠️ **심의가 끝나기 전에는 배포하지 마세요.**
> 지금 `design-refresh` 에는 심의받지 않은 문구가 들어 있습니다.

### 심의 번호를 받은 뒤 — 순서

```bash
# 1. 심의번호를 lib/site-config.ts 와 components/Footer.tsx 에 반영하고 커밋
# 2. 작업 내용을 배포 브랜치로 옮긴다
git checkout main
git merge design-refresh
git push origin main
# 3. 배포
npx vercel --prod --yes
# 4. 작업 브랜치로 돌아온다
git checkout design-refresh
```

회사 컴퓨터에서는 처음에 `npx vercel login` 을 한 번 해야 합니다.

### GitHub 자동 배포를 연결하실 때

vercel.com → inshupick → **Settings → Git → Connect Git Repository**

연결하시면 **Production Branch 를 반드시 `main` 으로** 두세요.
`vercel.json` 에도 같은 내용을 박아뒀습니다.

```json
"git": { "deploymentEnabled": { "main": true, "design-refresh": false } }
```

이러면 `design-refresh` 에 아무리 push 해도 배포가 일어나지 않습니다.
`main` 에 합칠 때만 나갑니다.

> 이 설정은 **git push 로 일어나는 배포**에만 걸립니다.
> `npx vercel --prod` 는 형님이 직접 치는 명령이라 그대로 나갑니다.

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
