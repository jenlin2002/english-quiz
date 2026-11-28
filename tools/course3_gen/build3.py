"""產生第三期的投影片與測驗，並錄投影片語音、合併成 all.mp3。

  python tools/course3_gen/build3.py pre1 pre2 …        產生頁面＋錄音＋放大＋合併（要設 KOKORO_DIR）
  python tools/course3_gen/build3.py --no-audio pre1     只產生頁面
  python tools/course3_gen/build3.py --quiz-only pre1    只重做測驗（投影片不動）

每個單元：<id>_slides.py（T 標題、S 投影片清單、REVIEW 可省略）＋ <id>_data.js（測驗題目，格式同第二期）。
沒有 _slides.py 的單元（例如複習週、前測）只產生測驗。
"""
import os, sys, json, importlib, subprocess, shutil
GEN = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(GEN))
sys.path.insert(0, GEN)
import c3  # noqa: E402

args = [a for a in sys.argv[1:] if not a.startswith('--')]
audio = '--no-audio' not in sys.argv
PY = sys.executable
for uid in args:
    out = os.path.join(ROOT, 'course3', uid)
    sp = os.path.join(GEN, uid + '_slides.py')
    m = importlib.import_module(uid + '_slides') if os.path.exists(sp) else None
    title = m.T if m else importlib.import_module(uid + '_meta').T
    review = bool(getattr(m, 'REVIEW', False)) if m else True
    c3.build_quiz(uid, title, uid + '_data.js', out, review=review)
    if not m or '--quiz-only' in sys.argv:   # --quiz-only：只重做測驗（投影片已合併音檔，重產會蓋掉 data-src）
        print(uid, 'quiz only'); continue
    says = c3.build_slides(uid, title, m.S, out)
    print(uid, 'slides', len(m.S), 'audio', len(says))
    if not audio:
        continue
    adir = os.path.join(out, 'audio')
    if os.path.isdir(adir):
        shutil.rmtree(adir)
    os.makedirs(adir)
    jobs = [[s, os.path.join(adir, 'slide-%02d.mp3' % (i + 1))] for i, s in enumerate(says)]
    jf = os.path.join(GEN, 'audio_jobs.json')
    json.dump(jobs, open(jf, 'w', encoding='utf-8'), ensure_ascii=False)
    subprocess.check_call([PY, os.path.join(ROOT, 'tools', 'grammar2_gen', 'tts_mp3.py'), jf])
    subprocess.check_call([PY, os.path.join(ROOT, 'tools', 'vocab_gen', 'boost_audio.py'), adir])
    subprocess.check_call([PY, os.path.join(ROOT, 'tools', 'vocab_gen', 'sprite_audio.py'), 'course3/' + uid, 'slides.html', 'audio', '--delete'], cwd=ROOT)
