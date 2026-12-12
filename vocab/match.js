// 單字配對（2026-12-12 使用者要求）：國中2000字／PART 2／LaLa／WORD UP 測驗頁（grammar2/gquiz.js）和圖解單字（vocab-king topic.html）共用。
//   中文、英文小方塊全部打亂；先點英文再點中文（或反過來）配成一對 → 兩個方塊變灰色（有同一個號碼）；再點一次灰色方塊就解除配對。
//   一盤 8 對左右（單元的字平均分成好幾盤）。每盤「確認交卷」→ 對的綠、錯的紅；只有第一次交卷算分數。
//   有錯：「✏️ 訂正錯誤」→ 紅的解開、綠的鎖住 → 重新配對 →「送出訂正」直到全對（訂正不計分）→ 下一盤。
//   全部的盤都對了 →「📤 送出成績」才算完成：呼叫 onSubmit（記點、同步試算表、單字進度、錯題字卡由頁面做）。
//   第一次交卷之後到送出成績之前不能離開這一頁（頁面用 mustStay() 擋）；TEST／PARENT 有「🚪 立即離開」。作答隨時自動暫存。
// 用法：const m = VMatch.create({ words:[{en, zh}], per:8, draftKey, tester:()=>bool, onSubmit(res), doneHtml:()=>'連結 HTML', onRestart });
//       m.mount(容器元素)；m.mustStay()；m.started()。 res = { total, right, wrong:[{en,zh}], ok:[{en,zh}], rounds }
(function(){
  if(window.VMatch) return;
  const CSS = `
.vm{margin-top:10px}
.vm-head{font-size:14.5px;color:#5b6b60;margin:4px 0 8px;line-height:1.6}
.vm-prog{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0 10px}
.vm-pill{font-size:13px;font-weight:700;border-radius:999px;padding:3px 10px;border:1.5px solid #e3d9bd;background:#fffdf6;color:#5b6b60}
.vm-pill.cur{background:#1b3a2f;border-color:#1b3a2f;color:#fff}.vm-pill.ok{background:#dff2e5;border-color:#2e7d4f;color:#1f6b3a}
.vm-msg{margin:8px 0;padding:10px 14px;border-radius:14px;background:#fff4dc;border:2px solid #e7c98a;font-size:14.5px;color:#6b4a12;line-height:1.6}
.vm-msg.good{background:#e8f5ec;border-color:#9ccfab;color:#1f6b3a}
.vm-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:10px 0}
@media(max-width:700px){.vm-grid{grid-template-columns:repeat(3,1fr)}}
@media(max-width:480px){.vm-grid{grid-template-columns:repeat(2,1fr);gap:8px}}
.vm-t{position:relative;min-height:64px;padding:10px 8px;border-radius:14px;border:2px solid #9bbbe0;background:#eef5ff;color:#1b3a2f;font:inherit;font-size:16px;line-height:1.35;cursor:pointer;text-align:center;word-break:break-word;transition:background .12s,border-color .12s}
.vm-t.en{font-weight:800;font-size:18px}
.vm-t.zh{border-color:#e3c98a;background:#fff8e6}
.vm-t.sel{border-color:#e8a317;box-shadow:0 0 0 3px #f5c542;background:#fff3c4}
.vm-t.paired{background:#dcdcdc;border-color:#b5b5b5;color:#6a6a6a}
.vm-t.ok{background:#dff2e5;border-color:#2e7d4f;color:#1f5a35;cursor:default}
.vm-t.bad{background:#f8dedb;border-color:#b3382c;color:#8a2a20;cursor:default}
.vm-t:disabled{cursor:default}
.vm-n{position:absolute;left:5px;top:4px;min-width:20px;height:20px;border-radius:999px;background:#777;color:#fff;font:800 12px/20px sans-serif;padding:0 5px}
.vm-t.ok .vm-n{background:#2e7d4f}.vm-t.bad .vm-n{background:#b3382c}
.vm-bar{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:12px 0}
.vm-btn{background:#1b3a2f;color:#fff;border:0;border-radius:12px;padding:12px 22px;font:inherit;font-size:17px;font-weight:800;cursor:pointer}
.vm-btn.red{background:#c0392b}.vm-btn.ghost{background:#fff;color:#1b3a2f;border:1.5px solid #c9b88f;font-size:15px;padding:9px 16px}
.vm-btn:disabled{opacity:.5;cursor:not-allowed}
.vm-st{font-size:14px;color:#5b6b60}
.vm-rv{margin:10px 0;padding:10px 14px;border:1.5px solid #e3d9bd;border-radius:14px;background:#fffdf6;font-size:15px;line-height:1.7}
.vm-rv b{color:#b3382c}`;
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);

  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const get = k => { try{ return localStorage.getItem(k); }catch(e){ return null; } };
  const set = (k, v) => { try{ localStorage.setItem(k, v); }catch(e){} };
  const del = k => { try{ localStorage.removeItem(k); }catch(e){} };
  // 方塊上的中文：最多前 3 個意思（LaLa 的字意思很多）
  const shortZh = z => { const s = String(z || '').replace(/\s+/g, ' ').trim(); const p = s.split(/[；;]/).map(x => x.trim()).filter(Boolean); return p.length ? p.slice(0, 3).join('；') : s; };
  function shuffle(a){ a = a.slice(); for(let i = a.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  // n 個字平均分成每盤最多 per 對（17 個字 → 6、6、5）
  function split(n, per){ const nb = Math.max(1, Math.ceil(n / per)), out = []; let s = 0; for(let b = 0; b < nb; b++){ const len = Math.floor(n / nb) + (b < n % nb ? 1 : 0); out.push([s, s + len]); s += len; } return out; }

  const inst = [];
  // 查字典：還沒送出成績時，配對區不能查（/dict/dict.js 的 DictGuard）
  (window.DictGuard = window.DictGuard || []).push(el => inst.some(m => m.blocks(el)));

  function create(o){
    const W = (o.words || []).map(w => ({ en: String(w.en).trim(), zh: shortZh(w.zh) }));
    const sig = W.map(w => w.en).join('|');
    const per = o.per || 8;
    let S = null, el = null, sel = null;

    function fresh(){
      const idx = shuffle(W.map((_, i) => i));
      return { sig, cur: 0, phase: 'play', skipped: false, boards: split(idx.length, per).map(([a, b]) => {
        const ks = idx.slice(a, b);
        return { ks, order: shuffle(ks.map(k => 'e' + k).concat(ks.map(k => 'z' + k))), pairs: {}, seq: [], lock: [], st: 'answer', round: 0, first: {} };
      }) };
    }
    function load(){ try{ const d = JSON.parse(get(o.draftKey) || 'null'); if(d && d.sig === sig && d.boards) return d; }catch(e){} return null; }
    function save(){ if(!o.draftKey) return; if(S.phase === 'sent' || S.skipped) del(o.draftKey); else set(o.draftKey, JSON.stringify(S)); }
    S = load() || fresh();

    const B = () => S.boards[S.cur];
    const isOk = (b, e) => b.pairs[e] != null && W[b.pairs[e]].zh === W[e].zh;   // 中文一樣的字互換也算對
    const zhOwner = (b, z) => { for(const e of b.ks) if(b.pairs[e] === z) return e; return null; };
    const started = () => S.boards.some(b => Object.keys(b.first).length);
    const mustStay = () => S.phase !== 'sent' && !S.skipped && started();
    const firstRight = () => S.boards.reduce((n, b) => n + b.ks.filter(e => b.first[e]).length, 0);

    function tileState(b, t){
      const k = +t.slice(1), e = t[0] === 'e' ? (b.pairs[k] != null ? k : null) : zhOwner(b, k);
      const n = e == null ? 0 : b.seq.indexOf(e) + 1;
      if(e == null) return { cls: sel === t ? ' sel' : '', n: 0, lk: b.st === 'graded' || b.st === 'ok' };
      if(b.lock.includes(e)) return { cls: ' ok', n, lk: true };
      if(b.st === 'graded') return { cls: ' bad', n, lk: true };
      return { cls: ' paired', n, lk: b.st === 'ok' };
    }

    function render(){
      if(!el) return;
      const b = B(), nb = S.boards.length;
      if(S.phase === 'sent' || S.skipped){ el.innerHTML = doneView(); return; }
      let h = '<div class="vm-head">🧩 先點英文再點中文（或先點中文再點英文）就配成一對，配好的兩個方塊會變<b>灰色</b>、有同一個號碼；想改就再點一次灰色方塊，解除配對。' +
        '每一盤配好後按「確認交卷」。全部 ' + W.length + ' 個字分成 ' + nb + ' 盤，只有第一次交卷算分數。</div>';
      if(nb > 1) h += '<div class="vm-prog">' + S.boards.map((x, i) => '<span class="vm-pill' + (i === S.cur ? ' cur' : x.st === 'ok' ? ' ok' : '') + '">第 ' + (i + 1) + ' 盤' + (x.st === 'ok' ? ' ✓' : '') + '</span>').join('') + '</div>';
      const exit = o.tester && o.tester() && mustStay() ? ' <button class="vm-btn ghost" data-vm="exit">🚪 立即離開</button>' : '';
      const paired = b.ks.filter(e => b.pairs[e] != null).length, need = b.ks.length;
      let msg = '', bar = '';
      if(S.phase === 'ready'){
        msg = '<div class="vm-msg good">🎉 全部 ' + nb + ' 盤都配對正確了！第一次答對 <b>' + firstRight() + ' / ' + W.length + '</b> 個字。<br>按「📤 送出成績」才算完成這個測驗，送出後才能離開這一頁。' + exit + '</div>';
        bar = '<button class="vm-btn" data-vm="send">📤 送出成績</button>';
      } else if(b.st === 'answer'){
        bar = '<button class="vm-btn" data-vm="grade"' + (paired < need ? ' disabled' : '') + '>✅ 確認交卷</button><span class="vm-st">已配好 <b>' + paired + '</b> / ' + need + ' 對' + (paired < need ? '，全部配好才能交卷' : '') + '（自動暫存）</span>' + exit;
      } else if(b.st === 'graded'){
        const bad = b.ks.filter(e => !b.lock.includes(e)).length;
        msg = '<div class="vm-msg">' + (b.round ? '第 ' + b.round + ' 次訂正後，' : '第 ' + (S.cur + 1) + ' 盤：第一次答對 <b>' + b.ks.filter(e => b.first[e]).length + ' / ' + need + '</b> 對，') +
          '還有 <b>' + bad + '</b> 對配錯了（紅色）。按「✏️ 訂正錯誤」重新配對，<b>錯誤全部訂正完畢再另加補送 1 點</b>；訂正不計分，沒做完不能離開這一頁。' + exit + '</div>';
        bar = '<button class="vm-btn red" data-vm="fix">✏️ 訂正錯誤（' + bad + ' 對）</button>';
      } else if(b.st === 'fixing'){
        const left = b.ks.filter(e => !b.lock.includes(e)).length, done = b.ks.filter(e => !b.lock.includes(e) && b.pairs[e] != null).length;
        msg = '<div class="vm-msg">✏️ 第 ' + b.round + ' 次訂正：綠色的已經對了，把其他方塊重新配對。' + exit + '</div>';
        bar = '<button class="vm-btn" data-vm="refix"' + (done < left ? ' disabled' : '') + '>📤 送出訂正</button><span class="vm-st">已配好 <b>' + done + '</b> / ' + left + ' 對</span>';
      } else {   // ok
        msg = '<div class="vm-msg good">✅ 第 ' + (S.cur + 1) + ' 盤全部配對正確！' + (b.round ? '（第一次答對 ' + b.ks.filter(e => b.first[e]).length + ' / ' + need + '，訂正了 ' + b.round + ' 次）' : '第一次就全對！') + exit + '</div>';
        bar = S.cur < nb - 1 ? '<button class="vm-btn" data-vm="next">下一盤 ▶（第 ' + (S.cur + 2) + ' / ' + nb + ' 盤）</button>' : '';
      }
      h += msg + '<div class="vm-grid">' + b.order.map(t => {
        const s = tileState(b, t), w = W[+t.slice(1)];
        return '<button type="button" class="vm-t ' + (t[0] === 'e' ? 'en' : 'zh') + s.cls + '" data-t="' + t + '"' + (s.lk ? ' disabled' : '') + '>' + (s.n ? '<span class="vm-n">' + s.n + '</span>' : '') + esc(t[0] === 'e' ? w.en : w.zh) + '</button>';
      }).join('') + '</div><div class="vm-bar">' + bar + '</div>';
      el.innerHTML = h;
    }
    function doneView(){
      if(S.skipped) return '<div class="vm-msg good">🚪 已解除限制（測試／家長帳號），這次的配對沒有送出成績。</div><div class="vm-bar">' + (o.doneHtml ? o.doneHtml() : '') + ' <button class="vm-btn ghost" data-vm="again">↺ 重新配對</button></div>';
      const wrong = []; S.boards.forEach(b => b.ks.forEach(e => { if(!b.first[e]) wrong.push(W[e]); }));
      return '<div class="vm-msg good">✅ 單字配對完成！第一次答對 <b>' + firstRight() + ' / ' + W.length + '</b> 個字' + (wrong.length ? '，配錯的都訂正好了。' : '，全對！') + (S.note ? '<br>' + S.note : '') + '</div>' +
        (wrong.length ? '<div class="vm-rv">📒 第一次配錯的字：<br>' + wrong.map(w => '<b>' + esc(w.en) + '</b> ' + esc(w.zh)).join('<br>') + '</div>' : '') +
        '<div class="vm-bar">' + (o.doneHtml ? o.doneHtml() : '') + ' <button class="vm-btn ghost" data-vm="again">↺ 再配一次</button></div>';
    }

    function click(t){
      const b = B();
      if(S.phase !== 'play' || b.st === 'graded' || b.st === 'ok') return;
      const k = +t.slice(1), e = t[0] === 'e' ? k : zhOwner(b, k);
      if(e != null && (t[0] === 'z' || b.pairs[e] != null)){   // 灰色方塊：解除配對
        if(b.lock.includes(e)) return;
        delete b.pairs[e]; b.seq = b.seq.filter(x => x !== e); sel = null; save(); render(); return;
      }
      if(!sel || sel === t){ sel = sel === t ? null : t; render(); return; }
      if(sel[0] === t[0]){ sel = t; render(); return; }   // 同一種語言：換選這個
      const en = t[0] === 'e' ? k : +sel.slice(1), zh = t[0] === 'z' ? k : +sel.slice(1);
      b.pairs[en] = zh; b.seq.push(en); sel = null; save(); render();
    }
    function grade(){
      const b = B();
      b.ks.forEach(e => { const ok = isOk(b, e); if(b.st === 'answer') b.first[e] = ok; if(ok && !b.lock.includes(e)) b.lock.push(e); });
      b.st = b.lock.length === b.ks.length ? 'ok' : 'graded';
      if(b.st === 'ok' && S.boards.every(x => x.st === 'ok')) S.phase = 'ready';
      save(); render(); top();
    }
    function startFix(){
      const b = B();
      b.ks.forEach(e => { if(!b.lock.includes(e)){ delete b.pairs[e]; b.seq = b.seq.filter(x => x !== e); } });
      b.round++; b.st = 'fixing'; sel = null; save(); render();
    }
    function send(){
      const ok = [], wrong = []; let rounds = 0;
      S.boards.forEach(b => { rounds += b.round; b.ks.forEach(e => (b.first[e] ? ok : wrong).push(W[e])); });
      let note = '';
      try{ note = o.onSubmit ? (o.onSubmit({ total: W.length, right: ok.length, ok, wrong, rounds }) || '') : ''; }catch(err){ console.error(err); }
      S.phase = 'sent'; S.note = note; save(); render(); top();
    }
    function top(){ if(el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }

    const api = {
      mount(container){
        container.innerHTML = '<div class="vm"></div>';
        el = container.firstChild;
        el.addEventListener('click', ev => {
          const t = ev.target.closest('.vm-t'); if(t && !t.disabled){ click(t.dataset.t); return; }
          const a = ev.target.closest('[data-vm]'); if(!a || a.disabled) return;
          const act = a.dataset.vm;
          if(act === 'grade') grade();
          else if(act === 'fix') startFix();
          else if(act === 'refix') grade();
          else if(act === 'next'){ S.cur++; sel = null; save(); render(); top(); }
          else if(act === 'send') send();
          else if(act === 'exit'){ S.skipped = true; save(); render(); }
          else if(act === 'again'){ if(o.onRestart){ o.onRestart(); return; } S = fresh(); sel = null; save(); render(); top(); }
        });
        render();
      },
      mustStay, started,
      sent: () => S.phase === 'sent',
      blocks: ev => !!(el && ev && el.contains(ev) && S.phase !== 'sent' && !S.skipped),
      count: () => W.length
    };
    inst.push(api);
    return api;
  }
  window.VMatch = { create, shortZh };
})();
