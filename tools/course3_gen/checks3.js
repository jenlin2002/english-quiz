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
