#!/bin/bash
# daily_news.sh の部品：AIによる記事の作成と、出力の判定。読み込むだけでは何も実行しない。
# 共通の変数（REPO_DIR・SCRIPT_ROOT・AI_NEWS_DATE・STATUS・OUTPUT・ERROR_REASONなど）は daily_news.sh が決める。

# Codexで作り、失敗・上限・未完了ならClaudeで作り直す。結果は OUTPUT・STATUS・IS_FALLBACK に入れる。
generate_daily_news() {
  if daily_targets_have_staged_changes; then
    OUTPUT="SUMMARY: ERROR: 日次ニュースの更新対象に既存のstaged変更があるため、AI作業を開始しません"
    STATUS=1
  elif daily_targets_have_unstaged_changes; then
    OUTPUT="SUMMARY: ERROR: 日次ニュースの更新対象に既存のunstaged変更があるため、AI作業を開始しません"
    STATUS=1
  elif [ -n "$(unpushed_user_commits)" ]; then
    OUTPUT="SUMMARY: ERROR: mainに日次処理以外の未pushのcommitがあるため、AI作業を開始しません"
    STATUS=1
  elif [ "$NEWS_ALREADY_PUBLISHED" -eq 1 ]; then
    OUTPUT="SUMMARY: OK: 本日のニュースは既に公開済みのため追加更新をスキップ"
    STATUS=0
    echo "$OUTPUT"
  elif ! DAILY_TARGET_STATE="$(snapshot_daily_targets)"; then
    OUTPUT="SUMMARY: ERROR: 更新対象の開始時状態を記録できませんでした"
    STATUS=1
  elif ! prepare_agent_workspace; then
    OUTPUT="SUMMARY: ERROR: AI作業用コピーを安全に準備できませんでした"
    STATUS=1
  else
    echo "Codexで日次ニュース更新を開始します"
    OUTPUT="$(REPO_DIR="$AGENT_REPO_DIR" run_codex "$AGENT_REPO_DIR" "$CODEX_PROMPT_FILE" "$REPO_DIR" 2>&1)"
    STATUS=$?
    echo "$OUTPUT"

    # 終了コード0でもSUMMARY: OK:で終わらなければ、Codexが作業を完了できなかったとみなす
    # （2026-10-07、Codexがツール不足を理由にSUMMARY: ERRORを返し、未更新のまま終わった）。
    if [ "$STATUS" -ne 0 ] || is_codex_limit_reached "$OUTPUT" || ! agent_output_is_complete "$OUTPUT"; then
      if is_codex_limit_reached "$OUTPUT"; then
        echo "Codexの利用上限を示すメッセージを検出したため、Claude Code経由でフォールバック実行します"
      elif [ "$STATUS" -eq 0 ]; then
        echo "Codexが成功を示すSUMMARY: OK:で終わらなかったため、Claude Code経由でフォールバック実行します"
      else
        echo "Codexでの更新に失敗したため、Claude Code経由でフォールバック実行します"
      fi
      IS_FALLBACK=1
      # Codexが途中まで編集した内容をClaudeの成功成果物へ混ぜない。
      if ! prepare_agent_workspace; then
        OUTPUT="SUMMARY: ERROR: フォールバック用の新しい作業用コピーを準備できませんでした"
        STATUS=1
      else
        OUTPUT="$(REPO_DIR="$AGENT_REPO_DIR" run_claude_fallback "$AGENT_REPO_DIR" "$PROMPT_FILE" "$CLAUDE_BIN" 2>&1)"
        STATUS=$?
        echo "$OUTPUT"
      fi
    fi
    if [ -n "$(find "$AGENT_REPO_DIR" -type l -print -quit)" ]; then
      OUTPUT+=$'\nSUMMARY: ERROR: AI作業用コピーにシンボリックリンクがあります'
      STATUS=1
    elif [ "$STATUS" -eq 0 ] && agent_output_is_complete "$OUTPUT"; then
      if ! AI_NEWS_GENERATION_ROOT="$AGENT_REPO_DIR" "$PYTHON_BIN" "$SCRIPT_ROOT/scripts/generate_daily_data.py" \
         || ! AI_NEWS_GENERATION_ROOT="$AGENT_REPO_DIR" "$PYTHON_BIN" "$SCRIPT_ROOT/scripts/generate_glossary_data.py" \
         || ! "$PYTHON_BIN" "$SCRIPT_ROOT/scripts/validate_daily_news.py" \
              --repo "$AGENT_REPO_DIR" --date "$AI_NEWS_DATE" --min-items "$AI_NEWS_MIN_ITEMS"; then
        OUTPUT+=$'\nSUMMARY: ERROR: 作業用コピーの生成または最低5件の検査に失敗しました'
        STATUS=1
      elif ! line_notification_has_current_message "$AGENT_REPO_DIR/everyday_news/line_message.txt"; then
        OUTPUT+=$'\nSUMMARY: ERROR: 当日の日付を含むLINE通知本文がないため、ニュースを公開しません'
        STATUS=1
      fi
    fi
    if [ "$STATUS" -eq 0 ] && agent_output_is_complete "$OUTPUT"; then
      if ! sync_agent_outputs; then
        OUTPUT+=$'\nSUMMARY: ERROR: AI作業用コピーから成果物を戻せませんでした'
        STATUS=1
      fi
    fi
  fi
}

# AIの出力から成否・要約・失敗の理由（STATUS・SUMMARY・ERROR_REASON）を決める。
judge_agent_output() {
  if [ "$STATUS" -eq 0 ] && has_output_line_prefix "$OUTPUT" 'SUMMARY: ERROR:'; then
    STATUS=1
  fi
  if [ "$STATUS" -eq 0 ] && ! agent_output_is_complete "$OUTPUT"; then
    echo "最終行に成功を示すSUMMARY: OK:がないため、日次更新を失敗扱いにします" >&2
    STATUS=1
  fi

  SUMMARY_KIND="$(echo "$OUTPUT" | grep '^SUMMARY:' | tail -1 | sed 's/^SUMMARY: *//')"
  SUMMARY="${SUMMARY_KIND:-SUMMARY行がありません}"
  if [[ "$SUMMARY_KIND" == ERROR:* ]]; then
    ERROR_REASON="${SUMMARY_KIND#ERROR:}"
    ERROR_REASON="${ERROR_REASON#"${ERROR_REASON%%[![:space:]]*}"}"
    [ -n "$ERROR_REASON" ] || ERROR_REASON="エラー原因が空です"
  else
    ERROR_REASON="$(line_notification_error_detail "$OUTPUT")"
    if [ -z "$ERROR_REASON" ]; then
      if has_output_line_prefix "$OUTPUT" 'SUMMARY: OK:'; then
        ERROR_REASON="SUMMARY: OK: は出力されましたが、コマンドが終了コード ${STATUS} で終了しました"
      else
        ERROR_REASON="SUMMARY: ERROR: がないまま終了コード ${STATUS} で終了しました"
      fi
    fi
  fi
  SUMMARY="${SUMMARY#OK: }"
  SUMMARY="${SUMMARY#ERROR: }"
}
