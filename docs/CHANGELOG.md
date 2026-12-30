# CHANGELOG

ai_news の変更履歴。新しい日付を上に追記する。
記録対象は見た目・挙動が変わる変更のみ（内部リファクタ・日次の自動データコミットは含めない）。

---

## 2026-12-31

### 定期実行が、iCloudに追い出されたファイルも読めるようにした
- **変更**: launchdの設定に`MaterializeDatalessFiles`を足し、中身がiCloudにしかないファイルを、読むときに取り寄せるようにした。12月30日に朝のニュースの公開が止まったのも同じエラー。再試行はそのまま残す。
- **理由**: launchdのジョブは既定では取り寄せず、`Resource deadlock avoided`で失敗する。12月31日にマイルートの臨時ダイヤの取り込みがこれで止まり、使い捨てのジョブで設定の有無を比べて確かめた。
- **対象**: `scripts/com.motoki.ainews.analytics.plist`、`~/Library/LaunchAgents/com.motoki.ainews.daily.plist`（リポジトリの外）

## 2026-12-30

### 朝のニュース公開でGitの一時読み込みエラーを再試行
- **変更**: Gitが `mmap failed: Resource deadlock avoided` を返したら、生成済みの記事を使い、公開工程内で10秒、30秒、60秒と間隔を空けて最大3回再試行します。コミットやpushが済んでいれば次の工程へ進み、復旧できなければ記事を残してLINEに失敗を通知します。
- **理由**: 12月30日は記事6件の生成・検査まで完了していましたが、Gitの読み込みエラーで公開が止まりました。公開工程だけの再試行で復旧できるようにしました。
- **対象**: `scripts/daily/publish.sh`、`test/test_daily_news.sh`
- **commit**: 本エントリを含むコミット

## 2026-12-29

### 年末のAI調査レポートをニュースと年表に反映
- **変更**: ニュースに「源内」の利用状況、韓国の全国向けAIなど6件を追加し、各テーマの最古カード計6件を過去ログに移した。レポートは計39本。用語集にはAAIFとAOFを加え、生成AI年表に韓国の「AI for All」開始を追記した。
- **理由**: エージェントが行政や社会インフラで使われ始めた事例を、元の調査レポートと行き来できるようにするため。
- **対象**: `report/2026-12-29_2027年AI進化と経営・社会インフラ.md`、`history/news.html`、`history/archive.html`、`history/reports-index.js`、`history/reports/`、`docs/glossary.md`、`history/glossary-data.js`、`history/generative.html`

## 2026-12-24

### LINE送信などの共通処理を1つにまとめ、送り直しで二重に届かないようにした
- **変更**: LINE送信・時間の打ち切り・道具なしのClaudeを`scripts/lib/job_common.sh`にまとめ、`sync_codex_fallback.sh`で投資・恋活ログ・ストレージ見張り・マイルートへ配る。LINEは、送り直しても同じ番号（`X-Line-Retry-Key`）を付け、409を「もう届いている」と扱う。トークンはコマンドの引数に出さない。
- **理由**: 同じ処理が5か所に3系統あり、二重送信を防ぐ番号はストレージ見張りとマイルートにしかなかったため（本人の依頼によるリファクタリング）。
- **対象**: `scripts/lib/job_common.sh`、`scripts/lib/test_job_common.sh`、`scripts/lib/codex_fallback.sh`、`scripts/sync_codex_fallback.sh`、`.claude/hooks/line_notify.sh`、`.codex/hooks/line_notify.sh`

### Codexの起動とログイン情報の書き戻しを、より安全にした
- **変更**: 指示文を起動前に読み切り、読めなければCodexを動かさずに失敗とする。更新されたログイン情報を元へ戻すときは、準備を済ませてから、元側が変わっていないことを置き換えの直前に確かめる。`config.toml`のモデル名が一重引用符でも読めるようにした（共通の`codex_client.py`）。
- **理由**: Codexのレビューの指摘。読めない指示文のまま動く経路と、書き戻しの準備中にログインし直すと新しいログインを古いもので上書きする経路があった。確認と置き換えの間のごく短い隙間は残る。
- **対象**: `scripts/lib/codex_fallback.sh`、`scripts/lib/test_codex_fallback.sh`

### Codexに切り替わったときのモデルを、~/.codex/config.tomlに合わせた
- **変更**: Claudeの利用上限でCodexが代わりに動くとき、独自の一覧取得で最新のSolを選ぶのをやめ、`~/.agents/lib/codex_client.py`（正本は`~/.codex/config.toml`の`model`）で決めるようにした。高速モードも使わない。設定を読めないときは、Codexの既定のモデルで続ける。
- **理由**: モデルを決める場所を1か所にするため。以前は、一覧を取れないと古い`gpt-6-sol`を使っていた。直した時点で選ばれるのは、前後とも`gpt-6.2-sol`。
- **対象**: `scripts/lib/codex_fallback.sh`, `scripts/lib/resolve_codex_models.py`（廃止）, `scripts/lib/test_codex_fallback.sh`, `test/test_real_codex_sandbox.sh`, `scripts/sync_codex_fallback.sh`
- **commit**: 本エントリを含むコミット

## 2026-12-23

### Codexに切り替わったとき、新しいログインを古い認証で上書きしないようにした
- **変更**：Codexの実行中に、本人のCodexも認証情報を更新していたら、一時コピーを書き戻さない。指示文を読めないときは起動せずに失敗にする。リポジトリを直接触る`run_codex_in_repo`は、使う処理がなくなったので消した（投資は使い捨てのコピーで動かす形へ移した）。
- **理由**：あとから書き戻す古い認証で、通常のCodexがログアウト状態になる恐れがあった（Codexのレビューの指摘）。
- **対象**：`scripts/lib/codex_fallback.sh`、`scripts/lib/test_codex_fallback.sh`（投資・恋活ログにも同じものを配布）

### 日次ニュースのデータを月別に分け、開いた月だけ読むようにした
- **変更**：`daily.html`が、全期間を1つにまとめた`daily-data.js`（約1.1MB）の代わりに、日付と件数だけの目次`daily-index.js`と、見ている月の`daily/YYYY-MM.js`（80〜280KB）を読む。カレンダーでめくった月と、月の端の日の隣の月は先に読んでおく。読めなかったときは、その旨と、もう一度押せば読み直せることを出す。AI解剖は今までどおり全期間から記事を選ぶ。
- **理由**：1ファイルが毎日増え、最新の1日を見るだけでも全部を読んでいたため（本人の依頼によるリファクタリング）。
- **対象**：`scripts/generate_daily_data.py`、`scripts/daily_news.sh`、`history/daily-loader.js`、`history/daily.html`、`history/teardown.html`
- **毎朝の処理**：月別ファイルは全部の月を受け渡しとcommitの対象にする。当月だけにすると、過去の月の原稿に未commitの変更があったとき、目次にあるのに開けない日ができる（クロスレビューの指摘）。
- **あわせて**：6ページに写していたCSSを`history/base.css`にまとめた（見た目は変わらない）。
- **commit**：本エントリを含むコミット

### AI解剖の段階のつなぎを「>」に変更
- **変更**：「全身 - 腕 - 手」のように横線でつないでいた段階の並びを、「全身 > 腕 > 手」にした。
- **理由**：本人の指摘。奥へ潜っていく順番であることも伝わりやすい。
- **対象**：`history/teardown.html`
- **commit**：本エントリを含むコミット

### 分解ページを「AI解剖」に改名し、人型ロボットを追加
- **変更**：ページ名とメニュー名を「AIの中身」から「AI解剖（AI ANATOMY）」に変えた。URLは`teardown.html`のまま。左上のボタンで「データセンター」と「人型ロボット」を切り替えられるようにし、ロボットの全身・腕・手・指の駆動部の4段階・19部品を足した。操作の案内は、模型に重ならないよう数秒で消えるようにした。
- **理由**：前の名前がしっくりこないという本人の指摘で、GeminiとCodexの50案から本人が選んだ。人型ロボットは、本人の依頼による。モックの丸い体は「ダサい」と指摘があり、引き締まった黒い体に角のある白い装甲を重ね、黒いバイザーと光の線を付けた形に作り直した。
- **対象**：`history/teardown.html`、`history/teardown-parts.js`、`history/teardown-scene.js`、`history/teardown-robot.js`、`history/index.html`、`history/glossary.html`、`README.md`、`test/`
- **ニュース**：骨組み、配線、腱ワイヤー、エンコーダー、コイル、ボールねじには、まだ該当する記事がない。
- **commit**：本エントリを含むコミット

### トップの上部メニューをスマホで1行にし、分解ページのぼやけを直す
- **変更**：トップの上部メニューは、スマホでは折り返さず横スクロールにした。分解ページの題名とリンクの帯は、画面の上端に固定した。
- **理由**：メニューが6つになって2行に折り返し、見出しの帯が高くなっていたため（本人の指摘）。分解ページをiPhoneのホーム画面から開くと、時計の帯のすぐ下にある題名とリンクがぼやけていたため。上部メニューを固定しているトップではぼやけていないので、同じ形にそろえた。
- **対象**：`history/index.html`、`history/teardown.html`、`test/test_index_navigation_layout.js`
- **確認**：幅390pxと1280pxで、メニューが1行、ページ全体の横はみ出しなし、分解ページの下端が画面に収まることを確かめた。ぼやけはiPhoneでしか出ないため、実機での確認が必要。
- **commit**：本エントリを含むコミット

### 「AIの中身を分解」の3Dページを追加
- **変更**：データセンターの建物、サーバー棚、計算トレイ、GPU、メモリの5段階を、拡大しながら潜って分解できる`teardown.html`を追加した。20の部品を押すと、役割、なかった場合に困ること、用語集へのリンク、関連するニュース（最大3件）が出る。段階と部品はURLに残り、戻るボタンと直リンクが使える。3Dを使えない端末では文字の一覧になる。トップと用語集の上部メニューに「AIの中身」を足し、用語集はスマホで1段に収まるよう題名とリンクを少し小さくした。
- **理由**：HBMや液冷などの言葉は、文章よりも「どこにあって何をする部品か」を形で見るほうが分かりやすいため。ニュースと結び付け、毎朝の記事から部品へ関心をつなげるため。
- **ニュースの選び方**：開いたときに`daily-data.js`の全記事から言葉で選ぶ。見出しに出る記事を優先し、本文だけなら「本文で言及」と付ける。毎朝の公開処理には手を入れない（処理が失敗するとニュース全体が止まるため）。
- **対象**：`history/teardown.html`、`history/teardown-parts.js`、`history/teardown-news.js`、`history/teardown-scene.js`、`history/vendor/three.r128.min.js`、`history/index.html`、`history/glossary.html`、`test/test_teardown_*.js`
- **commit**：本エントリを含むコミット

## 2026-12-21

### AI投資と実産業の導入成果をニュースに追加
- **変更**：サイバーウィークのAI関与売上、Yahoo!ショッピング、AWSのGPU予約料金、BCGの企業調査、Anthropicのリスク評価、GPT-6.3 Astraの6件を追加。最も古い6件は過去ログへ移し、ニュースから参照できる調査レポートは38本になった。用語集に2語、生成AI年表にGPT-6.3 Astraの公開を追加した。
- **理由**：AIへの投資と現場で得られた成果を具体的な調査・事例から追え、新しいカードから元の調査レポートを参照できるようにするため。
- **対象**：`history/news.html`、`history/archive.html`、`docs/glossary.md`、`history/generative.html`、`report/2026-12-21_AI投資パラドックスと2027年戦略分析.md` と各生成データ
- **commit**：本エントリを含むコミット

## 2026-12-18

### 本文が短い記事でも公開は止めず、LINE通知で知らせる
- **変更**：本文が250字未満の記事があっても公開を止めないようにした。公開したうえで、LINE通知の末尾に「⚠️ 本文が目安より短い記事がN件あります」と見出し・字数の一覧（先頭5件まで、残りは「ほかN件」）を書き足す。LINEの1通の上限（UTF-16で5,000。絵文字は2と数える）に近いときは件数だけにし、それでも超えるなら付記しない。付記に失敗しても、元の通知はそのまま送る。
- **レビュー**：CodexとGeminiのクロスレビューを3回通した。LINEの上限を超えて送れなくなる経路と、毎朝の自動実行で日本語を1文字3バイトと数えて付記が消える経路を直した。記事を書くAIには、これまでどおり350〜450字を目安に書き直させる。
- **理由**：長さだけでその日のニュースがすべて出なくなるのはやり過ぎで、書き直せなかった記事はそのまま出しても構わないため。ただし短いまま出たことは分かるようにしたい。
- **対象**：`scripts/daily_news.sh`、`scripts/validate_daily_news.py`、`scripts/daily_news_prompt.txt`、`scripts/daily_news_prompt.codex.txt`、`test/test_daily_news.sh`、`test/test_validate_daily_news.py`、`test/test_daily_prompt_glossary.js`
- **commit**：本エントリを含むコミット

### 日次ニュースの本文を9月ごろの長さに戻す
- **変更**：記事を書く指示に「導入文2文」「箇条書きは原則3個・各2文」「1件の本文は350〜450字」を足した。公開前の検査に、本文（空白と太字記号を除く）が250字未満の記事があると公開を止める確認を足した。Codexには、閲覧用のコマンドで文字数を数えてよいと案内した。
- **理由**：9月29日に記事を書く担当をClaudeからCodexへ切り替えてから本文が短くなり、1件あたり約390字（9月）から約170字（12月16〜17日）まで減っていた。指示が「箇条書き2〜3個」だけで長さの目安がなく、毎回いちばん少ない2個で短く書かれていた。
- **対象**：`scripts/daily_news_prompt.txt`、`scripts/daily_news_prompt.codex.txt`、`scripts/validate_daily_news.py`、`scripts/daily_news.sh`、`test/test_validate_daily_news.py`、`test/test_daily_news.sh`、`test/test_daily_prompt_glossary.js`
- **確認**：検査はサイト用データの読み取り（`generate_daily_data.py`）と同じ規則で本文を数える。9月にClaudeが書いた記事では250字未満は176件中4件（最小225字）で、基準は厳しすぎない。Codexに案内した数え方は、12月の115件すべてで検査と同じ字数になった。
- **レビュー**：CodexとGeminiのクロスレビューを3回通した。数え方のずれ、同じ日付の見出しが2つある場合、同日再実行で前回の短い記事が残る場合、出典が少ない記事、公開直前の再検査を直した。見送ったのは、件数検査が同じ日付の分かれた見出しを合算しない点（変更前からの動作で、指示で見出しの重複を禁じている）と、変更前に作られた未pushの当日分で止まり続ける点（該当する当日分がない）。
- **commit**：本エントリを含むコミット

## 2026-12-17

### 用語集に追加する言葉をニュースの本文にも必ず書くようにした
- **変更**：日次ニュースの指示（Claude版・Codex版）と用語集の更新方針に、「追加する用語は本文か箇条書きに同じ表記で入れる」を足した。12月17日のGoodfireの記事も、箇条書きに「解釈可能性研究」と入れて用語集へのリンクが付くようにした。
- **理由**：「解釈可能性」が見出しにしか出てこず、見出しは用語集へのリンクの対象外のため、カードのどこにも用語集へのつながりが見えなかった。見出しを押すと全文が開く操作は変えたくないので、見出しのリンク化ではなく本文側で直した。
- **対象**：`scripts/daily_news_prompt.txt`、`scripts/daily_news_prompt.codex.txt`、`docs/glossary.md`、`everyday_news/202612.md`、`history/daily-data.js`、`test/test_daily_prompt_glossary.js`
- **commit**：本エントリを含むコミット

## 2026-12-14

### 音声プレーヤーの長いタイトルを枠内で折り返し
- **変更**：長い音声タイトルをカードの幅に合わせて折り返し、全文を表示するようにした。
- **理由**：スマホでタイトルを1行に固定していたため、長いタイトルがカードの右端を越えて見切れていた。
- **対象**：`history/daily.html`、`test/test_audio_layout.js`
- **確認**：12月14日分のタイトルがChromiumの320〜430px幅で2行に収まり、全文を表示できることを確認した。
- **commit**：本エントリを含むコミット

## 2026-12-13

### 協働知能と人間 2.0 の調査レポートをニュースと年表に反映
- **変更**: 病院のAI実証、Finseer、Rentosertib、Microsoftの安全法制提言、AIサーバー出荷予測、電通の消費調査の6カードを追加した。既存5カードに出典を併記し、旧カード6枚を過去ログへ移した。レポート数を37本に更新し、用語集に協働知能、制限付き自律、KYCを追加した。生成AI年表にRentosertibの第3相試験を追記し、EU AI法第50条の経過措置終了を既存項目に反映した。
- **理由**: 医療・企業の実証や事業計画と、成立済みの規制や政策提言をニュースで確認し、その背景となる調査レポートをカードから読めるようにするため。
- **対象**: `history/news.html`、`history/archive.html`、`history/generative.html`、レポート原本・全文データ・対応表、用語集原本・生成データ
- **commit**: 本エントリを含むコミット

## 2026-11-24

### AIの産業実装レポートをニュースと生成AI年表に反映
- **変更**: 日産とWayve、NVIDIAの自動運転開発基盤、Axelera AIの推論チップ、EU AI法改正と製品セキュリティの5カードを追加した。既存カード1枚に出典を併記し、旧カード5枚を過去ログへ移した。レポートは34本、用語集は225語に更新し、生成AI年表にはEU AI法改正を追記した。
- **理由**: 産業向けAIの展開計画やEUの義務適用日をニュースから追い、元レポートの比較表を全文モーダルで確認できるようにするため。
- **対象**: `history/news.html`、`history/archive.html`、`history/generative.html`、レポート原本・全文データ・対応表、用語集原本・生成データ
- **commit**: 本エントリを含むコミット

## 2026-11-20

### レポート整形スキルの評価を分離
- **変更**: スキルの合格基準・テストケース・過去の失敗を`.agents/evaluation/`に分け、SKILL.mdの末尾からそこを参照するようにした。
- **理由**: スキルは使い捨ての派生物で、残すべき資産は素材と評価だという方針（`~/.agents/docs/skills_policy.md`）に合わせ、モデルやスキルが変わっても合格基準と過去の失敗が失われないようにするため。
- **対象**: `.agents/skills/format-report/SKILL.md`, `.agents/evaluation/format-report.md`
- **commit**: `7250f41`

## 2026-11-15

### AI本格実装・インフラ財務・安全性レポートのニュース反映
- **変更**: AI運用費、国内ガイドライン、TSMC、CoreWeave、導入ROI、モデル福祉、自律型攻撃、合成ID、EU製造物責任の9カードを追加し、既存3カードへ出典を追加。古い9カードを過去ログへ移し、レポート数を33本に更新した。レポート名と章番号を統一し、用語を4件追加した。
- **理由**: 本格実装に伴う計算費用・資金調達・セキュリティ・法的責任のつながりを、最新レポートと全文モーダルで追えるようにするため。
- **対象**: `history/news.html`、`history/archive.html`、レポート原本・全文データ・対応表、用語集原本・生成データ
- **年表**: 既存の出来事との重複と施行前の予定を除き、新規の歴史的節目に該当する項目はないため追記なし。
- **確認**: 関連テスト26件が成功。各テーマ6枚、既存カード全件保持、出典対応、章番号以外のレポート本文保持を検証。390px幅で横はみ出しがなく、全文モーダルで3表を表示できることを確認。
- **commit**: 本エントリを含むコミット

## 2026-11-10

### 自律型AI・創薬・ブランド戦略レポートのニュース反映
- **変更**: AI代理購買、アステラス、Siemens、Recursion、ゼロクリック検索、AI不使用ブランド、学習拒否シグナルの7カードを追加し、古い7カードを過去ログへ移した。レポート数を32本に更新し、用語を8件追加して200語にした。
- **理由**: 基幹業務・物理現場・顧客接点へのAI統合とデータ利用の境界を、最新レポートから読めるようにするため。
- **対象**: ニュース・過去ログ、レポート原本と全文データ、用語集原本と生成データ
- **確認**: 関連テスト24件が成功。各テーマ6枚の上限、既存カードの保持、出典と全文データの対応を確認。ブラウザで全文5表と390px幅の表示を確認。年表への追記は該当なし。
- **commit**: 本エントリを含むコミット

### 生成AI本格導入とビジネス変革レポートの整形
- **変更**: 原文の文言・数値を保ち、見出し14件と表5件を復元し、段落と章の区切りを追加した。
- **理由**: 見出しや表が本文に連結されており、章構成と比較項目を読み取りにくかったため。
- **対象**: `report/生成AI本格導入とビジネス変革.md`
- **確認**: Markdown記号と空白を除いた本文の一致、および各表の列数の一致を確認した。
- **commit**: 本エントリを含むコミット

## 2026-11-05

### Codexの対話台本を使ったNotebookLM音声生成
- **変更**: 当日記事からCodexで聞き手（女性）と解説役（男性）の台本を作り、話者順と空の発言を検査してから台本だけをNotebookLMへ渡す。台本はローカルログへ保存し、生成・検査失敗時は音声生成を見送る。
- **理由**: 声ごとの役割を指示するだけでは掛け合いの不整合が残るため、質問と回答の流れを音声生成前に組み立てるため。
- **対象**: `scripts/generate_audio_script.py`、`scripts/generate_notebooklm_audio.sh`、関連テスト、README
- **commit**: 本エントリを含むコミット

### 日次ニュースのスマホ表示幅と文字拡大の修正
- **変更**: スマホの記事列とカード内要素を画面幅に収め、長い英数字を折り返すようにした。iPhoneの自動文字拡大を100%に設定した。
- **理由**: 11/4の記事でカードが横にはみ出し、文字が大きく表示されて本文を読めなかったため。
- **対象**: `history/daily.html`
- **commit**: 本エントリを含むコミット

## 2026-10-25

### AIの価値創造・日本企業の投資戦略レポートのニュース反映
- **変更**: RBTX・SimReady・トヨタ・キリン・サイバーエージェント・Expedia・NotCoの7カードを追加し、Agentforceの出典を補完。古い7カードを過去ログへ移し、レポート数を31本、用語集を177語へ更新した。元レポートの章番号と脚注記号も整理した。
- **理由**: 物理現場・商品開発・旅行・広告へのAI実装を最新レポートから読めるようにし、カード上限と全文への導線を維持するため。
- **対象**: `report/2026-10-25_AIの価値創造と日本企業の投資戦略.md`、ニュース・過去ログ、レポート全文データ、用語集原本と生成データ
- **commit**: 本エントリを含むコミット

## 2026-10-22

### 組込AI・物理AIレポートのニュース反映
- **変更**: Agentforce・SAP Joule・Jetson AGX Thor・CoWoS・Moderna・ゲーム内AI・動的IAMの7カードを追加し、既存5カードの出典を補完。古い7カードを過去ログへ移し、レポート数を30本、用語集を172語へ更新した。レポートの作成日付き命名・章番号・脚注記号も整理した。
- **理由**: AIの基幹業務への組み込みと物理制御の現状を最新レポートから読めるようにし、カード上限と元レポートへの導線を維持するため。
- **対象**: `report/2026-10-22_組込AIと物理AIの現状と課題調査.md`、`history/news.html`、`history/archive.html`、レポート全文データ、用語集原本と生成データ
- **commit**: 本エントリを含むコミット

## 2026-10-17

### NotebookLM音声の聞き手と解説役を声で固定
- **変更**: 音声生成時の焦点の指示を、「質問者・回答者」という役割名から「女性の声が聞き手（質問・相づち・短い感想のみ）、男性の声が解説役」という声と役割の対応に書き換え、ニュースが変わっても最後まで入れ替えないよう指示した。
- **理由**: 10/15に役割を分ける指示を追加した後も、10/16・10/17の音声で質問者と回答者が途中で頻繁に入れ替わり聞きづらかったため。役割名だけではどちらの声が担当するか決まらないことが原因と判断した。
- **対象**: `scripts/generate_notebooklm_audio.sh`

## 2026-10-15

### NotebookLM音声の質問者と回答者の役割を明確化
- **変更**: 音声生成時の焦点に、二人の対話形式を維持しつつ、質問者は質問と相づち、回答者は解説を担当し、質問者が自分で回答したり二人の役割が入れ替わったりしないよう指示を追加した。
- **理由**: 最近の音声で質問者がそのまま回答するように聞こえる不自然な会話運びが発生していたため。
- **対象**: `scripts/generate_notebooklm_audio.sh`
- **commit**: 未コミット

### 公開済み日のLINE再送と経由記録を保護
- **変更**: AI更新前に作業用コピーで通知文を検証する。公開済み日は送信claimを取得できた場合だけ通知本文を検査し、すでに送信済みなら再実行を成功扱いにする。送信直前の本文生成に失敗した場合はclaimを解除してエラー通知へ切り替える。当日の`unknown`経由記録も再実行後に維持する。
- **理由**: 再レビューで、無効な通知文による誤成功通知、通知済み後の手動再実行による誤失敗扱い、`unknown`経由記録の上書きが見つかったため。
- **対象**: `scripts/daily_news.sh`、`test/test_daily_news.sh`、`test/test_daily_prompt_glossary.js`
- **commit**: 本エントリ追記時のコミット

### LINE通知検査失敗時の未公開変更を隔離
- **変更**: LINE通知文の日付確認をAI作業用コピー内で成果物生成後・本体同期前に行う。通知文が無効なら本体に記事差分を残さず、同日再実行で復旧できるようにした。ローカル経由マーカーを失いremote commitから公開済み状態を復元した場合は、経由元を`unknown`として誤表示を避ける。
- **理由**: push前検査を追加した際、本体同期後に通知文が無効と判明すると未commit差分が残り、次回実行がその差分を理由に止まっていたため。
- **対象**: `scripts/daily_news.sh`、`test/test_daily_news.sh`、`test/test_daily_prompt_glossary.js`
- **commit**: 本エントリ追記時のコミット

### 公開済み判定とLINE再送の復旧を補強
- **変更**: 公開済み判定にHEADと`origin/main`の日付見出しを加え、push後のローカルマーカー書き込み失敗や手動reset後の誤スキップを防ぐ。LINE通知文の日付検査をcommit・push前へ移し、無効な通知文では公開しない。LINE送信失敗後の同日再実行がAI更新をせず、元の経由表示を保って再送する結合テストを追加した。
- **理由**: 初回レビューで、公開後の通知文エラーが当日中に復旧できない問題、ローカルマーカーだけに依存する公開判定、実際の再送経路を通らないテストが見つかったため。
- **対象**: `scripts/daily_news.sh`、`test/test_daily_news.sh`、`test/test_daily_prompt_glossary.js`
- **commit**: 本エントリ追記時のコミット

### 公開済み日の再実行でニュースを増やさない
- **変更**: ニュースのpush成功日を示すローカルマーカーが当日なら、日次スクリプトはAIによる記事・通知文の更新とニュースの再commitをスキップする。音声処理の再試行は続行する。未公開の失敗後は同日再実行で6〜7件を目標に補完する。既存記事が7件を超えても削除せず、目標未達時の水増しもしないことをプロンプトとテストに追加した。
- **理由**: 公開済みの記事だけを同日再実行で増やすと、リリース済み音声との内容がずれ、通知文も再送される可能性があるため。
- **対象**: `scripts/daily_news.sh`、`scripts/daily_news_prompt.txt`、`scripts/daily_news_prompt.codex.txt`、`test/test_daily_news.sh`、`test/test_daily_prompt_glossary.js`
- **commit**: 本エントリ追記時のコミット

### 日次ニュースの収集目標を6〜7件に変更
- **変更**: Claude版・Codex版の日次プロンプトで通常6〜7件を目標とし、5件で調査を止めず、重要ニュースがあれば7件まで追加するよう指示した。同日再実行時にも同じ目標で不足を補う。重要ニュースが少ない場合の水増しは禁止し、最低5件の機械検査は維持した。
- **理由**: 5件を最低ラインとして設けた後、日次収集が最低件数到達で止まり、ニュースの多い日も5件に偏っていたため。
- **対象**: `scripts/daily_news_prompt.txt`、`scripts/daily_news_prompt.codex.txt`、`test/test_daily_prompt_glossary.js`
- **commit**: 本エントリ追記時のコミット

## 2026-10-14

### 企業導入・炭素会計・組織適応の最新トレンド反映
- **変更**: 最新レポートを日付付き名称と連番見出しへ統一し、不要な脚注記号を除去。ニュース6件を追加し、古い6件を過去ログへ移動、関連3件に出典を追記。レポート数を29本へ更新し、用語4件とMistral Large 4の年表を追加。
- **理由**: 企業でのAI実装と知識継承の動向を閲覧できるようにし、モデルの試験公開と重み公開予定を混同しないため。
- **対象**: `report/`, `history/news.html`, `history/archive.html`, `history/reports-index.js`, `history/reports/`, `docs/glossary.md`, `history/glossary-data.js`, `history/generative.html`
- **commit**: `HEAD`（今回の更新コミット）

## 2026-10-07

### 用語集カードに`<br>`が文字のまま表示される不具合を修正
- **変更**: `docs/glossary.md`の意味 / 補足列に入っていた`<br>`（10用語・計20個）を削除した。生成スクリプトでも`<br>`を取り除いてからエスケープするようにし、再混入しても表示されないようにした。用語集の更新方針と日次プロンプト（Claude版・Codex版）に、「3行以上」は画面上で折り返したときの行数であり、`<br>`や改行は書かないことを明記した。
- **理由**: 日次更新のAIが「意味 / 補足列は3行以上」を改行を入れる指示と解釈し、10/1以降に`<br>`を書き込んでいた。生成スクリプトはセルをHTMLエスケープするため、スマホの用語集カード（Mistral Large 4など）に`<br>`がそのまま表示されていた。
- **対象**: `docs/glossary.md`、`history/glossary-data.js`、`scripts/generate_glossary_data.py`、`scripts/daily_news_prompt.txt`、`scripts/daily_news_prompt.codex.txt`、`test/test_generate_glossary_data.py`
- **commit**: 本エントリ追記時のコミット

### CodexがSUMMARY: ERRORで終わった日もClaude Codeへフォールバック
- **変更**: Codexの終了コードが0でも、最終行が`SUMMARY: OK:`で終わらなければ（`SUMMARY: ERROR:`やSUMMARYなし）、新しい作業用コピーでClaude Codeを実行する。従来の切り替え条件は「終了コードが0以外」と「利用上限の検出」の2つだけだった。
- **理由**: 10/7朝、Codexがツール不足を理由に`SUMMARY: ERROR`を終了コード0で返し、Claude Codeへの切り替えが発動しないまま当日分が未更新になったため。ERRORで終わらない仕様は、9/29にCodexを主担当にした際、Claude主担当時代のテストがそのまま引き継がれて残ったもので、意図して決めたものではなかった。件数不足など内容が理由のERRORでは空振りになりうるが、その損失はClaudeの使用量1回分にとどまる。
- **対象**: `scripts/daily_news.sh`、`test/test_daily_news.sh`
- **commit**: 本エントリ追記時のコミット

### Codex版日次プロンプトでCodexが使えるツールを案内
- **変更**: `scripts/daily_news_prompt.codex.txt`の冒頭に、Codexでのツールの置き換え（ファイル閲覧はシェルの`cat`・`sed -n`・`rg`等、作成・編集は`apply_patch`、調査は`web_search`）を明記した。「コマンドは実行しない」は`date`・`python3`の生成/検査スクリプト・`git`などを指し、閲覧用コマンドと`apply_patch`は含まないと定義した。存在しない`browser_use`ツールの記述は`web_search`に直した。
- **理由**: 10/6の隔離強化で入った「コマンドは実行しない」と「Writeツールで書く」という指示に対し、`codex exec`には専用の読み取り・Writeツールが無い。そのため10/7朝、Codexは「必須ツールが利用できない」として何も編集せず`SUMMARY: ERROR`を返した。終了コードは0だったのでClaude Codeへのフォールバックも発動せず、当日分が未更新になった。コマンド自体は権限プロファイルで作業用コピー内に閉じ込められているため、閲覧と`apply_patch`を許しても隔離は崩れない。
- **対象**: `scripts/daily_news_prompt.codex.txt`、`test/test_daily_prompt_glossary.js`
- **commit**: 本エントリ追記時のコミット

## 2026-10-06

### 日次AI実行の隔離と更新対象の競合検査
- **変更**: Codexが起動するコマンドを専用の権限プロファイル（Codex自身のサンドボックス）で実行する。コマンドが読み書きできるのは作業用コピーとシステムの最小限だけで、本体repo・HOME・`~/.ssh`・認証情報・`/tmp`・ネットワークには届かない（Web検索とモデル通信はCodex本体が行うため影響しない）。認証JSONは作業用コピーの外（`~/Library/Caches/ai-news-codex-runtime/`）に一時コピーし、実行後に削除する。トークンが更新されていれば元の`~/.codex/auth.json`へ書き戻す。Claude CodeはBashなしの`--restricted`で実行する。生成スクリプトと最低5件の検査を親スクリプトに移した。更新対象のstaged変更はAI作業用コピーの準備前に検出し、同期直前には対象ファイルの内容とindexを開始時の状態と照合する。Codex失敗時は新しい作業用コピーでClaude Codeを実行し、最終行の成功SUMMARYと生成・件数検査が揃った場合だけ本体へ同期する。あわせて、更新対象に開始前のunstaged変更がある場合と、mainに日次処理以外の未pushのcommitがある場合は開始しない。音声一覧ファイル（`history/audio-data.js`・`history/audio-titles.json`）に未commitの編集があれば音声更新をスキップする。音声のcommit・pushにも最低5件の検査フックを通し、成功のたびにClaude/Codex経由マーカーを更新し、未追跡のMarkdownも作業用コピーへ渡す。
- **理由**: `.git`のないコピーとPATH上のGit制限だけでは、AI実行から本体repoの絶対パスや認証済みpush経路にアクセスできたため。macOSはSeatbeltの入れ子を許さず、外側Seatbelt＋Codex内側のsandboxでは実Codexがファイルを読めなかった。一方、外側Seatbeltだけにするとコマンドから作業用コピー内の認証JSONを読めてネットワークにも出られたため、コマンドだけを縛れるCodexの権限プロファイルに切り替えた。ユーザーの書きかけの編集が日次commitに混ざる、音声commitだけ件数検査を素通りする、同日の後続Codex成功後も「Claude Code経由」表示が残る、ユーザーの未pushのcommitや音声一覧の編集が日次pushに混ざる、という経路もクロスレビューで見つかったため。また、従来のstaged検査は成果物を本体へコピーした後だったため、既存変更を上書きする恐れがあった。失敗・未完了のAI出力やCodexの途中成果が本体に混入する経路も防ぐため。
- **対象**: `scripts/daily_news.sh`、`scripts/lib/agent-sandbox.sb`（権限プロファイルへの移行で廃止）、`scripts/lib/codex_fallback.sh`、`scripts/generate_daily_data.py`、`scripts/generate_glossary_data.py`、`scripts/daily_news_prompt.txt`、`scripts/daily_news_prompt.codex.txt`、`scripts/lib/test_codex_fallback.sh`、`test/test_daily_news.sh`、`test/test_codex_command_sandbox.sh`、`test/test_real_codex_sandbox.sh`
- **commit**: `01d9a84`, `237d7da`, `3d0b2aa`, 本エントリ追記時のコミット
- **確認**: 実Codex CLI（Homebrew版0.160.0とChatGPTアプリ同梱版0.158.0）の`codex sandbox`で、同じ権限プロファイルのコマンドが作業用コピーだけを読み書きでき、本体repo・認証情報・HOME・`/tmp`・ネットワークを拒否されることを`test/test_codex_command_sandbox.sh`で確認した。モデル呼び出しを伴う`test/test_real_codex_sandbox.sh`でも、`codex exec`から起動したコマンドが作業用コピーを読み書きでき、本体repo・認証情報・`~/.ssh`・外部への書き込み・ネットワークを拒否されることを確認した（2026-10-06 17:15）。

### Claude Code経由のLINE表示と日次ニュース最低件数の検査
- **変更**: Claude Codeへフォールバックした日のLINE通知先頭に経由表示を付け、通知失敗後の同日再送でも経路を維持する。ニュース件数は重複グループをまとめて5件以上を必須とし、AIは`.git`のない作業用コピーだけを編集する。親スクリプトが成果物を許可リスト経由で戻し、検査後に更新対象だけを通常Gitインデックスからcommit・pushする。
- **理由**: Claude Code経由で収集したことがLINE通知から分からず、当日ニュース1件だけでも成功としてcommit・pushされていたため。単純な重複判定ではタイトルとURLが連鎖して一致する記事群を漏らし、専用インデックスによるcommitではユーザーの通常インデックスとの不整合が起きるため。
- **対象**: `scripts/daily_news.sh`、`scripts/agent-bin/git`、`scripts/validate_daily_news.py`、`scripts/git-hooks/`、`scripts/lib/codex_fallback.sh`、`scripts/lib/test_line_notification_dedupe.sh`、`scripts/daily_news_prompt.txt`、`scripts/daily_news_prompt.codex.txt`、`test/`
- **commit**: `8c1f474`, `a3738de`

## 2026-10-02

### 日次ニュースの成功判定で長いログを安全に処理
- **変更**: `SUMMARY: OK:` / `SUMMARY: ERROR:` の検出をシェルの行頭・改行境界判定に変更し、`grep -q` の早期終了によるSIGPIPEを防止。日付見出しの確認も入力を最後まで読み取る方式に変更し、回帰テストを追加した。
- **理由**: 成功行の後ろに長い実行ログが続くと、`set -o pipefail` 下で `printf | grep -q` がBroken pipeになり、更新成功後も日次ジョブが終了コード1を返していたため。
- **対象**: `scripts/daily_news.sh`、`scripts/lib/daily_news_output.sh`、`scripts/lib/test_daily_news_output.sh`
- **commit**: `HEAD`

## 2026-09-30

### 日次Codexで最新のSolモデルを自動選択
- **変更**: 日次処理ではChatGPTデスクトップアプリ同梱のCodex CLIを優先し、利用可能なモデル一覧から数値バージョンが最も新しいSolを選ぶ。launchdでもNode.jsとPythonを解決できるPATH・実行ファイルを使い、一覧取得に失敗した場合は`gpt-6-sol`を使う。明示的な環境変数による上書きも維持する。
- **理由**: Homebrew版Codex CLIが古く、`model/list`にGPT-6 Solを載せていなかったため。モデルピッカーを提供する現行のデスクトップアプリ同梱版を使い、最新Solの選択とlaunchdでの起動を両立する。
- **対象**: `scripts/lib/codex_fallback.sh`、`scripts/lib/resolve_codex_models.py`、`scripts/lib/test_codex_fallback.sh`
- **commit**: `HEAD`

### LINE通知の用語集欄を、既存用語の更新にも対応
- **変更**: 日次プロンプト（Claude版・Codex版）を修正し、「📘 今日の用語集」欄を新規追加だけでなく既存用語の更新（用語名・意味・数値の変更）でも出すようにした。各項目に「（新規）／（更新）」を付ける。
- **理由**: 9/30に既存の「OpenAI」行へGPT-6.1 Solを追記したが、指示が「追加した用語」限定だったためLINE通知に載らなかった。
- **対象**: `scripts/daily_news_prompt.txt`, `scripts/daily_news_prompt.codex.txt`

### 日次Codexモデルをgpt-6-lunaに固定
- **変更**: 日次処理での利用可能モデル一覧照会をなくし、Codex CLIへ`gpt-6-luna`を直接指定するようにした。環境変数による明示的な上書きは維持。
- **理由**: 日次処理ではモデル選択のための一覧取得が不要で、応答待ちがニュース更新を止める原因になったため。
- **対象**: `scripts/lib/codex_fallback.sh`、`scripts/lib/test_codex_fallback.sh`
- **commit**: `HEAD`

### 日次Codexモデル照会の無期限待機を修正
- **変更**: app-server応答を非ブロッキングで読み取り、途中まで届いた応答でも設定時間内に処理を終えるようにした。回帰テストを追加。
- **理由**: 9月30日の定時実行がモデル一覧の読み取りで停止し、ニュースを配信できなかったため。
- **対象**: `scripts/lib/resolve_codex_models.py`、`test/test_resolve_codex_models.py`
- **commit**: `HEAD`

## 2026-09-29

### 毎朝のニュース収集をCodex優先に変更
- **変更**: 日次ジョブでCodex CLIを先に実行し、起動または実行に失敗した場合にClaude Codeへ切り替える。フォールバック経路と実行結果の通知、日次ジョブのテストを新しい順序に合わせた。
- **理由**: 毎朝のニュース収集で使うエージェントをClaude Code優先からCodex優先へ変更するため。
- **対象**: `scripts/daily_news.sh`、`scripts/lib/codex_fallback.sh`、`README.md`、`test/test_daily_news.sh`
- **commit**: `HEAD`

### Codexの利用上限メッセージを検出
- **変更**: Codex CLIの「You've hit your usage limit」、workspace credit切れ、spend capなどの文言も検出し、終了コードが0の場合でもClaude Codeへ切り替える。
- **理由**: Codexが上限エラーを通常の失敗終了コードで返さないケースもフォールバック対象にするため。
- **対象**: `scripts/daily_news.sh`、`scripts/lib/codex_fallback.sh`、`scripts/lib/test_codex_fallback.sh`、`test/test_daily_news.sh`、`README.md`
- **commit**: `HEAD`

### 長いCodexログでの利用上限検知を修正
- **変更**: 利用上限メッセージ判定のパイプをhere-stringに置き換え、後続ログが長い場合も検出を保つ回帰テストを追加。
- **理由**: `pipefail`有効時に`grep -q`が先に終了すると、入力側のSIGPIPEで一致判定まで失敗するため。
- **対象**: `scripts/lib/codex_fallback.sh`、`scripts/lib/test_codex_fallback.sh`
- **commit**: `HEAD`

## 2026-09-26

### LINE通知へニュース本文と更新失敗理由を掲載
- **変更**: 成功時は従来の更新文・URL・リンクプレビューを保ち、当日の日付を確認した`line_message.txt`から新規用語だけを末尾に加える。本文が古い場合や当日ニュースが未commitの場合は失敗通知へ切り替える。失敗時はSUMMARYまたはAPIエラーから原因を抽出し、終了コードとログ先とともに通知する。フック送信を日次処理の最終判定後へ遅らせ、異なる失敗理由・更新ロック競合も通知対象にした。
- **理由**: 固定の完了文だけでは用語集更新を読めず、ニュース本文全体を通知すると従来の短い通知形式とリンクプレビューが失われるため。日次処理が失敗してもLINEで原因を把握できない問題と、同日再実行時のcommit前通知・前日本文の誤送信も防ぐため。
- **対象**: `scripts/lib/line_notification_dedupe.sh`、`scripts/daily_news.sh`、`.claude/hooks/line_notify.sh`、`.codex/hooks/line_notify.sh`、`test/`
- **commit**: `HEAD`

### 日次Codexフォールバックのモデルを動的選択
- **変更**: Codex app-serverからアカウントで利用可能なモデルを毎回取得し、API既定モデルを先頭に候補化する仕組みを追加した。任意の優先モデルは利用可能な場合だけ使い、モデル非対応エラー時は残りの候補へ切り替える。
- **理由**: 共通設定のモデルがChatGPTアカウントで未対応となり日次フォールバックが停止したため。特定モデル名に固定せず、将来のモデル変更にも追従させるため。
- **対象**: `scripts/lib/codex_fallback.sh`、`scripts/lib/resolve_codex_models.py`
- **commit**: `HEAD`

### 新規用語をLINE通知へ掲載
- **変更**: デイリーニュースから用語集へ追加した用語名と短い説明を、その日のLINE通知にも掲載するよう日次プロンプトを更新した。新規用語がない日は欄を省略し、同日再実行時は未commitの用語集差分から掲載対象を復元する。
- **理由**: ニュースを通じて新しく用語集に加わった用語を、毎朝の通知から把握できるようにするため。
- **対象**: `scripts/daily_news_prompt.txt`、`scripts/daily_news_prompt.codex.txt`
- **commit**: `HEAD`

## 2026-09-21

### デイリー最新ボタンの配置変更
- **変更**: 「最新」ボタンをカレンダー見出しから日付・件数の行へ移し、右端に配置した。
- **理由**: ニュース本文を読んでいるときにも、現在の日付の行から最新日へすぐ移動できるようにするため。
- **対象**: `history/daily.html`、`test/test_daily_navigation.js`
- **commit**: `HEAD`

### 要約欄のスワイプ日付切り替え修正
- **変更**: デイリーの見出し一覧リンク上でも横スワイプを検出し、前後の日付へ切り替えられるようにした。音声プレイヤーや操作ボタン上のジェスチャーは引き続き除外する。
- **理由**: 要約欄のリンク上ではスワイプ開始を無視していたため、記事要約の上で左右にスワイプしても日付が移動しなかったため。
- **対象**: `history/daily.html`、`history/daily-navigation.js`、`test/test_daily_navigation.js`
- **commit**: `HEAD`

### 用語集のトレンド表記短縮
- **変更**: 用語集上部ナビと末尾CTAの「最新トレンド」を「トレンド」に変更した。
- **理由**: AI HISTORY側のナビ表記と揃え、スマホ幅でも短い導線名で表示するため。
- **対象**: `history/glossary.html`、`test/test_glossary_navigation.js`
- **commit**: `HEAD`

### AI HISTORYナビのトレンド表記短縮
- **変更**: AI HISTORY上部ナビの「最新トレンド」を「トレンド」に変更した。
- **理由**: スマホ幅でナビリンクを1行に収めやすくし、各リンクを素早く判別できるようにするため。
- **対象**: `history/index.html`、`test/test_index_navigation_layout.js`
- **commit**: `HEAD`

### AI HISTORYナビの生成AI年表表記短縮
- **変更**: AI HISTORY上部ナビの「生成AI年表」を「AI年表」に変更した。
- **理由**: スマホ幅でもリンクを1行に収めやすくし、ナビ全体の視認性を高めるため。
- **対象**: `history/index.html`、`test/test_index_navigation_layout.js`
- **commit**: `HEAD`

### AI比較モーダルの見出し更新
- **変更**: AI比較モーダルの見出しを「最新AIの性能を比較する」に変更した。
- **理由**: 最新AIの性能を確認する導線だと、ポップアップ上で自然に伝わるようにするため。
- **対象**: `history/index.html`、`history/generative.html`、`test/test_index_benchmark_modal.js`
- **commit**: `HEAD`

### Arena.aiの説明文調整
- **変更**: Arena.aiの説明を「人間の投票による実用性・人気の比較」に変更した。
- **理由**: 比較対象の特徴を、より自然で正確な表現にするため。
- **対象**: `history/index.html`、`history/generative.html`、`test/test_index_benchmark_modal.js`
- **commit**: `HEAD`

### 生成AI年表の戻りリンク位置調整
- **変更**: 生成AI年表上部ナビの「← AI HISTORY」をAI比較ボタンの右側へ移動した。
- **理由**: 年表から比較サイトを開く導線を先に置き、全体年表への戻り先をナビ右側に整理するため。
- **対象**: `history/generative.html`、`test/test_index_benchmark_modal.js`
- **commit**: `HEAD`

### 生成AI年表へのAI比較モーダル追加
- **変更**: `GENERATIVE ERA`ページの上部ナビにも「AI比較」ボタンと、Arena.ai・Artificial Analysisを選べるモーダルを追加した。
- **理由**: 生成AI年表を読んでいる途中からも、モデル性能の比較サイトへ移動できるようにするため。
- **対象**: `history/generative.html`、`test/test_index_benchmark_modal.js`
- **commit**: `HEAD`

### AI性能比較リンクの選択モーダル化
- **変更**: AI HISTORY上部の「AI比較」ボタンから、Arena.aiとArtificial Analysisを選べるモーダルを表示するようにした。外部リンクは新しいタブで開き、閉じるボタン・背景クリック・Escapeキーに対応した。
- **理由**: 性能比較サイトを1つに限定せず、目的に応じて選べるようにするため。
- **対象**: `history/index.html`、`test/test_index_navigation_layout.js`、`test/test_index_benchmark_modal.js`
- **commit**: `HEAD`

### AI Arenaへのナビゲーション追加
- **変更**: AI HISTORY上部のナビに、文章・画像などのAIモデル比較ランキングへ移動できる「AI Arena」リンクを追加した。
- **理由**: 分野別のAI性能比較を、AI HISTORYからすぐ確認できるようにするため。
- **対象**: `history/index.html`、`test/test_index_navigation_layout.js`
- **commit**: `HEAD`

### デイリーニュースをもとに用語集へ18語を追加
- **変更**: `everyday_news/*.md`のデイリーニュースを精査し、未収録だった18語（Claude Tag、Terminal-Bench / Terminal-Bench-Science、Artificial Analysis Intelligence Index、DeepSWE、Deep Think、Jalapeño、主権AI / ソブリンAI、FDE、RVG、WAICO、パックス・シリカ、SB 53、ZDR、DSA / VLOSE、EU KIDS Act、CyberGym、HEIR / FHE）を`docs/glossary.md`に追加し、既存のOpenAI行にGPT-Liveを追記した。`history/glossary-data.js`を再生成し、`term-link.js`による自動リンク機構を通じてデイリー側からもこれらの用語へのリンクが有効になった。
- **理由**: ユーザーからの依頼で、デイリーニュースに登場するが用語集に未収録の語を洗い出して追加する必要があったため。
- **対象**: `docs/glossary.md`、`history/glossary-data.js`
- **commit**: `HEAD`

### Claude Code再レビューの重要指摘修正（フック通知）
- **変更**: Claude/CodexのLINE通知フックでもHEAD上の当日見出しを確認し、commit前の作業ツリーから通知しないようにした。未commit時のフック抑止テストを追加し、再送テストのclaim・日付・一時リポジトリを分離した。フックだけ短い送信timeoutを使い、日次本体の送信retry余裕は維持した。
- **理由**: Claude Code再レビューで、Write/Edit直後のPostToolUseフックが日次処理のcommit・push前にLINE通知を送る経路が残っており、日次スクリプト側のHEAD確認だけでは未公開ニュースを通知し得ることが判明したため。
- **対象**: `.claude/hooks/line_notify.sh`、`.codex/hooks/line_notify.sh`、`scripts/lib/codex_fallback.sh`、`scripts/lib/test_line_notification_dedupe.sh`、`test/test_daily_news.sh`
- **commit**: `HEAD`

### Claude Code再レビューの重要指摘修正
- **変更**: 週次leaseのrefresh失敗時に編集・commit・pushを中止する手順を追加した。日次LINE通知は作業ツリーではなくHEADにcommit済みの当日見出しを確認してから送るようにし、Codexフックの設定ファイル参照先とLINE送信のタイムアウトを修正した。未commit状態の通知抑止と同一日再送の回帰テストも追加した。
- **理由**: Claude Code再レビューで、lease回収後も週次処理が編集を続ける経路、未pushのニュースをLINE通知する経路、Codexフックが存在しない設定ファイルを参照する問題、フックの送信待ちが長くclaim解放を阻害する問題が判明したため。
- **対象**: `.agents/skills/sync-news-html/SKILL.md`、`.codex/hooks/line_notify.sh`、`scripts/daily_news.sh`、`scripts/lib/codex_fallback.sh`、`scripts/lib/test_line_notification_dedupe.sh`、`test/test_daily_news.sh`
- **commit**: `HEAD`

### Claude Code再レビュー指摘の追加修正（第2回）
- **変更**: 週次leaseの取得時に出力されたtokenを固定して扱い、stale回収後のrefresh競合を再判定するようにした。LINEフックを共通送信処理へ統一し、送信失敗時のclaim解放とcurlのtimeout・再試行を追加した。日次commit対象を全`everyday_news/*.md`へ明示し、日付に依存しない回帰テストと、通知条件を音声HEADの状態から分離した。
- **理由**: Claude Code再レビューで、週次leaseが別実行のtokenを解放する競合、stale回収とrefreshの競合、フック経由の送信失敗時に再送できない経路、過去月の原本変更がcommit対象から漏れる経路、テストの日付固定、音声状態による通知抑止が判明したため。
- **対象**: `scripts/lib/news_update_lock.sh`、`.agents/skills/sync-news-html/SKILL.md`、`.claude/hooks/line_notify.sh`、`.codex/hooks/line_notify.sh`、`scripts/lib/codex_fallback.sh`、`scripts/daily_news.sh`、`scripts/daily_news_prompt*.txt`、`test/`、`docs/CHANGELOG.md`
- **commit**: `HEAD`

### Claude Code再レビュー指摘の追加修正
- **変更**: ロックのstale回収をtoken照合付きの原子的renameに変更し、owner不在ロックの期限回収、週次leaseトークンのファイル経由受け渡し、9章モデル表の必須セル検証を追加した。LINE送信失敗時のclaim解放と再送、当日分がない場合の通知抑止、失敗時音声commitの対象限定、明示的な日次commit対象、失敗理由の表示、stale残骸のgitignoreも追加した。
- **理由**: 再レビューで、ロック回収のTOCTOU、owner欠落による恒久停止、週次leaseの解放失敗、空のモデル名公開、LINE送信失敗の再送不能、無関係な変更の音声commit混入、通知対象の誤送信が判明したため。
- **対象**: `scripts/lib/news_update_lock.sh`、`scripts/daily_news.sh`、`scripts/lib/line_notification_dedupe.sh`、`scripts/lib/codex_fallback.sh`、`scripts/generate_glossary_data.py`、`.agents/skills/sync-news-html/SKILL.md`、`.gitignore`、`scripts/daily_news_prompt*.txt`、`test/`
- **commit**: `HEAD`

### 日次・週次ニュース更新の再実行通知とロック処理の修正
- **変更**: Claude Codeレビューで見つかった週次エージェント向けleaseロック、所有者確認付きのstale回収、同日再実行時のLINE通知claim、commit済みニュースに対する音声再試行、変更なしcommitの正常扱い、SUMMARY原因通知、用語集の正式名称空欄ルール、生成物パーミッション維持、テストの一時リポジトリ隔離を追加した。
- **理由**: 失敗後の再実行でサイト更新・LINE通知・音声生成の一部だけが欠落する経路と、日次・週次のロックがプロセス寿命やPIDだけに依存して競合する経路をなくすため。
- **対象**: `scripts/daily_news.sh`、`scripts/lib/news_update_lock.sh`、`scripts/daily_news_prompt.txt`、`scripts/daily_news_prompt.codex.txt`、`scripts/generate_glossary_data.py`、`.agents/skills/sync-news-html/SKILL.md`、`test/`
- **commit**: `HEAD`

### 日次・週次ニュース更新の失敗復旧と競合対策
- **変更**: 日次更新の成功・失敗Summaryを機械判定可能な形式に統一し、生成失敗や成功Summary欠落を成功通知しないようにした。当日分が既に存在する場合も生成・commit処理を続行し、失敗後の同日再実行で復旧できるようにした。用語集生成器に表の見出し・列数・必須セルの検証と原子的な生成物置換を追加し、日次・週次更新で共有するリポジトリロックと回帰テストを追加した。日々陳腐化する用語集の日数・最終更新メタデータは削除した。
- **理由**: solレビューで、失敗時の成功扱い、同日再実行のスキップ、壊れた用語行の黙った取りこぼし、生成物の非アトミック更新、テスト不足、日次・週次の同時実行によるGit index競合が判明したため。
- **対象**: `scripts/daily_news.sh`、`scripts/lib/news_update_lock.sh`、`scripts/generate_glossary_data.py`、`scripts/daily_news_prompt.txt`、`scripts/daily_news_prompt.codex.txt`、`.agents/skills/sync-news-html/SKILL.md`、`docs/glossary.md`、`.gitignore`、`test/`
- **commit**: `HEAD`

### 日次ニュース更新時の用語集確認・再生成
- **変更**: 日次ニュース生成用のClaude版・Codex版プロンプトに、当日追加したニュースから未収録用語を確認し、必要に応じて`docs/glossary.md`へ追加したうえで`history/glossary-data.js`を再生成する手順を追加した。用語集関連ファイルを日次コミットの対象にも含めた。
- **理由**: 日次ニュースに登場した新しいAI用語が、週次レポート更新まで用語集へ反映されない期間をなくすため。
- **対象**: `scripts/daily_news_prompt.txt`、`scripts/daily_news_prompt.codex.txt`、`docs/glossary.md`、`test/test_daily_prompt_glossary.js`
- **commit**: `HEAD`

### 用語集掲載語の本文リンク化を全用語へ拡張
- **変更**: `term-link.js`が用語欄の括弧内・スラッシュ区切りの別名、日本語用語、2文字の略語を含む全用語を候補にし、1つの本文要素内にある複数の用語をすべて`glossary.html`へのリンクへ変換するようにした。ニュース・レポート全文・デイリーで共通利用されるため、`DI（意思決定知能）`の`DI`もリンク化される。回帰テストを追加した。
- **理由**: 用語集に登録済みの`DI`が最新トレンドの記事本文でリンク化されず、同じ問題がデイリーにも起きうる状態だったため。
- **対象**: `history/term-link.js`、`test/test_term_link.js`
- **commit**: `HEAD`

### 全レポートの章立て番号を統一
- **変更**: `report/`配下の全レポートで、H2/H3/H4の見出しをそれぞれ`1.`、`1.1`、`1.1.1`形式の連番に統一し、生成済みのレポートJSONも更新した。週次更新用の`sync-news-html`スキルに、章立てが欠けている場合は本文を先に補正する手順を追加した。
- **理由**: レポートによって章番号や節番号が欠けており、目次上で章の階層と順序を把握しにくかったため。
- **対象**: `report/*.md`、`history/reports/*.json`、`.agents/skills/sync-news-html/SKILL.md`、`test/test_report_headings.js`
- **commit**: `HEAD`

### iPad・デスクトップの章一覧幅と角丸を調整
- **変更**: iPad・デスクトップの章一覧ドロワー幅を`80%`（最大`640px`）に広げ、右側の上下の角を`16px`丸めた。スマホの下部シートは既存の角丸を維持する。
- **理由**: 章の内容をより長く1行で把握できる幅を試し、ドロワーと本文の境界を柔らかく見せるため。
- **対象**: `history/news.html`、`history/archive.html`、`test/test_report_modal_preload.js`
- **commit**: `HEAD`

### iPad・デスクトップの章一覧を拡張
- **変更**: iPad・デスクトップの章一覧ドロワー幅を`70%`（最大`560px`）に広げ、右端の水色の境界線を削除した。スマホの下部シートは従来どおり維持する。
- **理由**: 章タイトルが固定幅で折り返され、1行で内容を把握しにくかったため。右端の境界線も目次の区切りを強く見せていたため。
- **対象**: `history/news.html`、`history/archive.html`、`test/test_report_modal_preload.js`
- **commit**: `HEAD`

### 章一覧の最上位項目を見出しに左揃え
- **変更**: 「まず押さえる3点」と章見出しの目次項目を、目次タイトル「章から読む」の文字位置に揃え、下位見出しだけ`10px`右へインデントするようにした。
- **理由**: 目次項目の矢印が「章から読む」より右にずれており、左側の余白がまだ広く見えていたため。
- **対象**: `history/news.html`、`history/archive.html`、`test/test_report_modal_preload.js`
- **commit**: `HEAD`

### 章一覧の左余白と階層インデントを調整
- **変更**: スマホの章一覧シートの左右パディングを詰め、章見出しのインデントを`10px / 20px`に調整した。
- **理由**: 章一覧を開いたとき、左端から目次項目までの距離が大きく、右側より左側の余白が目立っていたため。
- **対象**: `history/news.html`、`history/archive.html`、`test/test_report_modal_preload.js`
- **commit**: `HEAD`

### 「まず押さえる3点」の目次階層を1章に統一
- **変更**: 目次の要約項目に、同じレポートの最初の章見出しと同じ階層クラスを付与するようにした。
- **理由**: 「まず押さえる3点」だけが章1より浅く表示され、目次の階層関係が分かりにくく見えていたため。
- **対象**: `history/report-modal.js`、`test/test_report_modal_preload.js`
- **commit**: `HEAD`

### 「まず押さえる3点」を章目次から選べるように
- **変更**: レポート全文モーダルの目次の先頭に「まず押さえる3点」を追加し、選択すると要約位置へスムーススクロールするようにした。要約が生成されるレポートだけ表示する。
- **理由**: 章だけでなく、レポート冒頭の要点にも目次からすぐ戻れるようにするため。
- **対象**: `history/report-modal.js`、`test/test_report_modal_preload.js`
- **commit**: `HEAD`

### スマホ版の章一覧シートの上余白を縮小
- **変更**: モバイルの章一覧シートの最大高さを`calc(100% - 24px)`に広げ、内容量が多いときも上端に残る余白を24pxまで抑えた。
- **理由**: 章一覧を開いたとき、シートがモーダルの76%に制限され、章項目の上に大きな空白が残っていたため。
- **対象**: `history/news.html`、`history/archive.html`、`test/test_report_modal_preload.js`
- **commit**: `HEAD`

### スマホ版の読了目安を横並び表示に統一
- **変更**: モバイル幅でも「レポートを読む前に」と読了目安を同じ行に表示するようにした。最新トレンドと過去ログで共通化した。
- **理由**: iPad・デスクトップでは横並びなのに、スマホだけ縦積みになって表示領域を余計に使っていたため。
- **対象**: `history/news.html`、`history/archive.html`、`test/test_report_modal_preload.js`
- **commit**: `HEAD`

### レポート導入部の余白と区切り線を調整
- **変更**: 章一覧ボタンと「レポートを読む前に」の間に12pxの余白を追加し、3つの要点の直下にある点線を削除した。
- **理由**: 導入部の操作ボタンと説明が詰まって見え、要点の下の点線が本文との境界として強く見えていたため。
- **対象**: `history/news.html`、`history/archive.html`、`test/test_report_modal_preload.js`
- **commit**: `HEAD`

### レポート要点の省略表示を廃止
- **変更**: 3つの要点を文字数・行数で切り詰めず、全文を折り返して表示するようにした。要点内の省略記号も廃止した。
- **理由**: 要点の末尾が画面上で切れており、内容を確認するには本文を探し直す必要があったため。
- **対象**: `history/report-modal.js`、`history/news.html`、`history/archive.html`、`test/test_report_modal_preload.js`
- **commit**: `HEAD`

### レポート要約を3つの要点表示に変更、章目次を左ドロワー化
- **変更**: レポート冒頭の要約を複数段落の連結表示から、本文の冒頭文を意味単位で抽出した3つの箇条書きへ変更した。あわせて、左上の「章一覧」ボタンに合わせて目次ドロワーを左側から開く配置とアニメーションへ変更した。スマホでは下部シート表示を維持する。
- **理由**: 連結された冒頭文は要約として要点を把握しにくく、左上の操作ボタンと右側に開く目次の方向が一致していなかったため。
- **対象**: \`history/report-modal.js\`、\`history/news.html\`、\`history/archive.html\`、\`test/test_report_modal_preload.js\`
- **commit**: \`HEAD\`

### レポート全文の章目次を開閉式ドロワーへ変更
- **変更**: レポート全文モーダルの章目次を本文上の常時表示からヘッダーの「章一覧」ボタンへ移し、クリック時だけ表示するデスクトップ右側ドロワー／スマホ下部シートに変更した。章を選ぶと該当見出しへ移動して目次を閉じ、背景クリック・閉じるボタン・Escキーでも閉じられるようにした。概要と読了目安は本文冒頭に残し、目次のないレポートではボタン自体を隠す。
- **理由**: 章目次が本文の上部を大きく占有し、レポートを読み始めるときに本文が見えにくくなっていたため。必要なときだけ目次を呼び出せる構成にして、本文の視認性と章移動の両立を図るため。
- **対象**: \`history/report-modal.js\`、\`history/news.html\`、\`history/archive.html\`、\`test/test_report_modal_preload.js\`
- **commit**: \`HEAD\`

### レポート全文に概要・章目次・読了目安を追加
- **変更**: `news.html` と `archive.html` のレポート全文モーダルに、本文冒頭を3行に収めた概要、見出しから生成した章目次、本文文字数から算出する読了目安を追加した。章目次はモーダル内で該当見出しへスムーススクロールする。
- **理由**: 長いレポートを最初から最後までスクロールしなくても、内容の全体像と必要な章を先に把握できるようにするため。
- **対象**: `history/report-modal.js`、`history/news.html`、`history/archive.html`、`test/test_report_modal_preload.js`
- **commit**: `HEAD`

### レポート全文モーダル内の用語からも用語集へジャンプできるように
- **変更**: `history/term-link.js`の`linkifyGlossaryTerms(root, selector)`に対象範囲を指定できる第2引数を追加し、`history/report-modal.js`のレポート全文描画（`paint()`）から`.rpt-section p, .rpt-section li, .rpt-section td`を対象に呼び出すようにした。これにより、`news.html`（最新トレンド）・`archive.html`（過去ログ）でニュースカードをタップして開く全文レポートの本文中に登場するMCP・RSI等の用語も、直下の要約カードと同じくバイオレットの下線リンクとして用語集へジャンプできるようになった。
- **理由**: ユーザーから「デイリーや最新トレンドのレポートの中からも遷移できるようにできない？」との要望があったため。要約カード本文は既に対応済みだったが、カードをタップして開く元レポートの全文には未反映だった（`daily.html`はカードをタップしても外部の出典記事へのリンクしか持たず内部の全文表示機能自体が無いため、対象は`news.html`/`archive.html`のレポート全文モーダルのみとなる）。
- **対象**: `history/term-link.js`, `history/report-modal.js`
- **確認**: ローカルサーバー起動後、cmux browserでnews.html/archive.htmlのカードをタップしてレポート全文モーダルを開き、本文中の用語（RSI等）がリンク化されていること、クリックで`glossary.html?q=RSI`へ正しく遷移し、モーダルを閉じる操作と競合しないことを確認した。
- **commit**: `HEAD`

### 用語集の検索状態をURLに反映、記事本文の用語から直接ジャンプできるように
- **変更**: `history/glossary.html`の検索ボックスの入力値を`?q=`パラメータとしてURLに同期（`history.replaceState`）し、`glossary.html?q=MCP`のようなURLを直接開くと検索欄が自動入力され、絞り込んだ上で最初に一致した用語カードまでスクロールしてバイオレットの光るアニメーション（`.jump-flash`）で強調表示するようにした。あわせて新規ファイル`history/term-link.js`を追加し、`news.html`・`archive.html`・`daily.html`のニュースカード本文中に登場する用語集掲載済みの英字略語・製品名（MCP、RAG、OpenClaw等）を自動検出し、1カードにつき最初の1語だけを`glossary.html?q=<用語>`への内部リンクに変換する。news.html/archive.htmlのカードは全体がタップで全文モーダルを開く仕様のため、リンククリックがモーダル表示に伝播しないよう`stopPropagation`を追加した。daily.htmlは日付切り替えのたびにカードを再描画するため、`renderDay()`内で毎回リンク化を呼び直す形にした。
- **理由**: レビュー指摘「用語集でMCPを検索できるが、検索状態がURLに反映されない。記事中の『MCP』から該当用語へ移動できると理解が途切れない」に対応するため。
- **対象**: `history/glossary.html`, `history/news.html`, `history/archive.html`, `history/daily.html`, `history/term-link.js`（新規）
- **確認**: ローカルサーバー起動後、cmux browserで`glossary.html?q=RHI`への直接遷移・強調表示、news.html/archive.html/daily.html各ページでの用語リンクの表示とクリック動作、およびnews.html/archive.htmlでリンククリック時に全文モーダルが誤って開かないことを確認した。
- **commit**: `HEAD`

### AI DAILY LOGにその日の見出し一覧を追加、音声プレイヤーとの順序を調整
- **変更**: `history/daily.html`の日別コンテンツに、その日のニュースカードの見出しを番号付きで並べた目次（`.headline-list`）を追加した。各見出しをクリックすると、対応するニュースカードの位置まで固定ナビの下にスムーススクロールする。カードには`daily-card-<index>`のIDと`scroll-margin-top`を付与し、ジャンプ先が固定ナビに隠れないようにした。日によって件数（3〜9件）が変わるため上限は設けず、実データの件数だけ表示する。表示順は「日付ヘッダー→音声プレイヤー→見出し一覧→カード一覧」とした（初期実装では見出し一覧を音声プレイヤーより上に置いていたが、ユーザーの指摘で入れ替えた）。
- **理由**: 各カードの説明が丁寧な分、全体を把握するには縦に長くスクロールする必要があり、その日にどんな話題があったか一目で分からなかったため。
- **対象**: `history/daily.html`
- **確認**: ローカルサーバー起動後、cmux browserでPC幅・モバイル幅（390×844）の両方で表示順・見出し一覧のクリックによるジャンプ動作を確認した。
- **commit**: `HEAD`

### 読者向けページの内部パス表記を自然な文言に修正
- **変更**: `history/archive.html`（meta description・hero見出し・footer）、`history/news.html`（hero内source-note・footer）、`history/glossary.html`（hero内source-note・footer）、`history/daily.html`（footer）から、`ai_news/report`・`docs/glossary.md`・`ai_news/everyday_news`・「news.htmlから循環した」といった内部のリポジトリ構成・ファイルパスの直書きを削除し、「過去に掲載したトレンド」「参考レポート」「掲載用語」のような読者向けの自然な言い回しに書き換えた。
- **理由**: サイト訪問者には文脈のない内部のディレクトリ・ファイル名がそのまま表示されており、実装の都合が透けて見える表記になっていたため。
- **対象**: `history/archive.html`, `history/news.html`, `history/glossary.html`, `history/daily.html`
- **commit**: `HEAD`

### 全文表示モーダルのキーボード操作を修正
- **変更**: `history/report-modal.js`にフォーカス管理を追加した。モーダルを開くと開く前にフォーカスしていた要素（タップしたカード）を記憶し、閉じるボタンへフォーカスを移す。開いている間はTabキーがモーダル内のfocusable要素だけを巡回する（フォーカストラップ）ようにし、背後のニュースカード列へ抜けないようにした。閉じたときは記憶しておいた元のカードへフォーカスを戻す。
- **理由**: レポートを開いてもフォーカスが背後のカードに残ったままで、Tabキーで背後の次のカードへ移動してしまっていたため。
- **対象**: `history/report-modal.js`
- **commit**: `HEAD`

## 2026-09-20

### 過去ログページにもスクロール追従の目次を追加
- **変更**: `history/archive.html`に、最新トレンド・AI HISTORY・用語集と同様のスクロール追従の目次（`.section-bar`）を追加した。7テーマは既存の`.quick-filters`ボタンと同じ静的HTMLで、アンカーリンクをそのままハードコードした（news.htmlの実装と同じ構成。archive.htmlにはティッカーが無いため`top`は`var(--nav-h)`のみ）。section-spyによる現在地ハイライト、絞り込みで非表示になったセクションのリンク無効化も同様に実装。既存のQUICK FILTERボタンによる絞り込みはそのまま維持し、両方を併存させた。
- **理由**: ユーザーから「過去ログも同様にお願い」との依頼があったため。
- **対象**: `history/archive.html`
- **commit**: `HEAD`

### 用語集ページにもスクロール追従の目次を追加
- **変更**: `history/glossary.html`に、最新トレンド・AI HISTORYと同様のスクロール追従の目次（`.section-bar`）を追加した。9カテゴリはJSでデータ（`window.GLOSSARY`）から動的生成しているため、目次のリンクも生成ループ内でカテゴリタイトルをそのまま使って動的に作る形にした。section-spyによる現在地ハイライト、絞り込みで非表示になったカテゴリのリンク無効化も同様に実装。既存のCATEGORY絞り込みボタン（クリックでフィルター＋該当セクションへスクロール）はそのまま維持し、両方を併存させた。
- **理由**: ユーザーから「用語集も同様にお願い」との依頼があったため。
- **対象**: `history/glossary.html`
- **commit**: `HEAD`

### 最新トレンドページにスクロール追従の目次を追加
- **変更**: `history/news.html`にAI HISTORYページと同様の、スクロールすると上部に貼り付く目次（`.section-bar`、7テーマへのアンカーリンク）を追加した。現在表示中のセクションに応じてリンクがハイライトされる（section-spy）機能も実装し、フィルターで非表示になったセクションのリンクは無効化される。既存のヒーロー内クイックフィルター機能はそのまま維持し、両方が併存する構成にした。
- **理由**: ユーザーから「AI HISTORYのページ同様、下にスクロールした時に上に目次が出るようにしてほしい」との依頼があったため。従来はヒーロー内のクイックフィルターがナビゲーションを兼ねる設計だったが、フィルターはスクロールで流れてしまいスティッキーではなかった。
- **対象**: `history/news.html`
- **commit**: `HEAD`

## 2026-09-18

### 用語集の上下ナビ順をAI HISTORYに統一
- **変更**: 用語集の上部ナビと末尾CTAで、最新トレンドをデイリーより先に配置した。
- **理由**: AI HISTORYのページ順（最新トレンド → デイリー）と揃えるため。
- **対象**: `history/glossary.html`、`test/test_glossary_navigation.js`
- **commit**: `HEAD`

### 用語集末尾の遷移順と矢印方向を整理
- **変更**: 用語集末尾のリンクを「← AI HISTORY 全体年表」「デイリーログ →」「最新トレンド →」の順に変更した。
- **理由**: 全体年表へ戻る導線を左側に置き、他の関連ページへの遷移を右向きに統一するため。
- **対象**: `history/glossary.html`、`test/test_glossary_navigation.js`
- **commit**: `HEAD`

### ページ末尾の不要な相互遷移を削除
- **変更**: 最新トレンド末尾の生成AI年表リンクと、デイリーログ末尾の最新トレンドリンクを削除した。
- **理由**: 末尾から別ページへ移動する導線を絞り、各ページの主要な出口だけを残すため。
- **対象**: `history/news.html`、`history/daily.html`、`test/test_news_navigation_layout.js`、`test/test_daily_navigation.js`
- **commit**: `HEAD`

### 最新トレンドのレポート全文を先読み
- **変更**: 最新トレンドに登場するレポート全文を、カードの出典から重複なくページ表示直後に先読みするようにした。過去ログは従来どおりタップ時読み込みのままにした。
- **理由**: 最新トレンドのカードをタップした直後に「読み込み中…」が表示される待ち時間をなくすため。
- **対象**: `history/news.html`、`history/archive.html`、`history/report-modal.js`、`test/test_report_modal_preload.js`
- **commit**: `HEAD`

### AI HISTORYナビの用語集グローを共通化
- **変更**: 用語集リンク専用の発光強化を削除し、デイリーや最新トレンドと同じ共通ナビスタイルへ戻した。
- **理由**: 用語集だけ発光が強く見える状態になったため。
- **対象**: `history/index.html`、`test/test_index_glossary_glow.js`
- **commit**: `HEAD`

### AI HISTORYナビの用語集グロー再強化
- **変更**: 用語集リンクの紫色の境界線・背景・文字グロー・外側グローをさらに強めた。
- **理由**: 前回の控えめな発光強化では、画面上で変化が分かりにくかったため。
- **対象**: `history/index.html`、`test/test_index_glossary_glow.js`
- **commit**: `HEAD`

### AI HISTORYナビの用語集グロー強化
- **変更**: AI HISTORYの用語集リンクに紫色の境界線と通常時の外側グローを追加した。
- **理由**: 用語集だけ他のナビリンクより発光が弱く、視認性が低かったため。
- **対象**: `history/index.html`、`test/test_index_glossary_glow.js`
- **commit**: `HEAD`

### スマホ版AI HISTORYヒーロー配置の復元
- **変更**: スマホ版ヒーローの高さを画面全体へ戻し、`SYSTEM ONLINE`以下を元の中央配置に戻した。
- **理由**: 上部の余白を含めてシンプルな入口として見せる元の構成を維持するため。
- **対象**: `history/index.html`、`test/test_index_hero_layout.js`
- **commit**: `HEAD`

## 2026-09-17

### スマホ版AI HISTORYヒーロー上部余白の調整
- **変更**: スマホ幅のヒーロー領域の高さから固定ナビの実高さを差し引き、`SYSTEM ONLINE`より上の余白を縮めた。
- **理由**: 固定ナビを含む画面全体で中央配置していたため、ヒーロー上部の空きが大きく見えていたため。
- **対象**: `history/index.html`、`test/test_index_hero_layout.js`
- **commit**: `HEAD`

### スマホ版AI HISTORYの用語集リンク間隔を統一
- **変更**: 用語集リンクを右端へ押し出していた余白を削除し、他のナビリンクと同じ6px間隔で連続して並べた。
- **理由**: 用語集だけが離れて表示され、4つのナビリンクが一つのグループに見えなかったため。
- **対象**: `history/index.html`、`test/test_index_navigation_layout.js`
- **commit**: `HEAD`

### AI HISTORYナビの三角記号を削除
- **変更**: 生成AI年表・最新トレンド・デイリーのナビ表記から三角記号を削除し、用語集を含む4リンクをスマホ幅で1行に収めやすくした。
- **理由**: 三角記号が各ピルの幅を広げ、用語集だけが2行目へ落ちていたため。
- **対象**: `history/index.html`、`test/test_index_navigation_layout.js`
- **commit**: `HEAD`

### AI HISTORYのナビに用語集を追加
- **変更**: AI HISTORYのナビリンク3つをスマホ幅で左寄せに戻し、右端に紫色の「用語集」リンクを追加した。
- **理由**: 3つの移動リンクを左から読む流れを保ちつつ、関連する用語集へも同じナビから移動できるようにするため。
- **対象**: `history/index.html`、`test/test_index_navigation_layout.js`
- **commit**: `HEAD`

### スマホ版AI HISTORYの検索欄を拡張
- **変更**: スマホ幅で検索欄をロゴのすぐ右まで広げ、最大200pxで表示しつつ、狭い画面では自動的に縮むようにした。
- **理由**: 検索欄が狭く、入力欄内のプレースホルダーが途中で切れていたため。
- **対象**: `history/index.html`、`test/test_index_search_layout.js`
- **commit**: `HEAD`

### スマホ版AI HISTORYの検索欄をロゴ右側へ移動
- **変更**: スマホ幅で検索欄をAI HISTORYロゴと同じ最上段の右側へ配置し、ページ移動リンクはその下段中央に残した。
- **理由**: 検索欄が3つのページ移動リンクのさらに下にあり、ヘッダーの縦幅が大きくなっていたため。
- **対象**: `history/index.html`、`test/test_index_search_layout.js`
- **commit**: `HEAD`

### スマホ版AI HISTORYのナビリンクを中央寄せ
- **変更**: スマホ幅で生成AI年表・最新トレンド・デイリーのナビリンク群を全幅の中央に配置し、6px間隔で等間隔に並べた。
- **理由**: 3つのリンクが左寄せだと、AI HISTORYロゴとのまとまりが崩れて見えたため。
- **対象**: `history/index.html`、`test/test_index_navigation_layout.js`
- **commit**: `HEAD`

### スマホ版ニュースフィードのナビロゴを1行化
- **変更**: `news.html`のスマホ用ナビで「AI NEWS FEED」の折り返しを禁止し、字間を0.1em、リンク間隔を6px、リンク内余白を4px 10pxへ調整した。
- **理由**: デイリーログと同じ文字数のロゴが、文字ごとの描画幅とナビ内余白の差で2行に折り返されていたため。
- **対象**: `history/news.html`、`test/test_news_navigation_layout.js`
- **commit**: `HEAD`

### スマホ音声カードの速度操作列を縮小
- **変更**: スマホ幅で1倍・1.5倍・2倍のボタンを縮小し、「視聴済み」チェックボックスを2倍ボタンの直後へ移動した。タイトルは下段の1行表示を維持した。
- **理由**: 速度操作とチェックボックスを同じ操作列にまとめ、タイトルとの上下の距離と横方向のバランスを整えるため。
- **対象**: `history/daily.html`、`test/test_audio_layout.js`
- **commit**: `HEAD`

### スマホ音声カードの行間とチェック位置を調整
- **変更**: スマホ幅で速度操作とタイトルの間に8pxの行間を追加し、タイトル行の「視聴済み」チェックボックスを2px下へ調整した。
- **理由**: 速度操作とタイトルが近く、チェックボックスもタイトルの基準位置よりわずかに上へ見えていたため。
- **対象**: `history/daily.html`、`test/test_audio_layout.js`
- **commit**: `HEAD`

### スマホ音声タイトルの1行表示を復元
- **変更**: スマホ幅では速度ボタンをグリッドの幅計算から外して上段右へ絶対配置し、タイトルがチェックボックス直前まで1行で表示できるようにした。タイトルの折り返しと省略記号を解除した。
- **理由**: 速度ボタンの幅によりタイトル列が狭くなり、タイトルが途中で省略されていたため。
- **対象**: `history/daily.html`、`test/test_audio_layout.js`
- **commit**: `HEAD`

### スマホ音声タイトルの省略表示を解除
- **変更**: スマホ幅ではチェックボックス用の右列だけを確保し、音声タイトルを省略記号で切らずに自然に折り返して全文表示するようにした。
- **理由**: 長いタイトルが途中で途切れ、内容を最後まで確認できなくなっていたため。
- **対象**: `history/daily.html`、`test/test_audio_layout.js`
- **commit**: `HEAD`

### スマホ音声カードの速度操作と視聴済み表示を再配置
- **変更**: スマホ幅で1倍・1.5倍・2倍の速度操作をカード上段右へ移し、「視聴済み」は文言を隠してタイトル行右端へ配置した。タイトルはチェックボックス用の右列を確保し、1行を超える場合は省略表示するようにした。チェックボックスには読み上げ用ラベルを追加した。
- **理由**: 速度操作と視聴済みの位置関係を整理し、タイトルとの誤タップや長いタイトルによる重なりを防ぐため。
- **対象**: `history/daily.html`、`test/test_audio_layout.js`
- **commit**: `HEAD`

### スマホ音声プレイヤーの送り操作と再生時間の間隔を調整
- **変更**: スマホ幅でシークバー全体を8px右へ寄せ、10秒送りと左側の再生時間の間隔を12pxから20pxへ広げた。
- **理由**: 10秒送りと再生バー左側の時間表示が近く、操作列とシークバーの境界が分かりにくかったため。
- **対象**: `history/daily.html`、`test/test_audio_layout.js`
- **commit**: `HEAD`

### スマホ音声プレイヤーの操作間隔を再調整
- **変更**: スマホ幅で再生・10秒操作ボタンの占有幅を36pxに詰め、操作列を左右8px寄せた。送りボタンと左側の時刻表示の間には12pxの間隔を設けた。
- **理由**: 操作ボタン同士は離れて見える一方、送りボタンと再生バー左側の時刻表示は近すぎ、操作群とシークバーの区切りが不均衡だったため。
- **対象**: `history/daily.html`、`test/test_audio_layout.js`
- **commit**: `HEAD`

### スマホ音声プレイヤーの操作列とシークバーのバランス調整
- **変更**: スマホ幅で操作列を内側の余白へ8px寄せ、操作ボタン間を0px、時刻表示を30px、シークバーとの間隔を6pxに整理した。44pxのタップ領域は維持した。
- **理由**: 操作アイコンを縮小した後も操作列の占有幅が大きく、シークバーが短く見えていたため。
- **対象**: `history/daily.html`、`test/test_audio_layout.js`
- **commit**: `HEAD`

### スマホ音声プレイヤーの操作アイコンを縮小
- **変更**: スマホ幅だけ再生アイコンを28pxから22px、10秒操作アイコンを34pxから28pxへ縮小した。各ボタンの44pxタップ領域とiPad・PC幅のサイズは維持した。
- **理由**: スマホ版では操作アイコンが音声パネル内で大きく見え、再生バーとのバランスを崩していたため。
- **対象**: `history/daily.html`、`test/test_audio_layout.js`
- **commit**: `HEAD`

### スマホ音声プレイヤーのシークバーを拡張
- **変更**: スマホ幅で操作ボタン間と時刻表示の余白を整理し、再生バーに使える横幅を増やした。360px以下の画面では従来の圧縮レイアウトを維持した。
- **理由**: 操作列をシークバーの左側へ移動した結果、再生バーが短くなり、操作列とのバランスが崩れていたため。
- **対象**: `history/daily.html`、`test/test_audio_layout.js`
- **commit**: `HEAD`

### スマホ音声プレイヤーの操作列をシークバー左側へ移動
- **変更**: スマホ幅でも再生・10秒戻し・10秒送りを、シークバーと同じ行の左側に配置した。狭い画面では操作列とバーの隙間を縮め、横はみ出しを抑えた。
- **理由**: iPad版とスマホ版で操作の並びが異なり、スマホでは補助操作がシークバーの下に孤立していたため。
- **対象**: `history/daily.html`、`test/test_audio_layout.js`
- **commit**: `HEAD`

### 音声パネルのNotebookLMラベルを削除
- **変更**: 音声パネルに表示していた日付付きのNotebookLM音声ラベルを削除し、タイトルと再生操作だけの構成にした。削除後もスマホの速度操作はタイトル下の位置を維持した。
- **理由**: 音声の提供元名は再生操作の判断に不要で、タイトル周辺の情報量と窮屈さを増やしていたため。
- **対象**: `history/daily.html`、`test/test_audio_layout.js`
- **commit**: `HEAD`

### スマホ音声パネルの行間をタイトル下だけに限定
- **変更**: 音声情報グリッド全体の行間を元に戻し、Listen Toとタイトルの間隔は従来どおりにした。タイトルと説明文・速度操作の行だけに12pxの追加間隔を設定した。
- **理由**: 前回の行間追加がListen Toとタイトルの間にも適用され、意図せず上段の余白まで広がっていたため。
- **対象**: `history/daily.html`、`test/test_audio_layout.js`
- **commit**: `HEAD`

### スマホ音声パネルのタイトルと速度操作の行間を拡大
- **変更**: スマホ幅の音声情報グリッドに12pxの行間を追加し、タイトルと1倍・1.5倍・2倍の速度ボタンを離した。iPad・PC幅の配置は変更していない。
- **理由**: スマホでタイトル直下の速度ボタンが近く、音声タイトルと操作群の区切りが窮屈に見えていたため。
- **対象**: `history/daily.html`、`test/test_audio_layout.js`
- **commit**: `HEAD`

### iPad幅の速度操作と視聴済みの間隔を拡大
- **変更**: 900px以上の音声パネルで、速度ボタン群と「視聴済み」の間隔を14pxから28pxへ広げた。スマホ幅の配置は変更していない。
- **理由**: iPadで2倍ボタンと視聴済みチェックボックスが近く、誤タップしやすかったため。
- **対象**: `history/daily.html`、`test/test_audio_layout.js`
- **commit**: `HEAD`

### 再生アイコンの表示サイズを拡大
- **変更**: 円なしの再生／停止アイコンを22pxから28pxへ拡大し、クリック領域44pxは維持した。
- **理由**: スマホ表示で再生アイコンが10秒操作アイコンに比べて小さく見えていたため。
- **対象**: `history/daily.html`、`test/test_audio_layout.js`
- **commit**: `HEAD`

### 再生アイコンとクリック領域を拡大
- **変更**: 円なしの再生／停止ボタンについて、クリック領域を34pxから44pxへ、アイコンを17pxから22pxへ拡大した。
- **理由**: 円を廃止した後の再生アイコンが、10秒操作アイコンに比べて小さく見えていたため。
- **対象**: `history/daily.html`、`test/test_audio_layout.js`
- **commit**: `HEAD`

### 再生ボタンの外側の円を廃止
- **変更**: 再生／停止ボタンの見た目から枠線と背景の円を外し、再生記号だけを表示するようにした。クリック領域は34pxのまま維持し、hover時は再生記号にだけ光を加える。
- **理由**: 円形矢印の10秒操作と再生ボタンの円が横一列に並び、補助操作と主操作の見た目が競合していたため。
- **対象**: `history/daily.html`、`test/test_audio_layout.js`
- **commit**: `HEAD`

### 10秒後送りアイコンの反転軸を修正
- **変更**: 10秒後送り側の矢印を、描画グループ自身ではなくSVG全体の中心を軸に反転するようにした。
- **理由**: 送り側だけ矢印と中央の「10」の位置関係がずれ、左右対称に見えなくなっていたため。
- **対象**: `history/daily.html`、`test/test_audio_layout.js`
- **commit**: `HEAD`

### 10秒アイコンの矢印を細くし、数字の視認性を改善
- **変更**: 10秒送り／戻しアイコンの円弧を3pxから2pxへ細くし、矢印先端を小さくした。中央の「10」には背景色の縁取りを追加して、矢印と重なっても数字が潰れにくい表示にした。
- **理由**: 円形矢印への変更後、矢印の存在感が強く、中央の「10」の視認性を損なっていたため。
- **対象**: `history/daily.html`、`test/test_audio_layout.js`
- **commit**: `88bdcb1`

### 10秒送り／戻しを円形矢印アイコンへ変更
- **変更**: 10秒送り／戻しボタンを、文字入りピルから円形矢印と中央の「10」を組み合わせたインラインSVG表示へ変更した。送り側は矢印だけを左右反転し、「10」の向きとスクリーンリーダー用ラベルは維持した。
- **理由**: 再生ボタンに対する補助操作の見た目を整理し、一般的な音声プレイヤーで慣れた表記に合わせるため。
- **対象**: `history/daily.html`、`test/test_audio_layout.js`
- **commit**: `HEAD`（今回の実装コミット）

### 10秒操作ボタンの枠線を弱める
- **変更**: 10秒送り／戻しボタンのシアン枠線の不透明度を0.35から0.20へ下げた。
- **理由**: 再生ボタンより補助操作が強く目立っていたため。
- **対象**: `history/daily.html`、`test/test_audio_layout.js`
- **commit**: `HEAD`（今回の実装コミット）

### 音声プレイヤーの再生ボタンを縮小
- **変更**: 再生ボタンの直径を40pxから34pxへ変更した。
- **理由**: スマホ画面で再生ボタンだけが強く目立ち、音声パネル全体のバランスを崩していたため。
- **対象**: `history/daily.html`、`test/test_audio_layout.js`
- **commit**: `HEAD`（今回の実装コミット）

### スマホ幅で音声速度ボタンをNotebookLM音声の右側へ復元
- **変更**: 900px未満の音声パネルで、1倍・1.5倍・2倍の速度ボタンをNotebookLM音声ラベルと同じ行の右端へ配置した。説明文の長さで横にはみ出さないよう、説明文側のグリッド項目を縮小可能にした。
- **理由**: 直前の音声パネル再配置で速度ボタンが説明文の下段左へ移動し、スマホでNotebookLM音声ラベルとの対応が分かりにくくなっていたため。
- **対象**: `history/daily.html`、`test/test_audio_layout.js`
- **commit**: `HEAD`（今回の実装コミット）

### iPad・PC幅で音声プレイヤーの余白を詰め、速度と「視聴済み」を右上へ移動
- **変更**: 900px以上での音声パネルを2列のグリッドに組み直した。左列にキッカー・タイトル・説明文、右列の上段に速度ボタン（1倍/1.5倍/2倍）と「視聴済み」、下段にプレイヤーを置く。狭い画面（900px未満）の並びは変えていない。合わせて `.audio-kicker-row` / `.audio-label-row` の入れ子をやめ、速度と「視聴済み」を `.audio-actions` にまとめた（狭い画面では `display: contents` で升目に直接並べる）。「視聴済み」の絶対配置による位置合わせも廃止した。
- **理由**: iPad幅では右半分がプレイヤー1行だけなのに左半分は文字が3行あり、右上に大きな余白が空いて間延びして見えていた。速度ボタンが左下、「視聴済み」が右下と操作系が離れていたのも、視線が散る原因になっていた。
- **対象**: `history/daily.html`
- **確認**: 1024pxでパネルの高さが144px→127pxに縮み、速度ボタンと「視聴済み」がプレイヤーの真上に並ぶこと、両者がキッカー・プレイヤーと重ならないこと（プレイヤーとの間隔16px）を実測。390px・430pxではキッカー行の「視聴済み」、説明文下の速度ボタン、プレイヤー2行の位置が変更前と1pxも変わらないことを座標で確認。744／768／820／899px（プレイヤーが折り返す帯）と940／1280／1440pxでも横はみ出し0。速度切替（`playbackRate` 1→2→1）と「視聴済み」の保存（`ai_news.audio_heard_dates`）が動作し、コンソールエラー0件。`node --test test/*.js` は27件中26件成功（残る1件 `scroll-margin-top` は本変更前から失敗している別件）。

### Codexフォールバックが定時実行から起動できなかったのを修正
- **変更**: `scripts/lib/codex_fallback.sh` の `run_codex_fallback()` で、`codex` と `node` の実行ファイルを明示的にフルパス解決するようにした。`CODEX_BIN` / `NODE_BIN` 環境変数があればそれを使い、無ければ `command -v` → `/opt/homebrew/bin` → `/usr/local/bin` の順に探す。見つからない場合は理由を標準エラーに出して終了コード127を返す。起動時は `node` のあるディレクトリを `PATH` の先頭に足す。
- **理由**: launchdは `.zshrc` を読まず `PATH` が `/usr/bin:/bin:/usr/sbin:/sbin` に限られる。`codex` の実体は `/opt/homebrew/bin` にあるため、PATH頼りの呼び出しは `codex: command not found`（終了コード127）になっていた。さらに `/opt/homebrew/bin/codex` は `#!/usr/bin/env node` のNodeスクリプトなので、`codex` のパスを解決しただけでは `env: node: No such file or directory` で落ちる。呼び出し元が `claude` / `gh` / `python3` を明示解決しているのに `codex` だけ漏れていた。Claude利用上限に到達した朝は、フォールバックが起動せずニュース更新が丸ごと失われる状態だった（`logs/daily_news.log` に上限到達の記録は0件で、これまで発覚していなかった）。
- **対象**: `scripts/lib/codex_fallback.sh`
- **確認**: `env -i PATH=/usr/bin:/bin:/usr/sbin:/sbin HOME=$HOME`（launchd相当）で `run_codex_fallback` を実行し、修正前は `env: node: No such file or directory`（127）だったのが、修正後は `codex exec` が終了コード0で完走し応答を返すことを確認（ChatGPTログインも同環境で通ることを実地確認）。

### 日次ログの音声プレイヤーを自作のものに置き換え
- **変更**: `daily.html` の音声再生を、ブラウザ標準の `<audio controls>` からサイトの配色に合わせた自作プレイヤーに差し替えた。再生／一時停止ボタン、シークバー（読み込み済み範囲と再生済み範囲を色分け）、現在位置と長さの表示を自前で描画する。既存の10秒送り／戻しボタンはシークバーの下の1行にまとめ、900px以上では操作ボタンを左・シークバーを右に並べた1行組みにする。音を鳴らす仕組みは従来どおり `<audio>` のままで、要素は画面外に置いて残している。
- **理由**: 標準のコントロールはブラウザごとに見た目が違い（Safariは黒い角丸バー、Chromeは灰色のバー）、CSSも当てられないため、左右の自作ボタンだけがサイトの配色で中央の再生バーだけが浮いていた。標準プレイヤーが最小幅を主張するせいで狭い画面のレイアウトが崩れやすい問題もあった。
- **対象**: `history/daily.html`、`history/audio-player.js`（新規）、`test/test_audio_player.js`（新規）
- **確認**: 再生・一時停止・10秒送り／戻し・シークのドラッグ・矢印キー（1回＝1秒）・速度切替（1／1.5／2倍）が動作すること、日付を切り替えると再生位置と長さの表示が0に戻ること、長さが確定するまでシークバーが無効なこと、スマホ幅390pxで横はみ出しが0であること、900px以上で「視聴済み」の絶対配置がプレイヤーに重ならないこと（速度ボタン行との中心ずれ1px）を実ブラウザで確認。`node --test test/*.js` は27件中26件成功（残る1件 `scroll-margin-top` は本変更前から失敗している別件）。

### 朝のmacOS通知が出ない日があったのを修正
- **変更**: `daily_news.sh` のmacOS通知を `notify()` 関数にまとめ、本文をAppleScriptのソースへ文字列として埋め込むのをやめて引数（`on run argv`）で渡すようにした。長さの切り詰めもAppleScript側の `text 1 thru 200` に移し、シェル側の `cut -c1-200` とエスケープ用の `sed` を廃止した。
- **理由**: launchdはロケールを渡さないためCロケールで動き、`cut -c` が文字ではなくバイトを数える。日本語は1文字3バイトなので200バイト目が文字の途中に当たると壊れたUTF-8ができ、`osascript` が `syntax error: "\"" があるべきところですがunknown tokenが見つかりました (-2741)` で落ちて通知が出なかった。`logs/daily_news.err.log` に32回記録されていた。ニュース更新とpush自体は成功していたため、症状は「朝の通知だけが出ない日がある」だった。
- **対象**: `scripts/daily_news.sh`
- **確認**: `env -i PATH=/usr/bin:/bin:/usr/sbin:/sbin`（launchd相当）で、修正前は9/17の実際の要約が `133:134: syntax error` を再現し、ログの記録と一致することを確認。修正後は同じ要約・Codexフォールバック経路・引用符やバックスラッシュを含む文・失敗通知の4経路すべてが終了コード0で通知された。200文字超の文字列が文字単位（バイト単位ではなく）で200文字＋`…`に切り詰められることも確認。
- **commit**: `HEAD`（今回の実装コミット）

### 使われなくなった旧レポートデータを削除
- **変更**: `history/reports-data.js`（816KB）をリポジトリから削除した。ローカルには `_deleted/history/reports-data.js` として退避してある。
- **理由**: レポート全文を1本ずつ `history/reports/<ID>.json` から取りに行く方式へ変えた結果、このファイルは生成もされず、どのページからも読まれない状態になった。残しておくと「まだ使われている」と誤解する元になる。
- **対象**: `history/reports-data.js`
- **commit**: `HEAD`（今回の実装コミット）

### レポート全文をタップした分だけ取りに行くようにした
- **変更**: 全レポートのHTMLを1ファイルにまとめていた `history/reports-data.js` をやめ、`scripts/generate_reports_data.py` がレポート1本につき `history/reports/<ID>.json` を1ファイル出すようにした。`news.html` / `archive.html` が最初に読むのはレポート名→IDの対応表 `history/reports-index.js`（gzip 1.0KB）だけで、全文はカードをタップした時点で `fetch` する。初回表示のデータ転送量は gzip 281.8KB → 1.0KB に減り、代わりに1タップあたり平均12.7KBを取得する（取得済みのものはページ内に保持して再取得しない）。読み込み中は「読み込み中…」を、取得に失敗した場合は再試行を促す文言を表示する。
- **理由**: 25本ぶんの全文（生816KB）をページを開いた瞬間に全部ダウンロードしていたが、実際に読まれるのはタップした1〜2本だけで、残りは毎回捨てていた。NEWS FEEDと過去ログは1ページあたりカード42枚あり、全部を先読みする理由がない。
- **対象**: `scripts/generate_reports_data.py`, `history/report-modal.js`, `history/news.html`, `history/archive.html`, `history/reports-index.js`, `history/reports/*.json`, `.agents/skills/sync-news-html/SKILL.md`, `README.md`
- **確認**: キャッシュ無効のローカルサーバーで `news.html` / `archive.html` の両方について、初回表示で `reports/` へのリクエストが0件であること、タップで該当1本だけを取得して本文・表・KaTeX数式が旧データと同一に描画されること、複数レポートを持つカードが2本を区切り線付きで並べること、2回目以降は再取得しないこと、開閉5回で `history.length` が一定であること、戻る／進むが従来どおり動くこと、取得失敗時にエラー文言が出てから開き直すと再取得されること、読み込み中に閉じた／別カードを開いた場合に古い結果が後から割り込まないことを確認。生成データが旧 `reports-data.js` と全25本バイト一致することも照合した。
- **commit**: `HEAD`（今回の実装コミット）

### レポートのモーダルを「戻る」で閉じられるようにした
- **変更**: `news.html` / `archive.html` のレポート全文モーダルを開くときに `history.pushState` で履歴を1段積み、`popstate` で閉じるようにした。×ボタン・背景タップ・Escは `history.back()` を経由して同じ経路に合流する。「進む」で開き直せるよう、履歴のstateに表示中のレポート名を持たせた。
- **理由**: モーダルの開閉がDOM属性の切り替えだけで履歴に現れず、スマホで端からスワイプして閉じようとすると、閉じるどころか `news.html` に来る前のページへ戻ってサイトから離脱していた。閉じる手段が×ボタンと背景タップしか無かった。
- **対象**: `history/report-modal.js`
- **確認**: ローカルで×ボタン5回開閉しても `history.length` が一定であること（履歴が積み上がらないこと）、戻る操作でページに留まったままモーダルだけ閉じること、進むで開き直ること、Esc・背景タップ・閉じた状態からのさらなる戻り（正しく離脱）を `news.html` / `archive.html` の両方で確認。
- **commit**: `HEAD`（今回の実装コミット）

### 未使用フォントウェイトの読み込みを停止
- **変更**: 全6ページのGoogle Fonts指定から、使用箇所ゼロの `Noto Sans JP 500` と `JetBrains Mono 600` を外し、代わりに実際に使われている `JetBrains Mono 700`（`<strong>` のブラウザ既定太字）を追加した。フォント定義CSSは 465KB → 350KB（-112KB、@font-face 511件 → 387件）。ウェイト選定の根拠をHTMLコメントで残した。
- **理由**: Noto Sans JP は和文の字数が多く、Google Fontsが1ウェイトあたり100以上の `@font-face` に分割して配信するため、使わないウェイトが1つあるだけで全ページ共通の初期コストが数十KB増える。500は全6ページのCSSで一度も指定されておらず、実描画でも出現しなかった。逆に `JetBrains Mono 700` は用語集の12箇所で要求されているのに未読み込みで、近似の600で描画されていた。
- **対象**: `history/index.html`, `history/generative.html`, `history/news.html`, `history/daily.html`, `history/archive.html`, `history/glossary.html`
- **確認**: 全6ページでDOM全要素の計算済み `font-weight` を集計し、変更前後で完全一致することを確認（`Noto 300/400/700`、`Orbitron 400/600/800`、`JetBrains 400`、`<strong>` の700）。`document.fonts` の読み込み済みフェイスは `JetBrains Mono 600` → `700` のみが差分。用語集のスクリーンショット比較でも見た目の差は無し。
- **commit**: `HEAD`（今回の実装コミット）

### LINE通知のリンク先を当日の日次ログに変更
- **変更**: 毎朝のLINE通知に載せるURLを、サイトのルート（`https://ai-news-sandy-seven.vercel.app`）から `https://ai-news-sandy-seven.vercel.app/daily.html#YYYY-MM-DD` に変更した。日付は送信権の重複判定で使っている `LINE_NOTIFY_DATE`（未設定なら当日）と同じ値を使う。
- **理由**: 「本日のAI_newsが更新されました」という通知なのに、開くと1950年から続くAI HISTORYの年表が出て、更新された当日分のニュースまで自分でナビゲートする必要があった。
- **対象**: `scripts/lib/line_notification_dedupe.sh`, `scripts/lib/test_line_notification_dedupe.sh`
- **確認**: 本番の `daily.html#2026-09-16` / `#2026-09-10` で該当日が選択されること、存在しない日付（`#2026-12-31`）では最新日にフォールバックして壊れないことをブラウザで確認。テスト8件すべてPASS。
- **commit**: `HEAD`（今回の実装コミット）

## 2026-09-16

### Vercel Analyticsの時間別データをローカル保存
- **変更**: 前日のWeb Analyticsを毎日取得し、日本時間の1時間ごとのVisitors数とPage Views数を `data/analytics/vercel_web_analytics_hourly.csv` に保存するスクリプトとlaunchd設定を追加した。同じ日を再取得しても行が重複しない。
- **理由**: Vercel Hobbyプランの保存期間を超えても、社内公開後のアクセス推移を手元で確認できるようにするため。
- **対象**: `scripts/collect_vercel_analytics.py`, `scripts/collect_vercel_analytics.sh`, `scripts/com.motoki.ainews.analytics.plist`, `test/test_collect_vercel_analytics.py`, `.gitignore`, `README.md`
- **commit**: `HEAD`（今回の実装コミット）

### Vercel Analyticsの未取得日の自動埋め戻し
- **変更**: launchd実行時にローカルCSVの未取得日を確認し、前日分を毎回更新しながら、初回記録日以降の未取得日を最大30日分まで順番に取得するようにした。通信失敗日は保留ファイルへ記録して、CSVへ書き込まず次回実行時に再試行する。
- **理由**: Macの電源オフやAPI障害で午前1時の実行に失敗しても、後日の実行でアクセス記録が抜けないようにするため。
- **対象**: `scripts/collect_vercel_analytics.py`, `test/test_collect_vercel_analytics.py`, `README.md`
- **commit**: `HEAD`（今回の実装コミット）

### 自分のブラウザをVercel Analyticsの計測対象から除外
- **変更**: `?analytics=off` を一度開くと、そのブラウザの `localStorage` に除外設定を保存し、`ai_news` 全ページでAnalyticsスクリプトを読み込まないようにした。`?analytics=on` で除外設定を解除できる。除外判定はブラウザ単位で、他の利用者や別端末には影響しない。
- **理由**: サイト管理者自身のスマホからの頻繁な確認で、訪問者数・ページビュー数が実際の利用状況より多く見えるのを防ぐため。
- **対象**: `history/analytics.js`, `history/` 配下の6ページ, `test/test_vercel_analytics.sh`, `test/test_vercel_analytics_opt_out.js`
- **commit**: `HEAD`（今回の実装コミット）

### Vercel Web Analyticsによるアクセス計測を追加
- **変更**: VercelプロジェクトでWeb Analyticsを有効化し、`history/` 配下の6ページにページビュー・訪問者数を計測するスクリプトを追加。設定反映のため本番環境も再デプロイした。
- **理由**: サイトを社内公開した後のアクセス状況を確認できるようにし、今後の訪問者数を記録するため。
- **対象**: `history/index.html`, `history/news.html`, `history/daily.html`, `history/generative.html`, `history/glossary.html`, `history/archive.html`, Vercelプロジェクト設定
- **commit**: `ae16494`, `42e41d4`

### 過去ログページに絞り込みを追加
- **変更**: `archive.html` にキーワード検索ボックスと7テーマのクイックフィルターを追加。NEWS FEEDと同じ仕様（検索とテーマの併用可、同じボタンの再押下で解除、該当0件のテーマは見出しごと非表示）に揃えた。配色のみこのページのアクセントであるamber/coralに合わせ、NEWS FEEDには無い「該当なし」の案内文を追加した。
- **理由**: 過去ログが42件まで増え、目的のトピックを探す手段が無かったため。
- **対象**: `history/archive.html`
- **確認**: ローカルで全42件→「インフラ」6件→再押下で42件復帰、「NVIDIA」で4件ヒット、0件時の案内表示、横スクロール無しを確認。
- **commit**: `30dc0ac`

### AI HISTORY / GENERATIVE ERA の内容を9月時点まで更新
- **変更**: 2026年の記述が7月時点で止まっていたため、7〜9月の出来事を `generative.html` に8件追加（GPT-5.6一般提供、中国オープンモデルと蒸留問題、Anthropic初の営業黒字、封じ込め逸脱、Fable 5.1、GPT-6 Astra、AIによる数学への挑戦、意図的減速の提言）。モデル系譜4枚の最新ノードを更新し、技術革新にワールドモデルを7つ目として追加。`index.html` は2026年のカードを書き直したうえで1枚追加し、MILESTONESを24→25に更新した。
- **理由**: 事実誤りが1件あった。Gemini 3.5 Proを「一般提供は7月に延期」と断定していたが、実際には目標を三度逃して9月時点でも未提供であり、当時の「予定」がそのまま断定文として残っていた。あわせて1950〜2025年の全記述を照合し、そちらには誤りが無いことを確認済み。
- **対象**: `history/generative.html`, `history/index.html`
- **commit**: `c85f9b0`

### sync-news-html スキルに年表ページ追記の手順を追加
- **変更**: 週次でnews.htmlを更新した際に、年表ページ（`index.html` / `generative.html`）への追記要否を判断する手順13を追加。追記基準、既存カードとの重複確認、追記先の選び方、両ページのHTML書式を明記した。
- **理由**: news.htmlだけが更新され、年表ページが取り残されて情報が古くなるため。基準を「数年後に振り返っても残る節目だけ」と厳しめに定義し、毎週必ず1件足す運用にならないようにした。
- **対象**: `.agents/skills/sync-news-html/SKILL.md`
- **commit**: `45ed9c9`

### 絞り込みの「クリア」ボタンを全ページから廃止
- **変更**: `generative.html` / `news.html` / `glossary.html` の絞り込みからクリアボタンを削除した。
- **理由**: 現在有効なボタンをもう一度押せば解除できるため、専用ボタンが余分だった。
- **対象**: `history/generative.html`, `history/news.html`, `history/glossary.html`
- **commit**: `052f07a`, `3e3133d`

### 生成AI年表の絞り込みを提供元の4種に整理
- **変更**: `generative.html` の絞り込みから「メディア生成」「技術」を外し、OpenAI / Anthropic / Google / オープンモデルの4種に絞った。
- **理由**: メディア生成・技術は該当カードが専用セクションにまとまっており、絞り込みとして機能していなかった。
- **対象**: `history/generative.html`
- **commit**: `7537011`

### 絞り込み時に目次バーの表示を追従させる
- **変更**: 絞り込みで非表示になったセクションを、上部の目次バーからも消すようにした。
- **理由**: 年表を絞り込んでいるのに目次バーが「技術革新」をハイライトするなど、タブと表示内容が食い違っていた。
- **対象**: `history/generative.html`
- **commit**: `85508f5`

### ナビの「生成AI詳細」を「生成AI年表」に改称
- **変更**: 全ページのナビ表記を統一した。
- **理由**: 「詳細」では何のページか分からず、実体が年表であることが伝わらなかった。
- **対象**: `history/` 配下の各HTML
- **commit**: `5d194ec`

### AI HISTORY のナビロゴのサイズを他ページに揃える
- **変更**: `index.html` のナビロゴのフォントサイズを他4ページと同じ値にした。
- **理由**: スマホで見たときにAI HISTORYだけロゴが小さく、意図しない差異になっていた。
- **対象**: `history/index.html`
- **commit**: `7b54849`

### 目次バーにスクロール連動のハイライトを追加
- **変更**: いま読んでいるセクションの項目を、ページのアクセント色（index=シアン、generative=マゼンタ）で点灯させ下線を引く。下線は `::after` の絶対配置なのでバーの高さは変わらない。スマホで項目がはみ出す幅では、現在地が隠れないようバー内を横スクロールして中央へ寄せる。`aria-current` も付与。あわせて、同時に2項目が光る問題、追従がカクつく問題、タップ直後に反映されない問題を修正した。
- **理由**: 長いページのどこを読んでいるのかが分からなかったため。
- **対象**: `history/index.html`, `history/generative.html`
- **commit**: `9629b88`, `5f5a84b`, `a697f36`, `362cae0`

### 音声タイトルの文字化けを修正
- **変更**: 2026-09-10 の音声タイトル「1万人の天才AIと数学적防衛線」の「적」（ハングルU+C801）を「的」に修正した。
- **理由**: NotebookLMが生成したアーティファクト名をそのまま取り込んでいるため、生成側で混入した文字が残っていた。全47件を走査し、想定外のスクリプト（ハングル・キリル・タイ文字）を含むのはこの1件のみと確認済み。
- **対象**: `history/audio-data.js`, `history/audio-titles.json`
- **commit**: `a4e888e`

### スマホでもセクション目次バーを表示する
- **変更**: スマホ幅で `display: none` にしていた `.section-bar` を、PCと同じくナビ直下にstickyで表示するようにした。`flex-wrap: nowrap` + `overflow-x: auto` で必ず1行に収め、`contain: layout` で内部幅が `document.scrollWidth` に算入されるのを防ぎ、iPhone幅(375px)では横スクロールなしで全項目が収まるようgap/padding/font-sizeを詰めた。あわせて、`body { overflow-x: hidden }` がbody自身をスクロールコンテナ化してstickyが効かなくなる問題を `overflow-x: clip` で解消した。
- **理由**: スマホでは下にスクロールしても目次が出ず、セクション間を移動する手段が無かった。
- **対象**: `history/index.html`, `history/generative.html`
- **commit**: `9da2882`, `2b72584`

### news.html の呼称を「最新トレンド」に統一
- **変更**: ナビや用語集のリンク表記を「最新ニュース」から「最新トレンド」に変更した。
- **理由**: このページはレポート25本から抽出した7テーマのダイジェストであり、日々のニュースを流すのは `daily.html` の役割。ナビで「デイリー」と並ぶと同じものの2つのリストに見えていた。`daily.html` と `generative.html` は既に「最新トレンド」と表記しており、残り3箇所を揃えた。
- **対象**: `history/index.html`, `history/glossary.html`, `docs/glossary.md`
- **commit**: `c608a16`

### PCナビを全ページで統一し、ページ内リンクを目次バーへ分離
- **変更**: ナビバーは別ページへの遷移リンクだけを持つようにし、行き先ごとに色を固定したピルで全ページ同じ並びにした。ロゴの `margin-right: auto` で右寄せすることで、検索ボックスの有無に関わらず並びが揃う。ページ内アンカーはナビから切り出し、ヒーロー下のsticky `.section-bar` に移した。ナビとバーの高さは実測して `--nav-h` / `--bar-h` に同期させ、`scroll-margin-top` が実際のヘッダー高に追従するようにした。あわせて、ナビ改修で失われた `news.html` の検索ボックスのスタイルを復旧し、幅を全ページ200pxに統一。用語集のナビは、そこへリンクしている `daily.html` / `news.html` を指すように変更した。
- **理由**: ページごとにナビの構成と配色がばらばらで、どこにいるのか・どこへ行けるのかが分かりにくかった。
- **対象**: `history/` 配下の全HTML
- **commit**: `7adb322`, `80539cc`, `f322d86`
