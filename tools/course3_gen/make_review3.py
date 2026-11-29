"""第三期複習週：從前幾週的題庫挑題，加上手寫的閱讀（5 題）與克漏字（4 題），寫成 <id>_data.js 和 <id>_meta.py。

  python tools/course3_gen/make_review3.py w05          （規格在 tools/course3_gen/w05_review.py）
  python tools/course3_gen/build3.py w05                沒有投影片，只產生測驗

規格檔：T（標題）、PICK = {'w01': {'G': [題號…], 'V': […], 'L': […], 'S': […]}, …}（題號從 0 開始，照原本題庫順序），
READING_PASSAGE、READING_QUESTIONS、CLOZE_PASSAGE、CLOZE_QUESTIONS（格式同 <id>_data.js，用 Python dict 寫）。
聽力會照「看圖 → 問答 → 對話 → 進階」排好；文法、單字照週次順序。
"""
import os, sys, json, subprocess, importlib
GEN = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, GEN)

DUMP = r"""
const s = require('fs').readFileSync(process.argv[1], 'utf8');
const d = new Function(s + ';return {G:GRAMMAR_QUESTIONS,V:VOCAB_QUESTIONS,L:LISTENING_QUESTIONS,S:SPEAKING_QUESTIONS};')();
process.stdout.write(JSON.stringify(d));
"""


def load(uid):
    out = subprocess.check_output(['node', '-e', DUMP, os.path.join(GEN, uid + '_data.js')])
    return json.loads(out)


def kind(q):
    if q.get('image'):
        return 0
    if '進階' in q.get('text', ''):
        return 3
    if q['audioQuestion'].startswith(('A man says', 'A woman says', 'A boy says', 'A girl says')):
        return 2
    return 1


def js(name, items):
    return 'const %s = [\n%s\n];\n' % (name, ',\n'.join('  ' + json.dumps(x, ensure_ascii=False) for x in items))


def main(rid):
    spec = importlib.import_module(rid + '_review')
    G, V, L, S = [], [], [], []
    for uid, pk in spec.PICK.items():
        d = load(uid)
        G += [d['G'][i] for i in pk.get('G', [])]
        V += [d['V'][i] for i in pk.get('V', [])]
        L += [d['L'][i] for i in pk.get('L', [])]
        S += [d['S'][i] for i in pk.get('S', [])]
    L.sort(key=kind)
    words = [v['word'] for v in V]
    assert len(set(words)) == len(words), ('單字重複', words)
    assert (len(G), len(V), len(L), len(S)) == (20, 10, 15, 5), (len(G), len(V), len(L), len(S))
    assert len(spec.READING_QUESTIONS) == 5 and len(spec.CLOZE_QUESTIONS) == 4
    out = (js('GRAMMAR_QUESTIONS', G) + '\n'
           + 'const READING_PASSAGE = %s;\n\n' % json.dumps(spec.READING_PASSAGE, ensure_ascii=False)
           + js('READING_QUESTIONS', spec.READING_QUESTIONS) + '\n'
           + 'const CLOZE_PASSAGE = %s;\n\n' % json.dumps(spec.CLOZE_PASSAGE, ensure_ascii=False)
           + js('CLOZE_QUESTIONS', spec.CLOZE_QUESTIONS) + '\n'
           + js('LISTENING_QUESTIONS', L) + '\n' + js('VOCAB_QUESTIONS', V) + '\n' + js('SPEAKING_QUESTIONS', S))
    open(os.path.join(GEN, rid + '_data.js'), 'w', encoding='utf-8', newline='\n').write(out)
    open(os.path.join(GEN, rid + '_meta.py'), 'w', encoding='utf-8', newline='\n').write('T = %r\n' % spec.T)
    print(rid, 'G', len(G), 'V', len(V), 'L', len(L), 'S', len(S))


if __name__ == '__main__':
    for a in sys.argv[1:]:
        main(a)
