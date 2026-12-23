const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const H = path.join(__dirname, '..', 'history');
const { monthsOf, createDailyLoader } = require(path.join(H, 'daily-loader.js'));

// 頼まれたファイルのデータが root に入ったことにする、偽の読み込み。
function fakeSite(index = { '2026-11-30': 5, '2026-12-01': 6, '2026-12-02': 5 }) {
  const root = {};
  const asked = [];
  const fetchScript = async src => {
    asked.push(src);
    if (src === 'daily-index.js') { root.DAILY_INDEX = index; return; }
    root.DAILY_NEWS = Object.assign(root.DAILY_NEWS || {}, { [src.slice(6, 13) + '-01']: [] });
  };
  return { root, asked, fetchScript };
}

test('同じ月は一度だけ読み、読み終わるまでは未読として扱う', async () => {
  const { root, asked, fetchScript } = fakeSite();
  const loader = createDailyLoader(fetchScript, root);
  const first = loader.load('2026-12');
  assert.equal(loader.isLoaded('2026-12'), false);
  await Promise.all([first, loader.load('2026-12')]);
  assert.equal(loader.isLoaded('2026-12'), true);
  assert.deepEqual(asked, ['daily/2026-12.js']);
});

test('通信に失敗した月も、中身が壊れていた月も、次に頼まれたときに読み直す', async () => {
  const { root, fetchScript } = fakeSite();
  const answers = [async () => { throw new Error('通信なし'); }, async () => {}, fetchScript];
  const loader = createDailyLoader(src => answers.shift()(src), root);
  await assert.rejects(loader.load('2026-12'), /通信なし/);
  await assert.rejects(loader.load('2026-12'), /データがありません/);
  assert.equal(loader.isLoaded('2026-12'), false);
  await loader.load('2026-12');
  assert.equal(loader.isLoaded('2026-12'), true);
});

test('全部読むときは、目次がなければ目次から読む', async () => {
  const { root, asked, fetchScript } = fakeSite();
  await createDailyLoader(fetchScript, root).loadAll();
  assert.deepEqual(asked, ['daily-index.js', 'daily/2026-11.js', 'daily/2026-12.js']);
});

test('目次が壊れていたら、全部読めたことにしない', async () => {
  await assert.rejects(createDailyLoader(async () => {}, {}).loadAll(), /データがありません/);
});

test('生成済みの目次と月別ファイルは、日付も件数も一致する', () => {
  const window = {};
  const run = file => vm.runInNewContext(fs.readFileSync(path.join(H, file), 'utf8'), { window });
  run('daily-index.js');
  const months = monthsOf(window.DAILY_INDEX);
  // 新しい月から読んでも、積み重なる。
  for (const month of [...months].reverse()) run(`daily/${month}.js`);
  const counts = Object.fromEntries(Object.entries(window.DAILY_NEWS).map(([d, items]) => [d, items.length]));
  assert.deepEqual(Object.fromEntries(Object.entries(counts).sort()), { ...window.DAILY_INDEX });
});
