#!/bin/bash
# 定時ジョブの共通処理（scripts/lib/）を、同じものを使うリポジトリへ配る。正本はこのリポジトリ。
#   job_common.sh       LINE送信・時間の打ち切り・道具なしのClaude（4か所）
#   codex_fallback.sh   Codex・Claudeへの切り替え（投資・恋活ログだけ）
#   bash scripts/sync_codex_fallback.sh          配る
#   bash scripts/sync_codex_fallback.sh --check  配らずに、ずれを知らせる（ずれがあれば終了コード1）
# 配ったあとは、配った先で scripts/lib/test_codex_fallback.sh を通してからcommitする。
set -uo pipefail

SRC="$(cd "$(dirname "$0")/lib" && pwd)"
ROOT="${CODEX_FALLBACK_ROOT:-$(cd "$SRC/../../../.." && pwd)}"
CODEX=(job_common.sh codex_fallback.sh test_codex_fallback.sh)
JOB=(job_common.sh)

case "$#:${1:-}" in
  0:) check=0;;
  1:--check) check=1;;
  *) echo "使い方: bash scripts/sync_codex_fallback.sh [--check]" >&2; exit 2;;
esac
off=0
distribute() {  # $1=配る先 残り=ファイル
  local dir="$ROOT/$1" f; shift
  [ -d "$dir" ] || { echo "配る先がありません: $dir" >&2; exit 1; }
  for f in "$@"; do
    cmp -s "$SRC/$f" "$dir/$f" && continue
    off=$((off + 1))
    if [ "$check" -eq 1 ]; then echo "ずれ: $dir/$f"; else cp "$SRC/$f" "$dir/$f" || exit 1; echo "配布: $dir/$f"; fi
  done
}
distribute "03_自動化・定期実行/investment/scripts/lib" "${CODEX[@]}"
distribute "07_ライフログ・自己理解/koikatu/koikatu_log/scripts/lib" "${CODEX[@]}"
distribute "03_自動化・定期実行/storage_watch/scripts/lib" "${JOB[@]}"
distribute "02_開発プロダクト/life_apps/my_routes/scripts/auto" "${JOB[@]}"
[ "$off" -eq 0 ] && echo "ずれなし"
[ "$check" -eq 0 ] || [ "$off" -eq 0 ]
