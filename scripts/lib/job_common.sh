#!/bin/bash
# 定時ジョブの共通処理。呼び出し元から `source` して使う（読み込むだけでは何も実行しない）。
# 正本は ai_news の scripts/lib/。scripts/sync_codex_fallback.sh で、投資・恋活ログ・
# ストレージ見張り・マイルートへ同じ内容を配る。複製は直接直さない（次に配ると上書きされる）。

is_claude_limit_reached() {
  echo "$1" | grep -qE "You've hit your (weekly|session) limit"
}

mark_as_codex_fallback() {
  echo "⚠️Codex経由 $1"
}

# 決めた秒数で打ち切って実行する（macOSに timeout コマンドがないため perl で作る）。
# 子は新しいプロセスグループで動かし、時間切れのときはグループごと TERM、5秒後に KILL する。
run_with_timeout() {
  local seconds="$1"; shift
  /usr/bin/perl -e '
    my $secs = shift;
    my $pid = fork() // die "fork: $!";
    if ($pid == 0) { setpgrp(0, 0); exec @ARGV or die "exec: $!"; }
    local $SIG{ALRM} = sub { kill "TERM", -$pid; sleep 5; kill "KILL", -$pid; print STDERR "時間切れ（${secs}秒）\n"; exit 124; };
    $SIG{INT} = $SIG{TERM} = sub { kill "TERM", -$pid; sleep 2; kill "KILL", -$pid; exit 143; };
    alarm $secs;
    waitpid($pid, 0);
    alarm 0;
    exit($? & 127 ? 128 + ($? & 127) : $? >> 8);
  ' "$seconds" "$@"
}

# 渡した候補のうち、最初に見つかった実行できるもの
find_bin() {
  local c
  for c in "$@"; do
    [ -n "$c" ] && [ -x "$c" ] && { echo "$c"; return 0; }
  done
  return 1
}

find_node_dir() {
  local c
  c="$(find_bin "$(command -v node 2>/dev/null)" /opt/homebrew/bin/node /usr/local/bin/node)" && dirname "$c"
}

# Claudeを道具なしで動かし、標準出力に答えを出す。打ち切る秒数は LLM_TIMEOUT_SECONDS（既定300秒）。
run_claude_headless() {
  local prompt="$1" claude_bin node_dir path_prefix=""
  claude_bin="$(find_bin "${CLAUDE_BIN:-}" /opt/homebrew/bin/claude "$HOME/.local/bin/claude" /usr/local/bin/claude)" \
    || { echo "claudeが見つかりません" >&2; return 127; }
  node_dir="$(find_node_dir)" && path_prefix="$node_dir:"
  PATH="${path_prefix}/usr/bin:/bin" run_with_timeout "${LLM_TIMEOUT_SECONDS:-300}" \
    "$claude_bin" -p --tools "" --strict-mcp-config --no-chrome "$prompt" < /dev/null 2>&1
}

# LINEへ送る。引数は 設定ファイル・本文・1回の秒数（既定20）・送り直す回数（既定2）。
# 標準出力に最後のHTTPの番号を出し、届いていれば0、届かなければ0以外を返す。
# - 送り直しは同じ X-Line-Retry-Key で行い、二重に届かないようにする（409は「もう届いている」）。
#   curlの --retry は409でも送り直し、最後の応答しか残らないので使わず、1回ごとに判断する。
# - トークンはコマンドの引数に出さず、ヘッダのファイルとして渡す。
send_line_broadcast() {
  local settings_file="$1" message="$2" max_time="${3:-20}" retry_count="${4:-2}"
  local token body retry_key http_code curl_status attempt=0
  token="${LINE_CHANNEL_ACCESS_TOKEN:-$(/usr/bin/jq -r '.env.LINE_CHANNEL_ACCESS_TOKEN // empty' "$settings_file" 2>/dev/null)}"
  [ -n "$token" ] || { echo "LINEのトークンがありません" >&2; return 1; }
  body="$(/usr/bin/jq -n --arg t "$message" '{messages:[{type:"text",text:$t}]}')" || return 1
  retry_key="$(/usr/bin/uuidgen | /usr/bin/tr 'A-Z' 'a-z')"
  while :; do
    if http_code="$(curl -fsS --max-time "$max_time" -o /dev/null -w '%{http_code}' \
      -X POST https://api.line.me/v2/bot/message/broadcast \
      -H "Content-Type: application/json" \
      -H "X-Line-Retry-Key: $retry_key" \
      -H @<(printf 'Authorization: Bearer %s\n' "$token") \
      --data-binary "$body")"; then curl_status=0; else curl_status=$?; fi
    case "$http_code" in
      2??|409) echo "$http_code"; return 0 ;;
      000|429|5??) [ "$attempt" -lt "$retry_count" ] || break ;;  # 一時的な失敗だけ送り直す
      *) break ;;
    esac
    attempt=$((attempt + 1)); sleep 2
  done
  echo "$http_code"
  [ "$curl_status" -ne 0 ] || curl_status=1
  return "$curl_status"
}
