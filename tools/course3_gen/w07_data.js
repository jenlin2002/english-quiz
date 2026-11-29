const GRAMMAR_QUESTIONS = [
  { text:"<span class='blank'>______</span> as he was, he kept walking until he reached the top.", options:["Tired","Tiring","Tiredly","He was tired"], answer:0, note:"【讓步倒裝】Although he was tired → Tired as he was。" },
  { text:"<span class='blank'>______</span> as she is, she can speak four languages.", options:["Child","A child","The child","Children"], answer:0, note:"【名詞＋as】名詞放在 as 前面要去掉冠詞：Child as she is。" },
  { text:"<span class='blank'>______</span> as I like you, I can't let you copy my homework.", options:["Much","Many","Very","So"], answer:0, note:"【Much as】Much as I like you＝雖然我很喜歡你。" },
  { text:"Hard as he tried, he <span class='blank'>______</span> solve the puzzle.", options:["couldn't","could","didn't try to","tried to"], answer:0, note:"【讓步】不管他多努力，還是解不開：後面接相反的結果。" },
  { text:"Strange <span class='blank'>______</span> it may sound, the story is true.", options:["as","so","that","if"], answer:0, note:"【讓步倒裝】Strange as it may sound＝雖然聽起來很奇怪。" },
  { text:"<span class='blank'>______</span> hard you study, you can't learn everything in one night.", options:["However","Whatever","Although","Whenever"], answer:0, note:"【however＋副詞】However hard you study＝無論你多努力讀書。" },
  { text:"However <span class='blank'>______</span>, my father always eats breakfast with us.", options:["busy he is","he is busy","is he busy","busy is he"], answer:0, note:"【however 語序】However＋形容詞＋主詞＋動詞。" },
  { text:"<span class='blank'>______</span> you decide to do, your parents will support you.", options:["Whatever","However","Wherever","Whoever"], answer:0, note:"【whatever】do 的受詞是「什麼事」：Whatever you decide to do。" },
  { text:"<span class='blank'>______</span> you go, don't forget where you come from.", options:["Wherever","Whatever","Whoever","However"], answer:0, note:"【wherever】不論去「哪裡」。" },
  { text:"The prize will go to <span class='blank'>______</span> finishes the race first.", options:["whoever","whomever","whatever","however"], answer:0, note:"【whoever】當 finishes 的主詞：誰先跑完就頒給誰。" },
  { text:"When <span class='blank'>______</span>, my grandmother lived on a farm.", options:["young","was young","she young","being young it"], answer:0, note:"【省略】When (she was) young：主詞相同、be 動詞可以省略。" },
  { text:"While <span class='blank'>______</span> for the bus, I listened to music.", options:["waiting","wait","waited","I waiting"], answer:0, note:"【省略】While (I was) waiting → While waiting。" },
  { text:"Please call me back as soon as <span class='blank'>______</span>.", options:["possible","possibly","possibility","you possible"], answer:0, note:"【省略】as soon as (it is) possible，用形容詞 possible。" },
  { text:"<span class='blank'>______</span>, you can use a dictionary during the test.", options:["If necessary","If necessarily","If need","If you necessary"], answer:0, note:"【省略】If (it is) necessary＝必要的話。" },
  { text:"\"Do you want to go to the movies?\" \"I'd love <span class='blank'>______</span>.\"", options:["to","it","so","that"], answer:0, note:"【省略】I'd love to (go)，to 不能省。" },
  { text:"\"Will the weather be nice tomorrow?\" \"I hope <span class='blank'>______</span>.\"", options:["so","it","that","yes"], answer:0, note:"【替代 so】I hope so＝希望會。" },
  { text:"\"Is the museum open on Mondays?\" \"I'm afraid <span class='blank'>______</span>. It's closed.\"", options:["not","no","so","don't"], answer:0, note:"【替代 not】它沒開：I'm afraid not。" },
  { text:"This jacket is too big. Can I try a smaller <span class='blank'>______</span>?", options:["one","it","that","ones"], answer:0, note:"【替代 one】同類的另一件（單數）：a smaller one。" },
  { text:"The weather in Tainan is warmer than <span class='blank'>______</span> in Taipei.", options:["that","those","it","one"], answer:0, note:"【替代 that】天氣比天氣：that＝the weather（不可數用 that）。" },
  { text:"Which sentence is CORRECT?", options:["The roads in the city are wider than those in the village.","The roads in the city are wider than the village.","The roads in the city are wider than that in the village.","The roads in the city are wider than ones in the village."], answer:0, note:"【綜合】複數 roads 用 those；比較要比同一種東西。" }
];

const READING_PASSAGE = {
  title:"The Lighthouse Keeper",
  html:`On a small island off the coast lives Mr. Ho, the last lighthouse keeper in the area. Old as he is, he climbs the 120 steps of the lighthouse every evening. "However tired I am, I never skip a night," he says. When young, he worked on fishing boats, so he knows how dangerous the sea can be.<br><br>
The island has no stores and only a few houses, most of them empty now. Life here is quieter than that in the city, and the winters are much colder than those on the main island. Many people ask him whether he feels lonely. "Sometimes," he admits, "but whatever the weather, the ships need this light."<br><br>
Next year, the government plans to replace him with an automatic light. Will he leave the island? "I don't think so," he says. "Wherever I go, my heart will stay here."`
};

const READING_QUESTIONS = [
  { type:"閱讀理解", text:"What is the passage mainly about?", options:["An old man who takes care of a lighthouse","How to build a lighthouse","Why people move to small islands","A fisherman who lost his boat"], answer:0, note:"【主旨題】全文介紹燈塔守護者何先生。" },
  { type:"閱讀理解", text:"What does Mr. Ho do every evening?", options:["He climbs the steps of the lighthouse.","He goes fishing.","He takes a boat to the main island.","He visits his neighbors."], answer:0, note:"【細節題】he climbs the 120 steps of the lighthouse every evening。" },
  { type:"閱讀理解", text:"What did Mr. Ho do when he was young?", options:["He worked on fishing boats.","He worked in a store.","He worked for the government.","He lived in the city."], answer:0, note:"【細節題】When young, he worked on fishing boats。" },
  { type:"閱讀理解", text:"What will happen to the lighthouse next year?", options:["An automatic light will replace Mr. Ho.","It will be closed forever.","It will become a hotel.","Mr. Ho's son will take care of it."], answer:0, note:"【細節題】the government plans to replace him with an automatic light。" },
  { type:"閱讀理解", text:"How does Mr. Ho probably feel about the island?", options:["He loves it deeply.","He wants to leave as soon as possible.","He is afraid of it.","He doesn't care about it."], answer:0, note:"【推論題】Wherever I go, my heart will stay here。" },
  { type:"句型判斷", text:"\"Old as he is\" is closest in meaning to ______.", options:["Although he is old","Because he is old","When he was old","As old as he is"], answer:0, note:"【讓步倒裝】Old as he is＝Although he is old。" },
  { type:"句型判斷", text:"\"However tired I am, I never skip a night\" means ______.", options:["No matter how tired he is, he goes every night.","He is never tired at night.","He skips a night when he is tired.","He sleeps every night."], answer:0, note:"【however＋形容詞】無論多累都不會漏掉一晚。" },
  { type:"句型判斷", text:"In \"Life here is quieter than that in the city,\" \"that\" refers to ______.", options:["life","the island","the city","a store"], answer:0, note:"【替代 that】that＝life：這裡的生活比城市的生活安靜。" },
  { type:"句型判斷", text:"\"whatever the weather\" means ______.", options:["no matter what the weather is","what the weather is like today","because the weather is bad","if the weather is good"], answer:0, note:"【省略】whatever the weather (is)＝不論天氣如何。" },
  { type:"句型判斷", text:"When Mr. Ho says \"I don't think so,\" he means ______.", options:["He doesn't think he will leave the island.","He doesn't think about the island.","He thinks he will leave soon.","He doesn't know the answer."], answer:0, note:"【替代 so】I don't think so＝I don't think I will leave。" }
];

const CLOZE_PASSAGE = {
  title:"Advice from a Senior",
  html:`Dear new students,<br><br>
Welcome to high school! (1)<span class='blank'>____</span> as it may seem at first, high school life will soon feel normal. (2)<span class='blank'>____</span> busy you are, try to get enough sleep. When (3)<span class='blank'>____</span>, ask your teachers for help — they are happy to do so.<br><br>
Will you make mistakes? I'm sure you will, and so did I. But your mistakes will teach you more than (4)<span class='blank'>____</span> of anyone else. Good luck!<br><br>
Kevin, Grade 12`
};

const CLOZE_QUESTIONS = [
  { type:"克漏字 (1)", text:"選出最適合填入空格 (1) 的字：", options:["Difficult","Difficulty","Difficultly","It is difficult"], answer:0, note:"【讓步倒裝】Difficult as it may seem＝雖然一開始看起來很難。" },
  { type:"克漏字 (2)", text:"選出最適合填入空格 (2) 的字：", options:["However","Whatever","Although","Whenever"], answer:0, note:"【however＋形容詞】However busy you are＝無論多忙。" },
  { type:"克漏字 (3)", text:"選出最適合填入空格 (3) 的字：", options:["in doubt","doubt","doubtful you","you doubt it"], answer:0, note:"【省略】When (you are) in doubt＝不確定的時候。" },
  { type:"克漏字 (4)", text:"選出最適合填入空格 (4) 的字：", options:["those","that","them","ones"], answer:0, note:"【替代 those】those of anyone else＝別人的錯誤（mistakes 複數）。" }
];

const LISTENING_QUESTIONS = [
  {
    type: "看圖辨義", text: "請看照片，點按鈕聽題目與三個選項，選出正確答案。",
    audioQuestion: "Which sentence fits the picture?", image: "../../course2/img/laptop.jpg", imageCredit: "Photo from Pexels (pexels.com)",
    options: ["Tired as the worker is, the report must be finished today.", "A tired as the worker is, the report must be finished today.", "However the worker is tired, the report must be finished today."], answer: 0,
    note: "【讓步倒裝】Tired as the worker is，所以答案是 (A)。"
  },
  {
    type: "看圖辨義", text: "請看照片，點按鈕聽題目與三個選項，選出正確答案。",
    audioQuestion: "Which sentence fits the picture?", image: "../../course2/img/kitchen.jpg", imageCredit: "Photo from Pexels (pexels.com)",
    options: ["While cooking, the cook stirs the pot slowly.", "While cook, the cook stirs the pot slowly.", "While cooked, the cook stirs the pot slowly."], answer: 0,
    note: "【省略】While (the cook is) cooking → While cooking，所以答案是 (A)。"
  },
  {
    type: "看圖辨義", text: "請看照片，點按鈕聽題目與三個選項，選出正確答案。",
    audioQuestion: "Which sentence fits the picture?", image: "../../course2/img/bus.jpg", imageCredit: "Photo from Pexels (pexels.com)",
    options: ["However early the bus comes, the student is always ready.", "However the bus comes early, the student is always ready.", "Whatever early the bus comes, the student is always ready."], answer: 0,
    note: "【however＋副詞】However early the bus comes，所以答案是 (A)。"
  },
  {
    type: "看圖辨義", text: "請看照片，點按鈕聽題目與三個選項，選出正確答案。",
    audioQuestion: "Which sentence fits the picture?", image: "../../course2/img/grocery.jpg", imageCredit: "Photo from Pexels (pexels.com)",
    options: ["The shopper wants a bigger jar than the one on the lower shelf.", "The shopper wants a bigger jar than it on the lower shelf.", "The shopper wants a bigger jar than ones on the lower shelf."], answer: 0,
    note: "【替代 one】單數的另一個用 the one，所以答案是 (A)。"
  },
  {
    type: "看圖辨義", text: "請看照片，點按鈕聽題目與三個選項，選出正確答案。",
    audioQuestion: "Which sentence fits the picture?", image: "../../course2/img/soccer.jpg", imageCredit: "Photo from Pexels (pexels.com)",
    options: ["Whoever kicks the ball, the players in the wall must stay still.", "Whatever kicks the ball, the players in the wall must stay still.", "However kicks the ball, the players in the wall must stay still."], answer: 0,
    note: "【whoever】不論「誰」踢球，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽題目與三個選項，選出最適合的回答。",
    audioQuestion: "Do you think the train will be on time?", options: ["I hope so. I have an important meeting.", "I took the train yesterday.", "Yes, the train is very long."], answer: 0,
    note: "【替代 so】I hope so＝希望會準時，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽題目與三個選項，選出最適合的回答。",
    audioQuestion: "Is there any milk left in the fridge?", options: ["I'm afraid not. I'll buy some later.", "I'm afraid of milk.", "The fridge is new."], answer: 0,
    note: "【替代 not】I'm afraid not＝恐怕沒有了，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽題目與三個選項，選出最適合的回答。",
    audioQuestion: "Would you like to join us for dinner tonight?", options: ["I'd love to, but I have to study.", "I'd love dinner yesterday.", "Yes, I joined the club."], answer: 0,
    note: "【省略】I'd love to (join you)，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽題目與三個選項，選出最適合的回答。",
    audioQuestion: "Which T-shirt do you want, the red one or the blue one?", options: ["The blue one, please.", "Yes, I want a T-shirt.", "It is one hundred dollars."], answer: 0,
    note: "【替代 one】the blue one＝the blue T-shirt，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽對話，選出最適合的答案。",
    audioQuestion: "A woman says, Cold as it was, the children played in the snow all afternoon. A man says, They must have had a great time. What did the children do?",
    options: ["They played in the snow.", "They stayed inside because it was cold.", "They watched TV all afternoon."], answer: 0,
    note: "【讓步倒裝】雖然很冷，孩子們還是玩雪，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽對話，選出最適合的答案。",
    audioQuestion: "A boy says, Whatever happens, don't open this box before your birthday. A girl says, Okay, I promise. When can the girl open the box?",
    options: ["On her birthday", "Right now", "Tomorrow morning"], answer: 0,
    note: "【whatever】不論發生什麼，生日前都不能打開，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽對話，選出最適合的答案。",
    audioQuestion: "A man says, The rent here is much higher than that in my hometown. A woman says, Yes, living in the city is expensive. What is true?",
    options: ["The rent in the city is higher.", "The rent in his hometown is higher.", "The rent is the same."], answer: 0,
    note: "【替代 that】that＝the rent：這裡的房租比家鄉的高，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽對話，選出最適合的答案。",
    audioQuestion: "A girl says, If possible, can you help me move this weekend? A boy says, Sure. I'm free on Saturday. What does the girl ask?",
    options: ["Whether the boy can help her move", "Whether the boy is moving", "Whether the boy is busy on Sunday"], answer: 0,
    note: "【省略】If (it is) possible：她問他能不能幫忙搬家，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "（進階）請點按鈕聽廣播，選出最合理的答案。",
    audioQuestion: "Attention, passengers. The train to Hualien is delayed by twenty minutes. If necessary, you may change your ticket at the service desk. Whatever your plans, please stay near Platform 3. Where should passengers wait?",
    options: ["Near Platform 3", "At the service desk only", "Outside the station"], answer: 0,
    note: "【whatever】不論你的計畫如何，都請在三號月台附近，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "（進階）請點按鈕聽新聞，選出最合理的答案。",
    audioQuestion: "In today's news, a ninety-year-old woman finished a ten-kilometer race in Tainan. Old as she is, she trains three times a week. When asked whether she will run again next year, she said, I hope so. What will the woman probably do next year?",
    options: ["Run the race again", "Stop running", "Become a coach"], answer: 0,
    note: "【替代 so】I hope so＝希望明年再跑，所以答案是 (A)。"
  }
];

const VOCAB_QUESTIONS = [
  { word:"lighthouse", text:"lighthouse 這個字的中文意思最接近：", options:["燈塔","燈泡","溫室","船屋"], answer:0, note:"lighthouse (n.) 燈塔；keeper (n.) 看守人。",
    example:"Old as he is, he climbs the steps of the lighthouse every evening.", exampleZh:"他雖然年紀大，每天傍晚都爬上燈塔的階梯。",
    scrambleSentence:"The lighthouse guides ships at night.", zh:"燈塔在夜裡為船隻指引方向。" },
  { word:"coast", text:"coast 這個字的中文意思最接近：", options:["海岸","費用","外套","乾杯"], answer:0, note:"coast (n.) 海岸；off the coast＝在海岸外；coastal (adj.)。",
    example:"A small island lies off the coast.", exampleZh:"海岸外有一座小島。",
    scrambleSentence:"We drove along the east coast.", zh:"我們沿著東海岸開車。" },
  { word:"skip", text:"skip 這個字的中文意思最接近：", options:["跳過、略過","滑倒","睡覺","購物"], answer:0, note:"skip (v.) 跳過；skip breakfast＝不吃早餐；skip class＝翹課。",
    example:"However tired I am, I never skip a night.", exampleZh:"無論多累，我從不漏掉一晚。",
    scrambleSentence:"Don't skip breakfast before school.", zh:"上學前不要不吃早餐。" },
  { word:"lonely", text:"lonely 這個字的中文意思最接近：", options:["寂寞的","可愛的","長的","懶惰的"], answer:0, note:"lonely (adj.) 寂寞的；alone (adj./adv.) 獨自（不一定寂寞）。",
    example:"Many people ask him whether he feels lonely.", exampleZh:"很多人問他會不會覺得寂寞。",
    scrambleSentence:"She felt lonely in the new city.", zh:"她在新城市覺得很寂寞。" },
  { word:"admit", text:"admit 這個字的中文意思最接近：", options:["承認","邀請","避免","適應"], answer:0, note:"admit (v.) 承認；admit (that)＋子句、admit V-ing。",
    example:"\"Sometimes,\" he admits.", exampleZh:"「有時候會，」他承認。",
    scrambleSentence:"He admitted that he was wrong.", zh:"他承認他錯了。" },
  { word:"replace", text:"replace 這個字的中文意思最接近：", options:["取代、更換","回覆","修理","報告"], answer:0, note:"replace A with B＝用 B 取代 A；replacement (n.)。",
    example:"The government plans to replace him with an automatic light.", exampleZh:"政府打算用自動燈取代他。",
    scrambleSentence:"I need to replace my old phone.", zh:"我需要換掉舊手機。" },
  { word:"automatic", text:"automatic 這個字的中文意思最接近：", options:["自動的","藝術的","真實的","全國的"], answer:0, note:"automatic (adj.) 自動的；automatically (adv.)。",
    example:"Next year, an automatic light will be used.", exampleZh:"明年會改用自動燈。",
    scrambleSentence:"The doors are automatic.", zh:"這些門是自動的。" },
  { word:"support", text:"support 這個字的中文意思最接近：", options:["支持","假設","懷疑","驚訝"], answer:0, note:"support (v./n.) 支持；supportive (adj.) 支持的。",
    example:"Whatever you decide to do, your parents will support you.", exampleZh:"不論你決定做什麼，你的父母都會支持你。",
    scrambleSentence:"My friends always support me.", zh:"我的朋友總是支持我。" },
  { word:"rent", text:"rent 這個字的中文意思最接近：", options:["租金；租","休息","回報","房間"], answer:0, note:"rent (n.) 租金；(v.) 租；rent a car＝租車。",
    example:"The rent here is much higher than that in my hometown.", exampleZh:"這裡的房租比我家鄉的高很多。",
    scrambleSentence:"We pay the rent every month.", zh:"我們每個月付房租。" },
  { word:"doubt", text:"doubt 這個字的中文意思最接近：", options:["懷疑、不確定","雙倍","圓點","責任"], answer:0, note:"doubt (n./v.) 懷疑；when in doubt＝不確定時；no doubt＝毫無疑問。",
    example:"When in doubt, ask your teachers for help.", exampleZh:"不確定的時候，請老師幫忙。",
    scrambleSentence:"I have no doubt that you will win.", zh:"我毫不懷疑你會贏。" }
];

const SPEAKING_QUESTIONS = [
  { en:"Tell me about a time you were tired but still finished something.", hint:"用 形容詞＋as I was, I…", sample:"Tired as I was, I finished my homework before bed.", sampleZh:"雖然很累，我還是在睡前寫完功課。", checkType:"concinv" },
  { en:"What is something you always do, no matter what?", hint:"用 However＋形容詞＋I am, I…／Whatever happens, I…", sample:"However busy I am, I always call my grandmother on Sundays.", sampleZh:"無論多忙，我星期天都會打電話給奶奶。", checkType:"concinv" },
  { en:"What did you like to do when you were little?", hint:"用 When young／When little（省略 I was）", sample:"When young, I liked to draw pictures on the walls.", sampleZh:"小時候，我喜歡在牆上畫畫。", checkType:"ellipsis" },
  { en:"Will it be sunny this weekend? Will you go out?", hint:"用 I hope so／I hope not／I think so／I don't think so", sample:"I hope so. If it is sunny, I will go hiking. I don't think it will rain.", sampleZh:"希望會。如果天氣好，我會去爬山。我想不會下雨。", checkType:"subst" },
  { en:"Compare two places you know, like two cities or two schools.", hint:"用 than that of／than those in", sample:"The weather in Kaohsiung is warmer than that in Taipei.", sampleZh:"高雄的天氣比台北的溫暖。", checkType:"subst" }
];
