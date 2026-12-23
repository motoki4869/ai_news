const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const INDEX_HTML = fs.readFileSync(
  path.join(__dirname, '..', 'history', 'index.html'),
  'utf8',
);

test('スマホ幅では上部メニューを1行に保ち、はみ出す分を横スクロールで見せる', () => {
  const mobile = INDEX_HTML.match(/@media\s*\(max-width:\s*768px\)[\s\S]*?\n  \.nav-links\s*\{([^}]*)\}/)[1];
  assert.match(mobile, /flex-wrap:\s*nowrap/);
  assert.match(mobile, /overflow-x:\s*auto/);
  // ないとページ全体が横に動いてしまう
  assert.match(mobile, /contain:\s*layout/);
});

test('スマホ幅ではAI HISTORYのナビリンクを左寄せで等間隔に並べる', () => {
  assert.match(
    INDEX_HTML,
    /@media\s*\(max-width:\s*768px\)[\s\S]*?\.nav-links\s*\{[^}]*justify-content:\s*flex-start;[^}]*width:\s*100%;/s,
  );
  assert.match(
    INDEX_HTML,
    /<a\s+class="to-glossary"\s+href="glossary\.html">用語集<\/a>/,
  );
  assert.doesNotMatch(
    INDEX_HTML,
    /@media\s*\(max-width:\s*768px\)[\s\S]*?\.nav-links\s+\.to-glossary\s*\{[^}]*margin-left:\s*auto;/s,
  );
  assert.match(INDEX_HTML, /<a\s+class="to-gen"\s+href="generative\.html">AI年表<\/a>/);
  assert.match(INDEX_HTML, /<a\s+class="to-news"\s+href="news\.html">トレンド<\/a>/);
  assert.match(INDEX_HTML, /<a\s+class="to-daily"\s+href="daily\.html">デイリー<\/a>/);
  assert.match(INDEX_HTML, /<a\s+class="to-teardown"\s+href="teardown\.html">AIの中身<\/a>/);
  assert.match(INDEX_HTML, /<button\s+class="to-arena"\s+type="button"[^>]*>AI比較<\/button>/);
});
