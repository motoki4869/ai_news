const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');

const H = path.join(__dirname, '..', 'history');
const { pickNews, parseHash, toHash } = require(path.join(H, 'teardown-news.js'));
const LEVELS = require(path.join(H, 'teardown-parts.js'));

const item = (title, intro = '', points = []) => ({ title, intro, points, url: 'https://example.com' });
const part = { hit: /HBM|スイッチ/, not: /キルスイッチ/ };

test('見出しで拾った記事を新しい順に出し、足りない分だけ本文で拾った記事を足す', () => {
  const data = {
    '2026-12-01': [item('古いHBMの記事')],
    '2026-12-03': [item('別の話題', '本文に<strong>HBM</strong>が出る')],
    '2026-12-02': [item('新しいHBMの記事')],
  };
  assert.deepEqual(pickNews(data, part), [
    { date: '2026-12-02', title: '新しいHBMの記事', inBody: false },
    { date: '2026-12-01', title: '古いHBMの記事', inBody: false },
    { date: '2026-12-03', title: '別の話題', inBody: true },
  ]);
});

test('箇条書きの中の言葉も本文として拾う', () => {
  const data = { '2026-12-01': [item('別の話題', '', [{ label: '要点', text: 'HBMが不足' }])] };
  assert.equal(pickNews(data, part)[0].inBody, true);
});

test('最大3件で、見出しで3件あれば本文の記事は混ぜない', () => {
  const data = { '2026-12-05': [item('別の話題', 'HBM')] };
  for (let d = 1; d <= 4; d++) data[`2026-12-0${d}`] = [item(`HBM ${d}`)];
  assert.deepEqual(pickNews(data, part).map(n => n.title), ['HBM 4', 'HBM 3', 'HBM 2']);
});

test('除く言葉が見出しか本文の該当記事にあれば出さず、無関係な記事で埋めない', () => {
  const data = { '2026-12-01': [item('AIのキルスイッチ条例'), item('別の条例', 'キルスイッチを義務化'), item('無関係')] };
  assert.deepEqual(pickNews(data, part), []);
  assert.deepEqual(pickNews({}, part), []);
});

test('URLから段階と部品を読み取る', () => {
  assert.deepEqual(parseHash('#gpu/hbm', LEVELS), { lv: 3, sel: 'hbm' });
  assert.deepEqual(parseHash('#tray', LEVELS), { lv: 2, sel: null });
});

test('壊れたURLでもエラーにならず、分かる段階か建物を開く', () => {
  for (const h of ['', '#', '#xxx', '#%E0', '#constructor/hbm']) {
    assert.deepEqual(parseHash(h, LEVELS), { lv: 0, sel: null }, h);
  }
  for (const h of ['#gpu/xxx', '#gpu/constructor', '#gpu/', '#gpu/%E0']) {
    assert.deepEqual(parseHash(h, LEVELS), { lv: 3, sel: null }, h);
  }
});

test('すべての段階と部品がURLと往復できる', () => {
  LEVELS.forEach((level, lv) => {
    [null, ...Object.keys(level.parts)].forEach(sel => {
      assert.deepEqual(parseHash(toHash(lv, sel, LEVELS), LEVELS), { lv, sel });
    });
  });
});
