#!/bin/bash
# daily_news.sh の部品：更新対象のファイルの見張りと、AI作業用コピーの準備・成果物の受け取り。読み込むだけでは何も実行しない。
# 共通の変数（REPO_DIR・SCRIPT_ROOT・AI_NEWS_DATE・STATUS・OUTPUT・ERROR_REASONなど）は daily_news.sh が決める。

# 更新対象のファイルの一覧を DAILY_MONTH_FILES・DAILY_OUTPUTS に入れる。
list_daily_outputs() {
  # 目次（daily-index.js）は全部の月から作るので、月別ファイルも全部の月を受け渡しとcommitの対象にする。
  # 当月だけにすると、過去の月の原稿に未commitの変更があったとき、目次にあるのに開けない日ができる。
  DAILY_MONTH_FILES=()
  while IFS= read -r month; do
    DAILY_MONTH_FILES+=("history/daily/$month.js")
  done < <(
    {
      printf '%s\n' "${AI_NEWS_DATE:0:7}"
      find "$REPO_DIR/everyday_news" -maxdepth 1 -name '[0-9][0-9][0-9][0-9][0-9][0-9].md' 2>/dev/null \
        | sed -E 's|.*/([0-9]{4})([0-9]{2})\.md$|\1-\2|'
      find "$REPO_DIR/history/daily" -maxdepth 1 -name '[0-9][0-9][0-9][0-9]-[0-9][0-9].js' 2>/dev/null \
        | sed -E 's|.*/(.*)\.js$|\1|'
    } | sort -u
  )
  DAILY_OUTPUTS=(
    "everyday_news/${AI_NEWS_DATE:0:4}${AI_NEWS_DATE:5:2}.md"
    everyday_news/line_message.txt
    docs/glossary.md
    "${DAILY_MONTH_FILES[@]}"
    history/daily-index.js
    history/glossary-data.js
  )
}

snapshot_daily_targets() {
  local path target
  git -C "$REPO_DIR" rev-parse HEAD || return 1
  for path in "${DAILY_OUTPUTS[@]}"; do
    target="$REPO_DIR/$path"
    if [ -L "$target" ] || [ -L "$(dirname "$target")" ]; then
      echo "更新対象にシンボリックリンクがあります: $path" >&2
      return 1
    fi
    printf '%s\n' "$path"
    git -C "$REPO_DIR" ls-files --stage -- "$path" || return 1
    if [ -f "$target" ]; then
      git -C "$REPO_DIR" hash-object -- "$target" || return 1
    elif [ -e "$target" ]; then
      echo "更新対象が通常ファイルではありません: $path" >&2
      return 1
    else
      printf '%s\n' '(absent)'
    fi
  done
}

daily_targets_have_staged_changes() {
  ! git -C "$REPO_DIR" diff --cached --quiet -- "${DAILY_OUTPUTS[@]}"
}

daily_targets_have_unstaged_changes() {
  local path
  if ! git -C "$REPO_DIR" diff --quiet -- "${DAILY_OUTPUTS[@]}"; then
    return 0
  fi
  # line_message.txt is intentionally ignored and is not part of the commit.
  for path in "${DAILY_OUTPUTS[@]}"; do
    [ "$path" = everyday_news/line_message.txt ] && continue
    if [ -e "$REPO_DIR/$path" ] \
       && ! git -C "$REPO_DIR" ls-files --error-unmatch -- "$path" >/dev/null 2>&1; then
      return 0
    fi
  done
  return 1
}

# 日次処理のpushは、ローカルmainにある未pushのcommitもまとめて送る。日次処理自身の
# commit（前回のpush失敗分）以外が残っていれば、ユーザーの作業を公開しないよう開始しない。
unpushed_user_commits() {
  if ! git -C "$REPO_DIR" fetch -q origin main >/dev/null 2>&1; then
    echo "origin/mainを取得できませんでした。ローカルの追跡情報で未pushのcommitを確認します" >&2
  fi
  if ! git -C "$REPO_DIR" rev-parse --verify -q refs/remotes/origin/main >/dev/null; then
    printf '%s\n' '(origin/mainの追跡情報がありません)'
    return
  fi
  git -C "$REPO_DIR" log --format=%s refs/remotes/origin/main..HEAD \
    | grep -Ev '^[0-9]{4}-[0-9]{2}-[0-9]{2} のAIニュース(を追加|を更新|音声を追加)$' || true
}

agent_output_is_complete() {
  local final_line="${1##*$'\n'}"
  [[ "$final_line" == 'SUMMARY: OK:'* ]] \
    && ! has_output_line_prefix "$1" 'SUMMARY: ERROR:'
}

prepare_agent_workspace() {
  local path source target base
  local -a required_files=(
    docs/glossary.md
    history/glossary-data.js
    scripts/generate_daily_data.py
    scripts/generate_glossary_data.py
    scripts/validate_daily_news.py
    scripts/agent-bin/git
  )
  [ ! -L "$AGENT_BASE_DIR" ] || return 1
  mkdir -p "$AGENT_BASE_DIR" || return 1
  base="$(cd "$AGENT_BASE_DIR" && pwd -P)" || return 1
  case "$base/" in
    "$REPO_DIR/"*) echo "AI作業用コピーを本体repo内に作成できません" >&2; return 1 ;;
  esac
  AGENT_REPO_DIR="$(mktemp -d "$base/run.XXXXXX")" || return 1
  mkdir -p "$AGENT_REPO_DIR/everyday_news" "$AGENT_REPO_DIR/docs" \
    "$AGENT_REPO_DIR/history" "$AGENT_REPO_DIR/scripts/agent-bin" || return 1
  if [ -n "$(find "$AGENT_REPO_DIR" -name .git -print -quit)" ]; then
    echo "AI作業用コピー内に.gitが存在します。安全のため更新を中止します: $AGENT_REPO_DIR" >&2
    return 1
  fi
  for path in "${required_files[@]}"; do
    source="$REPO_DIR/$path"
    target="$AGENT_REPO_DIR/$path"
    [ -f "$source" ] || continue
    [ ! -L "$source" ] || return 1
    mkdir -p "$(dirname "$target")" || return 1
    cp -p "$source" "$target" || return 1
  done
  while IFS= read -r -d '' path; do
    case "$path" in
      *.md)
        [ ! -L "$REPO_DIR/$path" ] || return 1
        mkdir -p "$AGENT_REPO_DIR/$(dirname "$path")" || return 1
        cp -p "$REPO_DIR/$path" "$AGENT_REPO_DIR/$path" || return 1
        ;;
    esac
  done < <(git -C "$REPO_DIR" ls-files --cached --others --exclude-standard -z -- everyday_news)
  if [ -f "$LINE_MSG_FILE" ]; then
    [ ! -L "$LINE_MSG_FILE" ] || return 1
    cp -p "$LINE_MSG_FILE" "$AGENT_REPO_DIR/everyday_news/line_message.txt" || return 1
  fi
  # 前回の失敗で作業ツリーに残った用語集の変更を再通知できるよう、HEAD版も渡す。
  if [ -f "$REPO_DIR/docs/glossary.md" ]; then
    [ ! -L "$REPO_DIR/docs/glossary.md" ] || return 1
    if ! git -C "$REPO_DIR" show HEAD:docs/glossary.md > "$AGENT_REPO_DIR/docs/glossary.base.md"; then
      echo "HEAD版の用語集をAI作業用コピーへ用意できませんでした" >&2
      return 1
    fi
  else
    mkdir -p "$AGENT_REPO_DIR/docs" || return 1
    : > "$AGENT_REPO_DIR/docs/glossary.base.md" || return 1
  fi
  return 0
}

sync_agent_outputs() {
  local path source target current_state
  if daily_targets_have_staged_changes; then
    echo "同期直前に更新対象のstaged変更を検出したため、本体への同期を中止します" >&2
    return 1
  fi
  current_state="$(snapshot_daily_targets)" || return 1
  if [ "$current_state" != "$DAILY_TARGET_STATE" ]; then
    echo "実行開始後に更新対象の作業ツリーまたはindexが変化したため、本体への同期を中止します" >&2
    return 1
  fi
  if [ -n "$(find "$AGENT_REPO_DIR" -type l -print -quit)" ]; then
    echo "AI作業用コピーにシンボリックリンクがあるため、本体への同期を中止します" >&2
    return 1
  fi
  # 原稿のファイル名と日付見出しの月が食い違うと、対象にない月のファイルができる。目次と食い違う前に止める。
  for source in "$AGENT_REPO_DIR"/history/daily/*.js; do
    [ -e "$source" ] || continue
    path="history/daily/${source##*/}"
    case " ${DAILY_MONTH_FILES[*]} " in
      *" $path "*) ;;
      *) echo "原稿のファイル名と日付の月が食い違うため、本体への同期を中止します: $path" >&2; return 1 ;;
    esac
  done
  for path in "${DAILY_OUTPUTS[@]}"; do
    source="$AGENT_REPO_DIR/$path"
    target="$REPO_DIR/$path"
    [ -f "$source" ] || continue
    [ ! -L "$source" ] && [ ! -L "$target" ] || return 1
    mkdir -p "$(dirname "$target")" || return 1
    cp -p "$source" "$target" || return 1
  done
}
