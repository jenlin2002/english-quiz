"""第三期（course3/）投影片與測驗的產生程式：沿用第二期 tools/course2_gen 的 sl.py（投影片小工具）
和 course2/w14/quiz.html（測驗範本），把「第二期」字樣換成第三期。

用法：python tools/course3_gen/build3.py pre1 pre2 w01 …   （資料在 tools/course3_gen/<id>_slides.py、<id>_data.js）
"""
import os, re, sys, html, json
GEN = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(GEN))
sys.path.insert(0, os.path.join(ROOT, 'tools', 'course2_gen'))
import sl  # noqa: E402
from sl import *  # noqa: F401,F403,E402
GEN = os.path.dirname(os.path.abspath(__file__))  # sl 的 GEN 會被 import * 蓋掉，重設回這個資料夾


def label_of(uid):
    """pre1 → ('先修 1', 'Pre 1', 'III Pre 1')；w03 → ('第 3 週', 'Week 3', 'III Week 3')；pretest → 銜接前測"""
    if uid == 'pretest':
        return '銜接前測', 'Pre-test', 'III Pretest'
    m = re.match(r'pre(\d+)$', uid)
    if m:
        return '先修 %s' % m.group(1), 'Pre %s' % m.group(1), 'III Pre %s' % m.group(1)
    n = int(uid[1:])
    return '第 %d 週' % n, 'Week %d' % n, 'III Week %d' % n


def title3(uid, zh, en, c1, c2):
    zh_l, en_l, _ = label_of(uid)
    tag = en_l.upper() if not uid.startswith('pre') else zh_l
    return ('<section class="s dark title"><div class="week">%s · COURSE III</div><h1 class="big">%s</h1>'
            '<div class="en-sub">%s</div><div class="venn"><span class="c1">%s</span><span class="c2">%s</span></div></section>'
            % (tag, zh, en, c1, c2))


def build_slides(uid, zh_title, sections, out_dir):
    zh_l, en_l, _ = label_of(uid)
    head = open(os.path.join(ROOT, 'tools', 'course2_gen', 'slides_head.html'), encoding='utf-8').read()
    tail = open(os.path.join(ROOT, 'tools', 'course2_gen', 'slides_tail.html'), encoding='utf-8').read()
    head = head.replace('第二期 WEEK 14 投影片｜分詞構句、連接詞與轉折語', '第三期 %s 投影片｜%s' % (zh_l, zh_title))
    head = head.replace('<div class="eyebrow">WEEK 14 · SLIDES</div>', '<div class="eyebrow">COURSE III · %s · SLIDES</div>' % en_l.upper())
    head = head.replace('<h1 class="page">分詞構句、連接詞與轉折語</h1>', '<h1 class="page">%s</h1>' % zh_title)
    assert 'WEEK 14' not in head and '分詞構句、連接詞與轉折語' not in head, 'head replace failed'
    body = '\n'.join(sections)
    os.makedirs(out_dir, exist_ok=True)
    open(os.path.join(out_dir, 'slides.html'), 'w', encoding='utf-8', newline='\n').write(head + body + tail)
    return [html.unescape(m) for m in re.findall(r'class="sentence-btn" type="button" data-say="([^"]*)"', body)]


def build_pretest(title, sub, data_file, out_dir):
    """只有文法題的短測驗（銜接前測）：用 course2/pretest/quiz.html 當範本。"""
    t = open(os.path.join(ROOT, 'course2', 'pretest', 'quiz.html'), encoding='utf-8').read()

    def rep(old, new):
        nonlocal t
        assert t.count(old) == 1, (old, t.count(old))
        t = t.replace(old, new)
    rep('<title>英文測驗系統｜第二期先修前測：先修前測與結業檢測</title>', '<title>英文測驗系統｜第三期銜接前測：%s</title>' % title)
    rep('<div class="eyebrow">Course II · Pre-test · Test System</div>', '<div class="eyebrow">Course III · Pre-test · Test System</div>')
    rep('<h1 class="board-title" id="mainTitle">先修前測與結業檢測</h1>', '<h1 class="board-title" id="mainTitle">%s</h1>' % title)
    rep('const WEEK_LABEL = "II Pretest";', 'const WEEK_LABEL = "III Pretest";')
    rep('const rnd = mulberry32(20261003);', 'const rnd = mulberry32(20263099);')
    t = t.replace('先修前測與結業檢測', title)
    a = t.index('const GRAMMAR_QUESTIONS = [')
    b = t.index('// ---- 選項重新排列')
    t = t[:a] + open(os.path.join(GEN, data_file), encoding='utf-8').read().strip() + '\n\n' + t[b:]
    os.makedirs(out_dir, exist_ok=True)
    open(os.path.join(out_dir, 'quiz.html'), 'w', encoding='utf-8', newline='\n').write(t)


def build_quiz(uid, title, data_file, out_dir, review=False, seed=None):
    zh_l, en_l, wk = label_of(uid)
    t = open(os.path.join(ROOT, 'course2', 'w14', 'quiz.html'), encoding='utf-8').read()
    old_title = '分詞構句、連接詞與轉折語'

    def rep(old, new, count=1):
        nonlocal t
        assert t.count(old) == count, (old, t.count(old))
        t = t.replace(old, new)

    rep('<title>英文測驗系統｜第二期第 14 週：%s</title>' % old_title, '<title>英文測驗系統｜第三期%s：%s</title>' % (zh_l, title))
    rep('<div class="eyebrow">Course II · Week 14 · Test System</div>',
        '<div class="eyebrow">Course III · %s · %s</div>' % (en_l, 'Review' if review else 'Test System'))
    rep('<h1 class="board-title" id="mainTitle">%s</h1>' % old_title, '<h1 class="board-title" id="mainTitle">%s</h1>' % title)
    rep('const WEEK_LABEL = "II Week 14";', 'const WEEK_LABEL = "%s";' % wk)
    rep("grammar: { questions: GRAMMAR_QUESTIONS, title: '%s'," % old_title, "grammar: { questions: GRAMMAR_QUESTIONS, title: '%s'," % title)
    rep('const rnd = mulberry32(20261003);', 'const rnd = mulberry32(%d);' % (seed or (20263000 + sum(map(ord, uid)))))
    a = t.index('const GRAMMAR_QUESTIONS = [')
    b = t.index('// ---- 選項重新排列')
    data = open(os.path.join(GEN, data_file), encoding='utf-8').read().strip() + '\n\n'
    t = t[:a] + data + t[b:]
    checks = open(os.path.join(ROOT, 'tools', 'course2_gen', 'checks.js'), encoding='utf-8').read().rstrip('\n') + '\n'
    extra = os.path.join(GEN, 'checks3.js')
    if os.path.exists(extra):
        checks += open(extra, encoding='utf-8').read().rstrip('\n') + '\n'
    rep("  } else if(q.checkType === 'perfect'){", checks + "  } else if(q.checkType === 'perfect'){")
    assert old_title not in t
    os.makedirs(out_dir, exist_ok=True)
    open(os.path.join(out_dir, 'quiz.html'), 'w', encoding='utf-8', newline='\n').write(t)
