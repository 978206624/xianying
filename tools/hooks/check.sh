#!/usr/bin/env sh
# Kiro hook: syntax-check every game script, then run the headless smoke test.
# 改完 js/ 或 test/ 后自动跑：语法检查 + 无头全流程烟测。
cd "$(git rev-parse --show-toplevel 2>/dev/null || pwd)" || exit 0
for f in js/*.js test/*.js tools/*.mjs; do
  node --check "$f" || { echo "SYNTAX ERROR in $f" >&2; exit 1; }
done
status=0
for lang in zh en; do
  out=$(XY_LANG=$lang node test/smoke.js 2>&1) || status=1
  echo "$out" | grep -E "FAIL|untranslated|missing" | head -10
  echo "$out" | tail -1
done
exit $status
