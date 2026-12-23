/* 日次ニュースの月別ファイル（daily/YYYY-MM.js）を、必要になった月だけ読む。
 * 目次は daily-index.js（window.DAILY_INDEX = {日付: 件数}）。読んだ記事は window.DAILY_NEWS に積み重なる。 */
(function (root, factory) {
  if (typeof module !== 'undefined' && module.exports) module.exports = factory();
  else root.DailyLoader = factory();
}(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  function monthsOf(index) {
    return [...new Set(Object.keys(index || {}).map(date => date.slice(0, 7)))].sort();
  }

  function addScript(src) {
    return new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = src;
      s.onload = () => resolve();
      s.onerror = () => { s.remove(); reject(new Error(src + ' を読み込めませんでした')); };
      document.body.appendChild(s);
    });
  }

  // 同じ月は一度しか読まない。失敗した月は、次に頼まれたときに読み直す。
  // <script>は中身が壊れていてもonloadになるので、データが入ったことまで確かめて「読めた」とする。
  function createDailyLoader(fetchScript, root = globalThis) {
    const asked = new Map();
    const loaded = new Set();

    function once(key, src, arrived) {
      if (!asked.has(key)) {
        asked.set(key, fetchScript(src).then(
          () => {
            if (!arrived()) throw new Error(src + ' にデータがありません');
            loaded.add(key);
          },
        ).catch(error => { asked.delete(key); throw error; }));
      }
      return asked.get(key);
    }
    const load = month => once(month, 'daily/' + month + '.js',
      () => Object.keys(root.DAILY_NEWS || {}).some(date => date.startsWith(month)));

    return {
      load,
      isLoaded: month => loaded.has(month),
      // 目次を読んでいないページからも使えるよう、なければ目次から読む。
      async loadAll() {
        if (!root.DAILY_INDEX) await once('index', 'daily-index.js', () => root.DAILY_INDEX);
        await Promise.all(monthsOf(root.DAILY_INDEX).map(load));
      },
    };
  }

  return { monthsOf, addScript, createDailyLoader };
}));
