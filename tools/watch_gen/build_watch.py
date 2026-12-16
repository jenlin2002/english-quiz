# 看影片學英文 產生程式：python tools/watch_gen/build_watch.py v01 [v02 …]
# 資料檔 tools/watch_gen/wv_vNN.py（VIDEO dict），輸出 watch/vNN.html。
# 影片優先嵌入 YouTube（VIDEO 的 yt／channel／ytTitle，直式影片可加 crop）；找不到原片才放本站 watch/media/vNN.mp4（src，單檔要小於 24 MB）。
# 播放器、字幕、逐段學習、單字片語由 watch/watch.js 依 window.WATCH 畫出來；測驗用 grammar2/gquiz.js。
import html, importlib, json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, HERE)
E = lambda s: html.escape(str(s), quote=True)
V = '20261212f'


def fmt(s):
    return '%d:%02d' % (s // 60, s % 60)


def build(v):
    vid = v['id']
    lines = v['lines']
    secs = []
    for sec in v['quiz']:
        items = []
        for it in sec['items']:
            t0, t1, en, zh = lines[it['t']]
            exp = ('<div class="wv-exp"><button type="button" class="btn wv-jump" data-i="%d">🎬 回到影片 %s</button>'
                   '<div class="wv-exp-en">%s</div><div class="wv-exp-zh">%s</div><div class="wv-tip">💡 %s</div></div>'
                   % (it['t'], fmt(t0), E(en), E(zh), it['tip']))
            if 'opts' in it:
                q = it['q']
                qh = '<div class="wv-q">%s</div>' % q[0] + ('<div class="wv-qzh">%s</div>' % E(q[1]) if q[1] else '')
                items.append({'type': 'mc', 'q': qh, 'opts': [E(o) for o in it['opts']], 'answer': it['answer'], 'exp': exp})
            else:
                items.append({'q': E(it['q']), 'blanks': it['blanks'], 'exp': exp})
        secs.append({'title': '%s（%d 題）' % (sec['title'], len(items)), 'items': items})
    n = sum(len(s['items']) for s in secs)
    gq = {'label': 'Watch ' + vid.upper(), 'title': '看影片學英文 ' + v['title'], 'back': 'index.html', 'mode': '看影片學英文',
          'links': '<a class="btn" href="index.html">看影片學英文目錄</a>', 'sections': secs}
    data = {'id': vid, 'title': v['title']}
    for k in ('yt', 'channel', 'ytTitle', 'crop', 'src', 'poster'):   # yt＝嵌入 YouTube（優先）；src＝本站影片檔
        if k in v:
            data[k] = v[k]
    data.update({
            'lines': [list(x) for x in lines],
            'words': [{'w': w, 'pos': p, 'zh': z, 'forms': f, 'ex': ex, 'exzh': exz} for w, p, z, f, ex, exz in v['words']],
            'phrases': [{'p': p, 'zh': z, 'form': f, 'i': i, 'note': nt, 'ex': ex} for p, z, f, i, nt, ex in v['phrases']]})
    dur = lines[-1][1]
    page = '''<!DOCTYPE html>
<html lang="zh-Hant">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>看影片學英文｜%(title)s</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Kalam:wght@400;700&family=Noto+Sans+TC:wght@400;500;700;900&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../grammar2/grammar.css?v=20261102">
<link rel="stylesheet" href="watch.css?v=%(V)s">
</head>
<body>
<div class="wrap wv-wide">
  <div class="top-links">
    <a class="home-link" href="index.html">← 看影片學英文目錄</a>
  </div>
  <div class="eyebrow">WATCH &amp; LEARN · %(VID)s</div>
  <h1>%(title)s</h1>
  <div class="subtitle">%(en)s・%(topic)s・%(level)s・約 %(mins)s・%(nl)d 段字幕・%(nw)d 個單字・%(np)d 個片語・%(n)d 題</div>
  <div class="wv-stage">
    <div class="wv-left" id="wvPlayer"></div>
    <div class="wv-right" id="wvRight">
      <div class="wv-rhead"><b>📜 字幕</b><span class="wv-desc">播放時跟著亮起、自動捲動；點句子就跳到那裡播</span></div>
      <div id="wvLines"></div>
    </div>
  </div>
  <section class="part">
    <p>%(about)s</p>
    <ol class="wv-steps">
      <li><b>先看一次</b>：開中英字幕，看懂發生什麼事。</li>
      <li><b>逐段學習</b>：右邊字幕一段一段聽，遮住中文看懂不懂；開「🔁 單段重複」跟著唸，按 🎤 檢查自己唸得對不對。</li>
      <li><b>單字與片語</b>：影片裡的重點字（字幕裡用黃色標出來），☆ 可以存成字卡。</li>
      <li><b>再看一次</b>：關掉字幕只用聽的，然後做小測驗。</li>
    </ol>
  </section>
  <section class="part">
    <h2>📖 重點單字</h2>
    <p class="wv-desc">中文、例句是本站自編；🔊 用這台裝置的語音唸，「🎬」回到影片聽原句。</p>
    <div id="wvWords"></div>
  </section>
  <section class="part">
    <h2>🔑 重點片語</h2>
    <div id="wvPhrases"></div>
  </section>
  <section class="part" data-dict-quiz-only>
    <h2>✏️ 小測驗</h2>
    <p class="wv-desc">全部作答才能送出；送出後每題都可以按「🎬 回到影片」聽原句。錯的題目要訂正，全部訂正完再補送 1 點。</p>
    <div id="gquiz"></div>
  </section>
</div>
<script>
window.WATCH = %(data)s;
window.GQUIZ = %(gq)s;
</script>
<script src="watch.js?v=%(V)s"></script>
<script src="../grammar2/gquiz.js?v=20261216b"></script>
<script src="/dict/dict.js?v=20261212a"></script>
<script src="../points.js"></script>
</body>
</html>
''' % {'title': E(v['title']), 'VID': vid.upper(), 'en': E(v['en']), 'topic': E(v['topic']), 'level': E(v['level']),
       'mins': '%d 分 %02d 秒' % (dur // 60, dur % 60), 'nl': len(lines), 'nw': len(v['words']), 'np': len(v['phrases']), 'n': n,
       'about': v['about'], 'V': V,
       'data': json.dumps(data, ensure_ascii=False), 'gq': json.dumps(gq, ensure_ascii=False, indent=1)}
    out = os.path.join(ROOT, 'watch', vid + '.html')
    with open(out, 'w', encoding='utf-8', newline='\n') as f:
        f.write(page)
    # 檢查：每個單字、片語都要在稿子裡找得到
    text = ' '.join(l[2] for l in lines)
    for w in v['words']:
        if not any(f in text for f in w[3]):
            print('⚠️ 稿子裡找不到單字', w[0])
    for p in v['phrases']:
        if p[2] not in lines[p[3]][2]:
            print('⚠️ 第 %d 段找不到片語 %s' % (p[3], p[2]))
    print('寫入', out, '%d 題' % n)


LEVELS = [
    ('初階', '🍔 初階：日常生活（食衣住行）', '國中程度。生活對話，語速較慢；題目附中文。'),
    ('中階', '🦓 中階：自然與動物', '國中進階～高中。紀錄片、科普旁白，用第三人稱介紹主題；題目附中文。'),
    ('高階', '📈 高階：商業、科技、時事新聞', '高中以上。財經解說、科技產業、新聞報導，原速；題目只有英文。'),
    ('修理', '🔧 修理與動手做', '國中進階～高中。修房子、修電腦、修腳踏車、修車的教學短片；題目附中文。'),
    ('做菜', '🍳 做菜與廚師', '國中進階～高中。廚師示範做菜的教學影片；題目附中文。'),
]


def build_index():
    """依 wv_vNN.py 的 level（初階／中階／高階開頭）重寫 watch/index.html 的影片卡片。"""
    import glob, re
    vids = []
    for p in sorted(glob.glob(os.path.join(HERE, 'wv_v*.py'))):
        v = importlib.import_module(os.path.basename(p)[:-3]).VIDEO
        vids.append(v)
    out = []
    for key, head, desc in LEVELS:
        group = [v for v in vids if v['level'].startswith(key)]
        if not group:
            continue
        out.append('  <div class="section-title">%s</div>\n  <p class="wv-lvdesc">%s</p>\n  <div class="wv-cards">' % (head, desc))
        for v in group:
            n = sum(len(s['items']) for s in v['quiz'])
            dur = int(v['lines'][-1][1])
            img = 'media/%s.jpg' % v['id'] if os.path.exists(os.path.join(ROOT, 'watch', 'media', v['id'] + '.jpg')) \
                else 'https://i.ytimg.com/vi/%s/hqdefault.jpg' % v['yt']
            m = re.search(r'（(.+)）', v['level'])
            lv = m.group(1) if m else v['level']
            out.append('''    <a class="wv-card" href="%s.html">
      <img src="%s" alt="" loading="lazy">
      <div class="wc-b">
        <div class="wc-no">VIDEO %d · %s</div>
        <div class="wc-t">%s</div>
        <div class="wc-d">%s・%s・%d 個單字、%d 個片語、%d 題</div>
      </div>
    </a>''' % (v['id'], img, int(v['id'][1:]), fmt(dur), E(v['title']), E(lv), E(v['topic']), len(v['words']), len(v['phrases']), n))
        out.append('  </div>')
    path = os.path.join(ROOT, 'watch', 'index.html')
    with open(path, encoding='utf-8') as f:
        s = f.read()
    a, b = s.index('<!-- CARDS-START -->'), s.index('<!-- CARDS-END -->')
    s = s[:a] + '<!-- CARDS-START -->\n' + '\n'.join(out) + '\n  ' + s[b:]
    with open(path, 'w', encoding='utf-8', newline='\n') as f:
        f.write(s)
    print('寫入', path, '%d 部影片' % len(vids))


if __name__ == '__main__':
    for a in sys.argv[1:] or ['v01']:
        build(importlib.import_module('wv_' + a).VIDEO)
    build_index()
