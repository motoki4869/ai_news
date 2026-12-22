const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const H = path.join(__dirname, '..', 'history');
const LEVELS = require(path.join(H, 'teardown-parts.js'));
const PARTS = LEVELS.flatMap(l => Object.entries(l.parts).map(([k, p]) => [`${l.id}/${k}`, p]));

test('5段階・20部品のすべてに説明と拾う言葉がある', () => {
  assert.deepEqual(LEVELS.map(l => l.id), ['building', 'rack', 'tray', 'gpu', 'memory']);
  assert.equal(PARTS.length, 20);
  for (const [id, p] of PARTS) {
    for (const key of ['n', 'd', 'x']) assert.ok(p[key], `${id}.${key}`);
    assert.ok(p.hit instanceof RegExp, `${id}.hit`);
    // gフラグがあるとtest()が呼ぶたびに結果を変える
    assert.ok(!p.hit.global && !(p.not && p.not.global), `${id}: gフラグは使わない`);
  }
});

test('潜れる部品は、最後の段階を除いて1つずつある', () => {
  assert.deepEqual(LEVELS.map(l => Object.values(l.parts).filter(p => p.dive).length), [1, 1, 1, 1, 0]);
});

test('「用語集で見る」の用語は、用語集の用語名に実在する', () => {
  const context = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(H, 'glossary-data.js'), 'utf8'), context);
  const terms = context.window.GLOSSARY.flatMap(s => s.entries.map(e => e.term.replace(/<[^>]+>/g, '')));
  const linked = PARTS.filter(([, p]) => p.term);
  assert.ok(linked.length >= 8);
  for (const [id, p] of linked) assert.ok(terms.some(t => t.includes(p.term)), `${id}: ${p.term}`);
});
