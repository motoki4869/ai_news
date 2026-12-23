#!/usr/bin/env python3
"""人型ロボット入りのモック(design/mock_robot.html)を、本番のteardownページとこのフォルダの部品から組み立てる。"""
import json, re, subprocess
from pathlib import Path
D = Path(__file__).resolve().parent; R = D.parent.parent; H = R / 'history'
html = (H/'teardown.html').read_text(); scene = (H/'teardown-scene.js').read_text()

def sub(s, pairs):
    for a, b in pairs:
        assert s.count(a) == 1, (s.count(a), a)
        s = s.replace(a, b)
    return s

i = scene.index('const BUILD=['); j = scene.index('\n];', i)
scene = scene[:j] + '\n].concat(root.ROBOT_BUILD({T,V,mat,steel,dark,black,copper,gold,white,blueP,redP,ledG,ledB,add,box,cyl,rbox,tube,inst,tex,face,pcb,label,make}));' + scene[j+3:]
scene = sub(scene, [
    ('const DEF=[.62,.8,.75,.8,.75];', 'const DEF=[.62,.8,.75,.8,.75,.72,.75,.72,.85];'),
    ('const down=cur&&i>lv;busy=true;', "const same=cur&&levels[i].topic===levels[lv].topic,down=same&&i>lv;busy=true;"),
])
# 記事は1MBを超えるので、モックには部品ごとに選んだ結果だけを入れる
node = '''global.window={};require(process.argv[1]+"/daily-data.js");require(process.argv[2]+"/parts.js");
const {pickNews}=require(process.argv[1]+"/teardown-news.js"),L=[...require(process.argv[1]+"/teardown-parts.js"),...window.ROBOT_LEVELS],o={};
for(const l of L)for(const k in l.parts)o[l.id+"/"+k]=pickNews(window.DAILY_NEWS,l.parts[k]);console.log(JSON.stringify(o))'''
news = subprocess.run(['node', '-e', node, str(H), str(D)], check=True, capture_output=True, text=True).stdout.strip()
# 見出しに </script> などがあっても、HTMLとして解釈されないようにする
for c in '<>&\u2028\u2029':
    news = news.replace(c, '\\u%04x' % ord(c))
SITE = 'https://ai-news-sandy-seven.vercel.app/'
html = sub(html, [
    ('<script src="analytics.js"></script>\n', ''),
    ('<script src="teardown-parts.js"></script>', '<script>\n' + (H/'teardown-parts.js').read_text() + '</script>\n<script>\n' + (D/'parts.js').read_text() + (D/'models.js').read_text() + '</script>'),
    ('<script src="teardown-news.js"></script>', '<script>\n' + (H/'teardown-news.js').read_text() + '</script>'),
    ('<script src="vendor/three.r128.min.js"></script>', '<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>'),
    ('<script src="teardown-scene.js"></script>', '<script>\n' + scene + '</script>'),
    ('const LEVELS = window.TEARDOWN_LEVELS;', "const TOPICS = [{ id: 'dc', name: 'データセンター' }, { id: 'robot', name: '人型ロボット' }];\nconst LEVELS = [...window.TEARDOWN_LEVELS.map(l => ({ ...l, topic: 'dc' })), ...window.ROBOT_LEVELS.map(l => ({ ...l, topic: 'robot' }))];\nconst MOCK_NEWS = " + news + ';'),
    ('const items = pickNews(window.DAILY_NEWS, part);', "const items = MOCK_NEWS[LEVELS[lv].id + '/' + sel];"),
    ('parseHash(location.hash, LEVELS);\nlet scene', "parseHash(location.hash || '#robot', LEVELS);\nlet scene"),
    ('  <p id="hint"></p>\n', '  <div id="topics" role="group" aria-label="分解するもの"></div>\n  <p id="hint"></p>\n'),
    ("  box.innerHTML = sel ?", "  $('topics').innerHTML = TOPICS.map(t => `<button data-t=\"${t.id}\" aria-pressed=\"${t.id === level.topic}\">${t.name}</button>`).join('');\n  box.innerHTML = sel ?"),
    ("LEVELS.map((l, i) =>\n    `<li>", "LEVELS.map((l, i) => l.topic !== level.topic ? '' :\n    `<li>"),
    ("$('info').addEventListener('click'", "$('topics').addEventListener('click', e => {\n  const b = e.target.closest('[data-t]');\n  if (b && b.dataset.t !== LEVELS[lv].topic) show(LEVELS.findIndex(l => l.topic === b.dataset.t), null);\n});\n$('info').addEventListener('click'"),
    ("  const s = document.createElement('script');\n", "  newsState = 'ready'; if (sel) $('news').innerHTML = newsHtml(LEVELS[lv].parts[sel]); return;\n  const s = document.createElement('script');\n"),
    ('#hint{position:absolute;left:16px;top:10px;', '#topics{position:absolute;left:12px;top:10px;display:flex;z-index:2;background:rgba(5,6,15,.86);border:1px solid var(--line);border-radius:22px;padding:3px}\n#topics button{min-height:38px;padding:0 14px;font-size:14px;border-radius:19px;color:var(--dim);white-space:nowrap}\n#topics button[aria-pressed=true]{background:var(--violet);color:#fff;font-weight:700}\n#hint{position:absolute;left:18px;top:60px;'),
])
html = re.sub(r'<link rel="(?:icon|apple-touch-icon|manifest)"[^>]*>\n', '', html)
html = re.sub(r'href="(index\.html|glossary\.html|daily\.html)', r'target="_blank" rel="noopener" href="' + SITE + r'\1', html)
html = html.replace('<title>AIの中身を分解 — 3Dで見るデータセンターとGPU</title>', '<title>人型ロボットの分解（モック）</title>')
(R/'design'/'mock_robot.html').write_text(html)
print(len(html))
