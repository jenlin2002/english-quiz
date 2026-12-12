// 看影片學英文（共用）：頁面提供 window.WATCH = { src, poster, lines:[[開始秒, 結束秒, 英文, 中文]…], words:[…], phrases:[…] }
//   播放器＋影片下方字幕（中英／英文／中文／不顯示）、速度、單段重複、上一段／下一段；
//   逐段學習（▶ 播這一段、遮中文／遮英文、🎤 跟讀檢查）；重點單字、片語（🔊 裝置語音、🎬 回到影片、☆ 存字卡）。
(function(){
  const W = window.WATCH;
  if(!W) return;
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const fmt = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
  const store = { get(k, d){ try{ const v = localStorage.getItem(k); return v == null ? d : v; }catch(e){ return d; } },
                  set(k, v){ try{ localStorage.setItem(k, v); }catch(e){} } };
  const L = W.lines;

  // ---- 稿子裡標出重點字（不分大小寫、整個字） ----
  const forms = [];
  W.words.forEach(w => w.forms.forEach(f => forms.push(f)));
  W.phrases.forEach(p => forms.push(p.form));
  forms.sort((a, b) => b.length - a.length);
  const reWords = forms.length ? new RegExp("(^|[^A-Za-z'])(" + forms.map(f => f.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ")(?![A-Za-z])", 'gi') : null;
  const mark = en => reWords ? esc(en).replace(reWords, (m, a, b) => a + '<mark>' + b + '</mark>') : esc(en);

  // ---- 播放器 ----
  // W.yt：嵌入 YouTube（IFrame API）；W.crop = [上, 下] 只露出原片的這一段（0～1，用來藏掉直式影片的黑邊和燒進去的字幕）
  //       「🖼️ 完整畫面」可以切換看原本的整個畫面。沒有 W.yt 時用本站的 W.src 影片檔。
  const YTV = !!W.yt;
  const frame = YTV
    ? '<div class="wv-frame wv-yt' + (W.crop ? '' : ' land') + '" id="wvFrame"><div class="wv-ytin" id="wvYtIn"><div id="wvYT"></div></div></div>' +
      '<div class="wv-src">影片來源：YouTube「' + esc(W.channel || '') + '」<a href="https://www.youtube.com/watch?v=' + esc(W.yt) + '" target="_blank" rel="noopener">' + esc(W.ytTitle || W.title) + '</a>' +
      (W.crop ? ' <button type="button" class="wv-full" id="wvFull">🖼️ 完整畫面</button>' : '') + '</div>'
    : '<div class="wv-frame"><video id="wvVideo" src="' + esc(W.src) + '" poster="' + esc(W.poster) + '" preload="metadata" playsinline controls controlsList="nodownload"></video></div>';
  $('wvPlayer').innerHTML =
    '<div class="wv-box">' + frame +
      '<div class="wv-sub" id="wvSub"><div class="en"></div><div class="zh"></div></div>' +
      '<div class="wv-bar">' +
        '<span class="wv-grp">字幕：<button type="button" data-sub="both">中英</button><button type="button" data-sub="en">英文</button><button type="button" data-sub="zh">中文</button><button type="button" data-sub="none">不顯示</button></span>' +
        '<span class="wv-grp">速度：<button type="button" data-rate="0.75">🐢 0.75</button><button type="button" data-rate="1">1 倍</button></span>' +
      '</div>' +
      '<div class="wv-bar">' +
        '<button type="button" class="btn" id="wvPrev">⏮ 上一段</button>' +
        '<button type="button" class="btn alt" id="wvPlay">▶ 播放</button>' +
        '<button type="button" class="btn" id="wvNext">下一段 ⏭</button>' +
        '<button type="button" class="btn" id="wvLoop" aria-pressed="false">🔁 單段重複</button>' +
        '<span class="wv-now" id="wvNow"></span>' +
      '</div>' +
    '</div>';
  // P：兩種播放器共用的介面
  let cur = -1, stopAt = null, loop = false, rate = 1;
  const P = { time: () => 0, seek(){}, play(){}, pause(){}, paused: () => true, setRate(){} };
  function onTick(t){
    if(loop && cur >= 0 && t >= L[cur][1] - 0.05){ P.seek(L[cur][0] + 0.01); return; }
    if(stopAt != null && t >= stopAt - 0.05){ P.pause(); stopAt = null; return; }
    const i = idxAt(t);
    if(i !== cur && !(loop && cur >= 0)) show(i);
  }
  const playState = on => { $('wvPlay').textContent = on ? '⏸ 暫停' : '▶ 播放'; };
  if(YTV){
    let yp = null, ready = false, queued = null, timer = 0, hintT = 0;
    const st = () => (yp && yp.getPlayerState) ? yp.getPlayerState() : -1;
    Object.assign(P, {
      time: () => (yp && yp.getCurrentTime) ? yp.getCurrentTime() : 0,
      seek: t => { if(ready) yp.seekTo(t, true); else queued = t; },
      play: () => {
        if(!ready){ queued = queued == null ? 0 : queued; P.wantPlay = true; return; }
        yp.playVideo();
        clearTimeout(hintT);
        hintT = setTimeout(() => { if(st() !== 1) $('wvNow').textContent = '⚠️ 沒有開始播放：先點一下影片畫面，再按一次 ▶'; }, 3500);
      },
      pause: () => { if(ready) yp.pauseVideo(); },
      paused: () => st() !== 1,
      setRate: r => { if(ready) yp.setPlaybackRate(r); }
    });
    window.onYouTubeIframeAPIReady = () => {
      yp = new YT.Player('wvYT', {
        videoId: W.yt,
        playerVars: { controls: W.crop ? 0 : 1, rel: 0, playsinline: 1, cc_load_policy: 0, iv_load_policy: 3, fs: 0 },
        events: {
          onReady: () => {
            ready = true; yp.setPlaybackRate(rate);
            if(queued != null){ yp.seekTo(queued, true); queued = null; }
            if(P.wantPlay){ P.wantPlay = false; P.play(); }
          },
          onStateChange: e => {
            const on = e.data === 1;
            playState(on);
            clearInterval(timer);
            if(on){ try{ yp.unloadModule('captions'); yp.unloadModule('cc'); }catch(_){}   // 關掉 YouTube 自己的字幕（本站有字幕）
              clearTimeout(hintT); if(cur >= 0) show(cur); timer = setInterval(() => onTick(P.time()), 100); }
            else if(e.data === 0) show(-1);
          }
        }
      });
    };
    const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; document.head.appendChild(s);
    if(W.crop){
      const fr = $('wvFrame'), inner = $('wvYtIn'), [a, b] = W.crop;
      // 原片 9:16；容器只露出 a～b 這一段的高度
      const ratio = 16 / 9 * (b - a);
      const setCrop = full => {
        fr.classList.toggle('full', full);
        fr.style.aspectRatio = full ? '9 / 16' : (1 / ratio).toFixed(4);
        inner.style.top = full ? '0' : (-a / (b - a) * 100).toFixed(2) + '%';
        $('wvFull').textContent = full ? '✂️ 只看畫面' : '🖼️ 完整畫面';
        $('wvFull').title = full ? '藏起原片的黑邊和字幕' : '看原片完整畫面（原片下方有英文字幕）';
      };
      $('wvFull').onclick = () => setCrop(!fr.classList.contains('full'));
      setCrop(false);
    }
  } else {
    const v = $('wvVideo');
    Object.assign(P, {
      time: () => v.currentTime, seek: t => { v.currentTime = t; },
      play: () => { const p = v.play(); if(p && p.catch) p.catch(() => {}); }, pause: () => v.pause(),
      paused: () => v.paused, setRate: r => { v.playbackRate = r; }
    });
    v.addEventListener('timeupdate', () => onTick(v.currentTime));
    v.addEventListener('seeking', () => { if(!loop) show(idxAt(v.currentTime)); });
    v.addEventListener('play', () => playState(true));
    v.addEventListener('pause', () => playState(false));
    v.addEventListener('loadedmetadata', () => P.setRate(rate));
  }

  const idxAt = t => { for(let i = 0; i < L.length; i++) if(t >= L[i][0] && t < L[i][1]) return i; return t >= L[L.length - 1][1] ? L.length - 1 : -1; };
  function show(i){
    cur = i;
    const sub = $('wvSub');
    sub.querySelector('.en').textContent = i < 0 ? '' : L[i][2];
    sub.querySelector('.zh').textContent = i < 0 ? '' : L[i][3];
    $('wvNow').textContent = i < 0 ? '' : '第 ' + (i + 1) + ' / ' + L.length + ' 段（' + fmt(L[i][0]) + '）';
    document.querySelectorAll('.wv-line').forEach((el, k) => el.classList.toggle('on', k === i));
    follow(i);
  }
  // 右邊字幕面板：目前這一段捲到面板上方約 1/4 的位置（只捲面板，不捲整頁）；自己手動捲的話先停 5 秒
  let holdUntil = 0;
  function follow(i){
    const box = $('wvLines'), el = box && box.querySelector('.wv-line[data-i="' + i + '"]');
    if(!el || Date.now() < holdUntil || box.scrollHeight <= box.clientHeight + 4) return;
    box.scrollTo({ top: Math.max(0, el.offsetTop - box.clientHeight * 0.22), behavior: 'smooth' });
  }
  function playLine(i, opts){
    if(i < 0 || i >= L.length) return;
    P.seek(L[i][0] + 0.01);
    stopAt = (opts && opts.only) ? L[i][1] : null;
    show(i);
    P.play();
  }
  window.WVplay = playLine;
  window.WVP = P;
  $('wvPlay').onclick = () => { if(P.paused()){ stopAt = null; if(cur < 0) show(idxAt(P.time())); P.play(); } else P.pause(); };
  $('wvPrev').onclick = () => playLine(Math.max(0, (cur < 0 ? idxAt(P.time()) : cur) - 1));
  $('wvNext').onclick = () => playLine(Math.min(L.length - 1, (cur < 0 ? idxAt(P.time()) : cur) + 1));
  $('wvLoop').onclick = () => {
    loop = !loop;
    $('wvLoop').setAttribute('aria-pressed', loop); $('wvLoop').classList.toggle('alt', loop);
    if(loop && cur < 0) show(Math.max(0, idxAt(P.time())));
  };
  // 字幕模式、速度（字幕模式記在這台裝置）
  function setSub(m){ $('wvSub').dataset.mode = m; document.querySelectorAll('[data-sub]').forEach(b => b.classList.toggle('on', b.dataset.sub === m)); store.set('wvSub', m); }
  function setRate(r){ rate = r; P.setRate(r); document.querySelectorAll('[data-rate]').forEach(b => b.classList.toggle('on', +b.dataset.rate === r)); }
  document.querySelectorAll('[data-sub]').forEach(b => b.onclick = () => setSub(b.dataset.sub));
  document.querySelectorAll('[data-rate]').forEach(b => b.onclick = () => setRate(+b.dataset.rate));
  setSub(store.get('wvSub', 'both')); setRate(1);

  // ---- 逐段學習 ----
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  $('wvLines').innerHTML =
    '<div class="wv-hide"><button type="button" data-hide="zh">🙈 遮中文</button><button type="button" data-hide="en">🙈 遮英文</button>' +
    '<span class="wv-desc">遮住的字點一下可以偷看。</span></div>' +
    L.map((l, i) =>
      '<div class="wv-line" data-i="' + i + '">' +
        '<div class="wv-lh"><button type="button" class="wv-pl" data-i="' + i + '" title="播放這一段">▶ ' + fmt(l[0]) + '</button>' +
        (SR ? '<button type="button" class="wv-mic" data-i="' + i + '" title="跟讀：唸這一段，看看唸對多少">🎤 跟讀</button>' : '') + '</div>' +
        '<div class="en">' + mark(l[2]) + '</div><div class="zh">' + esc(l[3]) + '</div><div class="wv-res"></div>' +
      '</div>').join('');
  const box = $('wvLines');
  function setHide(k, on){ box.classList.toggle('hide-' + k, on); box.querySelector('[data-hide="' + k + '"]').classList.toggle('on', on); store.set('wvHide' + k, on ? '1' : ''); }
  box.querySelectorAll('[data-hide]').forEach(b => b.onclick = () => setHide(b.dataset.hide, !box.classList.contains('hide-' + b.dataset.hide)));
  setHide('zh', !!store.get('wvHidezh', '')); setHide('en', !!store.get('wvHideen', ''));
  box.addEventListener('click', e => {
    const pl = e.target.closest('.wv-pl'); if(pl){ playLine(+pl.dataset.i, { only: !loop }); return; }
    const mic = e.target.closest('.wv-mic'); if(mic){ listen(+mic.dataset.i, mic); return; }
    // 遮住的字：點一下偷看；其他地方：從這一句開始播（接著往下播）
    const t = e.target.closest('.en, .zh');
    if(t && box.classList.contains(t.classList.contains('en') ? 'hide-en' : 'hide-zh') && !t.classList.contains('peek')){ t.classList.add('peek'); return; }
    if(e.target.closest('.wv-res, button')) return;
    const ln = e.target.closest('.wv-line'); if(ln){ holdUntil = 0; playLine(+ln.dataset.i); }
  });
  ['wheel', 'touchmove'].forEach(ev => box.addEventListener(ev, () => { holdUntil = Date.now() + 5000; }, { passive: true }));
  // 右邊面板的高度跟左邊影片區一樣（寬螢幕左右並排時）；窄螢幕上下排，面板固定高度
  const right = $('wvRight'), left = $('wvPlayer');
  if(right && left){
    const fit = () => { right.style.height = innerWidth > 900 ? Math.max(420, left.offsetHeight) + 'px' : ''; };
    fit(); addEventListener('resize', fit);
    if(window.ResizeObserver) new ResizeObserver(fit).observe(left);
  }

  // 🎤 跟讀：用瀏覽器語音辨識，比對唸對的字
  const words = s => s.toLowerCase().replace(/[’']/g, "'").replace(/[^a-z' ]+/g, ' ').split(/\s+/).filter(Boolean);
  let rec = null;
  function listen(i, btn){
    if(rec){ try{ rec.abort(); }catch(e){} rec = null; document.querySelectorAll('.wv-mic.rec').forEach(b => { b.classList.remove('rec'); b.textContent = '🎤 跟讀'; }); return; }
    P.pause();
    const res = btn.closest('.wv-line').querySelector('.wv-res');
    rec = new SR(); rec.lang = 'en-US'; rec.interimResults = false; rec.maxAlternatives = 1; rec.continuous = true;
    let heard = '';
    btn.classList.add('rec'); btn.textContent = '⏹ 唸完按這裡';
    res.innerHTML = '<span class="wv-desc">請大聲唸這一段……</span>';
    rec.onresult = e => { heard = [...e.results].map(r => r[0].transcript).join(' '); };
    rec.onerror = e => { res.innerHTML = '<span class="wv-desc">' + (e.error === 'not-allowed' ? '麥克風沒有開放權限。' : '沒有聽清楚，再試一次。') + '</span>'; };
    rec.onend = () => {
      btn.classList.remove('rec'); btn.textContent = '🎤 跟讀'; rec = null;
      if(!heard) return;
      const said = new Set(words(heard)), target = L[i][2].split(/\s+/);
      let ok = 0;
      const out = target.map(tok => { const w = words(tok)[0]; if(!w) return esc(tok); const hit = said.has(w); if(hit) ok++; return hit ? esc(tok) : '<span class="miss">' + esc(tok) + '</span>'; });
      const total = target.filter(t => words(t)[0]).length, pct = Math.round(ok * 100 / total);
      res.innerHTML = '<div class="wv-score ' + (pct >= 80 ? 'good' : pct >= 50 ? 'mid' : 'low') + '">' + (pct >= 80 ? '👍 ' : '💪 ') + '唸對 ' + pct + '％</div>' +
        '<div class="wv-check">' + out.join(' ') + '</div><div class="wv-desc">紅色的字沒聽到，按 ▶ 再聽一次。</div>';
    };
    try{ rec.start(); }catch(e){ rec = null; }
  }

  // ---- 單字、片語 ----
  const say = t => { try{ const u = new SpeechSynthesisUtterance(t); u.lang = 'en-US'; u.rate = 0.9; speechSynthesis.cancel(); speechSynthesis.speak(u); }catch(e){} };
  const lineOf = forms => { for(let i = 0; i < L.length; i++) if(forms.some(f => new RegExp("(^|[^A-Za-z'])" + f.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + "(?![A-Za-z])", 'i').test(L[i][2]))) return i; return -1; };
  $('wvWords').innerHTML = '<ol class="wv-words">' + W.words.map(w => {
    const i = lineOf(w.forms);
    return '<li class="wv-item" data-en="' + esc(w.w) + '" data-pos="' + esc(w.pos) + '" data-zh="' + esc(w.zh) + '" data-ex="' + esc(w.ex) + '" data-exzh="' + esc(w.exzh) + '">' +
      '<div class="wv-head"><button type="button" class="wv-say" data-say="' + esc(w.w) + '">🔊</button> <b>' + esc(w.w) + '</b> <span class="wv-pos">' + esc(w.pos) + '</span> <span class="wv-zh">' + esc(w.zh) + '</span>' +
      (i >= 0 ? ' <button type="button" class="wv-go" data-i="' + i + '" title="回到影片聽原句">🎬 ' + fmt(L[i][0]) + '</button>' : '') + '</div>' +
      '<div class="wv-ex"><button type="button" class="wv-say" data-say="' + esc(w.ex) + '">🔊</button> ' + esc(w.ex) + ' <span class="zh">' + esc(w.exzh) + '</span></div></li>';
  }).join('') + '</ol>';
  $('wvPhrases').innerHTML = '<ol class="wv-words">' + W.phrases.map(p =>
    '<li class="wv-item" data-en="' + esc(p.p) + '" data-pos="phr." data-zh="' + esc(p.zh) + '" data-ex="' + esc(p.ex[0][0]) + '" data-exzh="' + esc(p.ex[0][1]) + '">' +
      '<div class="wv-head"><button type="button" class="wv-say" data-say="' + esc(p.p.replace(/\(.*?\)|\.\.\./g, ' ')) + '">🔊</button> <b>' + esc(p.p) + '</b> <span class="wv-zh">' + esc(p.zh) + '</span></div>' +
      '<div class="wv-quote"><button type="button" class="wv-go" data-i="' + p.i + '" title="回到影片聽原句">🎬 ' + fmt(L[p.i][0]) + '</button> ' + mark(L[p.i][2]) + '</div>' +
      '<div class="wv-note">💡 ' + esc(p.note) + '</div>' +
      p.ex.map(e => '<div class="wv-ex"><button type="button" class="wv-say" data-say="' + esc(e[0]) + '">🔊</button> ' + esc(e[0]) + ' <span class="zh">' + esc(e[1]) + '</span></div>').join('') +
    '</li>').join('') + '</ol>';

  // 全頁：🔊 唸、🎬／測驗詳解的「回到影片」
  document.addEventListener('click', e => {
    const s = e.target.closest('.wv-say'); if(s){ say(s.dataset.say); return; }
    const g = e.target.closest('.wv-go, .wv-jump'); if(g){ e.preventDefault(); playLine(+g.dataset.i, { only: true }); }
  });

  // ☆ 存字卡（要登入；points.js 載入後才有 Cards）
  function addStars(){
    if(!window.Cards) return;
    document.querySelectorAll('.wv-item').forEach(li => {
      if(li.querySelector('.ck-star')) return;
      const d = li.dataset;
      li.querySelector('.wv-head').insertAdjacentHTML('beforeend', ' ' + Cards.btn({ en: d.en, zh: d.zh, pos: d.pos, ex: d.ex, exzh: d.exzh,
        src: '看影片學英文｜' + W.title, url: location.pathname }));
    });
  }
  window.addEventListener('load', () => {
    if(window.Cards) return addStars();
    if(!window.Points) return;
    const s = document.createElement('script'); s.src = '/cards/cards.js?v=20261117a'; s.onload = addStars; document.head.appendChild(s);
  });
})();
