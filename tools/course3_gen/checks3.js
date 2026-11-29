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
  } else if(q.checkType === 'absolute'){
    const BE = new Set(['am','is','are','was','were','be','been','\'s','\'re','keep','keeps','kept','start','started','stop','stopped','enjoy','enjoys','like','likes','love','loves','go','goes','went','finish','finished']);
    const NOTING = new Set(['morning','evening','thing','something','nothing','anything','everything','king','ring','spring','building','ceiling','wedding','during','sing','bring','swing','string','wing','pudding','ping','sibling','darling']);
    let hitA = /\b(?:there|it)\s+being\b/.test(lower);
    const reA = /\b(the|my|his|her|our|their|its|all|this|that|these|those|everyone|everybody|everything)\s+((?:[a-z']+\s+){0,2}?)(having\s+(?:been\s+)?[a-z]+|being\s+[a-z]+|[a-z]+ing)\b/g;
    let mA;
    while(!hitA && (mA = reA.exec(lower))){
      const before = lower.slice(Math.max(0, mA.index - 5), mA.index);
      const mid = mA[2].trim().split(/\s+/).filter(Boolean);
      const v = mA[3].split(/\s+/)[0];
      if(/with\s$/.test(before) || mid.some(w => BE.has(w)) || NOTING.has(v)) continue;
      if(/\b(?:i|we|he|she|they|you|it|my|our|his|her|their|the)\s+[a-z]+/.test(lower.slice(mA.index + mA[0].length))) hitA = true;
    }
    if(!hitA){
      const reB = /\b(?:the|my|his|her|our|their|its|all)\s+(?:[a-z]+\s+){0,2}?(?:done|finished|over|completed|gone|eaten|cleaned|fixed|written|used up|considered)\s*,?\s*(?:i|we|he|she|they|you|my|our|his|her|their|the)\b/;
      hitA = reB.test(lower);
    }
    if(!hitA){ ok = false; msg = '這一題要練習獨立分詞構句（保留自己的主詞：It being…／There being…／My homework finished…／The rain having stopped…），但沒有偵測到，可以再試著說像 "It being Sunday, we went to the park." 這樣的句子。'; }
    else { msg = '偵測到保留主詞的獨立分詞構句，符合這題要練習的重點！'; }
  } else if(q.checkType === 'ptcidiom'){
    if(!/\b(?:generally|frankly|strictly|honestly|roughly|broadly)\s+speaking\b|\bjudging\s+(?:from|by)\b|\bweather\s+permitting\b|\bconsidering\b|\bspeaking\s+of\b|\ball\s+things\s+considered\b|\btalking\s+of\b|\bcompared\s+(?:with|to)\b/.test(lower)){ ok = false; msg = '這一題要練習慣用的獨立分詞（Generally speaking／Judging from／Considering／Weather permitting），但沒有偵測到，可以再試著說像 "Generally speaking, my school is very friendly." 這樣的句子。'; }
    else { msg = '偵測到慣用的獨立分詞（generally speaking、judging from…），符合這題要練習的重點！'; }
  } else if(q.checkType === 'withac'){
    const STATE = new Set(['on','off','open','full','empty','closed','shut','up','down','out','wet','dry','asleep','awake','alone','ready','over','crossed','folded','raised','tied','untied','broken']);
    const PART = new Set(['hand','hands','mouth','pocket','pockets','arms','lap','hair']);
    const NOTING2 = new Set(['morning','evening','thing','something','nothing','anything','everything','king','ring','spring','building','ceiling','wedding','during','sibling','pudding']);
    const words = lower.replace(/[^a-z' ]/g, ' ').split(/\s+/).filter(Boolean);
    let hitW = false;
    for(let i = 0; i < words.length && !hitW; i++){
      if(words[i] !== 'with') continue;
      const nx = words.slice(i + 1, i + 7);
      for(let j = 1; j < nx.length; j++){   // j = 0 是受詞本身，補語要在受詞後面
        const w = nx[j];
        if(STATE.has(w) || (IRREG.has(w) && w !== 'had') || (/ing$/.test(w) && !NOTING2.has(w)) || (/ed$/.test(w) && w !== 'need')){ hitW = true; break; }
        if((w === 'in' || w === 'on') && nx.slice(j + 1, j + 3).some(x => PART.has(x))){ hitW = true; break; }
        if(w === 'to' && j + 1 < nx.length){ hitW = true; break; }
      }
    }
    if(!hitW){ ok = false; msg = '這一題要練習 with 附帶狀況（with + 受詞 + V-ing／p.p.／on／off…），但沒有偵測到，可以再試著說像 "He fell asleep with the TV on." 或 "She sat with her eyes closed." 這樣的句子。'; }
    else { msg = '偵測到「with + 受詞 + 分詞／形容詞／副詞」的附帶狀況，符合這題要練習的重點！'; }
  } else if(q.checkType === 'itsubj'){
    const okIt = /\bit\s+(?:is|was|isn't|wasn't|will be|would be|can be|seems|seemed|feels|felt|looks|looked)\s+(?:(?:very|really|so|quite|too|not|always|sometimes|a bit|a little|pretty|kind of)\s+)*[a-z]+\s+(?:for|of)\s+[a-z]+\s+to\s+[a-z]+/.test(lower)
      || /\bit\s*(?:'s|\s+is|\s+was)\s+(?:(?:very|really|so|quite|too|not)\s+)*[a-z]+\s+to\s+[a-z]+/.test(lower)
      || /\bit\s+(?:takes|took|will take|would take|usually takes|always takes|often takes|costs|cost|will cost)\s+(?:me|him|her|us|them|you|my\s+[a-z]+|[a-z]+)?\s*(?:about\s+|around\s+|almost\s+|more than\s+|only\s+|at least\s+)?(?:[a-z0-9]+\s+){1,3}to\s+[a-z]+/.test(lower)
      || /\bit\s*(?:'s|\s+is|\s+was|\s+seems|\s+seemed)\s+(?:(?:very|really|so|quite|not)\s+)*(?:[a-z]+|a\s+[a-z]+)\s+that\s+[a-z]+/.test(lower);
    if(!okIt){ ok = false; msg = '這一題要練習虛主詞 it（It is＋形容詞＋for／of 人＋to V，或 It takes me＋時間＋to V），但沒有偵測到，可以再試著說像 "It is hard for me to wake up early." 或 "It takes me twenty minutes to walk to school." 這樣的句子。'; }
    else { msg = '偵測到虛主詞 it 的句型，符合這題要練習的重點！真正的主詞放在後面的 to V 或 that 子句。'; }
  } else if(q.checkType === 'itobj'){
    if(!/\b(?:find|finds|found|make|makes|made|think|thinks|thought|consider|considers|considered|feel|feels|felt|believe|believes|believed|keep|keeps)\s+it\s+(?:(?:very|really|so|quite|too|a bit|a little|more|less|much|pretty)\s+)*(?:[a-z]+(?:er)?|a\s+[a-z]+(?:\s+[a-z]+)?)\s+(?:for\s+[a-z]+\s+)?(?:to\s+[a-z]+|that\s+[a-z]+)/.test(lower)){ ok = false; msg = '這一題要練習虛受詞 it（find／make／think＋it＋形容詞＋to V），但沒有偵測到，可以再試著說像 "I find it interesting to learn English." 這樣的句子。記得 it 不能省略。'; }
    else { msg = '偵測到「find／make／think＋it＋形容詞＋to V」的虛受詞，符合這題要練習的重點！'; }
  } else if(q.checkType === 'quantof'){
    if(!/\b(?:some|many|most|all|none|both|half|one|two|three|four|five|each|several|few|a few|neither|either|any|much)\s+of\s+(?:whom|which|whose)\b/.test(lower)){ ok = false; msg = '這一題要練習「數量詞＋of whom／which」（…, most of whom…），但沒有偵測到，可以再試著說像 "I have three cousins, two of whom live in Taipei." 這樣的句子。'; }
    else if(/\bof\s+them\s+(?:is|are|was|were|like|likes|live|lives)\b/.test(lower) && !/\band\s+(?:some|many|most|all|none|both|two|three)\s+of\s+them\b/.test(lower)){ ok = false; msg = '偵測到 of them：兩個子句只用逗號連接時，要改成 of whom（人）或 of which（事物）。'; }
    else { msg = '偵測到「數量詞＋of whom／which」，符合這題要練習的重點！'; }
  } else if(q.checkType === 'quasias'){
    if(!/\bas\s+is\s+(?:often|usually|always)\s+the\s+case\b|\bas\s+(?:i|we|you|they|he|she|everyone)\s+(?:expected|thought|said|know|knew|can see|could see|guessed|predicted)\b|\bas\s+is\s+(?:known|said|expected|shown|mentioned)\b|\bsuch\s+(?:a\s+|an\s+)?(?:[a-z]+\s+){0,2}?[a-z]+\s+as\b|\bthe\s+same\s+(?:[a-z]+\s+){0,2}?as\b|\b(?:more|less|fewer)\s+(?:[a-z]+\s+){0,3}?than\s+(?:i|we|you|they|he|she|anyone|is|was|are|were|can|could|necessary|needed)\b/.test(lower)){ ok = false; msg = '這一題要練習準關代 as／than（As is often the case with…、such…as、the same…as、more…than I could…），但沒有偵測到，可以再試著說像 "As is often the case with students, I feel sleepy after lunch." 這樣的句子。'; }
    else { msg = '偵測到準關代 as／than 的句型，符合這題要練習的重點！'; }
  } else if(q.checkType === 'concinv'){
    const okC = /(?:^|[.!?,;]\s*)(?!it\b|that\b|this\b|so\b|just\b|such\b|soon\b|long\b|far\b|well\b|same\b|even\b)[a-z]+\s+(?:as|though)\s+(?:i|you|he|she|it|we|they|my\s+[a-z]+|the\s+[a-z]+)\s+(?:am|is|are|was|were|tried|try|tries|may|might|seem|seems|seemed|like|liked|felt|feel)\b/.test(lower)
      || /\b(?:however|no matter how)\s+(?:[a-z]+)\s+(?:i|you|he|she|it|we|they|my\s+[a-z]+|the\s+[a-z]+)\s+[a-z]+/.test(lower)
      || /\b(?:whatever|wherever|whoever|whenever|no matter what|no matter where|no matter who|no matter when)\s+[a-z]+/.test(lower);
    if(!okC){ ok = false; msg = '這一題要練習讓步倒裝（Tired as I was…）或 However＋形容詞＋主詞＋動詞、whatever…，但沒有偵測到，可以再試著說像 "Tired as I was, I finished my homework." 或 "However busy I am, I call my grandma." 這樣的句子。'; }
    else if(/\bhowever\s+(?:i|you|he|she|it|we|they)\s+(?:am|is|are|was|were)\s+[a-z]+/.test(lower)){ ok = false; msg = 'however 後面要先接形容詞或副詞，再接主詞和動詞：However busy I am（不是 However I am busy）。'; }
    else { msg = '偵測到讓步倒裝或 however／whatever 的讓步說法，符合這題要練習的重點！'; }
  } else if(q.checkType === 'ellipsis'){
    if(!/\b(?:when|while|though|although|if|unless|once|until|whenever)\s+(?:young|little|small|a child|a kid|possible|necessary|needed|tired|sick|alone|in doubt|in trouble|at school|at home|[a-z]+ing|[a-z]+ed|told|asked|given|taken|done)\b/.test(lower)){ ok = false; msg = '這一題要練習省略（When young…、While walking…、If possible…），但沒有偵測到，可以再試著說像 "When young, I liked to draw." 這樣的句子。'; }
    else { msg = '偵測到省略主詞和 be 動詞的說法，符合這題要練習的重點！記得只有主詞相同時才能省略。'; }
  } else if(q.checkType === 'subst'){
    if(!/\bi\s+(?:think|hope|guess|suppose|believe|expect)\s+(?:so|not)\b|\bi'?m\s+afraid\s+(?:so|not)\b|\bi\s+am\s+afraid\s+(?:so|not)\b|\bi\s+don'?t\s+(?:think|believe|suppose|expect)\s+so\b|\b(?:that|those)\s+(?:of|in|on|at|from)\s+[a-z]+|\b(?:the|a|an|this|that|my|your|his|her|[a-z]+er)\s+(?:[a-z]+\s+)?ones?\b|\bdo(?:es|ne)?\s+so\b|\bdid\s+so\b/.test(lower)){ ok = false; msg = '這一題要練習替代（I hope so／I don\'t think so、one／ones、that of／those in），但沒有偵測到，可以再試著說像 "I hope so." 或 "The weather here is warmer than that in Taipei." 這樣的句子。'; }
    else { msg = '偵測到替代的說法（so／not、one、that／those），符合這題要練習的重點！'; }
  } else if(q.checkType === 'linker2'){
    if(!/\b(?:on the other hand|in addition|as a result|for example|for instance|in contrast|in other words|instead|nevertheless|consequently|moreover|furthermore|however|therefore|besides|meanwhile|in short|in conclusion|for this reason|on the contrary)\b/.test(lower)){ ok = false; msg = '這一題要練習轉折語（On the other hand、As a result、In addition…），但沒有偵測到，可以再試著說像 "Phones are useful. On the other hand, they waste time." 這樣的句子。'; }
    else if(/\bas a result of\s*[,.]|\binstead of\s*[,.]/.test(lower)){ ok = false; msg = 'as a result of、instead of 後面要接名詞；單獨放句首當轉折語時說 As a result,／Instead,。'; }
    else { msg = '偵測到轉折語，符合這題要練習的重點！寫的時候，轉折語前面用句號或分號，後面加逗號。'; }
  } else if(q.checkType === 'refer'){
    if(!/\bthe former\b|\bthe latter\b|\b(?:this|that|these|those|such)\s+(?:a\s+)?(?:[a-z]+\s+)?(?:problem|problems|situation|idea|ideas|change|changes|decision|trend|habit|habits|behavior|behaviour|question|issue|issues|plan|rule|rules|fact|reason|reasons|choice|choices|option|options|solution)\b/.test(lower)){ ok = false; msg = '這一題要練習指稱（the former／the latter，或 This problem、This situation 這類摘要名詞），但沒有偵測到，可以再試著說像 "The former loves music; the latter loves sports." 這樣的句子。'; }
    else { msg = '偵測到指稱（前者／後者或摘要名詞），符合這題要練習的重點！'; }
  } else if(q.checkType === 'needhave'){
    const okNH = (() => { if(/\b(?:didn't|did not)\s+(?:need|have)\s+to\s+[a-z]+/.test(lower)) return true; const re = /\b(?:needn't|need not)\s+have\s+([a-z]+)/g; let m; while((m = re.exec(lower))){ if(m[1] === 'been' || IRREG.has(m[1]) || /ed$/.test(m[1])) return true; } return false; })();
    if(!okNH){ ok = false; msg = '這一題要練習 needn\'t have＋過去分詞（做了但其實不必）或 didn\'t need to，但沒有偵測到，可以再試著說像 "I needn\'t have brought my jacket." 這樣的句子。'; }
    else { msg = '偵測到 needn\'t have p.p.／didn\'t need to，符合這題要練習的重點！needn\'t have p.p. 表示「做了，但其實不必」。'; }
  } else if(q.checkType === 'polite'){
    if(!/\bi\s+(?:was|am)\s+wondering\s+(?:if|whether)\b|\bwould\s+you\s+mind\s+[a-z]+ing\b|\b(?:could|would)\s+you\s+(?:please\s+)?[a-z]+|\bwould\s+it\s+be\s+(?:possible|okay|ok|all right)\b|\bdo\s+you\s+mind\s+if\b/.test(lower)){ ok = false; msg = '這一題要練習委婉的請求（I was wondering if you could…、Would you mind V-ing…、Could you…），但沒有偵測到，可以再試著說像 "I was wondering if you could help me." 這樣的句子。'; }
    else if(/\bwould\s+you\s+mind\s+to\b/.test(lower)){ ok = false; msg = 'Would you mind 後面要接 V-ing：Would you mind helping me?'; }
    else { msg = '偵測到委婉的請求說法，符合這題要練習的重點！對老師、長輩、陌生人都很適合。'; }
  } else if(q.checkType === 'hedge'){
    if(!/\b(?:tend|tends|tended)\s+to\b|\b(?:seem|seems|seemed|appear|appears|appeared)\s+to\b|\b(?:it\s+)?(?:seems|appears)\s+that\b|\b(?:probably|perhaps|maybe|possibly|likely|unlikely|usually|often)\b|\b(?:may|might|could)\s+(?:not\s+)?[a-z]+/.test(lower)){ ok = false; msg = '這一題要練習保留語氣（tend to、seem to、probably、may…），但沒有偵測到，可以再試著說像 "Teenagers tend to stay up late." 這樣的句子。'; }
    else { msg = '偵測到保留語氣（tend to、seem、probably、may…），符合這題要練習的重點！這樣說比較不會把話說死。'; }
