/* 英文測驗系統：測驗規則統一以段考題庫為準（使用者 2026-10-18）。
 * 作答方式維持「一題一題做、答完看解說」（使用者選的），最後的成績頁改成段考題庫的訂正規則：
 *   1. 做完送出成績 → 成績頁列出每題對錯（原本就有）；點數只算這一次。
 *   2. 有錯題時成績頁上方「✏️ 訂正錯誤」＋「錯誤全部訂正完畢再另加補送 1 點」：按下後只重做答錯的題目（一樣一題一題），
 *      做完「送出訂正」→ 還有錯就再訂正，直到全對 → 補送 1 點（Points.earn kind:'fix-bonus'）。
 *   3. 還有錯題沒訂正完：不能離開這一頁、不能換測驗分頁、不能「重新測驗」；測試帳號 TEST、家長 PARENT 有「🚪 立即離開」。
 *   4. 試算表：第 N 次訂正只送訂正的題目，mode 後加「【第 N 次訂正】」；全部訂正完成另送「【全部訂正完成】補送 1 點」。
 *   5. 暫存：每答一題自動暫存（localStorage eqDraft:頁面:登入者），上方「💾 暫存」；下次打開、切到同一個測驗自動接續到下一題；送出成績後清掉。
 * 2026-11-10：每題先選答案（可改），按「送出成績」才對答案；答對馬上出現「下一題」，答錯要聽完解說語音才出現「下一題」（gate()）。
 * 2026-12-16（使用者要求全站和單字配對一樣）：做完第一輪只看成績、不記點、不送試算表（syncResult 先存起來）→ 訂正到全對 →
 *   成績頁「📤 送出成績」才送（頁面的 syncResult 會 Points.earn 第一次的分數、寫試算表）＋有訂正再補送 1 點；每次訂正不另送。
 *   做完到送出成績前不能離開、不能換分頁。上面 1、4 記點、送試算表的時間點以這段為準。
 * 頁面的 questions／history／current… 是各頁 <script> 的全域變數，這支在 points.js 後面載入、包住 renderResult／syncResult／switchMode／handleAnswer。 */
(function () {
  if (typeof renderResult !== 'function' || typeof switchMode !== 'function') return;
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function who() { var n = String(get('quizStudentName') || '').trim(); return (!n || /^訪客/.test(n)) ? '' : n.toUpperCase(); }
  function canSkip() { var n = who(); return n === 'TEST' || n === 'PARENT'; }
  function label() { return MODE_CONFIG[mode] ? MODE_CONFIG[mode].syncLabel : mode; }
  var css = document.createElement('style');
  css.textContent = '.fk-bar{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:0 0 16px;padding:10px 14px;border-radius:14px;background:#fff4dc;border:2px solid #e7c98a;font:600 14.5px/1.5 "Noto Sans TC","Microsoft JhengHei",sans-serif;color:#6b4a12;text-align:left}'
    + '.fk-bar b{color:#c0392b}.fk-bar.done{background:#e8f5ec;border-color:#9ccfab;color:#1f6b3a}.fk-bar.done b{color:#1f6b3a}'
    + '.fk-bar button{background:#c0392b;color:#fff;border:0;border-radius:999px;padding:9px 18px;font:800 15px "Noto Sans TC","Microsoft JhengHei",sans-serif;cursor:pointer}'
    + '.fk-bar button.exit{background:#fff;color:#5a4a2a;border:1.5px solid #c9b88f}'
    + '.fk-bar a{display:inline-block;padding:7px 14px;border-radius:999px;background:#2f6fb5;color:#fff !important;font-weight:800;text-decoration:none}'
    + '.fk-fixtag{display:inline-block;margin:0 0 10px;padding:4px 12px;border-radius:999px;background:#fff4dc;border:1.5px solid #e7c98a;color:#b5761a;font:800 13px "Noto Sans TC",sans-serif}'
    + '.fk-draftbar{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:0 0 10px;font:13px "Noto Sans TC","Microsoft JhengHei",sans-serif;color:#7a7259}'
    + '.fk-draftbar button{background:#fff;color:#2f4538;border:1.5px solid #b9c4b4;border-radius:10px;padding:5px 12px;font:700 13px "Noto Sans TC",sans-serif;cursor:pointer}';
  document.head.appendChild(css);

  // fx：目前這個測驗的訂正狀態 { mode, orig（全部題目）, idx（這一輪訂正的題目在 orig 的位置）, round, wrong（還錯的位置）, first（第一次的分數） }
  var fx = null, pending = false, skipped = false, ready = false;

  var origSync = syncResult;
  function quietPoints(fn) {   // 訂正時試算表照送，但不要再算一般點數
    var P = window.Points, saved = P && P.earn;
    if (P) P.earn = function () { return Promise.resolve(null); };
    try { return fn(); } finally { if (P) P.earn = saved; }
  }
  syncResult = function (modeLabel, score, total, details) {
    if (fx && fx.round > 0) return Promise.resolve();   // 訂正不另送試算表（和單字配對一樣）
    if (fx && !fx.sent) {   // 第一輪：先存起來，按「📤 送出成績」才送（才記點）
      fx.firstArgs = [modeLabel, score, total, (details || []).slice()];
      var st = document.getElementById('syncStatusEl'); if (st) st.textContent = '☁️ 全部答對後按上方「📤 送出成績」才會記點數、送到試算表';
      return Promise.resolve();
    }
    return origSync(modeLabel, score, total, details);
  };
  function send() {
    if (!fx || !ready || !fx.firstArgs) return;
    var a = fx.firstArgs, name = who(), lb = label(), r = fx.round;
    fx.sent = true; ready = false;
    origSync(a[0], a[1], a[2], a[3]);   // 頁面的 syncResult：Points.earn（第一次的分數）＋寫試算表
    if (r > 0) setTimeout(function () {
      if (name && name !== 'PARENT') quietPoints(function () { return origSync(lb + '【全部訂正完成】補送 1 點', 1, 1, [{ q: '錯題全部訂正完成（共訂正 ' + r + ' 次）', picked: '', correct: '', isCorrect: true }]); });
      if (window.Points && name) { try { Points.earn({ name: name, label: WEEK_LABEL + '・' + lb, mode: '訂正完成', kind: 'fix-bonus', correct: 1, total: 1 }); } catch (e) {} }
    }, 2500);
    var restart = document.getElementById('restartBtn'); if (restart) restart.style.display = '';
    drawBar();
  }

  var origResult = renderResult;
  renderResult = function () {
    var wrongNow = history.map(function (h, i) { return h.isCorrect ? -1 : i; }).filter(function (i) { return i >= 0; });
    if (!fx || fx.mode !== mode || fx.round === 0) {
      fx = { mode: mode, orig: questions, idx: questions.map(function (q, i) { return i; }), round: 0, first: correctCount + ' / ' + questions.length };
      clearDraft(mode);
      if (mode === 'vocab' && window.Cards) Cards.addWrong(wrongNow.map(function (i) { return vocabCard(questions[i]); }));   // 答錯的單字自動加入「錯題」字卡
    }
    fx.wrong = wrongNow.map(function (i) { return fx.idx[i]; });
    origResult();
    var restart = document.getElementById('restartBtn');
    pending = fx.wrong.length > 0 && !skipped;
    ready = !pending && !skipped && !fx.sent && !!fx.firstArgs;   // 全部對了，等「📤 送出成績」
    if ((pending || ready) && restart) restart.style.display = 'none';
    if (!pending && fx.round > 0) questions = fx.orig;   // 全部訂正完成：回到完整題目
    drawBar();
  };
  function drawBar() {
    var wrap = card.querySelector('.result-wrap'); if (!wrap || !fx) return;
    var bar = wrap.querySelector('.fk-bar');
    if (!bar) { bar = document.createElement('div'); bar.className = 'fk-bar'; wrap.insertBefore(bar, wrap.firstChild); }
    var exit = canSkip() ? '<button type="button" class="exit" data-fk-exit>🚪 立即離開</button>' : '';
    if (skipped) { bar.className = 'fk-bar done'; bar.innerHTML = '🚪 已解除訂正限制（測試／家長帳號），可以離開：<a href="' + backHref() + '">↩ 回上一層</a><a href="https://jenlin2002.github.io/">🏠 回主頁面</a>'; }
    else if (pending) { bar.className = 'fk-bar'; bar.innerHTML = '<button type="button" data-fk-fix>✏️ 訂正錯誤</button><span>還有 <b>' + fx.wrong.length + ' 題</b>錯誤。按「訂正錯誤」把錯的題目重新作答，<b>錯誤全部訂正完畢再另加補送 1 點</b>；訂正完才能離開這一頁。</span>' + exit; }
    else if (ready) { bar.className = 'fk-bar'; bar.innerHTML = '<button type="button" data-fk-send style="background:#2e7d4f">📤 送出成績</button><span>' + (fx.round > 0 ? '🎉 錯題全部訂正完成！' : '🎉 全對！') + '第一次的成績：<b>' + fx.first + '</b>。按「送出成績」才會記點數' + (fx.round > 0 ? '（再補送 1 點）' : '') + '；送出前不能離開這一頁。</span>' + exit; }
    else if (fx.sent) { bar.className = 'fk-bar done'; bar.innerHTML = '✅ 成績已送出：第一次 ' + fx.first + (fx.round > 0 ? '，錯題訂正 ' + fx.round + ' 次，補送 <b>1 點</b>' : '') + '。'; }
    else bar.remove();
  }
  function backHref() { return /\/course2\//.test(location.pathname) ? '../index.html' : 'course1.html'; }
  card.addEventListener('click', function (e) {
    if (e.target.closest('[data-fk-send]')) { send(); return; }
    if (e.target.closest('[data-fk-exit]')) { skipped = true; pending = false; ready = false; var r = document.getElementById('restartBtn'); if (r) r.style.display = ''; if (fx) questions = fx.orig; drawBar(); return; }
    if (!e.target.closest('[data-fk-fix]') || !fx || !fx.wrong.length) return;
    fx.round++; fx.idx = fx.wrong.slice();
    questions = fx.idx.map(function (i) { return fx.orig[i]; });
    current = 0; correctCount = 0; wrongCount = 0; history = [];
    renderTally(); renderQuestion(); tagFix();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  function tagFix() {
    if (!fx || fx.round === 0 || questions === fx.orig) return;
    if (card.querySelector('.result-wrap') || card.querySelector('.fk-fixtag')) return;
    var t = document.createElement('div'); t.className = 'fk-fixtag';
    t.textContent = '✏️ 第 ' + fx.round + ' 次訂正：共 ' + questions.length + ' 題（全部訂正完畢補送 1 點）';
    card.insertBefore(t, card.firstChild);
  }
  var origReset = resetQuiz;
  resetQuiz = function () {   // 「重新測驗一次」或換分頁：重新開始，訂正狀態清掉
    if (fx && questions !== fx.orig) questions = fx.orig;
    fx = null; pending = false; skipped = false; ready = false;
    origReset();
  };
  // ---- 我的字卡（2026-11-17）：單字題的單字旁加「☆ 存字卡」；答錯的單字自動加入「錯題」（/cards/cards.js）----
  function vocabCard(q) {
    return { en: q.word, zh: String(q.options[q.answer] || '').trim(), ex: q.example || '', exzh: q.exampleZh || '',
      src: '英文測驗｜' + (typeof WEEK_LABEL !== 'undefined' ? WEEK_LABEL : document.title), url: location.pathname };
  }
  function starVocab() {
    if (mode !== 'vocab' || !window.Cards || current >= questions.length) return;
    var b = document.getElementById('vocabWordBtn');
    if (b && !b.parentNode.querySelector('.ck-star')) b.parentNode.insertAdjacentHTML('beforeend', Cards.btn(vocabCard(questions[current]), true));
  }
  if (!window.Cards) { var cs = document.createElement('script'); cs.src = '/cards/cards.js?v=20261117a'; cs.onload = starVocab; document.head.appendChild(cs); }
  var origRQ = renderQuestion;
  renderQuestion = function () { origRQ(); tagFix(); gate(); starVocab(); };

  // ---- 先選、按「送出成績」才對答案（2026-11-10 使用者要求）----
  // 點選項只是選（可以改），按「送出成績」才判對錯；答對馬上出現「下一題」，答錯要聽完解說才出現「下一題」。
  var gcss = document.createElement('style');
  gcss.textContent = '.option-btn.fk-picked{border-color:#2f6fb5 !important;background:rgba(47,111,181,.10) !important;box-shadow:0 0 0 2px #2f6fb5 inset;font-weight:700}'
    + '.next-btn.fk-wait:not(.active){display:none}';
  document.head.appendChild(gcss);
  var fkSel = -1;
  function gate() {
    var nb = document.getElementById('nextBtn');
    if (!nb || !card.querySelector('.option-btn')) return;
    fkSel = -1;
    nb.dataset.fkStage = 'pick';
    nb.textContent = '送出成績';
    nb.classList.remove('active', 'fk-wait');
  }
  card.addEventListener('click', function (e) {
    var nb = document.getElementById('nextBtn');
    if (!nb || nb.dataset.fkStage !== 'pick') return;
    var ob = e.target.closest('.option-btn');
    if (ob) {
      e.stopImmediatePropagation(); e.stopPropagation();
      if (ob.disabled) return;
      card.querySelectorAll('.option-btn').forEach(function (b) { b.classList.remove('fk-picked'); });
      ob.classList.add('fk-picked');
      fkSel = parseInt(ob.dataset.i, 10);
      nb.classList.add('active');
      return;
    }
    if (e.target.closest('#nextBtn')) {
      e.stopImmediatePropagation(); e.stopPropagation();
      if (fkSel < 0) return;
      nb.dataset.fkStage = 'done';
      nb.classList.remove('active'); nb.classList.add('fk-wait');
      nb.textContent = current === questions.length - 1 ? '看成績' : '下一題';
      card.querySelectorAll('.option-btn').forEach(function (b) { b.classList.remove('fk-picked'); });
      handleAnswer(fkSel);
    }
  }, true);
  gate();   // 頁面載入時第一題已經畫好了

  // 還有錯題沒訂正完：不能換測驗分頁、不能離開這一頁
  var origSwitch = switchMode;
  switchMode = function (m) {
    if (pending || ready || (fx && fx.round > 0 && questions !== fx.orig && !skipped)) { alert(ready ? '「' + label() + '」還沒按「📤 送出成績」，送出後才能換別的測驗喔！' : '還有錯題沒訂正完，先把「' + label() + '」訂正完、再按「📤 送出成績」才能換別的測驗喔！'); return; }
    fx = null; ready = false; origSwitch(m); resume();
  };
  function blocking() { return pending || ready || (fx && fx.round > 0 && questions !== fx.orig && !skipped); }
  document.addEventListener('click', function (e) {
    if (!blocking()) return;
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || a.getAttribute('href').charAt(0) === '#' || a.closest('.fk-bar') || a.target === '_blank') return;
    e.preventDefault(); e.stopImmediatePropagation();
    alert(ready ? '還沒按「📤 送出成績」，送出後才能離開喔！' : '還有錯題，先按「✏️ 訂正錯誤」訂正完、再按「📤 送出成績」才能離開喔！');
  }, true);
  window.addEventListener('beforeunload', function (e) { if (blocking()) { e.preventDefault(); e.returnValue = ''; } });

  // ---- 暫存：每答一題自動存（第一次作答才存，訂正中不存）----
  function dkey() { return 'eqDraft:' + location.pathname + ':' + (who() || '-'); }
  function readD() { try { return JSON.parse(get(dkey()) || '{}') || {}; } catch (e) { return {}; } }
  function writeD(d) { try { if (Object.keys(d).length) localStorage.setItem(dkey(), JSON.stringify(d)); else localStorage.removeItem(dkey()); } catch (e) {} }
  function clearDraft(m) { var d = readD(); delete d[m]; writeD(d); note(''); }
  function saveDraft(manual) {
    if (mode === 'speaking' || (fx && fx.round > 0) || !history.length || history.length >= questions.length) { if (manual) note('還沒有可以暫存的作答'); return; }
    var d = readD(); d[mode] = { h: history, c: correctCount, w: wrongCount, t: Date.now() }; writeD(d);
    var t = new Date(); note((manual ? '✅ 已暫存' : '已自動暫存') + '（' + String(t.getHours()).padStart(2, '0') + ':' + String(t.getMinutes()).padStart(2, '0') + '，做到第 ' + history.length + ' 題），下次打開會從第 ' + (history.length + 1) + ' 題接著做');
  }
  var dbar = document.createElement('div'); dbar.className = 'fk-draftbar';
  dbar.innerHTML = '<button type="button">💾 暫存</button><span></span>';
  card.parentNode.insertBefore(dbar, card);
  dbar.querySelector('button').onclick = function () { saveDraft(true); };
  function note(t) { dbar.querySelector('span').textContent = t; }
  var origHA = handleAnswer;
  handleAnswer = function (i) { origHA(i); saveDraft(false); };
  function resume() {
    if (mode === 'speaking') { dbar.hidden = true; return; }
    dbar.hidden = false;
    var s = readD()[mode];
    if (!s || !s.h || !s.h.length || s.h.length >= questions.length) { note('每答一題會自動暫存，做到一半可以先離開，下次接著做。'); return; }
    history = s.h; correctCount = s.c; wrongCount = s.w; current = s.h.length;
    renderTally(); renderQuestion();
    note('📌 已接續上次暫存的作答，從第 ' + (current + 1) + ' 題接著做（前面答對 ' + correctCount + ' 題）');
  }
  setTimeout(resume, 0);
})();
