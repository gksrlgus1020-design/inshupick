#!/usr/bin/env bash
# 세션 시작 시 — 반대쪽 컴퓨터(집/회사)에서 push 한 작업을 자동으로 받아온다.
cd "$(dirname "$0")/.." || exit 0
git rev-parse --git-dir >/dev/null 2>&1 || exit 0

BRANCH=$(git branch --show-current 2>/dev/null)
[ -z "$BRANCH" ] && exit 0

git fetch -q origin 2>/dev/null
BEHIND=$(git rev-list --count "HEAD..origin/$BRANCH" 2>/dev/null || echo 0)

MSG="브랜치 $BRANCH"
[ "$BRANCH" != "design-refresh" ] && MSG="$MSG / 주의: 작업 브랜치는 design-refresh 입니다"

if [ "${BEHIND:-0}" -gt 0 ]; then
  if git pull --rebase --autostash -q 2>/dev/null; then
    MSG="$MSG / 반대쪽 컴퓨터 작업 ${BEHIND}개 커밋을 받아왔습니다. CLAUDE.md 의 '지금 상태'를 확인하고 이어서 작업하세요"
  else
    MSG="$MSG / 원격에 새 커밋 ${BEHIND}개가 있으나 자동 병합 실패 — 충돌을 먼저 확인해야 합니다"
  fi
else
  MSG="$MSG / 최신 상태"
fi

printf '{"systemMessage":"[자동동기화] %s","hookSpecificOutput":{"hookEventName":"SessionStart","additionalContext":"[자동동기화] %s"}}\n' "$MSG" "$MSG"
