#!/usr/bin/env sh
# Kiro hook (PreToolUse on shell commands): before any `git commit` / `git push`,
# scan tracked and staged files for API keys and block the command if one is found.
# 提交/推送前扫一遍密钥，发现就拦下（exit 2）。生图 key 只该在环境变量里。
input=$(cat)
case "$input" in
  *"git commit"*|*"git push"*) ;;
  *) exit 0 ;;
esac
cd "$(git rev-parse --show-toplevel 2>/dev/null || pwd)" || exit 0
pattern='(agt_[A-Za-z0-9_]{20,}|sk-[A-Za-z0-9]{20,}|IMAGE_API_KEY=[^ "$]{8,})'
hits=$( { git grep -nIE "$pattern" -- . ':!tools/hooks/secret-scan.sh' 2>/dev/null;
          git diff --cached -U0 | grep -nE "^\+.*$pattern" 2>/dev/null; } | head -5)
if [ -n "$hits" ]; then
  echo "Blocked: possible API key in the repo. Keep keys in environment variables only." >&2
  echo "$hits" | sed -E 's/(agt_|sk-)[A-Za-z0-9_]{6}[A-Za-z0-9_]*/\1******/g' >&2
  exit 2
fi
exit 0
