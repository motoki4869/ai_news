const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const H = path.join(__dirname, '..', 'history');
const LEVELS = require(path.join(H, 'teardown-parts.js'));
const PARTS = LEVELS.flatMap(l => Object.entries(l.parts).map(([k, p]) => [`${l.id}/${k}`, p]));

test('データセンター5段階・人型ロボット4段階の39部品すべてに説明と拾う言葉がある', () => {
  const ids = topic => LEVELS.filter(l => l.topic === topic).map(l => l.id);
  assert.deepEqual(ids('データセンター'), ['building', 'rack', 'tray', 'gpu', 'memory']);
  assert.deepEqual(ids('人型ロボット'), ['robot', 'arm', 'hand', 'drive']);
  assert.equal(LEVELS.length, 9);
  assert.equal(PARTS.length, 39);
  for (const [id, p] of PARTS) {
    for (const key of ['n', 'd', 'x']) assert.ok(p[key], `${id}.${key}`);
    assert.ok(p.hit instanceof RegExp, `${id}.hit`);
    // gフラグがあるとtest()が呼ぶたびに結果を変える
    assert.ok(!p.hit.global && !(p.not && p.not.global), `${id}: gフラグは使わない`);
  }
});

test('潜れる部品は、題材ごとに最後の段階を除いて1つずつある', () => {
  assert.deepEqual(LEVELS.map(l => Object.values(l.parts).filter(p => p.dive).length), [1, 1, 1, 1, 0, 1, 1, 1, 0]);
});

test('「用語集で見る」を押すと、用語集でその用語が最初に見つかる', () => {
  const context = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(H, 'glossary-data.js'), 'utf8'), context);
  const entries = context.window.GLOSSARY.flatMap(s => s.entries);
  const linked = PARTS.filter(([, p]) => p.term);
  assert.ok(linked.length >= 8);
  for (const [id, p] of linked) {
    // glossary.html?q= は、説明文も含めて最初に一致した用語へ移動する
    const first = entries.find(e => e.q.includes(p.term.toLowerCase()));
    assert.ok(first, `${id}: ${p.term} が用語集にない`);
    assert.ok(first.term.includes(p.term), `${id}: ${p.term} が ${first.term} へ飛ぶ`);
  }
});

test('3D模型の部品名が、段階ごとに部品データと一致する', () => {
  // teardown-scene.js の模型のあとに teardown-robot.js の模型が続く
  const source = ['teardown-scene.js', 'teardown-robot.js'].map(f => fs.readFileSync(path.join(H, f), 'utf8')).join('\n');
  const models = source.split(/^\(\)=>make\(/m).slice(1);
  assert.equal(models.length, LEVELS.length);
  models.forEach((model, i) => {
    const names = new Set([...model.matchAll(/L\.mv_\('(\w+)'/g)].map(m => m[1]));
    assert.deepEqual([...names].sort(), Object.keys(LEVELS[i].parts).sort(), LEVELS[i].id);
  });
});
