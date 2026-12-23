#!/bin/bash
# Codex・Claudeを起動する共通処理（scripts/lib/）を、同じものを使うリポジトリへ配る。正本はこのリポジトリ。
#   bash scripts/sync_codex_fallback.sh          配る
#   bash scripts/sync_codex_fallback.sh --check  配らずに、ずれを知らせる（ずれがあれば終了コード1）
# 配ったあとは、配った先で scripts/lib/test_codex_fallback.sh を通してからcommitする。
set -uo pipefail

SRC="$(cd "$(dirname "$0")/lib" && pwd)"
ROOT="${CODEX_FALLBACK_ROOT:-$(cd "$SRC/../../../.." && pwd)}"
TARGETS=(
  "$ROOT/03_自動化・定期実行/investment/scripts/lib"
  "$ROOT/07_ライフログ・自己理解/koikatu/koikatu_log/scripts/lib"
)
FILES=(codex_fallback.sh resolve_codex_models.py test_codex_fallback.sh)

case "$#:${1:-}" in
  0:) check=0;;
  1:--check) check=1;;
  *) echo "使い方: bash scripts/sync_codex_fallback.sh [--check]" >&2; exit 2;;
esac
off=0
for dir in "${TARGETS[@]}"; do
  [ -d "$dir" ] || { echo "配る先がありません: $dir" >&2; exit 1; }
  for f in "${FILES[@]}"; do
    cmp -s "$SRC/$f" "$dir/$f" && continue
    off=$((off + 1))
    if [ "$check" -eq 1 ]; then echo "ずれ: $dir/$f"; else cp "$SRC/$f" "$dir/$f" || exit 1; echo "配布: $dir/$f"; fi
  done
done
[ "$off" -eq 0 ] && echo "ずれなし"
[ "$check" -eq 0 ] || [ "$off" -eq 0 ]
