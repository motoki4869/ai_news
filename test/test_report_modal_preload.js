const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

// ページのCSSは、共通の base.css とページ内の<style>を合わせたもの。
const readHistory = file => fs.readFileSync(path.join(__dirname, '..', 'history', file), 'utf8');
const withBaseCss = file => readHistory(file).replace('<link rel="stylesheet" href="base.css">',
  () => `<style>${readHistory('base.css')}</style>`);
const NEWS_HTML = withBaseCss('news.html');
const ARCHIVE_HTML = withBaseCss('archive.html');
const REPORT_MODAL_JS = fs.readFileSync(
  path.join(__dirname, '..', 'history', 'report-modal.js'),
  'utf8',
);

test('最新トレンドはカード出典のレポートを先読みし、アーカイブは対象外にする', () => {
  assert.match(NEWS_HTML, /<body\s+data-page="news">/);
  assert.match(ARCHIVE_HTML, /<body\s+data-page="archive">/);
  assert.match(REPORT_MODAL_JS, /document\.body\.dataset\.page !== 'news'/);
  assert.match(
    REPORT_MODAL_JS,
    /document\.querySelectorAll\('\.news-card\[data-report\]'\)[\s\S]*?names\.forEach\(name => loadReport\(name\)\)/,
  );
  assert.match(REPORT_MODAL_JS, /preloadNewsReports\(\);/);
});

test('レポート全文に概要・章目次・読了目安を自動表示する', () => {
  assert.match(REPORT_MODAL_JS, /function createReadingGuide\(section, reportIndex\)/);
  assert.match(REPORT_MODAL_JS, /まず押さえる3点/);
  assert.match(REPORT_MODAL_JS, /読了目安 約\$\{minutes\}分/);
  assert.match(REPORT_MODAL_JS, /target\.scrollIntoView\(\{ behavior: 'smooth'/);
  assert.match(REPORT_MODAL_JS, /section\.querySelectorAll\('h2, h3, h4'\)/);
  assert.match(REPORT_MODAL_JS, /\.rpt-section > p, \.rpt-section > ul > li, \.rpt-section td, \.rpt-summary-list li/);
  assert.match(NEWS_HTML, /\.rpt-reading-guide/);
  assert.match(ARCHIVE_HTML, /\.rpt-reading-guide/);
});

test('章目次は三本線ボタンから開くオーバーレイにする', () => {
  assert.match(REPORT_MODAL_JS, /report-modal-toc-toggle/);
  assert.match(REPORT_MODAL_JS, /aria-expanded/);
  assert.match(REPORT_MODAL_JS, /function setTocOpen\(open\)/);
  assert.match(REPORT_MODAL_JS, /report-modal-toc/);
  assert.match(REPORT_MODAL_JS, /tocPanel\.hidden = !open/);
  assert.match(NEWS_HTML, /\.report-modal-toc-toggle/);
  assert.match(NEWS_HTML, /\.report-modal-toc/);
  assert.match(ARCHIVE_HTML, /\.report-modal-toc-toggle/);
  assert.match(ARCHIVE_HTML, /\.report-modal-toc/);
});

test('要約は冒頭文の連結ではなく3つの要点として表示する', () => {
  assert.match(REPORT_MODAL_JS, /function buildSummaryPoints\(paragraphs\)/);
  assert.match(REPORT_MODAL_JS, /rpt-summary-list/);
  assert.match(REPORT_MODAL_JS, /buildSummaryPoints\(paragraphs\)/);
  assert.match(NEWS_HTML, /\.rpt-summary-list/);
  assert.match(ARCHIVE_HTML, /\.rpt-summary-list/);
});

test('3つの要点は省略記号なしで全文表示する', () => {
  assert.doesNotMatch(REPORT_MODAL_JS, /shortened/);
  assert.match(REPORT_MODAL_JS, /return points\.slice\(0, 3\);/);
  assert.match(NEWS_HTML, /\.rpt-summary-list li \{[^}]*overflow-wrap: anywhere/);
  assert.doesNotMatch(NEWS_HTML, /\.rpt-summary-list li \{[^}]*-webkit-line-clamp/);
  assert.doesNotMatch(ARCHIVE_HTML, /\.rpt-summary-list li \{[^}]*-webkit-line-clamp/);
});

test('レポート導入部の余白を広げ、要点下の点線を外す', () => {
  for (const html of [NEWS_HTML, ARCHIVE_HTML]) {
    assert.match(html, /\.report-modal-header \{[^}]*padding: 14px 14px 12px/);
    assert.match(html, /\.rpt-summary \{[^}]*padding-bottom: 12px/);
    assert.doesNotMatch(html, /\.rpt-summary \{[^}]*border-bottom/);
  }
});

test('スマホでも読了目安を導入ラベルと同じ行に置く', () => {
  assert.doesNotMatch(NEWS_HTML, /\.rpt-reading-meta \{[^}]*flex-direction: column/);
  assert.doesNotMatch(ARCHIVE_HTML, /\.rpt-reading-meta \{[^}]*flex-direction: column/);
});

test('左上の章一覧は左側から開くドロワーにする', () => {
  assert.match(NEWS_HTML, /\.report-modal-toc \{[^}]*justify-content: flex-start/);
  assert.match(NEWS_HTML, /\.report-modal-toc-sheet \{[^}]*width: min\(80%, 640px\)/);
  assert.doesNotMatch(NEWS_HTML, /\.report-modal-toc-sheet \{[^}]*border-right: 1px solid rgba\(0,229,255,0\.25\)/);
  assert.match(NEWS_HTML, /\.report-modal-toc-sheet \{[^}]*border-radius: 0 16px 16px 0/);
  assert.match(NEWS_HTML, /report-toc-in-left/);
  assert.match(ARCHIVE_HTML, /\.report-modal-toc \{[^}]*justify-content: flex-start/);
  assert.match(ARCHIVE_HTML, /\.report-modal-toc-sheet \{[^}]*width: min\(80%, 640px\)/);
  assert.doesNotMatch(ARCHIVE_HTML, /\.report-modal-toc-sheet \{[^}]*border-right: 1px solid rgba\(0,229,255,0\.25\)/);
  assert.match(ARCHIVE_HTML, /\.report-modal-toc-sheet \{[^}]*border-radius: 0 16px 16px 0/);
  assert.match(ARCHIVE_HTML, /report-toc-in-left/);
});

test('スマホの章一覧シートは上の余白を抑えて表示する', () => {
  for (const html of [NEWS_HTML, ARCHIVE_HTML]) {
    assert.match(
      html,
      /@media \(max-width: 768px\) \{[\s\S]*?\.report-modal-toc-sheet \{[^}]*height: auto;[^}]*max-height: calc\(100% - 24px\)/,
    );
  }
});

test('章一覧の左余白と階層インデントを詰めて本文幅を確保する', () => {
  for (const html of [NEWS_HTML, ARCHIVE_HTML]) {
    assert.match(html, /\.report-modal-toc-list li\.rpt-toc-level-h3 \{ padding-left: 0; \}/);
    assert.match(html, /\.report-modal-toc-list li\.rpt-toc-level-h4 \{ padding-left: 10px; \}/);
    assert.match(
      html,
      /@media \(max-width: 768px\) \{[\s\S]*?\.report-modal-toc-sheet \{[^}]*padding: 16px 14px 24px;/,
    );
  }
});

test('章目次に「まず押さえる3点」へのリンクを追加する', () => {
  assert.match(REPORT_MODAL_JS, /summary\.id = `rpt-\$\{reportIndex\}-summary`/);
  assert.match(REPORT_MODAL_JS, /return \{ summary: summaryTarget, summaryLevel, headings: tocHeadings \};/);
  assert.match(REPORT_MODAL_JS, /tocEntries\.push\(\{\s*target: guide\.summary,\s*label: 'まず押さえる3点'/);
  assert.match(REPORT_MODAL_JS, /target\.scrollIntoView\(\{ behavior: 'smooth'/);
});

test('要約の目次項目を1章と同じ階層で表示する', () => {
  assert.match(REPORT_MODAL_JS, /const summaryLevel = tocHeadings\[0\]\?\.tagName\.toLowerCase\(\) \|\| 'h2';/);
  assert.match(REPORT_MODAL_JS, /className: `rpt-toc-level-\$\{guide\.summaryLevel\}`/);
});
