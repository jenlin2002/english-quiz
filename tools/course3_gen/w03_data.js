const GRAMMAR_QUESTIONS = [
  { text:"<span class='blank'>______</span> no bus, we had to walk home.", options:["There being","There was","Being","It being"], answer:0, note:"【There being】Because there was no bus → There being no bus。There 要保留；There was 會變成兩個子句只用逗號連接。" },
  { text:"<span class='blank'>______</span> Sunday, the post office was closed.", options:["It being","Being","It is","Been"], answer:0, note:"【It being】Because it was Sunday → It being Sunday。It 不能省略，否則變成「郵局是星期天」。" },
  { text:"The rain <span class='blank'>______</span>, we went out for a walk.", options:["having stopped","has stopped","had stopped","to stop"], answer:0, note:"【主詞＋having p.p.】雨先停、我們才出門：The rain having stopped。" },
  { text:"The sun <span class='blank'>______</span>, the farmers went home.", options:["setting","sets","set it","to set"], answer:0, note:"【主詞＋V-ing】太陽自己在下山（主動）：The sun setting。" },
  { text:"The work <span class='blank'>______</span>, we went to the movies.", options:["done","doing","did","to do"], answer:0, note:"【主詞＋p.p.】工作「被做完」：The work (being) done。" },
  { text:"My parents <span class='blank'>______</span> away, I had to cook dinner by myself.", options:["being","were","been","to be"], answer:0, note:"【主詞＋being】Because my parents were away → My parents being away。" },
  { text:"The bus <span class='blank'>______</span>, we had no choice but to take a taxi.", options:["having left","has left","leaving it","left it"], answer:0, note:"【主詞＋having p.p.】公車已經先開走：The bus having left。" },
  { text:"<span class='blank'>______</span>, we will have a picnic by the river tomorrow.", options:["Weather permitting","Weather permitted","Weather permits","Permitting weather"], answer:0, note:"【慣用】weather permitting＝天氣許可的話。" },
  { text:"<span class='blank'>______</span> speaking, students in this school study very hard.", options:["Generally","General","Generalize","Generation"], answer:0, note:"【慣用】generally speaking＝一般來說，副詞＋speaking。" },
  { text:"<span class='blank'>______</span> from his accent, he must come from the south.", options:["Judging","Judged","Judge","Judgment"], answer:0, note:"【慣用】judging from＝從…判斷。" },
  { text:"<span class='blank'>______</span> his age, my grandfather plays tennis very well.", options:["Considering","Considered","Consider","Being considered"], answer:0, note:"【慣用】considering＋名詞＝考慮到、以…來說。" },
  { text:"All things <span class='blank'>______</span>, it was a successful trip.", options:["considered","considering","consider","to consider"], answer:0, note:"【慣用】all things considered＝全部考慮進去，事情「被」考慮，用 p.p.。" },
  { text:"He sat on the sofa with his arms <span class='blank'>______</span>.", options:["folded","folding","fold","to fold"], answer:0, note:"【with＋受詞＋p.p.】手臂「被交叉」：with his arms folded。" },
  { text:"She ran out of the room with tears <span class='blank'>______</span> down her face.", options:["running","run","ran","to run"], answer:0, note:"【with＋受詞＋V-ing】眼淚自己「在流」：with tears running。" },
  { text:"It's rude to talk with your mouth <span class='blank'>______</span>.", options:["full","filling","fill","fully"], answer:0, note:"【with＋受詞＋形容詞】嘴巴（是）滿的：with your mouth full。" },
  { text:"My brother fell asleep with the TV <span class='blank'>______</span>.", options:["on","opening","open it","turning"], answer:0, note:"【with＋受詞＋副詞】電視（是）開著的：with the TV on。" },
  { text:"With winter <span class='blank'>______</span>, we need to buy some warm clothes.", options:["coming","come","came","comes"], answer:0, note:"【with＋受詞＋V-ing】冬天「快來了」（主動、進行）：With winter coming。" },
  { text:"With so much homework <span class='blank'>______</span>, I can't go out tonight.", options:["to do","doing","did","does"], answer:0, note:"【with＋受詞＋to V】功課「還要做」：With so much homework to do。" },
  { text:"The girl sat in the front row with her eyes <span class='blank'>______</span> on the stage.", options:["fixed","fixing","fix","to fix"], answer:0, note:"【with＋受詞＋p.p.】眼睛「被固定」在舞台上：with her eyes fixed on…。" },
  { text:"Which sentence is CORRECT?", options:["The bell having rung, the students left the classroom.","Having rung, the students left the classroom.","The bell rang, the students left the classroom.","The bell ringing, so the students left the classroom."], answer:0, note:"【綜合】主詞不同要保留 the bell；(B) 變成學生在響，(C) 兩個子句只用逗號，(D) 分詞構句不再加 so。" }
];

const READING_PASSAGE = {
  title:"My Uncle's First Marathon",
  html:`Last November, my uncle ran his first marathon in Taipei. The weather being cold and rainy, many runners stayed home that morning. But my uncle was determined. He stood at the starting line with his hands shaking, not from fear, but from the cold.<br><br>
For the first twenty kilometers, everything went well. Then, his legs aching and his shoes soaked, he began to slow down. "Generally speaking, the last ten kilometers are the hardest," his coach had warned him. With thousands of people cheering along the road, he kept going.<br><br>
At last, the finish line came into view. All his energy used up, he walked the final few meters with tears running down his face. His time was not fast, but he didn't care. Judging from the huge smile in his photo, it was one of the best days of his life. Weather permitting, he plans to run again next year, and this time I will be running beside him.`
};

const READING_QUESTIONS = [
  { type:"閱讀理解", text:"What is the passage mainly about?", options:["How the writer's uncle finished his first marathon","How to train for a marathon in Taipei","Why marathons are dangerous in winter","Why the uncle's coach was angry"], answer:0, note:"【主旨題】全文說叔叔第一次跑馬拉松、跑完的經過。" },
  { type:"閱讀理解", text:"Why did many runners stay home that morning?", options:["The weather was cold and rainy.","The race was canceled.","They were afraid of the uncle.","The starting line was closed."], answer:0, note:"【細節題】The weather being cold and rainy, many runners stayed home。" },
  { type:"閱讀理解", text:"Why were the uncle's hands shaking at the starting line?", options:["He was cold.","He was afraid.","He was angry.","He was hungry."], answer:0, note:"【細節題】not from fear, but from the cold＝不是害怕，是冷。" },
  { type:"閱讀理解", text:"What helped the uncle keep going?", options:["Thousands of people cheering along the road","A new pair of dry shoes","His coach running beside him","A short rest after twenty kilometers"], answer:0, note:"【細節題】With thousands of people cheering along the road, he kept going。" },
  { type:"閱讀理解", text:"What will probably happen next year?", options:["The writer will run the marathon with the uncle if the weather is good.","The uncle will become a running coach.","The uncle will never run again.","The writer will watch the race on TV."], answer:0, note:"【推論題】Weather permitting, he plans to run again…this time I will be running beside him。" },
  { type:"句型判斷", text:"\"The weather being cold and rainy\" is closest in meaning to ______.", options:["Because the weather was cold and rainy","Although the weather was cold and rainy","If the weather is cold and rainy","Unless the weather was cold and rainy"], answer:0, note:"【獨立分詞構句】主詞 the weather 保留，這裡表示原因。" },
  { type:"句型判斷", text:"In \"his legs aching and his shoes soaked,\" why is \"soaked\" used, not \"soaking\"?", options:["The shoes were made wet by the rain.","The shoes were doing the action.","It happened in the future.","\"Soaked\" is an adjective for people only."], answer:0, note:"【主動或被動】鞋子「被」雨淋濕，用 p.p. soaked；腿自己在痛，用 V-ing aching。" },
  { type:"句型判斷", text:"\"All his energy used up\" means ______.", options:["he had no energy left","he had a lot of energy","he used other people's energy","his energy was coming back"], answer:0, note:"【主詞＋p.p.】力氣全部「被用完」了。" },
  { type:"句型判斷", text:"\"with tears running down his face\" tells us ______.", options:["he was crying as he walked","he washed his face after the race","someone else was crying","he was running to wash his face"], answer:0, note:"【with＋受詞＋V-ing】走的時候，眼淚正在流下臉頰。" },
  { type:"句型判斷", text:"\"Weather permitting\" in the last sentence means ______.", options:["if the weather is good enough","because the weather was bad","although the weather is bad","after the weather report"], answer:0, note:"【慣用】weather permitting＝天氣許可的話。" }
];

const CLOZE_PASSAGE = {
  title:"Sports Day Notice",
  html:`Dear students,<br><br>
Sports Day will be held next Friday, (1)<span class='blank'>____</span>. (2)<span class='blank'>____</span> only one running track, each class will have twenty minutes to practice on Wednesday.<br><br>
For your safety, please do not run on the track with your shoelaces (3)<span class='blank'>____</span>. (4)<span class='blank'>____</span>, there will be a prize ceremony in the gym. We hope to see everyone there!<br><br>
The P.E. Department`
};

const CLOZE_QUESTIONS = [
  { type:"克漏字 (1)", text:"選出最適合填入空格 (1) 的字：", options:["weather permitting","weather permitted","the weather permits it to","permitting the weather"], answer:0, note:"【慣用】weather permitting＝天氣許可的話。" },
  { type:"克漏字 (2)", text:"選出最適合填入空格 (2) 的字：", options:["There being","There is","Being","It being"], answer:0, note:"【There being】Because there is only one track → There being only one track。" },
  { type:"克漏字 (3)", text:"選出最適合填入空格 (3) 的字：", options:["untied","untying","to untie","untie"], answer:0, note:"【with＋受詞＋p.p.】鞋帶「被解開」的狀態：with your shoelaces untied。" },
  { type:"克漏字 (4)", text:"選出最適合填入空格 (4) 的字：", options:["All the events finished","All the events finishing","Finished all the events","All the events finish"], answer:0, note:"【主詞＋p.p.】所有項目「被完成」以後：All the events (being) finished。" }
];

const LISTENING_QUESTIONS = [
  {
    type: "看圖辨義", text: "請看照片，點按鈕聽題目與三個選項，選出正確答案。",
    audioQuestion: "Which sentence fits the picture?", image: "../../course2/img/lunch.jpg", imageCredit: "Photo from Pexels (pexels.com)",
    options: ["It being lunchtime, the children are eating together.", "It is lunchtime, the children are eating together.", "Being lunchtime, the children are eating together."], answer: 0,
    note: "【It being】It 要保留；(B) 兩個子句只用逗號，(C) 變成「孩子是午餐時間」，所以答案是 (A)。"
  },
  {
    type: "看圖辨義", text: "請看照片，點按鈕聽題目與三個選項，選出正確答案。",
    audioQuestion: "Which sentence fits the picture?", image: "../../course2/img/soccer.jpg", imageCredit: "Photo from Pexels (pexels.com)",
    options: ["The ball lying on the grass, the boy is about to kick it.", "The ball lies on the grass, the boy is about to kick it.", "Lying on the grass, the boy is about to kick the ball."], answer: 0,
    note: "【主詞＋V-ing】主詞 the ball 要保留；(C) 變成男孩躺在草地上，所以答案是 (A)。"
  },
  {
    type: "看圖辨義", text: "請看照片，點按鈕聽題目與三個選項，選出正確答案。",
    audioQuestion: "Which sentence fits the picture?", image: "../../course2/img/laptop.jpg", imageCredit: "Photo from Pexels (pexels.com)",
    options: ["The person is typing on a laptop with a cup of coffee beside it.", "The person is typing on a laptop with beside it a cup of coffee.", "The person is typing on a laptop with a cup of coffee to beside it."], answer: 0,
    note: "【with＋受詞＋介系詞片語】with a cup of coffee beside it，所以答案是 (A)。"
  },
  {
    type: "看圖辨義", text: "請看照片，點按鈕聽題目與三個選項，選出正確答案。",
    audioQuestion: "Which sentence fits the picture?", image: "../../course2/img/grocery.jpg", imageCredit: "Photo from Pexels (pexels.com)",
    options: ["The shopper is reaching for a jar with one arm raised high.", "The shopper is reaching for a jar with one arm raising high.", "The shopper is reaching for a jar with raised one arm high."], answer: 0,
    note: "【with＋受詞＋p.p.】手臂「被舉高」：with one arm raised，所以答案是 (A)。"
  },
  {
    type: "看圖辨義", text: "請看照片，點按鈕聽題目與三個選項，選出正確答案。",
    audioQuestion: "Which sentence fits the picture?", image: "../../course2/img/girls-reading.jpg", imageCredit: "Photo from Pexels (pexels.com)",
    options: ["Two girls are reading with their books held up in front of them.", "Two girls are reading with their books holding up in front of them.", "Two girls are reading with held up their books in front of them."], answer: 0,
    note: "【with＋受詞＋p.p.】書「被拿起來」：with their books held up，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽題目與三個選項，選出最適合的回答。",
    audioQuestion: "What are we doing tomorrow?", options: ["Weather permitting, we'll go to the beach.", "The weather was nice yesterday.", "Yes, I'll permit you."], answer: 0,
    note: "【weather permitting】天氣許可的話我們去海邊，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽題目與三個選項，選出最適合的回答。",
    audioQuestion: "How did your brother look when he came home?", options: ["He walked in with his clothes covered in mud.", "He looks like our father.", "He came home by bus."], answer: 0,
    note: "【with＋受詞＋p.p.】問他回家時的樣子：衣服沾滿泥巴，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽題目與三個選項，選出最適合的回答。",
    audioQuestion: "Why did you take a taxi this morning?", options: ["There being no buses on the holiday, I had no choice.", "I'll take a taxi tomorrow.", "Taxis are yellow in New York."], answer: 0,
    note: "【There being】因為假日沒有公車，只好搭計程車，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽題目與三個選項，選出最適合的回答。",
    audioQuestion: "Is the new restaurant any good?", options: ["Generally speaking, the food is great, but it's a bit expensive.", "Yes, it's very new.", "I'm good, thanks."], answer: 0,
    note: "【generally speaking】一般來說菜很好吃，回答了餐廳好不好，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽對話，選出最適合的答案。",
    audioQuestion: "A woman says, The meeting over, can we go home now? A man says, Yes, but please turn off the lights first. What does the man ask the woman to do?",
    options: ["Turn off the lights", "Start the meeting", "Stay late at work"], answer: 0,
    note: "【主詞＋形容詞】The meeting over＝會開完了；男生請她先關燈，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽對話，選出最適合的答案。",
    audioQuestion: "A man says, Why is the baby crying? A woman says, He woke up with his diaper wet. I'll change it now. Why is the baby crying?",
    options: ["His diaper is wet.", "He is hungry.", "He wants to sleep."], answer: 0,
    note: "【with＋受詞＋形容詞】with his diaper wet＝尿布濕了，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽對話，選出最適合的答案。",
    audioQuestion: "A girl says, Judging from those dark clouds, it's going to rain soon. A boy says, Then let's take our umbrellas. What does the girl think?",
    options: ["It will rain soon.", "The clouds are beautiful.", "They should stay home."], answer: 0,
    note: "【judging from】從烏雲判斷快下雨了，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽對話，選出最適合的答案。",
    audioQuestion: "A boy says, My homework finished, I'm going to play basketball. A girl says, Have fun, and don't come home too late. What is true about the boy?",
    options: ["He has finished his homework.", "He is doing his homework now.", "He will finish his homework after basketball."], answer: 0,
    note: "【主詞＋p.p.】My homework finished＝功課已經做完，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "（進階）請點按鈕聽廣播，選出最合理的答案。",
    audioQuestion: "Attention, shoppers. The store closing in fifteen minutes, please bring your items to the checkout counters. With the parking lot under repair, please leave through the north gate. Thank you for shopping with us. How should shoppers leave the store?",
    options: ["Through the north gate", "Through the parking lot", "Through the checkout counters only"], answer: 0,
    note: "【with＋受詞＋介系詞片語】停車場在維修，請從北門離開，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "（進階）請點按鈕聽新聞，選出最合理的答案。",
    audioQuestion: "In today's news, a hiker who had been lost in the mountains for two days was found yesterday. Her phone battery dead, she could not call for help. Rescuers found her sitting under a tree with her leg injured. Why couldn't the hiker call for help?",
    options: ["Her phone battery was dead.", "She was sitting under a tree.", "Her leg was injured."], answer: 0,
    note: "【主詞＋形容詞】Her phone battery dead＝手機沒電，所以不能求救，答案是 (A)。"
  }
];

const VOCAB_QUESTIONS = [
  { word:"permit", text:"permit 這個字的中文意思最接近：", options:["允許","承諾","表演","懲罰"], answer:0, note:"permit (v.) 允許；weather permitting＝天氣許可的話；名詞 permission。",
    example:"Weather permitting, we will go hiking tomorrow.", exampleZh:"天氣許可的話，我們明天去爬山。",
    scrambleSentence:"Smoking is not permitted in the building.", zh:"大樓內不允許吸菸。" },
  { word:"determined", text:"determined 這個字的中文意思最接近：", options:["下定決心的","失望的","危險的","有名的"], answer:0, note:"determined (adj.) 下定決心的；be determined to V；動詞 determine。",
    example:"But my uncle was determined.", exampleZh:"但我叔叔已經下定決心。",
    scrambleSentence:"She is determined to win the race.", zh:"她下定決心要贏得比賽。" },
  { word:"soak", text:"soak 這個字的中文意思最接近：", options:["浸濕、泡","沉沒","解決","嘗試"], answer:0, note:"soak (v.) 浸濕、泡；be soaked＝濕透了。",
    example:"His shoes soaked, he began to slow down.", exampleZh:"他的鞋子濕透了，他開始慢下來。",
    scrambleSentence:"We got soaked in the heavy rain.", zh:"我們在大雨中全身濕透。" },
  { word:"ache", text:"ache 這個字的中文意思最接近：", options:["疼痛","年紀","動作","到達"], answer:0, note:"ache (v./n.) 疼痛；headache、toothache、stomachache。",
    example:"His legs aching, he began to slow down.", exampleZh:"他的腿很痠痛，他開始慢下來。",
    scrambleSentence:"My back aches after the long trip.", zh:"長途旅行後我的背很痛。" },
  { word:"cheer", text:"cheer 這個字的中文意思最接近：", options:["歡呼、加油","欺騙","檢查","選擇"], answer:0, note:"cheer (v./n.) 歡呼、加油；cheer for 人；cheerful (adj.) 開心的。",
    example:"With thousands of people cheering, he kept going.", exampleZh:"數千人在加油，他繼續跑下去。",
    scrambleSentence:"The fans cheered for their team.", zh:"球迷們為他們的隊伍加油。" },
  { word:"accent", text:"accent 這個字的中文意思最接近：", options:["口音","意外","帳戶","接受"], answer:0, note:"accent (n.) 口音、腔調；speak with an accent。",
    example:"Judging from his accent, he must be from Tainan.", exampleZh:"從他的口音判斷，他一定是台南人。",
    scrambleSentence:"She speaks English with a British accent.", zh:"她說英文帶有英國腔。" },
  { word:"fold", text:"fold 這個字的中文意思最接近：", options:["摺疊、交叉（手臂）","跟隨","失敗","握住"], answer:0, note:"fold (v.) 摺疊；with one's arms folded＝雙手交叉。",
    example:"He sat on the sofa with his arms folded.", exampleZh:"他雙手交叉坐在沙發上。",
    scrambleSentence:"Please fold the paper in half.", zh:"請把紙對摺。" },
  { word:"injure", text:"injure 這個字的中文意思最接近：", options:["使受傷","邀請","改善","打擾"], answer:0, note:"injure (v.) 使受傷；be injured＝受傷；injury (n.) 傷害。",
    example:"Rescuers found her with her leg injured.", exampleZh:"救難人員發現她時，她的腿受了傷。",
    scrambleSentence:"Two people were injured in the accident.", zh:"有兩個人在這起事故中受傷。" },
  { word:"ceremony", text:"ceremony 這個字的中文意思最接近：", options:["典禮、儀式","學期","證書","比賽"], answer:0, note:"ceremony (n.) 典禮；prize ceremony＝頒獎典禮、graduation ceremony＝畢業典禮。",
    example:"All the events finished, there will be a prize ceremony.", exampleZh:"所有項目結束後，會有頒獎典禮。",
    scrambleSentence:"My parents came to my graduation ceremony.", zh:"我爸媽來參加我的畢業典禮。" },
  { word:"generally", text:"generally 這個字的中文意思最接近：", options:["一般來說、通常","慷慨地","溫柔地","最後"], answer:0, note:"generally (adv.) 一般來說；generally speaking；general (adj.) 一般的。",
    example:"Generally speaking, the last ten kilometers are the hardest.", exampleZh:"一般來說，最後十公里最難。",
    scrambleSentence:"I generally get up at six on weekdays.", zh:"平日我通常六點起床。" }
];

const SPEAKING_QUESTIONS = [
  { en:"What did your family do on a holiday? Explain why, using It being… or There being….", hint:"用 It being + 名詞／There being + 名詞, 主要子句", sample:"It being a holiday, my family went to the beach.", sampleZh:"因為是假日，我們全家去了海邊。", checkType:"absolute" },
  { en:"Tell me what you did after you finished something. Keep the subject of the first part.", hint:"用 主詞 + 過去分詞（My homework finished）, I…", sample:"My homework finished, I played basketball with my friends.", sampleZh:"功課寫完以後，我和朋友去打籃球。", checkType:"absolute" },
  { en:"Give your opinion about your school.", hint:"用 Generally speaking／Judging from／Considering 開頭", sample:"Generally speaking, the teachers at my school are very kind.", sampleZh:"一般來說，我們學校的老師都很親切。", checkType:"ptcidiom" },
  { en:"Describe how someone in your family sleeps, reads, or watches TV.", hint:"用 with + 受詞 + 分詞／副詞（with the TV on）", sample:"My dad often falls asleep with the TV on.", sampleZh:"我爸爸常常開著電視就睡著了。", checkType:"withac" },
  { en:"Describe your favorite photo of yourself.", hint:"用 with + 受詞 + 過去分詞（with my arms raised）", sample:"In this photo, I am standing on the beach with my arms raised.", sampleZh:"在這張照片裡，我舉著雙手站在海灘上。", checkType:"withac" }
];
