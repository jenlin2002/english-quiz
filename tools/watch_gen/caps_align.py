# 把整理好的英文句子對到 YouTube 字幕的時間點（看影片學英文用）
#
# 字幕存在 tools/watch_gen/caps/<YouTube ID>.json：[[文字, 開始秒] 或 [文字, 開始秒, 結束秒], …]
# （自動字幕一個字一筆；人工字幕一段一筆，段裡的字依字數平均分配時間）。
# 資料檔這樣用：
#     from caps_align import timed
#     'lines': timed('N7e_lDDojas', [("英文…", "中文…"), …]),
# 回傳 [(開始, 結束, 英文, 中文), …]，和手寫的 lines 格式一樣。
import difflib
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
NUM = {'zero': '0', 'one': '1', 'two': '2', 'three': '3', 'four': '4', 'five': '5', 'six': '6',
       'seven': '7', 'eight': '8', 'nine': '9', 'ten': '10'}


def norm(w):
    w = w.lower().replace('’', "'")
    w = re.sub(r"[^a-z0-9']", '', w).strip("'")
    return NUM.get(w, w)


def toks(text):
    text = re.sub(r'\[[^\]]*\]|\([^)]*\)', ' ', text)          # [Music]、(mellow music)、[Narrator]
    return [t for t in (norm(w) for w in re.split(r'[\s/—–-]+', text)) if t]


def load(vid):
    with open(os.path.join(HERE, 'caps', vid + '.json'), encoding='utf-8') as f:
        caps = json.load(f)
    out = []                                    # (字, 開始, 結束)
    for i, c in enumerate(caps):
        t0 = float(c[1])
        nxt = float(caps[i + 1][1]) if i + 1 < len(caps) else t0 + 3
        t1 = float(c[2]) if len(c) > 2 else min(nxt, t0 + 0.6 * max(1, len(c[0].split())) + 0.4)
        ws = toks(c[0])
        for k, w in enumerate(ws):
            a = t0 + (t1 - t0) * k / len(ws)
            b = t0 + (t1 - t0) * (k + 1) / len(ws)
            out.append((w, a, b))
    return out


def timed(vid, pairs, lead=0.15, tail=0.6, end=None):
    cap = load(vid)
    mine, owner = [], []
    for i, (en, zh) in enumerate(pairs):
        for w in toks(en):
            mine.append(w)
            owner.append(i)
    sm = difflib.SequenceMatcher(None, mine, [c[0] for c in cap], autojunk=False)
    mp = {}
    for a, b, n in sm.get_matching_blocks():
        for k in range(n):
            mp[a + k] = b + k
    res = []
    for i, (en, zh) in enumerate(pairs):
        idx = [k for k, o in enumerate(owner) if o == i]
        hit = [k for k in idx if k in mp]
        if len(hit) < max(1, len(idx) // 2):
            print('  [caps_align] %s 第 %d 句只對到 %d/%d 個字：%s' % (vid, i, len(hit), len(idx), en[:50]), file=sys.stderr)
        if not hit:
            raise SystemExit('對不到時間：' + en)
        # 跳過的段落裡常有相同的開頭字（Excuse me…），只留時間連在一起最多字的那一群
        groups, cur = [], [hit[0]]
        for k in hit[1:]:
            if cap[mp[k]][1] - cap[mp[cur[-1]]][1] > 8:
                groups.append(cur)
                cur = [k]
            else:
                cur.append(k)
        groups.append(cur)
        hit = max(groups, key=len)
        k0, k1 = hit[0], hit[-1]
        s = cap[mp[k0]][1] - 0.35 * (k0 - idx[0]) - lead
        e = cap[mp[k1]][2] + 0.35 * (idx[-1] - k1)
        res.append([max(0, s), e, en, zh])
    for i in range(len(res)):
        nxt = res[i + 1][0] if i + 1 < len(res) else (end if end is not None else res[i][1] + tail + 1)
        res[i][1] = min(nxt, res[i][1] + tail)
        if i + 1 < len(res) and res[i + 1][0] < res[i][1]:
            res[i + 1][0] = res[i][1]
    return [(round(s, 1), round(e, 1), en, zh) for s, e, en, zh in res]


def blocks(vid, pairs, end, lead=0.3, n=3):
    """每句在影片裡重複好幾次的影片（Echo English 每日十句、文章逐句翻譯）：
    每一段＝這句第一次出現到下一句第一次出現（包含中間的重複和中文翻譯）。
    依序找每句前 n 個字第一次出現的位置。"""
    cap = load(vid)
    ws = [c[0] for c in cap]
    res, cur = [], 0
    for en, zh in pairs:
        key = toks(en)[:n]
        found = None
        for i in range(cur, len(ws) - len(key) + 1):
            if ws[i:i + len(key)] == key:
                found = i
                break
        if found is None:
            raise SystemExit('對不到開頭：' + en)
        res.append([max(0, cap[found][1] - lead), en, zh])
        cur = found + len(key)
    out = []
    for i, (s, en, zh) in enumerate(res):
        e = res[i + 1][0] if i + 1 < len(res) else end
        out.append((round(s, 1), round(e, 1), en, zh))
    return out
