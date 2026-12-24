#!/bin/bash
# 毎朝のニュース更新（launchdが6:30に動かす）。ここには設定と流れだけを置き、中身は scripts/daily/ に分ける。
set -uo pipefail

SCRIPT_ROOT="$(cd "$(dirname "$0")/.." && pwd)"
REPO_DIR="${REPO_DIR:-$SCRIPT_ROOT}"
REPO_DIR="$(cd "$REPO_DIR" && pwd -P)"
PROMPT_FILE="${PROMPT_FILE:-$SCRIPT_ROOT/scripts/daily_news_prompt.txt}"
CODEX_PROMPT_FILE="${CODEX_PROMPT_FILE:-$SCRIPT_ROOT/scripts/daily_news_prompt.codex.txt}"
CLAUDE_BIN="${CLAUDE_BIN:-/opt/homebrew/bin/claude}"
# launchdは.zshrcを読まずPATHが/usr/bin等に限られるため、python3を明示的に解決する。
PYTHON_BIN="${PYTHON_BIN:-$(command -v python3 || true)}"
if [ ! -x "$PYTHON_BIN" ]; then
  for candidate in /opt/homebrew/bin/python3 /usr/local/bin/python3 /usr/bin/python3; do
    [ -x "$candidate" ] && PYTHON_BIN="$candidate" && break
  done
fi
LINE_MSG_FILE="$REPO_DIR/everyday_news/line_message.txt"
DAILY_SOURCE_FILE="$REPO_DIR/logs/daily_news_source.txt"
DAILY_NEWS_SOURCE="codex"
SAVED_SOURCE_DATE=""
if [ -f "$DAILY_SOURCE_FILE" ]; then
  IFS=$'\t' read -r SAVED_SOURCE_DATE SAVED_SOURCE_AGENT _ < "$DAILY_SOURCE_FILE" || true
fi

cd "$REPO_DIR"
AI_NEWS_DATE="$(date +%Y-%m-%d)"
AI_NEWS_MIN_ITEMS=5
# 各記事の本文（導入文と箇条書き、空白と太字記号を除く）の下限。目安は350〜450字。
# 下回っても公開は止めず、LINE通知に短い記事として書き足す。
AI_NEWS_MIN_BODY_CHARS=250
export AI_NEWS_DATE

source "$SCRIPT_ROOT/scripts/lib/codex_fallback.sh"
source "$SCRIPT_ROOT/scripts/lib/daily_news_output.sh"
source "$SCRIPT_ROOT/scripts/lib/line_notification_dedupe.sh"
source "$SCRIPT_ROOT/scripts/lib/news_update_lock.sh"
for part in workspace generate publish notify audio; do
  source "$SCRIPT_ROOT/scripts/daily/$part.sh" || exit 1
done

detect_published_news

if ! acquire_news_update_lock "$REPO_DIR"; then
  LOCK_ERROR="別の日次・週次ニュース更新が実行中のため、今回の更新を中止しました"
  echo "$LOCK_ERROR" >&2
  LOCK_ERROR_TARGET="$(line_notification_error_claim_target "$LINE_MSG_FILE" "$LOCK_ERROR")"
  if claim_line_notification "$LOCK_ERROR_TARGET" >/dev/null 2>&1; then
    if ! send_line_broadcast "$REPO_DIR/.claude/settings.local.json" "$(line_notification_failure_text "$LOCK_ERROR" 1)"; then
      echo "更新ロック競合のLINE通知に失敗しました" >&2
      release_line_notification_claim "$LOCK_ERROR_TARGET" || true
    fi
  fi
  exit 1
fi
trap 'release_news_update_lock "$REPO_DIR"' EXIT

# 日次処理中のWrite/Editフックは本文を送らず、commit・pushとSUMMARY確認後に送る。
export LINE_NOTIFY_DEFER=1
IS_FALLBACK=0
OUTPUT=""
STATUS=1

AGENT_BASE_DIR="${AI_NEWS_AGENT_WORKSPACE:-${TMPDIR:-/private/tmp}/ai-news-agent-workspace}"
AGENT_REPO_DIR=""
list_daily_outputs

generate_daily_news
judge_agent_output
publish_daily_news
notify_line
if [ "$STATUS" -eq 0 ] || [ "$AUDIO_READY" -eq 1 ]; then
  update_news_audio
fi
notify_mac

exit "$STATUS"
