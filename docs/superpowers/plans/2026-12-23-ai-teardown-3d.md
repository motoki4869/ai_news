# 「AIの中身を分解」3Dページ 実装計画

> **実装する人へ：** `superpowers:executing-plans`でタスクを順に進める。進み具合は`- [ ]`で記録する。

**Goal:** 承認済みのモックを本番ページ`history/teardown.html`にし、部品ごとのニュースが毎朝自動で増えるようにする。

**Architecture:** 部品の説明（データ）、ニュースを選ぶ処理（画面に依存しない関数）、3D模型と操作、画面のつなぎ込みに分ける。ニュースは開いたときに`daily-data.js`から選ぶ。段階と部品はURLの`#`以降で表す。

**Tech Stack:** 素のHTML/JS、three.js r128（同梱）、`node:test`

**Spec:** `docs/superpowers/specs/2026-12-23-ai-teardown-3d-design.md`

## Global Constraints

- `scripts/`、毎朝の処理、`everyday_news/`は変えない。
- ニュースは見出しで拾ったものを優先、新しい順、最大3件。本文だけなら「本文で言及」と付ける。0件なら「まだ、この部品のニュースはありません」。
- three.jsはr128を`history/vendor/three.r128.min.js`に置き、MITの表記を残す。
- 記事の見出しは文字として差し込む。
- 未pushのcommitを残さない（翌朝の自動更新が止まるため）。入口のリンクは最後のタスクで足す。

## Review Focus

1. 段階の移動中に名札を押す → 前の段階の部品が選ばれない（画面で確認）。
2. `#gpu/constructor`や`#%E0`のような壊れたURL → エラーにならず、その段階か建物を開く（Task 1）。
3. `daily-data.js`が読めない → 模型と説明は使える（Task 3、画面で確認）。
4. WebGLが使えない、または途中で失われる → 文字の一覧になるか、読み直して同じ場所に戻る（Task 3）。
5. 用語集の語が改名される → リンク切れをテストで見つける（Task 1）。

---

### Task 1: 部品のデータとニュースの選び方

**Files:** Create `history/teardown-parts.js`, `history/teardown-news.js`, `test/test_teardown_news.js`, `test/test_teardown_parts.js`

**Interfaces（Produces）:**
- `TEARDOWN_LEVELS: Array<{id,name,title,lead,parts:{[key]:{n,d,x,dive?,term?,hit:RegExp,not?:RegExp}}}>`。idは`building / rack / tray / gpu / memory`
- `TeardownNews.pickNews(data, part, max=3): Array<{date,title,inBody:boolean}>`
- `TeardownNews.parseHash(hash, levels): {lv:number, sel:string|null}`、`TeardownNews.toHash(lv, sel, levels): string`

- [ ] テストを書く：見出し優先と新しい順、最大3件、`not`で除外、0件は空配列、`inBody`の値、`parseHash('#gpu/hbm')`→`{lv:3,sel:'hbm'}`、壊れたURL（`''`、`#xxx`、`#gpu/constructor`、`#%E0`）、`toHash`との往復
- [ ] テストを書く：20部品すべてに説明と`hit`がある、`hit`に`g`フラグがない、`term`が`glossary-data.js`の用語に実在する、潜れる部品は最後以外の各段階に1つ
- [ ] 失敗を確かめる：`node --test test/test_teardown_*.js`
- [ ] 実装し、通ることを確かめる
- [ ] 実データで20部品の結果を一覧にして目で確かめ、`hit`・`not`を直す
- [ ] commit・push

### Task 2: 3D模型と操作

**Files:** Create `history/vendor/three.r128.min.js`, `history/teardown-scene.js`; Test `test/test_teardown_parts.js`に追加

**Interfaces（Produces）:** `createTeardownScene({els, levels, onPick(key|null)}): {go(lv, sel), select(sel), home()}`。WebGLが使えなければ例外を投げる。`els`は`view,tags,wires,hint,fade,ex`。

- [ ] テストを足す：各段階の模型にある部品名と、`TEARDOWN_LEVELS`の部品名が一致する
- [ ] モックの模型・カメラ・指の操作・名札を移す。`go`は割り込み可。移動中は名札と模型を押しても`onPick`を呼ばない
- [ ] テストが通ることを確かめ、commit・push

### Task 3: ページ

**Files:** Create `history/teardown.html`

**Interfaces（Consumes）:** Task 1・2のすべて。`daily-data.js`は模型の表示後に`<script>`を足して読む。

- [ ] 共通の`head`（アイコン、`analytics.js`、書体）、戻るリンク、段階、3D、説明欄を作る
- [ ] 段階の移動は`pushState`、部品の選択は`replaceState`、`popstate`で復元する
- [ ] 3Dを作れなければ文字の一覧だけにする。WebGLの復帰時は読み直す
- [ ] cmux browserで確認：5段階、幅1280と390、部品、潜る、戻る、直リンク、壊れたURL、ニュースのデータなし、WebGLなし、エラーなし
- [ ] commit・push

### Task 4: 入口と記録

**Files:** Modify `history/index.html`, `history/glossary.html`, `test/test_index_navigation_layout.js`, `test/test_glossary_navigation.js`, `README.md`, `docs/CHANGELOG.md`

- [ ] テストを足す：両ページに`<a class="to-teardown" href="teardown.html">AIの中身</a>`がある
- [ ] リンクと色（`.to-teardown`）を足し、幅390で上部メニューの高さと横はみ出しを前後で比べる
- [ ] 全テストを流し、クロスレビューを通す
- [ ] READMEとCHANGELOGを書き、commit・pushし、公開サイトで開けることを確かめる
