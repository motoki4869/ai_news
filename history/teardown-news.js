/* 「AIの中身を分解」(teardown.html) の、画面に依存しない処理。
 * daily-data.js の全記事から部品ごとのニュースを選ぶ。毎朝の更新処理には手を入れず、
 * ページを開いたときに選ぶので、拾う言葉を直せば過去の記事にもすぐ効く。 */
(function (root, factory) {
  if (typeof module !== 'undefined' && module.exports) module.exports = factory();
  else root.TeardownNews = factory();
}(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  function bodyText(item) {
    const points = (item.points || []).map(p => Object.values(p).join(' '));
    return [item.intro || '', ...points].join(' ').replace(/<[^>]+>/g, '');
  }

  // 見出しに言葉がある記事を新しい順に選び、足りない分だけ本文に言葉がある記事を足す。
  function pickNews(data, part, max = 3) {
    const inTitle = [];
    const inBody = [];
    for (const date of Object.keys(data).sort().reverse()) {
      for (const item of data[date]) {
        const body = bodyText(item);
        if (part.not && part.not.test(item.title + ' ' + body)) continue;
        if (part.hit.test(item.title)) inTitle.push({ date, title: item.title, inBody: false });
        else if (part.hit.test(body)) inBody.push({ date, title: item.title, inBody: true });
      }
      if (inTitle.length >= max) break;
    }
    return inTitle.concat(inBody).slice(0, max);
  }

  // '#gpu/hbm' → { lv: 3, sel: 'hbm' }。分からない部分は捨て、段階も不明なら建物を開く。
  function parseHash(hash, levels) {
    const [id, key] = String(hash).replace(/^#/, '').split('/');
    const lv = levels.findIndex(l => l.id === id);
    if (lv < 0) return { lv: 0, sel: null };
    return { lv, sel: key && Object.prototype.hasOwnProperty.call(levels[lv].parts, key) ? key : null };
  }

  function toHash(lv, sel, levels) {
    return '#' + levels[lv].id + (sel ? '/' + sel : '');
  }

  return { pickNews, parseHash, toHash };
}));
