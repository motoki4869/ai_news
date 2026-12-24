#!/bin/bash
# daily_news.sh の部品：LINEとmacOSの通知。読み込むだけでは何も実行しない。
# 共通の変数（REPO_DIR・SCRIPT_ROOT・AI_NEWS_DATE・STATUS・OUTPUT・ERROR_REASONなど）は daily_news.sh が決める。

# macOS通知を出す。本文はAppleScriptのソースに埋め込まず、引数(argv)として渡す。
#
# 以前は本文を文字列リテラルに直接埋め込み、`cut -c1-200` で長さを詰めていたが、
# launchdはロケールを渡さないためCロケールになり、`cut -c` が文字ではなくバイトを
# 数える。日本語は1文字3バイトなので200バイト目が文字の途中に当たると壊れたUTF-8が
# できあがり、osascriptが「unknown tokenが見つかりました」で落ちて朝の通知が出なかった
# (logs/daily_news.err.log に32回記録)。
# argv渡しなら引用符・バックスラッシュのエスケープが不要になり、切り詰めもAppleScript
# 側の `text 1 thru` が文字単位で行うのでロケールに左右されない。
notify() {  # $1=本文 $2=タイトル $3=サウンド名
  osascript -e 'on run argv
	set body to item 1 of argv
	if (count of body) > 200 then set body to (text 1 thru 200 of body) & "…"
	display notification body with title (item 2 of argv) sound name (item 3 of argv)
end run' "$1" "$2" "$3" || true
}

# 本文が下限に届かないまま公開した記事があれば、LINE通知の末尾にその一覧を書き足す。
# 一覧の組み立てとLINEの上限（UTF-16で5,000）の判定は validate_daily_news.py が行う。
# 何かで失敗したら、元の本文のまま送る。
append_short_body_note() {  # $1=通知本文
  local updated
  if updated="$(printf '%s' "$1" | "$PYTHON_BIN" "$SCRIPT_ROOT/scripts/validate_daily_news.py" \
       --repo "$REPO_DIR" --date "$AI_NEWS_DATE" --revision HEAD \
       --append-short-body-note "$AI_NEWS_MIN_BODY_CHARS")" && [ -n "$updated" ]; then
    printf '%s' "$updated"
  else
    echo "本文が短い記事を確かめられなかったため、LINE通知への付記を省きます" >&2
    printf '%s' "$1"
  fi
}

mark_as_claude_fallback() {
  printf '⚠️Claude Code経由\n%s' "$1"
}

# 公開できたら記事の案内を、失敗したら理由を、同じ日に1回だけLINEへ送る。
notify_line() {
  if [ "$STATUS" -eq 0 ] && [ "$NEWS_SECTION_COMMITTED" -eq 1 ] \
     && claim_line_notification "$LINE_MSG_FILE" >/dev/null 2>&1; then
    if ! LINE_MESSAGE="$(line_notification_text "$LINE_MSG_FILE")"; then
      STATUS=1
      ERROR_REASON="当日の日付を含むLINE通知本文を作成できませんでした"
      release_line_notification_claim "$LINE_MSG_FILE" || true
    else
      if [ "$DAILY_NEWS_SOURCE" = "claude" ]; then
        LINE_MESSAGE="$(mark_as_claude_fallback "$LINE_MESSAGE")"
      fi
      if LINE_MESSAGE_WITH_NOTE="$(append_short_body_note "$LINE_MESSAGE")" \
         && [ -n "$LINE_MESSAGE_WITH_NOTE" ]; then
        LINE_MESSAGE="$LINE_MESSAGE_WITH_NOTE"
      fi
      if ! send_line_broadcast "$REPO_DIR/.claude/settings.local.json" "$LINE_MESSAGE"; then
        echo "LINE通知の送信に失敗したため、次回実行で再送します" >&2
        release_line_notification_claim "$LINE_MSG_FILE" || true
      fi
    fi
  fi

  if [ "$STATUS" -ne 0 ]; then
    ERROR_LINE_TARGET="$(line_notification_error_claim_target "$LINE_MSG_FILE" "$ERROR_REASON")"
  fi
  if [ "$STATUS" -ne 0 ] && claim_line_notification "$ERROR_LINE_TARGET" >/dev/null 2>&1; then
    ERROR_LINE_MESSAGE="$(line_notification_failure_text "$ERROR_REASON" "$STATUS")"
    if ! send_line_broadcast "$REPO_DIR/.claude/settings.local.json" "$ERROR_LINE_MESSAGE"; then
      echo "LINE失敗通知の送信に失敗しました。送信APIのエラーをログで確認してください" >&2
      release_line_notification_claim "$ERROR_LINE_TARGET" || true
    fi
  fi
}

# 結果をこのMacの通知に出す。
notify_mac() {
  if [ "$STATUS" -eq 0 ]; then
    if [ "$IS_FALLBACK" -eq 1 ]; then
      notify "${SUMMARY}（Claude Code経由）" "AIニュース更新" "Glass"
    else
      notify "$SUMMARY" "AIニュース更新" "Glass"
    fi
  else
    if [ "$IS_FALLBACK" -eq 1 ]; then
      notify "Codexに続きClaude Codeでの更新も失敗しました" "AIニュース更新 失敗" "Basso"
    else
      notify "daily_news.shが失敗しました: ${ERROR_REASON}。logs/daily_news.err.logを確認してください" "AIニュース更新 失敗" "Basso"
    fi
  fi
}
