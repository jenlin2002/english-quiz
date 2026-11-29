const GRAMMAR_QUESTIONS = [
  { text:"The lights are on and I can hear music. Someone <span class='blank'>______</span> be at home.", options:["must","can't","mustn't","needn't"], answer:0, note:"【推測現在】有證據、很確定：must＋原形。" },
  { text:"That <span class='blank'>______</span> be Mr. Lee. He moved to Canada last year.", options:["can't","mustn't","must","should"], answer:0, note:"【推測否定】不可能是他：can't；mustn't 是「禁止」。" },
  { text:"Take an umbrella. It <span class='blank'>______</span> rain later, but I'm not sure.", options:["might","must","can't","has to"], answer:0, note:"【可能性】不確定：might。" },
  { text:"The ground is all wet. It <span class='blank'>______</span> last night.", options:["must have rained","must rain","should rain","can't have rained"], answer:0, note:"【推測過去】地上濕了 → 昨晚一定下過雨：must have p.p.。" },
  { text:"Amy isn't answering her phone. She <span class='blank'>______</span> it at home.", options:["might have left","might leave","must leave","should leave"], answer:0, note:"【推測過去】她可能把手機忘在家了：might have p.p.。" },
  { text:"He <span class='blank'>______</span> the whole book in one hour. It has 500 pages!", options:["can't have read","must have read","should have read","needn't read"], answer:0, note:"【推測過去否定】不可能一小時讀完：can't have p.p.。" },
  { text:"I failed the test. I <span class='blank'>______</span> harder.", options:["should have studied","should study","must have studied","needn't have studied"], answer:0, note:"【過去的遺憾】當時應該更用功（但沒有）：should have p.p.。" },
  { text:"We lost by one point. We <span class='blank'>______</span> if Ben hadn't been sick.", options:["could have won","could win","must have won","can't have won"], answer:0, note:"【本來可以】could have p.p.＝本來可以（但沒做到）。" },
  { text:"I <span class='blank'>______</span> so much food. Only three friends came to the party.", options:["needn't have cooked","didn't need cook","mustn't have cooked","can't cook"], answer:0, note:"【多此一舉】煮了但其實不必：needn't have p.p.。" },
  { text:"The test was canceled, so we <span class='blank'>______</span> study for it.", options:["didn't need to","needn't have","mustn't","can't have"], answer:0, note:"【不必，所以沒做】didn't need to＋原形。" },
  { text:"You <span class='blank'>______</span> use your phone during the exam. It's against the rules.", options:["mustn't","don't have to","needn't","might not"], answer:0, note:"【禁止】違反規定：mustn't。" },
  { text:"Tomorrow is a holiday, so you <span class='blank'>______</span> wear your uniform.", options:["don't have to","mustn't","can't","had better not"], answer:0, note:"【不必】放假不用穿制服：don't have to。" },
  { text:"In our school, all students <span class='blank'>______</span> wear name tags. It's a rule.", options:["have to","had better","would rather","might"], answer:0, note:"【外在規定】學校規定：have to。" },
  { text:"You <span class='blank'>______</span> take your medicine, or your cough will get worse.", options:["had better","would rather","don't have to","might"], answer:0, note:"【警告】不這樣做會有後果：had better＋原形。" },
  { text:"You'd better <span class='blank'>______</span> late again, or the teacher will be angry.", options:["not be","not to be","don't be","be not"], answer:0, note:"【had better 否定】had better not＋原形。" },
  { text:"Would you mind <span class='blank'>______</span> the music down? I'm trying to study.", options:["turning","to turn","turn","turned"], answer:0, note:"【委婉請求】Would you mind＋V-ing。" },
  { text:"I was wondering if you <span class='blank'>______</span> lend me your notes.", options:["could","can","will","must"], answer:0, note:"【委婉請求】I was wondering if you could…（非常客氣）。" },
  { text:"Young children <span class='blank'>______</span> to copy what their parents do.", options:["tend","tends","are tend","tending"], answer:0, note:"【保留語氣】tend to V＝往往；主詞複數用 tend。" },
  { text:"The study suggests that drinking tea <span class='blank'>______</span> help people relax.", options:["may","must","has to","had better"], answer:0, note:"【保留語氣】研究結果不說死：may。" },
  { text:"Which sentence sounds the MOST polite?", options:["I was wondering if you could help me move this box.","Help me move this box.","You must help me move this box.","Can you help me move this box or not?"], answer:0, note:"【委婉程度】I was wondering if you could… 最客氣。" }
];

const READING_PASSAGE = {
  title:"Should Schools Ban Phones?",
  html:`Last year, our school banned phones during class. At first, many students were angry. "We should have been asked first," one student wrote on the school website. Honestly, I felt the same way.<br><br>
But after a few months, something surprising happened. Students seemed to pay more attention in class, and test scores went up slightly. Teachers tend to agree that the classroom has become calmer. Of course, the ban may not be the only reason. The school also changed its schedule, which might have helped too.<br><br>
Still, the rule is not perfect. Students who need to contact their parents in an emergency have to go to the office, and that can take time. The school could have found a better solution, such as allowing phones during breaks. Overall, I believe the ban has done more good than harm, but it should be improved.`
};

const READING_QUESTIONS = [
  { type:"閱讀理解", text:"What is the passage mainly about?", options:["The results of a school's phone ban and the writer's opinion","How to use phones in class","Why students hate their teachers","How to improve test scores quickly"], answer:0, note:"【主旨題】說手機禁令的結果和作者的看法。" },
  { type:"閱讀理解", text:"How did many students feel when the ban started?", options:["Angry","Happy","Calm","Surprised but pleased"], answer:0, note:"【細節題】At first, many students were angry。" },
  { type:"閱讀理解", text:"What changed after a few months?", options:["Students paid more attention and test scores went up a little.","Students stopped coming to school.","Teachers started using phones in class.","Test scores went down."], answer:0, note:"【細節題】pay more attention… test scores went up slightly。" },
  { type:"閱讀理解", text:"What problem with the rule does the writer mention?", options:["Students must go to the office to contact parents in an emergency.","Teachers cannot use computers.","Phones are too expensive.","The school schedule is too long."], answer:0, note:"【細節題】have to go to the office, and that can take time。" },
  { type:"態度題", text:"What is the writer's attitude toward the phone ban?", options:["Generally positive, but thinks it can be better","Completely against it","Completely satisfied with it","Not interested at all"], answer:0, note:"【態度題】done more good than harm, but it should be improved＝大致支持但希望改進。" },
  { type:"語氣判斷", text:"\"We should have been asked first\" shows that the student ______.", options:["was unhappy that nobody asked students","was asked many times","asked the teachers first","wanted to ask a question"], answer:0, note:"【should have p.p.】當初應該問學生（但沒問）→ 不滿。" },
  { type:"語氣判斷", text:"Why does the writer say \"the ban may not be the only reason\"?", options:["To avoid saying something too certain","To show the ban failed","To blame the teachers","To show the writer is angry"], answer:0, note:"【保留語氣】may not be the only reason：不把成績進步全歸功於禁令。" },
  { type:"語氣判斷", text:"\"The school also changed its schedule, which might have helped too\" means ______.", options:["The new schedule possibly helped as well.","The new schedule definitely caused the change.","The schedule did not change.","The schedule made things worse."], answer:0, note:"【might have p.p.】新課表也可能有幫助（不確定）。" },
  { type:"語氣判斷", text:"\"The school could have found a better solution\" suggests that ______.", options:["a better solution was possible, but the school didn't choose it","the school found the best solution","no solution was possible","the school will find a solution tomorrow"], answer:0, note:"【could have p.p.】本來可以找到更好的辦法（但沒有）→ 溫和的批評。" },
  { type:"語氣判斷", text:"Which word in the passage shows the writer is giving a personal opinion?", options:["I believe","slightly","emergency","schedule"], answer:0, note:"【作者觀點】I believe 帶出個人看法。" }
];

const CLOZE_PASSAGE = {
  title:"An Email to a Classmate",
  html:`Hi Mia,<br><br>
You (1)<span class='blank'>____</span> have left your pencil case in the art room — I found one with your name on it. I'll bring it tomorrow, so you (2)<span class='blank'>____</span> buy a new one.<br><br>
Also, I was wondering if you (3)<span class='blank'>____</span> help me with my science project this weekend. You'd better (4)<span class='blank'>____</span> me know by Friday, because I need to plan my time.<br><br>
Thanks!<br>Leo`
};

const CLOZE_QUESTIONS = [
  { type:"克漏字 (1)", text:"選出最適合填入空格 (1) 的字：", options:["must","should","needn't","mustn't"], answer:0, note:"【推測過去】撿到有名字的筆袋 → 你一定是忘在美術教室了：must have p.p.。" },
  { type:"克漏字 (2)", text:"選出最適合填入空格 (2) 的字：", options:["don't have to","mustn't","had better","can't have"], answer:0, note:"【不必】我明天帶給你，你不必買新的：don't have to。" },
  { type:"克漏字 (3)", text:"選出最適合填入空格 (3) 的字：", options:["could","must","should have","had better"], answer:0, note:"【委婉請求】I was wondering if you could…。" },
  { type:"克漏字 (4)", text:"選出最適合填入空格 (4) 的字：", options:["let","to let","letting","lets"], answer:0, note:"【had better＋原形】You'd better let me know…。" }
];

const LISTENING_QUESTIONS = [
  {
    type: "看圖辨義", text: "請看照片，點按鈕聽題目與三個選項，選出正確答案。",
    audioQuestion: "Which sentence fits the picture?", image: "../../course2/img/bus.jpg", imageCredit: "Photo from Pexels (pexels.com)",
    options: ["The student must be going to school. There is a school bus behind.", "The student mustn't be going to school. There is a school bus behind.", "The student must have go to school. There is a school bus behind."], answer: 0,
    note: "【推測】後面有校車 → 一定是要上學：must be，所以答案是 (A)。"
  },
  {
    type: "看圖辨義", text: "請看照片，點按鈕聽題目與三個選項，選出正確答案。",
    audioQuestion: "Which sentence fits the picture?", image: "../../course2/img/kitchen.jpg", imageCredit: "Photo from Pexels (pexels.com)",
    options: ["The cook had better watch the pots, or the soup might burn.", "The cook had better to watch the pots, or the soup might burn.", "The cook had better watching the pots, or the soup might burn."], answer: 0,
    note: "【had better＋原形】所以答案是 (A)。"
  },
  {
    type: "看圖辨義", text: "請看照片，點按鈕聽題目與三個選項，選出正確答案。",
    audioQuestion: "Which sentence fits the picture?", image: "../../course2/img/soccer.jpg", imageCredit: "Photo from Pexels (pexels.com)",
    options: ["The players in the wall mustn't move before the ball is kicked.", "The players in the wall don't have to move before the ball is kicked.", "The players in the wall mustn't moving before the ball is kicked."], answer: 0,
    note: "【禁止】規則不准移動：mustn't＋原形，所以答案是 (A)。"
  },
  {
    type: "看圖辨義", text: "請看照片，點按鈕聽題目與三個選項，選出正確答案。",
    audioQuestion: "Which sentence fits the picture?", image: "../../course2/img/grocery.jpg", imageCredit: "Photo from Pexels (pexels.com)",
    options: ["The shopper could have asked a worker to get the jar from the top shelf.", "The shopper could have ask a worker to get the jar from the top shelf.", "The shopper could has asked a worker to get the jar from the top shelf."], answer: 0,
    note: "【could have p.p.】本來可以請店員幫忙：could have asked，所以答案是 (A)。"
  },
  {
    type: "看圖辨義", text: "請看照片，點按鈕聽題目與三個選項，選出正確答案。",
    audioQuestion: "Which sentence fits the picture?", image: "../../course2/img/library.jpg", imageCredit: "Photo from Pexels (pexels.com)",
    options: ["Students tend to study together in this library.", "Students tends to study together in this library.", "Students tend study together in this library."], answer: 0,
    note: "【tend to V】複數主詞＋tend to＋原形，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽題目與三個選項，選出最適合的回答。",
    audioQuestion: "Would you mind opening the window?", options: ["Not at all. It is hot in here.", "Yes, I'd love to open it.", "The window is made of glass."], answer: 0,
    note: "【Would you mind】答應時說 Not at all（不介意），所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽題目與三個選項，選出最適合的回答。",
    audioQuestion: "Where's Kevin? He's usually here by now.", options: ["He might have missed the bus.", "He must miss the bus tomorrow.", "Kevin is my classmate."], answer: 0,
    note: "【推測過去】他可能錯過公車了，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽題目與三個選項，選出最適合的回答。",
    audioQuestion: "Do I need to bring my own lunch tomorrow?", options: ["No, you don't have to. Lunch will be provided.", "No, you mustn't eat lunch.", "Yes, I had lunch already."], answer: 0,
    note: "【不必】會提供午餐，不用自己帶，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽題目與三個選項，選出最適合的回答。",
    audioQuestion: "How was the trip? Did you bring enough money?", options: ["Too much, actually. I needn't have brought so much cash.", "I didn't need to the trip.", "Yes, the trip is next week."], answer: 0,
    note: "【needn't have p.p.】帶太多錢了，其實不必帶那麼多，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽對話，選出最適合的答案。",
    audioQuestion: "A woman says, I'm so tired today. A man says, You shouldn't have stayed up so late playing games. What does the man think?",
    options: ["The woman made a mistake by staying up late.", "The woman should play more games.", "The woman didn't play games."], answer: 0,
    note: "【shouldn't have p.p.】不該熬夜打遊戲＝批評她做錯了，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽對話，選出最適合的答案。",
    audioQuestion: "A boy says, Is that Lisa over there? A girl says, It can't be. Lisa is at her piano lesson now. What does the girl believe?",
    options: ["The person is not Lisa.", "The person is Lisa.", "Lisa quit piano."], answer: 0,
    note: "【can't be】不可能是 Lisa，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽對話，選出最適合的答案。",
    audioQuestion: "A man says, I was wondering if you could cover my shift on Saturday. A woman says, I'm afraid I can't. I have a family dinner. What does the woman do?",
    options: ["She politely says no.", "She agrees to work on Saturday.", "She invites the man to dinner."], answer: 0,
    note: "【委婉拒絕】I'm afraid I can't＝委婉拒絕，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽對話，選出最適合的答案。",
    audioQuestion: "A girl says, The park is closed today. A boy says, Really? Then we didn't need to bring the picnic basket. What is true?",
    options: ["They brought a picnic basket they can't use.", "They forgot the picnic basket.", "The park is open."], answer: 0,
    note: "【didn't need to】公園沒開，野餐籃白帶了，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "（進階）請點按鈕聽演講，選出最合理的答案。",
    audioQuestion: "Some people say video games are bad for teenagers. However, recent studies suggest that some games may improve problem-solving skills. Of course, players should not spend too many hours on them. What is the speaker's attitude toward video games?",
    options: ["Balanced: games may help, but should be limited", "Completely negative", "Completely positive", "Not interested"], answer: 0,
    note: "【態度題】may improve…；should not spend too many hours＝平衡、保留的看法，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "（進階）請點按鈕聽新聞，選出最合理的答案。",
    audioQuestion: "In today's news, a bridge in the mountains collapsed after heavy rain. Experts say the accident could have been avoided. The bridge should have been checked last year, but the inspection was delayed. What do the experts think?",
    options: ["The bridge should have been inspected earlier.", "The rain was the only cause.", "Nobody could have stopped the accident."], answer: 0,
    note: "【should have been p.p.】去年就該檢查（但延誤了），所以答案是 (A)。"
  }
];

const VOCAB_QUESTIONS = [
  { word:"ban", text:"ban 這個字的中文意思最接近：", options:["禁止","銀行","樂團","包紮"], answer:0, note:"ban (v./n.) 禁止；a ban on＋N。",
    example:"Last year, our school banned phones during class.", exampleZh:"去年我們學校禁止上課用手機。",
    scrambleSentence:"The city banned plastic bags.", zh:"這座城市禁止塑膠袋。" },
  { word:"slightly", text:"slightly 這個字的中文意思最接近：", options:["稍微地","迅速地","明亮地","安靜地"], answer:0, note:"slightly (adv.) 稍微；slight (adj.) 輕微的。",
    example:"Test scores went up slightly.", exampleZh:"考試成績稍微上升了。",
    scrambleSentence:"The price went up slightly this year.", zh:"今年價格稍微上漲了。" },
  { word:"emergency", text:"emergency 這個字的中文意思最接近：", options:["緊急情況","情緒","能量","出口"], answer:0, note:"emergency (n.) 緊急情況；in an emergency；emergency room＝急診室。",
    example:"Students who need to contact their parents in an emergency go to the office.", exampleZh:"緊急時要聯絡父母的學生要去辦公室。",
    scrambleSentence:"Call 119 in an emergency.", zh:"緊急時打 119。" },
  { word:"solution", text:"solution 這個字的中文意思最接近：", options:["解決辦法","孤獨","士兵","溶液"], answer:0, note:"solution (n.) 解決辦法；solve (v.) 解決。",
    example:"The school could have found a better solution.", exampleZh:"學校本來可以找到更好的辦法。",
    scrambleSentence:"We need a solution to this problem.", zh:"我們需要解決這個問題的方法。" },
  { word:"improve", text:"improve 這個字的中文意思最接近：", options:["改善、進步","證明","提供","匯入"], answer:0, note:"improve (v.) 改善；improvement (n.)。",
    example:"The ban should be improved.", exampleZh:"這項禁令應該改進。",
    scrambleSentence:"Reading can improve your writing.", zh:"閱讀能讓你的寫作進步。" },
  { word:"contact", text:"contact 這個字的中文意思最接近：", options:["聯絡","包含","比賽","合約"], answer:0, note:"contact (v./n.) 聯絡；contact＋人（不加 with）；keep in contact。",
    example:"Students need to contact their parents.", exampleZh:"學生需要聯絡父母。",
    scrambleSentence:"Please contact me by email.", zh:"請用電子郵件聯絡我。" },
  { word:"collapse", text:"collapse 這個字的中文意思最接近：", options:["倒塌、崩潰","收集","合作","碰撞"], answer:0, note:"collapse (v./n.) 倒塌；昏倒。",
    example:"A bridge collapsed after heavy rain.", exampleZh:"一座橋在大雨後倒塌了。",
    scrambleSentence:"The old house collapsed in the storm.", zh:"那棟老房子在暴風雨中倒塌了。" },
  { word:"avoid", text:"avoid 這個字的中文意思最接近：", options:["避免","允許","到達","打擾"], answer:0, note:"avoid (v.) 避免；avoid＋V-ing。",
    example:"Experts say the accident could have been avoided.", exampleZh:"專家說這場意外本來可以避免。",
    scrambleSentence:"Try to avoid eating too much sugar.", zh:"盡量避免吃太多糖。" },
  { word:"suggest", text:"suggest 這個字的中文意思最接近：", options:["顯示、建議","成功","支持","懷疑"], answer:0, note:"suggest (v.) 建議；（研究）顯示、暗示；suggestion (n.)。",
    example:"Recent studies suggest that some games may improve problem-solving skills.", exampleZh:"最近的研究顯示有些遊戲可能提升解決問題的能力。",
    scrambleSentence:"The data suggest that people are sleeping less.", zh:"資料顯示人們睡得越來越少。" },
  { word:"provide", text:"provide 這個字的中文意思最接近：", options:["提供","保護","證明","進步"], answer:0, note:"provide (v.) 提供；provide 人 with 物＝provide 物 for 人。",
    example:"Lunch will be provided.", exampleZh:"會提供午餐。",
    scrambleSentence:"The hotel provides free breakfast.", zh:"這家飯店提供免費早餐。" }
];

const SPEAKING_QUESTIONS = [
  { en:"Think of something you regret. What should you have done?", hint:"用 I should have＋過去分詞", sample:"I should have gone to bed earlier last night, because I felt tired all day.", sampleZh:"我昨晚應該早點睡，因為我整天都很累。", checkType:"shouldhave" },
  { en:"Your friend is late. Guess what happened.", hint:"用 He／She must have／might have＋過去分詞", sample:"She might have missed the bus, or she must have overslept.", sampleZh:"她可能錯過公車了，不然就是一定睡過頭了。", checkType:"pastdeduce" },
  { en:"Tell me about something you did that turned out to be unnecessary.", hint:"用 I needn't have＋過去分詞／I didn't need to", sample:"I needn't have brought my jacket. It was warm all day.", sampleZh:"我其實不必帶外套，那天整天都很溫暖。", checkType:"needhave" },
  { en:"Ask your teacher for help politely.", hint:"用 I was wondering if you could…／Would you mind…", sample:"I was wondering if you could explain this question to me again.", sampleZh:"不知道您能不能再跟我解釋一次這一題。", checkType:"polite" },
  { en:"Describe a common habit of teenagers, but don't sound too certain.", hint:"用 tend to／seem to／probably／may", sample:"Teenagers tend to stay up late, and they may not get enough sleep.", sampleZh:"青少年往往晚睡，他們可能睡得不夠。", checkType:"hedge" }
];
