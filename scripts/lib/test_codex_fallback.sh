#!/bin/bash
# scripts/lib/codex_fallback.sh の簡易テスト。
# このリポジトリにシェル用テストフレームワークが無いため、フレームワーク非依存の
# 自作アサーションで代替する。ネットワークI/O(send_line_broadcast)は対象外。
set -uo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
source "$SCRIPT_DIR/codex_fallback.sh"

fail=0

assert_true() {
  local desc="$1"; shift
  if "$@"; then echo "ok - $desc"; else echo "NG - $desc"; fail=1; fi
}

assert_false() {
  local desc="$1"; shift
  if "$@"; then echo "NG - $desc"; fail=1; else echo "ok - $desc"; fi
}

assert_eq() {
  local desc="$1" expected="$2" actual="$3"
  if [ "$expected" = "$actual" ]; then
    echo "ok - $desc"
  else
    echo "NG - $desc (expected: [$expected], actual: [$actual])"
    fail=1
  fi
}

assert_true "weekly limitの文字列を検出できる" is_claude_limit_reached "You've hit your weekly limit · resets 10pm (Asia/Tokyo)"
assert_true "session limitの文字列を検出できる" is_claude_limit_reached "You've hit your session limit · resets 10:10am (Asia/Tokyo)"
assert_false "通常のエラー文字列では検出しない" is_claude_limit_reached "Error: network timeout"
assert_false "空文字列では検出しない" is_claude_limit_reached ""
assert_true "標準的なCodex利用上限を検出できる" is_codex_limit_reached "ERROR: You've hit your usage limit. Visit https://chatgpt.com/codex/settings/usage"
assert_true "モデル別のCodex利用上限を検出できる" is_codex_limit_reached "You've hit your usage limit for gpt-5.6. Switch to another model now"
assert_true "Codex workspace credit切れを検出できる" is_codex_limit_reached "Your workspace is out of credits. Add credits to continue."
assert_true "Codex workspace spend capを検出できる" is_codex_limit_reached "You hit your spend cap set in your workspace."
assert_true "Codex内部エラーコードを検出できる" is_codex_limit_reached "usage_limit_exceeded"
assert_false "一般的な通信エラーはCodex利用上限として誤検出しない" is_codex_limit_reached "Error: network timeout"
long_output="$(printf 'usage_limit_exceeded\n'; printf '%*s' 262144 '' | tr ' ' x)"
assert_true "長いログの先頭にあるCodex利用上限も検出できる" is_codex_limit_reached "$long_output"

result="$(mark_as_codex_fallback "テスト通知")"
assert_eq "マーカーが先頭に付与される" "⚠️Codex経由 テスト通知" "$result"

test_dir="$(mktemp -d "${TMPDIR:-/tmp}/test-codex-fallback.XXXXXX")"
test_dir="$(cd "$test_dir" && pwd -P)"
mkdir -p "$test_dir/codex-home"
printf '{}\n' > "$test_dir/codex-home/auth.json"
cleanup_test_dir() {
  find "$test_dir" -type f -delete
  find "$test_dir" -depth -type d -exec rmdir {} +
}
trap cleanup_test_dir EXIT
cat > "$test_dir/codex" <<'SH'
#!/bin/bash
printf '%s\n' "$*" >> "$CODEX_ARGS_LOG"
SH
chmod +x "$test_dir/codex"
printf 'test prompt\n' > "$test_dir/prompt.txt"
CODEX_ARGS_LOG="$test_dir/args.log" \
CODEX_HOME="$test_dir/codex-home" \
AI_NEWS_CODEX_RUNTIME_BASE="$test_dir/codex-runtime" \
CODEX_BIN="$test_dir/codex" \
NODE_BIN="$(command -v node || command -v python3)" \
CODEX_FALLBACK_MODEL="gpt-6.1-sol" \
run_codex "$test_dir" "$test_dir/prompt.txt" "$test_dir/real-repo" >/dev/null 2>&1
assert_true "環境変数で指定したCodexモデルを利用する" grep -q -- '-m gpt-6.1-sol' "$test_dir/args.log"
assert_true "Codexのコマンドを専用の権限プロファイルで実行する" grep -q -- '-c default_permissions="ai_news_agent"' "$test_dir/args.log"
assert_false "Codexのsandboxを無効にしない" grep -q -- 'danger-full-access' "$test_dir/args.log"
assert_false "指示文がなければ起動しない" run_codex "$test_dir" "$test_dir/none.txt"
printf 'x\n' > "$test_dir/unreadable.txt"; chmod 000 "$test_dir/unreadable.txt"; : > "$test_dir/unread.log"
unreadable_case() {
  CODEX_ARGS_LOG="$test_dir/unread.log" CODEX_HOME="$test_dir/codex-home" AI_NEWS_CODEX_RUNTIME_BASE="$test_dir/codex-runtime" \
  CODEX_BIN="$test_dir/codex" NODE_BIN="$(command -v node || command -v python3)" CODEX_FALLBACK_MODEL=x run_codex "$test_dir" "$test_dir/unreadable.txt"
}
assert_false "指示文を読む権限がなければ失敗にする" unreadable_case
assert_false "そのときCodexを起動しない" test -s "$test_dir/unread.log"
assert_true "最新ニュース用のWeb検索を有効にする" grep -q -- 'web_search=live' "$test_dir/args.log"
assert_true "通常のCodex設定と追加アプリを読み込まない" grep -q -- '--ignore-user-config --ephemeral' "$test_dir/args.log"

CODEX_ARGS_LOG="$test_dir/args.log" CODEX_HOME="$test_dir/codex-home" AI_NEWS_CODEX_RUNTIME_BASE="$test_dir/codex-runtime" \
CODEX_BIN="$test_dir/codex" NODE_BIN="$(command -v node || command -v python3)" CODEX_FALLBACK_MODEL="gpt-6.1-sol" CODEX_WEB_SEARCH=disabled \
run_codex "$test_dir" "$test_dir/prompt.txt" >/dev/null 2>&1
assert_true "CODEX_WEB_SEARCHでWeb検索を止められる" grep -q -- 'web_search=disabled' "$test_dir/args.log"

cat > "$test_dir/claude" <<'SH'
#!/bin/bash
printf '<%s>' "$@" >> "$CODEX_ARGS_LOG"
SH
chmod +x "$test_dir/claude"
CODEX_ARGS_LOG="$test_dir/claude.log" NODE_BIN="$(command -v node || command -v python3)" \
  run_claude_fallback "$test_dir" "$test_dir/prompt.txt" "$test_dir/claude" >/dev/null 2>&1
assert_true "Claudeの道具は指定がなければ4つ" grep -q -- '<--tools><Read,Write,Edit,WebSearch>' "$test_dir/claude.log"
: > "$test_dir/claude.log"
CLAUDE_TOOLS="" CODEX_ARGS_LOG="$test_dir/claude.log" NODE_BIN="$(command -v node || command -v python3)" \
  run_claude_fallback "$test_dir" "$test_dir/prompt.txt" "$test_dir/claude" >/dev/null 2>&1
assert_true "CLAUDE_TOOLSを空にすると道具なしになる" grep -q -- '<--tools><><--allowedTools><>' "$test_dir/claude.log"

printf 'model = "gpt-9-test"\n[profiles.x]\nmodel = "gpt-0-old"\n' > "$test_dir/codex-home/config.toml"
run_default_model() {
  : > "$test_dir/args.log"
  PATH="/usr/bin:/bin:/usr/sbin:/sbin" CODEX_ARGS_LOG="$test_dir/args.log" CODEX_HOME="$test_dir/codex-home" \
  AI_NEWS_CODEX_RUNTIME_BASE="$test_dir/codex-runtime" CODEX_BIN="$test_dir/codex" NODE_BIN="$real_node" CODEX_FALLBACK_MODEL="" \
  run_codex "$test_dir" "$test_dir/prompt.txt" >/dev/null 2>&1
}
real_node="$(command -v node || command -v python3)"
run_default_model
assert_true "launchd相当のPATHでもconfig.tomlのモデルを使う" grep -q -- '-m gpt-9-test' "$test_dir/args.log"
assert_true "高速モードを使わない" grep -q -- 'service_tier=default' "$test_dir/args.log"
CODEX_CLIENT="$test_dir/none.py" run_default_model
assert_true "モデルを読めなくても処理を続ける" grep -q -- '--ignore-user-config' "$test_dir/args.log"
assert_false "そのとき古いモデル名を決め打ちしない" grep -q -- ' -m ' "$test_dir/args.log"

cat > "$test_dir/codex-refresh" <<'SH'
#!/bin/bash
case "$FAKE_AUTH_MODE" in
  refresh) printf '{"token":"refreshed"}\n' > "$CODEX_HOME/auth.json" ;;
  both-changed) printf '{"token":"refreshed"}\n' > "$CODEX_HOME/auth.json"; printf '{"token":"user-login"}\n' > "$FAKE_AUTH_SOURCE" ;;
  source-changed) printf '{"token":"user-login"}\n' > "$FAKE_AUTH_SOURCE" ;;
esac
SH
chmod +x "$test_dir/codex-refresh"
run_auth_case() {
  printf '{"token":"original"}\n' > "$test_dir/codex-home/auth.json"
  FAKE_AUTH_MODE="$1" \
  FAKE_AUTH_SOURCE="$test_dir/codex-home/auth.json" \
  CODEX_HOME="$test_dir/codex-home" \
  AI_NEWS_CODEX_RUNTIME_BASE="$test_dir/codex-runtime" \
  CODEX_BIN="$test_dir/codex-refresh" \
  NODE_BIN="$(command -v node || command -v python3)" \
  CODEX_FALLBACK_MODEL="gpt-6.1-sol" \
  run_codex "$test_dir" "$test_dir/prompt.txt" >/dev/null 2>&1
}
run_auth_case refresh
assert_true "Codexが更新したトークンを元の認証情報へ戻す" grep -q refreshed "$test_dir/codex-home/auth.json"
run_auth_case source-changed
assert_true "実行中に元側だけ更新された認証情報を古いコピーで上書きしない" grep -q user-login "$test_dir/codex-home/auth.json"
run_auth_case both-changed
assert_true "両方が更新されたら、元側の新しい認証情報を残す" grep -q user-login "$test_dir/codex-home/auth.json"
printf '#!/bin/bash\n[ "$1" = -c ] || exit 1\nprintf "{\\"token\\":\\"user-login\\"}\\n" > "$FAKE_AUTH_SOURCE"\n' > "$test_dir/slow-python"; chmod +x "$test_dir/slow-python"
PYTHON_BIN="$test_dir/slow-python" run_auth_case refresh
assert_true "書き戻しの準備中にログインし直しても、新しい認証情報を残す" grep -q user-login "$test_dir/codex-home/auth.json"
assert_eq "書き戻しをやめたとき、準備したコピーを残さない" "" "$(find "$test_dir/codex-home" -name 'auth.json.*' -print)"
assert_eq "実行後に認証情報の一時コピーを残さない" "" "$(find "$test_dir/codex-runtime" -name auth.json -print)"
assert_eq "作業用コピー内に認証情報を置かない" "" "$(find "$test_dir" -path "$test_dir/codex-home" -prune -o -path "$test_dir/codex-runtime" -prune -o -name auth.json -print)"
printf '{}\n' > "$test_dir/codex-home/auth.json"

if [ "$fail" -ne 0 ]; then
  echo "FAILED"
  exit 1
fi
echo "ALL PASS"
exit 0
