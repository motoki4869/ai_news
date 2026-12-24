# ai_news

## 目的

毎日AIニュースを収集し、要約をLINEに配信する。生成したデータは静的サイト（`history/`配下）としても閲覧できる。

## 自動実行

- launchdジョブ名: `com.motoki.ainews.daily`
- 実行時刻: 毎日 6:30（JST）。Macの電源が切れている間の実行分は自動補完されない
- 起動スクリプト: `scripts/daily_news.sh`（設定と流れ。中身は役割別に`scripts/daily/`）
  - `codex exec` でプロンプト（`scripts/daily_news_prompt.codex.txt`）を実行し、Codex CLIの利用上限メッセージを検出した場合、または実行に失敗した場合は `claude -p` と `scripts/daily_news_prompt.txt` へ切り替える。結果を `SUMMARY:` 行から抜き出してmacOS通知（`osascript`）を出す
  - 生成データは `generate_daily_data.py` / `generate_reports_data.py` で `history/` 用のJSONに変換される（レポート全文は `history/reports/<ID>.json` に1本ずつ書き出し、ページはタップされた分だけを取りに行く）
- ログ出力先: `logs/daily_news.log`（標準出力）/ `logs/daily_news.err.log`（標準エラー）

手動実行:

```bash
bash scripts/daily_news.sh
```

### Vercel Analyticsのローカル保存

- launchdジョブ名: `com.motoki.ainews.analytics`
- 実行時刻: 毎日 1:00（JST）。前日の日本時間0:00〜24:00を取得する。前日分は毎回再取得し、過去に未取得の日があれば最大30日分まで埋め戻す
- 保存先: `data/analytics/vercel_web_analytics_hourly.csv`（ローカルのみ。`.gitignore`対象）。取得失敗日の再試行情報も同じフォルダの `.pending.json` に保存する
- 保存内容: 日付、日本時間の時間帯、Visitors、Page Views。1日24行で、同じ日を再取得した場合は重複せず置き換える。前日分は毎回更新するため、1時以外に起動しても前日データを確定値へ更新できる
- 認証: ローカルのVercel CLIログイン情報を利用する。ログアウトすると自動取得できないため、`vercel login`で再ログインする

手動確認:

```bash
python3 scripts/collect_vercel_analytics.py
```

`--date YYYY-MM-DD`を付けると、その日だけを指定して取得できます。Vercelの無料枠で確認できる期間を超えた日付は取得できないため、長期保存したい場合は毎日の自動実行を止めないでください。API取得に失敗した日付はCSVへ書き込まれず、次回実行時に再試行されます。

## LINE Bot アクセストークンの保管元（ハブ）

このリポジトリの `.claude/settings.local.json`（gitignore対象）に `LINE_CHANNEL_ACCESS_TOKEN` を保管している。**値そのものはこのREADMEには書かない。**

このリポジトリはLINE通知の実行元であると同時に、`line_calendar_bot` と `diary_video_digest` の双方から参照されるハブになっている。

## 外部依存（重要・変更禁止）

`everyday_news/<YYYYMM>.md` は `line_calendar_bot` から `raw.githubusercontent.com/motoki4869/ai_news/main/everyday_news/<YYYYMM>.md` 経由で実行時に取得されている。そのため以下は**本番障害に直結するため行わない**。

- リポジトリ名の変更
- 非公開化（現在 `isPrivate: false`）
- `everyday_news/` の配置・ファイル形式の変更

## ディレクトリ構成（抜粋）

- `everyday_news/` — 月別ニュース記録（`line_calendar_bot` が参照）
- `history/` — 日次ニュースの静的サイト（`daily.html` 等）
- `history/base.css` — 6ページ（index・generative・news・archive・daily・glossary）の共通CSS。ページごとの上書きは各HTMLの`<style>`に書く
- `history/daily/YYYY-MM.js`・`history/daily-index.js` — 日次ニュースの月別データと目次（`generate_daily_data.py`が`everyday_news/`から作る）。ページからは`history/daily-loader.js`で必要な月だけ読む
- `report/` — テーマ別の考察レポート（Markdown、ファイル名は `YYYY-MM-DD_タイトル.md`）
- `docs/glossary.md` — 用語集の原本。`scripts/generate_glossary_data.py` で `history/glossary-data.js` を生成し `history/glossary.html` が読む。**生成物とHTMLを直接編集せず、必ずこの原本を編集する**
- `history/teardown.html` — 「AI解剖」の3Dページ。部品の説明とニュースを拾う言葉の原本は `history/teardown-parts.js`、模型は `history/teardown-scene.js`（データセンター）と `history/teardown-robot.js`（人型ロボット）。ニュースはページを開いたときに `history/daily/` の全月分から選ぶので、毎朝の処理には含まれない
- `scripts/` — 収集・生成スクリプト一式
- `.claude/skills/` — `format-report` / `sync-news-html` スキル
- `.claude/hooks/line_notify.sh` — Write/EditフックでLINE通知を送るフック

## NotebookLM音声

日次ニュースの更新に成功すると、当日分の記事からCodexで日本語の対話台本を作り、その台本だけを専用NotebookLMノートブックへ渡して音声概要を生成します。女性の聞き手が質問し、男性の解説役が答える順番を台本で固定し、話者順と空の発言を機械検査します。NotebookLMには台本の順序と役割を維持するよう指示しますが、逐語読み上げを保証するものではありません。NotebookLMが付けた音声タイトルとともに `history/daily.html` の日付選択画面から再生できます。

生成した台本は `logs/audio-scripts/YYYY-MM-DD.md` にローカル保存します（Git管理外）。台本生成でCodexが失敗した場合や形式検査に通らなかった場合は、記事を直接渡さず音声生成を見送ります。ニュース更新自体は継続します。台本生成にもCodex CLIの認証と利用枠が必要です。

### 音声本体の置き場所（GitHub Releases）

音声は1本10〜40MBあり、Gitに入れるとリポジトリが月1GB近く肥大化する（Gitは過去コミットのblobを保持し続けるため後から消しても縮まない）。またGitHub Pagesの公開サイズ上限1GBにも1ヶ月ほどで達する。そのため**音声本体はGit管理せず、GitHub Releases（タグ `audio`）のアセットとして配信する**。リリースアセットはリポジトリサイズにカウントされない。

- 配信URL: `https://github.com/motoki4869/ai_news/releases/download/audio/YYYY-MM-DD.m4a`
- Gitで管理するのは目録のみ: `history/audio-data.js`（再生メタデータ）と `history/audio-titles.json`（タイトル）
- `history/audio/` は `.gitignore` 対象の一時置き場。**リリースへのアップロードを確認できた音声はローカルから毎回削除する**（本体はリリース側に残るので聴取に支障はない）
- アップロードに失敗した分だけが手元に残り、翌日の実行でリトライ対象になる
- ローカルに音声を残さないため、当日分が生成済みかどうかの判定もリリースのアセット一覧で行う
- `audio` リリース自体は初回セットアップ時に一度だけ手動で作成しておく必要がある（`gh release create audio --repo motoki4869/ai_news --title "AIニュース音声"` など）。`daily_news.sh` は既存リリースへのアップロード・アセット一覧取得のみを行い、リリース自体は作成しない
- `AUDIO_REPO`/`AUDIO_RELEASE_TAG` 環境変数でリポジトリ・タグ名を変更できるが、`history/daily.html` の `AUDIO_SRC_RE`（再生を許可するURLの固定パターン）は `motoki4869/ai_news` + `audio` タグ決め打ちなので、変更する場合は両方を合わせて直すこと

### 実行時の前提

初回だけ、`scripts/notebooklm_audio.env.example` を `scripts/notebooklm_audio.env` にコピーし、`NOTEBOOKLM_NOTEBOOK_ID` に「AIニュース音声」用ノートブックのIDを設定してください。NotebookLM Tools CLI (`nlm`) のログイン状態と、`gh` の認証（`repo` スコープ）も必要です。

```bash
cp scripts/notebooklm_audio.env.example scripts/notebooklm_audio.env
# scripts/notebooklm_audio.env のNOTEBOOKLM_NOTEBOOK_IDを編集
nlm login --check
gh auth status
```

### launchd実行時の注意

launchdは `.zshrc` を読まないためPATHが `/usr/bin:/bin:/usr/sbin:/sbin` に限られ、`python3` はmacOS標準の3.9系に解決される。スクリプト側は `PYTHON_BIN` / `GH_BIN` で実行ファイルを明示的に解決し、`generate_audio_data.py` は `from __future__ import annotations` で3.9でも動くようにしてある。**Pythonスクリプトに3.10以降の記法を足す場合はこの制約に注意すること**（手動実行ではHomebrewの新しいPythonが使われるため気づけない）。

音声生成は時間がかかる場合があります。NotebookLMの認証・通信・生成に失敗しても、ニュース更新自体は成功扱いで継続します。手動で試す場合は `bash scripts/generate_notebooklm_audio.sh YYYY-MM-DD` を実行してください。
