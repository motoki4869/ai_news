#!/bin/bash
# daily_news.sh の部品：公開済みかの確認と、検査・commit・push。読み込むだけでは何も実行しない。
# 共通の変数（REPO_DIR・SCRIPT_ROOT・AI_NEWS_DATE・STATUS・OUTPUT・ERROR_REASONなど）は daily_news.sh が決める。

# 当日分が公開済みかを NEWS_ALREADY_PUBLISHED に、分かれば作ったAIを DAILY_NEWS_SOURCE に入れる。
detect_published_news() {
  NEWS_FILE="everyday_news/${AI_NEWS_DATE:0:4}${AI_NEWS_DATE:5:2}.md"
  NEWS_ALREADY_PUBLISHED=0
  HEAD_HAS_NEWS_DATE=0
  REMOTE_HAS_NEWS_DATE=0
  REMOTE_NEWS_COMMIT_SUBJECT="$(git -C "$REPO_DIR" log -1 --format=%s origin/main -- "$NEWS_FILE" 2>/dev/null || true)"
  if git -C "$REPO_DIR" show "HEAD:$NEWS_FILE" 2>/dev/null \
     | grep -Fx "## $AI_NEWS_DATE" >/dev/null; then
    HEAD_HAS_NEWS_DATE=1
  fi
  if git -C "$REPO_DIR" show "origin/main:$NEWS_FILE" 2>/dev/null \
     | grep -Fx "## $AI_NEWS_DATE" >/dev/null \
     && [ "$REMOTE_NEWS_COMMIT_SUBJECT" = "$AI_NEWS_DATE のAIニュースを更新" ]; then
    REMOTE_HAS_NEWS_DATE=1
  fi
  if [ "$HEAD_HAS_NEWS_DATE" -eq 1 ] \
     && { [ "$SAVED_SOURCE_DATE" = "$AI_NEWS_DATE" ] || [ "$REMOTE_HAS_NEWS_DATE" -eq 1 ]; }; then
    NEWS_ALREADY_PUBLISHED=1
    if [ "$SAVED_SOURCE_DATE" = "$AI_NEWS_DATE" ] \
       && { [ "${SAVED_SOURCE_AGENT:-}" = "claude" ] \
         || [ "${SAVED_SOURCE_AGENT:-}" = "codex" ] \
         || [ "${SAVED_SOURCE_AGENT:-}" = "unknown" ]; }; then
      DAILY_NEWS_SOURCE="$SAVED_SOURCE_AGENT"
    elif [ "$REMOTE_HAS_NEWS_DATE" -eq 1 ] \
       && [ "$SAVED_SOURCE_DATE" != "$AI_NEWS_DATE" ]; then
      # push済みcommitから公開状態だけ復旧した場合、Claude/Codexの経由元は特定できない。
      DAILY_NEWS_SOURCE="unknown"
    fi
  fi
}

commit_and_push_daily_news() {
  local news_file="everyday_news/${AI_NEWS_DATE:0:4}${AI_NEWS_DATE:5:2}.md"
  local current_branch target
  local -a targets=()
  current_branch="$(git -C "$REPO_DIR" branch --show-current)"
  if [ "$current_branch" != "main" ]; then
    echo "AIニュースの日次commit・push先はmainですが、現在のブランチは${current_branch:-detached HEAD}です" >&2
    return 1
  fi

  for target in "$news_file" "${DAILY_MONTH_FILES[@]}" history/daily-index.js docs/glossary.md history/glossary-data.js; do
    if [ -e "$REPO_DIR/$target" ] || git -C "$REPO_DIR" ls-files --error-unmatch "$target" >/dev/null 2>&1; then
      targets+=("$target")
    fi
  done

  if ! git -C "$REPO_DIR" diff --cached --quiet -- "${targets[@]}"; then
    echo "日次ニュースの更新対象に既存のstaged変更があるため、上書きを避けて処理を中止します" >&2
    return 1
  fi
  if ! git -C "$REPO_DIR" add -- "${targets[@]}"; then
    git -C "$REPO_DIR" reset -q HEAD -- "${targets[@]}" || true
    echo "日次ニュース更新対象をGitインデックスへ登録できませんでした" >&2
    return 1
  fi

  if ! git -C "$REPO_DIR" diff --cached --quiet -- "${targets[@]}"; then
    if ! git_with_daily_news_hooks -C "$REPO_DIR" commit --only \
      -m "$AI_NEWS_DATE のAIニュースを更新" -- "${targets[@]}"; then
      git -C "$REPO_DIR" reset -q HEAD -- "${targets[@]}" || true
      echo "日次ニュースのcommitに失敗しました" >&2
      return 1
    fi
  fi

  if ! "$PYTHON_BIN" "$SCRIPT_ROOT/scripts/validate_daily_news.py" \
    --repo "$REPO_DIR" --date "$AI_NEWS_DATE" --min-items "$AI_NEWS_MIN_ITEMS" --revision HEAD; then
    echo "commit済みの日次ニュース件数が最低5件に届きません" >&2
    return 1
  fi
  if ! git_with_daily_news_hooks -C "$REPO_DIR" push origin main; then
    echo "日次ニュースのpushに失敗しました" >&2
    return 1
  fi
}

# 5件検査フックの設定と実行時情報は、親プロセスが所有するcommit/pushだけへ渡す。
git_with_daily_news_hooks() {
  local config_index="${GIT_CONFIG_COUNT:-0}"
  local -a git_env=(
    "GIT_CONFIG_COUNT=$((config_index + 1))"
    "GIT_CONFIG_KEY_${config_index}=core.hooksPath"
    "GIT_CONFIG_VALUE_${config_index}=$SCRIPT_ROOT/scripts/git-hooks"
    "AI_NEWS_MIN_ITEMS=$AI_NEWS_MIN_ITEMS"
    "AI_NEWS_DATE=$AI_NEWS_DATE"
    "AI_NEWS_VALIDATOR=$SCRIPT_ROOT/scripts/validate_daily_news.py"
    "AI_NEWS_PYTHON_BIN=$PYTHON_BIN"
  )
  env "${git_env[@]}" git "$@"
}

# 件数を検査してcommit・pushし、公開された履歴に当日分があるかを確かめる。
# 結果は STATUS・ERROR_REASON・AUDIO_READY・NEWS_SECTION_COMMITTED に入れる。
publish_daily_news() {
  if [ "$STATUS" -eq 0 ] && ! "$PYTHON_BIN" "$SCRIPT_ROOT/scripts/validate_daily_news.py" \
    --repo "$REPO_DIR" --date "$AI_NEWS_DATE" --min-items "$AI_NEWS_MIN_ITEMS"; then
    STATUS=1
    ERROR_REASON="当日分ニュースが最低5件に届かないため、成功通知を中止しました"
  fi
  if [ "$STATUS" -eq 0 ] && [ "$NEWS_ALREADY_PUBLISHED" -eq 0 ]; then
    DAILY_NEWS_SOURCE="codex"
    [ "$IS_FALLBACK" -eq 0 ] || DAILY_NEWS_SOURCE="claude"
  fi
  if [ "$STATUS" -eq 0 ] && [ "$NEWS_ALREADY_PUBLISHED" -eq 0 ] \
     && ! commit_and_push_daily_news; then
    STATUS=1
    ERROR_REASON="日次ニュースの件数検査後のcommit・pushに失敗しました"
  fi
  if [ "$STATUS" -eq 0 ] \
     && { ! mkdir -p "$(dirname "$DAILY_SOURCE_FILE")" \
       || ! printf '%s\t%s\n' "$AI_NEWS_DATE" "$DAILY_NEWS_SOURCE" > "$DAILY_SOURCE_FILE"; }; then
    STATUS=1
    ERROR_REASON="LINE通知の経由情報を保存できませんでした"
  fi

  AUDIO_DATE="$(date +%Y-%m-%d)"
  AUDIO_SOURCE_FILE="everyday_news/${AUDIO_DATE:0:4}${AUDIO_DATE:5:2}.md"
  AUDIO_READY=0
  if git rev-parse --verify HEAD >/dev/null 2>&1 \
     && git show "HEAD:$AUDIO_SOURCE_FILE" 2>/dev/null | grep "^## $AUDIO_DATE$" >/dev/null; then
    AUDIO_READY=1
  fi
  NEWS_SECTION_COMMITTED=0
  if git show "HEAD:$AUDIO_SOURCE_FILE" 2>/dev/null \
     | grep -E "^##[[:space:]]+$AUDIO_DATE([[:space:]].*)?$" >/dev/null; then
    NEWS_SECTION_COMMITTED=1
  fi

  if [ "$STATUS" -eq 0 ] && [ "$NEWS_SECTION_COMMITTED" -ne 1 ]; then
    STATUS=1
    ERROR_REASON="当日分のニュース見出しがcommit済みの履歴にありません"
  fi
}
