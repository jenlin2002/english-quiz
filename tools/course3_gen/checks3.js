  } else if(q.checkType === 'perfpass'){
    const isPP = w => IRREG.has(w) || (/ed$/.test(w) && w !== 'need');
    const re5 = /\b(?:have|has|had|haven't|hasn't|hadn't|\w+'ve|\w+'s)\s+(?:(?:already|just|never|not|recently|also|finally)\s+)*been\s+(?:(?:carefully|completely|already|recently|finally)\s+)?([a-z]+)/g;
    let m5, hit = false;
    while((m5 = re5.exec(lower))){ if(isPP(m5[1])) hit = true; }
    if(!hit){ ok = false; msg = '這一題要練習完成式被動（have／has／had been + 過去分詞），但沒有偵測到，可以再試著說像 "My bike has been stolen." 這樣的句子。'; }
    else { msg = '偵測到「have／has been + 過去分詞」的完成式被動，符合這題要練習的重點！'; }
  } else if(q.checkType === 'perfinf'){
    const m6 = lower.match(/\bto\s+have\s+(?:been\s+)?([a-z]+)/);
    if(!m6 || !(IRREG.has(m6[1]) || /ed$/.test(m6[1]))){ ok = false; msg = '這一題要練習完成式不定詞（to have + 過去分詞），但沒有偵測到，可以再試著說像 "He seems to have forgotten." 這樣的句子。'; }
    else { msg = '偵測到「to have + 過去分詞」的完成式不定詞，符合這題要練習的重點！它表示比主要動詞更早發生的事。'; }
  } else if(q.checkType === 'havingpp'){
    const m7 = lower.match(/\bhaving\s+(?:been\s+)?([a-z]+)/);
    if(!m7 || !(IRREG.has(m7[1]) || /ed$/.test(m7[1]))){ ok = false; msg = '這一題要練習 having + 過去分詞，但沒有偵測到，可以再試著說像 "Having finished my homework, I went out." 這樣的句子。'; }
    else { msg = '偵測到「having + 過去分詞」，符合這題要練習的重點！它表示「先做完」或「做過」的事。'; }
  } else if(q.checkType === 'invcond'){
    const okInv = /(?:^|[.?!,;]\s*|\b(?:and|but)\s+)(?:were|had|should)\s+(?:i|you|he|she|it|we|they|the\s+[a-z]+|anyone|someone|my\s+[a-z]+)\b/.test(lower) && /\b(?:would|could|might|will|can|please|call|let|ask|just)\b/.test(lower);
    if(!okInv){ ok = false; msg = '這一題要練習省略 if 的倒裝（Had I p.p.…／Should you…／Were I…），但沒有偵測到，可以再試著說像 "Had I known, I would have come." 或 "Should you need help, call me." 這樣的句子。'; }
    else { msg = '偵測到省略 if 的倒裝句（Were／Had／Should + 主詞），符合這題要練習的重點！'; }
  } else if(q.checkType === 'wereto'){
    if(!/\bwere\s+(?:[a-z]+\s+){0,3}?to\s+[a-z]+/.test(lower) || !/\b(?:would|could|might|'d)\b/.test(lower)){ ok = false; msg = '這一題要練習 were to（If I were to + 原形, I would…），但沒有完整偵測到，可以再試著說像 "If I were to win the lottery, I would travel." 這樣的句子。'; }
    else { msg = '偵測到「were to + 原形」和 would，符合這題要練習的重點！它表示很不可能、想像的未來。'; }
  } else if(q.checkType === 'butfor'){
    if(!/\b(?:but for|without|if it were not for|if it weren't for|were it not for|if it had not been for|if it hadn't been for|had it not been for)\b/.test(lower) || !/\b(?:would|could|might|'d)\b/.test(lower)){ ok = false; msg = '這一題要練習 But for／Without…, I would…（要不是…），但沒有完整偵測到，可以再試著說像 "But for your help, I would fail." 這樣的句子。'; }
    else { msg = '偵測到 but for／without 加 would，符合這題要練習的「要不是…」！'; }
