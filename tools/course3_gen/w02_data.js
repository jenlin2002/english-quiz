const GRAMMAR_QUESTIONS = [
  { text:"<span class='blank'>______</span> I you, I would apologize to her right away.", options:["Were","Was","Am","Had"], answer:0, note:"【Were 倒裝】If I were you → Were I you，be 動詞一律用 were。" },
  { text:"<span class='blank'>______</span> about the traffic jam, we would have taken the MRT.", options:["Had we known","Have we known","Did we know","We had known"], answer:0, note:"【Had 倒裝】與過去相反：If we had known → Had we known。" },
  { text:"<span class='blank'>______</span> any questions, please contact our service desk.", options:["Should you have","Would you have","Had you","Were you have"], answer:0, note:"【Should 倒裝】萬一有問題：If you should have → Should you have，後面接祈使句。" },
  { text:"<span class='blank'>______</span> her help, I would have failed the exam.", options:["Had she not offered","Hadn't she offered","Had not she offered","She had not offered"], answer:0, note:"【Had 倒裝的否定】要寫 Had she not offered，不能寫 Hadn't she…。" },
  { text:"Were he more careful, he <span class='blank'>______</span> so many mistakes.", options:["wouldn't make","wouldn't have made","won't make","didn't make"], answer:0, note:"【與現在相反】Were he…（現在）→ 後半句用 would＋原形。" },
  { text:"Had the bus come on time, I <span class='blank'>______</span> late for school yesterday.", options:["wouldn't have been","wouldn't be","won't be","hadn't been"], answer:0, note:"【與過去相反】Had the bus come＋yesterday → would have p.p.。" },
  { text:"Should the meeting <span class='blank'>______</span>, we will let you know by email.", options:["be canceled","is canceled","was canceled","will be canceled"], answer:0, note:"【Should 倒裝】Should 後面接原形：be canceled。" },
  { text:"If the sun <span class='blank'>______</span> rise in the west, I would change my mind.", options:["were to","was going to","will","had"], answer:0, note:"【were to】太陽從西邊出來＝完全不可能：If the sun were to rise…。" },
  { text:"<span class='blank'>______</span> move to another country, which one would you choose?", options:["Were you to","Should you to","Had you to","If you to"], answer:0, note:"【were to 倒裝】If you were to move → Were you to move。" },
  { text:"If an earthquake were to hit the city, many old buildings <span class='blank'>______</span>.", options:["would fall down","will fall down","would have fallen down","fall down"], answer:0, note:"【were to】後半句用 would＋原形。" },
  { text:"<span class='blank'>______</span> your advice, I would never have found this job.", options:["But for","Except","Unless","Because of"], answer:0, note:"【but for＋名詞】要不是有你的建議：But for your advice。unless 後面接子句。" },
  { text:"Without water, no plants <span class='blank'>______</span> on the earth.", options:["could live","could have lived","can live","lived"], answer:0, note:"【without＝要不是】說的是一般事實（現在），用 could＋原形。" },
  { text:"<span class='blank'>______</span> not for the Internet, our lives would be very different.", options:["Were it","Had it","If it","Was it"], answer:0, note:"【倒裝】If it were not for → Were it not for。" },
  { text:"<span class='blank'>______</span> for the seat belt, the driver would have been badly hurt.", options:["Had it not been","Were it not","If it were not","Had not it been"], answer:0, note:"【與過去相反】If it had not been for → Had it not been for，後半句是 would have been。" },
  { text:"I left home early; <span class='blank'>______</span>, I would have missed the train.", options:["otherwise","unless","if not","however"], answer:0, note:"【otherwise＝否則】前面是事實（我早走了），後面是假設結果。" },
  { text:"<span class='blank'>______</span> a little more time, I could finish the painting.", options:["With","Without","But for","Unless"], answer:0, note:"【with＝有了…的話】多一點時間就能完成：With a little more time。" },
  { text:"The doctor suggested that my father <span class='blank'>______</span> smoking.", options:["stop","stops","stopped","to stop"], answer:0, note:"【should 省略】suggest that＋主詞＋(should)＋原形：stop。" },
  { text:"It is important that every student <span class='blank'>______</span> on time.", options:["be","is","was","being"], answer:0, note:"【should 省略】It is important that＋主詞＋(should)＋原形：be。" },
  { text:"The coach insisted that the team <span class='blank'>______</span> every morning.", options:["practice","practices","practiced","practicing"], answer:0, note:"【should 省略】insist（要求）that＋主詞＋原形：practice。" },
  { text:"Which sentence is CORRECT?", options:["Had I known her number, I would have called her.","Had I knew her number, I would have called her.","Have I known her number, I would call her.","If I had known her number, I will call her."], answer:0, note:"【綜合】Had＋主詞＋p.p.，後半句 would have p.p.。" }
];

const READING_PASSAGE = {
  title:"A Day Without the Internet",
  html:`Last Saturday, a storm cut off the Internet in our neighborhood for a whole day. At first, everyone was upset. "Had I known this would happen, I would have downloaded some movies," my brother complained.<br><br>
But the day turned out to be surprisingly pleasant. Without our phones, my family sat together and played board games. My grandfather told us stories about his childhood. "Were it not for the storm, we would all be staring at our screens right now," he laughed.<br><br>
That evening, my mother suggested that we have one "no-Internet day" every month. My father agreed, but he added, "Should anyone need to work, they can go to the library." I wonder what life would be like if the Internet were to disappear forever. It would be hard, but perhaps we would talk to each other more.`
};

const READING_QUESTIONS = [
  { type:"閱讀理解", text:"What is the passage mainly about?", options:["What a family learned from a day without the Internet","How to fix the Internet after a storm","Why board games are expensive","How to download movies quickly"], answer:0, note:"【主旨題】全文說一家人沒有網路的一天和他們的體會。" },
  { type:"閱讀理解", text:"Why was the brother upset at first?", options:["He hadn't downloaded any movies.","He lost a board game.","He had to go to the library.","His phone was broken by the storm."], answer:0, note:"【細節題】Had I known…, I would have downloaded some movies＝他沒有先下載電影。" },
  { type:"閱讀理解", text:"What did the family do during the day?", options:["They played board games and listened to stories.","They went to a movie theater.","They worked at the library.","They repaired the Internet."], answer:0, note:"【細節題】played board games＋grandfather told us stories。" },
  { type:"閱讀理解", text:"What did the mother suggest?", options:["Having a no-Internet day every month","Buying new phones","Moving to another neighborhood","Never using the Internet again"], answer:0, note:"【細節題】suggested that we have one no-Internet day every month。" },
  { type:"閱讀理解", text:"How does the writer feel about life without the Internet?", options:["It would be hard but might bring people closer.","It would be completely wonderful.","It would be impossible to survive.","It would make people lonely."], answer:0, note:"【推論題】It would be hard, but perhaps we would talk to each other more。" },
  { type:"句型判斷", text:"\"Had I known this would happen, I would have downloaded some movies\" means the brother ______.", options:["didn't know and didn't download movies","knew and downloaded movies","will download movies next time for sure","downloaded movies before the storm"], answer:0, note:"【Had 倒裝】與過去相反：事實是不知道、也沒下載。" },
  { type:"句型判斷", text:"\"Were it not for the storm\" is the same as ______.", options:["If it were not for the storm","If it had not been for the storm","Because of the storm","Unless there is a storm"], answer:0, note:"【倒裝】Were it not for＝If it were not for（與現在相反）。" },
  { type:"句型判斷", text:"In \"my mother suggested that we have one no-Internet day,\" why is \"have\" used, not \"had\"?", options:["suggest that is followed by (should) + base verb","Because the sentence is in the present tense","Because \"we\" is plural","It is a mistake"], answer:0, note:"【should 省略】suggest that＋主詞＋(should)＋原形。" },
  { type:"句型判斷", text:"\"Should anyone need to work, they can go to the library\" means ______.", options:["If anyone needs to work, they can go to the library.","Everyone should work at the library.","Nobody is allowed to work.","Anyone who goes to the library should work."], answer:0, note:"【Should 倒裝】Should anyone need＝萬一有人需要工作。" },
  { type:"句型判斷", text:"The writer uses \"if the Internet were to disappear forever\" because ______.", options:["it is very unlikely to happen","it will surely happen tomorrow","it happened last Saturday","the writer wants it to happen"], answer:0, note:"【were to】用來說很不可能發生、只是想像的未來。" }
];

const CLOZE_PASSAGE = {
  title:"A Note to a New Neighbor",
  html:`Dear Mr. Chen,<br><br>
Welcome to our building! (1)<span class='blank'>____</span> you need anything, please knock on my door at 5F. (2)<span class='blank'>____</span> I known you were moving in yesterday, I would have helped you carry the boxes.<br><br>
By the way, the building manager requires that every resident (3)<span class='blank'>____</span> the trash before 9 p.m. (4)<span class='blank'>____</span> this rule, the hallway would be messy. See you soon!<br><br>
Amy Lin`
};

const CLOZE_QUESTIONS = [
  { type:"克漏字 (1)", text:"選出最適合填入空格 (1) 的字：", options:["Should","Would","Had","Were"], answer:0, note:"【Should 倒裝】萬一你需要什麼：Should you need anything。" },
  { type:"克漏字 (2)", text:"選出最適合填入空格 (2) 的字：", options:["Had","Have","Should","Were"], answer:0, note:"【Had 倒裝】與過去相反：Had I known…, I would have helped。" },
  { type:"克漏字 (3)", text:"選出最適合填入空格 (3) 的字：", options:["take out","takes out","took out","to take out"], answer:0, note:"【should 省略】require that＋主詞＋(should)＋原形：take out。" },
  { type:"克漏字 (4)", text:"選出最適合填入空格 (4) 的字：", options:["But for","Unless","Because","Even if"], answer:0, note:"【but for＋名詞】要不是有這條規定：But for this rule。" }
];

const LISTENING_QUESTIONS = [
  {
    type: "看圖辨義", text: "請看照片，點按鈕聽題目與三個選項，選出正確答案。",
    audioQuestion: "Which sentence fits the picture?", image: "../../course2/img/bus.jpg", imageCredit: "Photo from Pexels (pexels.com)",
    options: ["Had he left home later, he would have missed this bus.", "Had he leave home later, he would miss this bus.", "Had he left home later, he will miss this bus."], answer: 0,
    note: "【Had 倒裝】Had＋主詞＋p.p., would have p.p.，所以答案是 (A)。"
  },
  {
    type: "看圖辨義", text: "請看照片，點按鈕聽題目與三個選項，選出正確答案。",
    audioQuestion: "Which sentence fits the picture?", image: "../../course2/img/library.jpg", imageCredit: "Photo from Pexels (pexels.com)",
    options: ["Should you need a book, ask the librarian for help.", "Should you needed a book, ask the librarian for help.", "Should you will need a book, ask the librarian for help."], answer: 0,
    note: "【Should 倒裝】Should 後面接原形 need，所以答案是 (A)。"
  },
  {
    type: "看圖辨義", text: "請看照片，點按鈕聽題目與三個選項，選出正確答案。",
    audioQuestion: "Which sentence fits the picture?", image: "../../course2/img/soccer.jpg", imageCredit: "Photo from Pexels (pexels.com)",
    options: ["Were it to rain, the game would be stopped.", "Were it to rained, the game would be stopped.", "Were it rain, the game would be stopped."], answer: 0,
    note: "【were to 倒裝】Were it to＋原形 rain，所以答案是 (A)。"
  },
  {
    type: "看圖辨義", text: "請看照片，點按鈕聽題目與三個選項，選出正確答案。",
    audioQuestion: "Which sentence fits the picture?", image: "../../course2/img/kitchen.jpg", imageCredit: "Photo from Pexels (pexels.com)",
    options: ["But for the recipe, I couldn't cook this dish.", "But for I had the recipe, I couldn't cook this dish.", "But for the recipe, I can't cooked this dish."], answer: 0,
    note: "【but for＋名詞】But for the recipe（要不是有食譜），所以答案是 (A)。"
  },
  {
    type: "看圖辨義", text: "請看照片，點按鈕聽題目與三個選項，選出正確答案。",
    audioQuestion: "Which sentence fits the picture?", image: "../../course2/img/girls-reading.jpg", imageCredit: "Photo from Pexels (pexels.com)",
    options: ["Their teacher suggested that they read every day.", "Their teacher suggested that they reads every day.", "Their teacher suggested that they reading every day."], answer: 0,
    note: "【should 省略】suggested that＋主詞＋原形 read，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽題目與三個選項，選出最適合的回答。",
    audioQuestion: "What would you do if you were to lose your phone?", options: ["I would borrow a friend's phone to call my parents.", "I lost my phone yesterday at school.", "Yes, my phone is new."], answer: 0,
    note: "【were to】問假如真的弄丟手機會怎麼做，用 would 回答，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽題目與三個選項，選出最適合的回答。",
    audioQuestion: "Why didn't you come to the party last night?", options: ["Had I known about it, I would have come.", "Should you come, I'll be happy.", "I'm going to the party tonight."], answer: 0,
    note: "【Had 倒裝】我不知道有派對，所以沒來，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽題目與三個選項，選出最適合的回答。",
    audioQuestion: "Did your sister help you with the science project?", options: ["Yes. But for her, I would never have finished it.", "Yes, she is a science teacher next year.", "No, I would help her tomorrow."], answer: 0,
    note: "【but for】要不是她，我永遠做不完，表示她幫了大忙，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽題目與三個選項，選出最適合的回答。",
    audioQuestion: "What did the dentist tell you?", options: ["He recommended that I brush my teeth after every meal.", "He recommended me a good restaurant.", "My teeth are white."], answer: 0,
    note: "【should 省略】recommended that I brush…，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽對話，選出最適合的答案。",
    audioQuestion: "A woman says, Were I you, I would take the bus. The road is closed. A man says, Thanks. I didn't know that. What does the woman suggest?",
    options: ["Taking the bus", "Driving on the road", "Walking home"], answer: 0,
    note: "【Were 倒裝】Were I you, I would take the bus＝建議他搭公車，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽對話，選出最適合的答案。",
    audioQuestion: "A man says, Should the printer stop working, just press the red button. A woman says, Got it. What should the woman do if the printer stops?",
    options: ["Press the red button", "Call the man", "Buy a new printer"], answer: 0,
    note: "【Should 倒裝】萬一印表機停了就按紅色按鈕，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽對話，選出最適合的答案。",
    audioQuestion: "A boy says, I took an umbrella this morning; otherwise I would have gotten wet. A girl says, Good thinking. What happened to the boy?",
    options: ["He stayed dry because he had an umbrella.", "He got very wet.", "He forgot his umbrella."], answer: 0,
    note: "【otherwise】帶了傘，否則會淋濕＝事實是沒淋濕，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽對話，選出最適合的答案。",
    audioQuestion: "A woman says, Without the GPS, we would have gotten lost. A man says, True. This town is like a maze. What helped them?",
    options: ["The GPS", "A paper map", "A local person"], answer: 0,
    note: "【without＝要不是】沒有 GPS 就會迷路＝GPS 幫了他們，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "（進階）請點按鈕聽廣播，選出最合理的答案。",
    audioQuestion: "Attention, passengers. Flight 302 to Tokyo is now boarding at Gate 15. Should the flight be delayed, an announcement will be made. Passengers are required to have their boarding passes ready. What should passengers prepare?",
    options: ["Their boarding passes", "Their luggage tags", "Their train tickets"], answer: 0,
    note: "【英檢廣播題】required to have their boarding passes ready，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "（進階）請點按鈕聽新聞，選出最合理的答案。",
    audioQuestion: "In today's news, a fisherman was rescued after his boat sank near Green Island. Officials said that had he not been wearing a life jacket, he would not have survived. They suggest that everyone wear one at sea. Why did the fisherman survive?",
    options: ["He was wearing a life jacket.", "He swam to Green Island.", "His boat did not sink."], answer: 0,
    note: "【Had 倒裝】had he not been wearing a life jacket, he would not have survived＝他有穿救生衣才活下來，所以答案是 (A)。"
  }
];

const VOCAB_QUESTIONS = [
  { word:"apologize", text:"apologize 這個字的中文意思最接近：", options:["道歉","感謝","抱怨","同意"], answer:0, note:"apologize (v.) 道歉；apologize to 人 for 事；名詞是 apology。",
    example:"Were I you, I would apologize to her.", exampleZh:"如果我是你，我會向她道歉。",
    scrambleSentence:"He apologized to his mom for being late.", zh:"他為了晚到向媽媽道歉。" },
  { word:"disaster", text:"disaster 這個字的中文意思最接近：", options:["災難","距離","禮物","發現"], answer:0, note:"disaster (n.) 災難；natural disaster＝天災；disastrous (adj.) 災難性的。",
    example:"Were a disaster to happen, the town would need help.", exampleZh:"萬一發生災難，小鎮會需要幫助。",
    scrambleSentence:"The flood was a terrible disaster.", zh:"那場洪水是一場可怕的災難。" },
  { word:"cancel", text:"cancel 這個字的中文意思最接近：", options:["取消","控制","慶祝","計算"], answer:0, note:"cancel (v.) 取消；cancellation (n.)。",
    example:"Should it rain, the picnic will be canceled.", exampleZh:"萬一下雨，野餐就會取消。",
    scrambleSentence:"They canceled the concert because of the storm.", zh:"他們因為暴風雨取消了音樂會。" },
  { word:"delay", text:"delay 這個字的中文意思最接近：", options:["延誤","刪除","決定","運送"], answer:0, note:"delay (v./n.) 延誤、延遲；without delay＝立刻。",
    example:"Should the flight be delayed, we will text you.", exampleZh:"萬一班機延誤，我們會傳簡訊給你。",
    scrambleSentence:"The train was delayed by heavy snow.", zh:"火車因大雪而誤點。" },
  { word:"insist", text:"insist 這個字的中文意思最接近：", options:["堅持","邀請","檢查","介紹"], answer:0, note:"insist (v.) 堅持；insist on V-ing；insist that＋主詞＋(should) 原形。",
    example:"She insisted that her son be home by ten.", exampleZh:"她堅持兒子十點前到家。",
    scrambleSentence:"My father insisted on paying the bill.", zh:"我爸爸堅持要付帳。" },
  { word:"recommend", text:"recommend 這個字的中文意思最接近：", options:["推薦、建議","記得","回收","減少"], answer:0, note:"recommend (v.) 推薦、建議；recommend that＋主詞＋(should) 原形；名詞 recommendation。",
    example:"The dentist recommended that I brush my teeth after every meal.", exampleZh:"牙醫建議我每餐飯後刷牙。",
    scrambleSentence:"Can you recommend a good book?", zh:"你可以推薦一本好書嗎？" },
  { word:"require", text:"require 這個字的中文意思最接近：", options:["要求、需要","回答","重複","退休"], answer:0, note:"require (v.) 要求、需要；be required to V；名詞 requirement。",
    example:"The manager requires that every resident take out the trash before 9 p.m.", exampleZh:"管理員要求每位住戶晚上九點前倒垃圾。",
    scrambleSentence:"This job requires a lot of patience.", zh:"這份工作需要很多耐心。" },
  { word:"essential", text:"essential 這個字的中文意思最接近：", options:["必要的","昂貴的","有趣的","危險的"], answer:0, note:"essential (adj.) 必要的、不可缺少的；It is essential that＋主詞＋(should) 原形。",
    example:"It is essential that you be on time.", exampleZh:"你準時是很必要的。",
    scrambleSentence:"Water is essential for all living things.", zh:"水對所有生物都是必要的。" },
  { word:"survive", text:"survive 這個字的中文意思最接近：", options:["存活、倖存","服務","調查","包圍"], answer:0, note:"survive (v.) 存活；survival (n.) 生存；survivor (n.) 倖存者。",
    example:"Had he not worn a life jacket, he wouldn't have survived.", exampleZh:"要不是他穿了救生衣，他不會活下來。",
    scrambleSentence:"Few plants can survive in the desert.", zh:"很少植物能在沙漠中存活。" },
  { word:"pleasant", text:"pleasant 這個字的中文意思最接近：", options:["令人愉快的","農夫","現在的","有禮貌的"], answer:0, note:"pleasant (adj.) 令人愉快的；please (v.)、pleasure (n.)。",
    example:"The day turned out to be surprisingly pleasant.", exampleZh:"那一天結果出乎意料地愉快。",
    scrambleSentence:"We had a pleasant evening with our friends.", zh:"我們和朋友度過了愉快的夜晚。" }
];

const SPEAKING_QUESTIONS = [
  { en:"Think of something you regret. What would you have done differently?", hint:"用 Had I + 過去分詞, I would have + 過去分詞", sample:"Had I studied harder last year, I would have passed the exam.", sampleZh:"要是我去年更用功，我就會通過考試了。", checkType:"invcond" },
  { en:"Imagine you are a hotel worker. Tell a guest what to do if they need something.", hint:"用 Should you + 原形, please…", sample:"Should you need anything, please call the front desk.", sampleZh:"萬一您需要任何東西，請打電話到櫃檯。", checkType:"invcond" },
  { en:"If you were to live on another planet, what would you miss most?", hint:"用 If I were to + 原形, I would…", sample:"If I were to live on Mars, I would miss my family and Taiwanese food.", sampleZh:"假如我住在火星上，我會想念我的家人和台灣菜。", checkType:"wereto" },
  { en:"Who or what has helped you a lot? What would your life be like without it?", hint:"用 But for…／Without…, I would…", sample:"But for my best friend, I would feel lonely at school.", sampleZh:"要不是有我的好朋友，我在學校會覺得很孤單。", checkType:"butfor" },
  { en:"What advice did a teacher or parent give you? Explain why.", hint:"用 suggested that I + 原形，再加 because", sample:"My mom suggested that I go to bed earlier because I always feel tired.", sampleZh:"我媽媽建議我早點睡，因為我總是覺得很累。", checkType:"suggestthat" }
];
