#!/usr/bin/env bash
# 변경사항이 생기면 자동으로 커밋·push 해서, 반대쪽 컴퓨터(집/회사)에서 바로 이어받게 한다.
# .env.local 등 비밀 파일은 .gitignore 에 있어 올라가지 않는다.
cd "$(dirname "$0")/.." || exit 0
git rev-parse --git-dir >/dev/null 2>&1 || exit 0

# 변경사항이 없으면 아무것도 하지 않는다
[ -z "$(git status --porcelain)" ] && exit 0

BRANCH=$(git branch --show-current 2>/dev/null)
[ -z "$BRANCH" ] && exit 0

git add -A
git commit -q -m "chore: 자동 저장 $(date '+%Y-%m-%d %H:%M')" 2>/dev/null || exit 0

if git push -q origin "$BRANCH" 2>/dev/null; then
  printf '{"systemMessage":"[자동동기화] %s 브랜치에 push 완료 — 다른 컴퓨터에서 바로 이어받을 수 있습니다"}\n' "$BRANCH"
else
  printf '{"systemMessage":"[자동동기화] 커밋은 됐으나 push 실패 — 네트워크나 깃 권한을 확인하세요"}\n'
fi
