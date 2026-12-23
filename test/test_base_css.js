const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const H = path.join(__dirname, '..', 'history');
const read = file => fs.readFileSync(path.join(H, file), 'utf8');
const PAGES = ['index', 'generative', 'news', 'archive', 'daily', 'glossary'];

// 一番外側の規則を、空白とコメントの違いを除いて取り出す。
function rules(css) {
  const out = [];
  let depth = 0;
  let start = 0;
  const text = css.replace(/\/\*[\s\S]*?\*\//g, '');
  for (let i = 0; i < text.length; i++) {
    if (text[i] === '{') depth++;
    if (text[i] === '}' && --depth === 0) {
      out.push(text.slice(start, i + 1).replace(/\s+/g, ' ').trim());
      start = i + 1;
    }
  }
  return out;
}

test('6ページとも、共通CSSをページ内の<style>より先に読む', () => {
  for (const page of PAGES) {
    const html = read(`${page}.html`);
    const link = html.indexOf('<link rel="stylesheet" href="base.css">');
    assert.ok(link > 0 && link < html.indexOf('<style>'), `${page}.html`);
  }
});

test('共通CSSにある規則を、ページ側にもう一度書かない', () => {
  const base = new Set(rules(read('base.css')));
  assert.ok(base.size > 100);
  for (const page of PAGES) {
    const own = rules(read(`${page}.html`).match(/<style>([\s\S]*?)<\/style>/)[1]);
    assert.deepEqual(own.filter(rule => base.has(rule)), [], `${page}.html`);
  }
});
