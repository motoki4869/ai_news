#!/bin/bash
# daily_news.sh の部品：NotebookLMの音声の作成と、音声一覧の更新。失敗してもニュースの公開は続ける。読み込むだけでは何も実行しない。
# 共通の変数（REPO_DIR・SCRIPT_ROOT・AI_NEWS_DATE・STATUS・OUTPUT・ERROR_REASONなど）は daily_news.sh が決める。

update_news_audio() {
  AUDIO_SCRIPT="${NOTEBOOKLM_AUDIO_SCRIPT:-$SCRIPT_ROOT/scripts/generate_notebooklm_audio.sh}"
  AUDIO_DATA_SCRIPT="$SCRIPT_ROOT/scripts/generate_audio_data.py"
  AUDIO_DATA_FILE="$REPO_DIR/history/audio-data.js"
  AUDIO_TITLE_FILE="$REPO_DIR/history/audio-titles.json"
  AUDIO_DIR="$REPO_DIR/history/audio"
  # 音声本体（1本10〜40MB）はリポジトリを肥大化させるためGitには入れず、
  # GitHub Releasesのアセットとして配信する。Gitに入れるのはJSONとJSの目録だけ。
  AUDIO_REPO="${AUDIO_REPO:-motoki4869/ai_news}"
  AUDIO_RELEASE_TAG="${AUDIO_RELEASE_TAG:-audio}"
  AUDIO_BASE_URL="${AUDIO_BASE_URL:-https://github.com/$AUDIO_REPO/releases/download/$AUDIO_RELEASE_TAG}"
  GH_BIN="${GH_BIN:-$(command -v gh || true)}"
  [ -x "$GH_BIN" ] || GH_BIN=/opt/homebrew/bin/gh

  if ! git diff --quiet HEAD -- history/audio-data.js history/audio-titles.json \
     || [ -n "$(git ls-files --others --exclude-standard -- history/audio-data.js history/audio-titles.json)" ]; then
    # 音声処理はこの2ファイルを書き換えてcommitするため、ユーザーの未commit編集を上書きしない。
    echo "音声一覧ファイルに未commitの変更があるため、音声更新をスキップします" >&2
  elif [ ! -x "$AUDIO_SCRIPT" ]; then
    echo "NotebookLM音声スクリプトがないため、音声更新をスキップします: $AUDIO_SCRIPT" >&2
  elif [ ! -x "$GH_BIN" ]; then
    echo "ghコマンドが見つからないため、音声更新をスキップします: $GH_BIN" >&2
  else
    # ローカルに音声を残さない運用のため、生成済みかどうかはリリース側で判定する。
    AUDIO_DATES_FILE="$(mktemp "${TMPDIR:-/tmp}/ai-news-audio-assets.XXXXXX")"
    if "$GH_BIN" release view "$AUDIO_RELEASE_TAG" --repo "$AUDIO_REPO" \
       --json assets --jq '.assets[].name' > "$AUDIO_DATES_FILE" 2>/dev/null \
       && grep -qx "$AUDIO_DATE.m4a" "$AUDIO_DATES_FILE"; then
      echo "本日の音声は既にリリースにあるため生成をスキップします: $AUDIO_DATE"
    else
      "$AUDIO_SCRIPT" "$AUDIO_DATE" || true

      if [ -s "$AUDIO_DIR/$AUDIO_DATE.m4a" ]; then
        "$GH_BIN" release upload "$AUDIO_RELEASE_TAG" "$AUDIO_DIR/$AUDIO_DATE.m4a" \
          --repo "$AUDIO_REPO" --clobber \
          || echo "音声のリリースへのアップロードに失敗しました。ニュース更新は継続します。" >&2
      fi
    fi

    if ! "$GH_BIN" release view "$AUDIO_RELEASE_TAG" --repo "$AUDIO_REPO" \
         --json assets --jq '.assets[].name' > "$AUDIO_DATES_FILE" 2>/dev/null; then
      echo "リリースのアセット一覧を取得できませんでした。ニュース更新は継続します。" >&2
    elif ! "$PYTHON_BIN" "$AUDIO_DATA_SCRIPT" \
         --dates-file "$AUDIO_DATES_FILE" \
         --titles-file "$AUDIO_TITLE_FILE" \
         --base-url "$AUDIO_BASE_URL" \
         --output "$AUDIO_DATA_FILE"; then
      echo "NotebookLM音声一覧の生成に失敗しました。ニュース更新は継続します。" >&2
    else
      AUDIO_PATHS=("$AUDIO_DATA_FILE")
      if [ -f "$AUDIO_TITLE_FILE" ]; then
        AUDIO_PATHS+=("$AUDIO_TITLE_FILE")
      fi
      if ! git diff --quiet -- "${AUDIO_PATHS[@]}" || [ -n "$(git ls-files --others --exclude-standard -- "${AUDIO_PATHS[@]}")" ]; then
        git add "${AUDIO_PATHS[@]}"
        if git diff --cached --quiet -- "${AUDIO_PATHS[@]}"; then
          echo "NotebookLM音声の変更はありません"
        elif git_with_daily_news_hooks commit -m "$AUDIO_DATE のAIニュース音声を追加" -- "${AUDIO_PATHS[@]}"; then
          git_with_daily_news_hooks push origin main || echo "NotebookLM音声のpushに失敗しました。ニュース更新は継続します。" >&2
        else
          echo "NotebookLM音声のコミットに失敗しました。ニュース更新は継続します。" >&2
        fi
      fi
    fi
    # リリースに上がっている音声のローカルコピーは残さない。
    # 上げ損ねた分だけが手元に残り、翌日の実行でリトライ対象になる。
    if [ -d "$AUDIO_DIR" ]; then
      while IFS= read -r asset_name; do
        case "$asset_name" in
          *.m4a) rm -f "$AUDIO_DIR/$asset_name" ;;
        esac
      done < "$AUDIO_DATES_FILE"
    fi
    rm -f "$AUDIO_DATES_FILE"
  fi
}
