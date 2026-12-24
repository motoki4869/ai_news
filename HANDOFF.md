# HANDOFF（2026-12-24、Claude Codeから）

## 現在の状態
進行中の作業はない。毎朝6:30にlaunchdが`scripts/daily_news.sh`を動かす。**Codexが先に動き、失敗・利用上限・未完了のときだけClaudeへ切り替わる。**

## 触るときの注意
- `scripts/daily_news.sh`は設定と流れだけ。中身は`scripts/daily/`の`workspace.sh`（作業用コピー）・`generate.sh`（AIの実行）・`publish.sh`（検査・commit・push）・`notify.sh`・`audio.sh`。
- 6:30の前に、日次の更新対象の未commitの変更や、未pushのcommitを`main`に残さない。残っていると、その日の更新が止まる。
- `scripts/lib/job_common.sh`（LINE送信など。投資・恋活ログ・ストレージ見張り・マイルート）と`scripts/lib/codex_fallback.sh`（投資・恋活ログ）は、ほかのリポジトリへ配る正本。直したら`bash scripts/sync_codex_fallback.sh`で配る（`--check`でずれを確かめる）。
- 日次データは月別（`history/daily/`）。生成は`scripts/generate_daily_data.py`。
- 音声は、Codexが作った台本をNotebookLMへ渡して作る。台本が検査に通らない日は音声を見送る。
- Claude CLIの認証はキーチェーンを読む。サンドボックス内の「未ログイン」表示だけで、再ログインを案内しない。

変更の経緯は`docs/CHANGELOG.md`にある。
