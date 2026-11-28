const GRAMMAR_QUESTIONS = [
  { text:"The students in the back row <span class='blank'>______</span> not listening to the teacher.", options:["were","was","is","has"], answer:0, note:"【主詞動詞一致】括起 in the back row，主詞是 students（複數），用 were。" },
  { text:"The price of these shoes <span class='blank'>______</span> too high for me.", options:["is","are","were","have"], answer:0, note:"【主詞動詞一致】括起 of these shoes，主詞是 price（單數），用 is。" },
  { text:"The man <span class='blank'>______</span> by the window is my uncle.", options:["standing","stands","stood","is standing"], answer:0, note:"【分詞片語】句子已經有主要動詞 is，修飾 the man 要用分詞 standing（= who is standing）。" },
  { text:"The letters <span class='blank'>______</span> in the old box were over fifty years old.", options:["found","finding","find","were found"], answer:0, note:"【分詞片語】信是「被找到」，用過去分詞 found 修飾 letters；主要動詞是 were。" },
  { text:"One of the girls who <span class='blank'>______</span> in the choir is my cousin.", options:["sing","sings","is singing","singing"], answer:0, note:"【關係子句】who 的先行詞是 the girls（複數），子句動詞用 sing；主要動詞 is 配 One。" },
  { text:"One of the girls who sing in the choir <span class='blank'>______</span> my cousin.", options:["is","are","were","be"], answer:0, note:"【主詞動詞一致】括起 of the girls who sing in the choir，主詞是 One，用 is。" },
  { text:"<span class='blank'>______</span> a lot of books helps you write better.", options:["Reading","Read","Reads","To reading"], answer:0, note:"【動名詞當主詞】主要動詞是 helps，前面要名詞性的主詞：Reading a lot of books。" },
  { text:"<span class='blank'>______</span> he said at the meeting surprised everyone.", options:["What","That","Which","It"], answer:0, note:"【名詞子句】said 後面缺受詞，用 What（= the thing that）：What he said 當主詞。" },
  { text:"<span class='blank'>______</span> she will come or not is still unknown.", options:["Whether","If","That","What"], answer:0, note:"【名詞子句】句首當主詞、後面有 or not，用 Whether；If 不能放句首當主詞。" },
  { text:"It is important <span class='blank'>______</span> enough sleep before an exam.", options:["to get","get","getting to","got"], answer:0, note:"【虛主詞 It】真正的主詞是 to get enough sleep，用不定詞。" },
  { text:"The town <span class='blank'>______</span> my grandmother grew up is near the sea.", options:["where","which","who","what"], answer:0, note:"【關係副詞】先行詞 town 是地點，後面 my grandmother grew up 句子完整，用 where。" },
  { text:"<span class='blank'>______</span> the bus was late, we still arrived on time.", options:["Although","Because","But","Despite"], answer:0, note:"【副詞子句】前後意思相反，後面是子句，用 Although；Despite 後面接名詞，But 不放句首接兩個子句。" },
  { text:"My aunt, <span class='blank'>______</span> in a hospital in Taipei, is very busy.", options:["a nurse","is a nurse","who a nurse","she is a nurse"], answer:0, note:"【同位語】兩個逗號中間補充說明 my aunt 的身分，用名詞片語 a nurse。" },
  { text:"The boy <span class='blank'>______</span> the window ran away.", options:["who broke","broke","breaks","was broken"], answer:0, note:"【關係子句】主要動詞是 ran，修飾 the boy 要用關係子句 who broke。" },
  { text:"The best way to learn new words <span class='blank'>______</span> to use them often.", options:["is","are","to be","being"], answer:0, note:"【主詞動詞一致】主詞是 The best way（括起 to learn new words），用 is。" },
  { text:"The number of students who walk to school <span class='blank'>______</span> getting smaller.", options:["is","are","have","were"], answer:0, note:"【主詞動詞一致】the number of… 的主詞是 number，用單數 is。" },
  { text:"All the people <span class='blank'>______</span> to the wedding were asked to wear white.", options:["invited","inviting","invite","were invited"], answer:0, note:"【分詞片語】賓客是「被邀請」，用過去分詞 invited 修飾；主要動詞是 were asked。" },
  { text:"<span class='blank'>______</span> catch the first train, she got up at five.", options:["To","For","So","In order"], answer:0, note:"【不定詞片語】句首 To V 表示目的：為了趕上第一班火車。In order 後面還要加 to。" },
  { text:"The reason <span class='blank'>______</span> he quit his job is not clear.", options:["why","which","what","because"], answer:0, note:"【關係副詞】the reason 後面接 why 引導的子句；主要動詞是 is。" },
  { text:"Each of the rooms in the hotel <span class='blank'>______</span> its own bathroom.", options:["has","have","are having","having"], answer:0, note:"【主詞動詞一致】each of + 複數名詞，主詞是 Each，用單數 has。" }
];

const READING_PASSAGE = {
  title:"Night Markets in Taiwan",
  html:`Night markets, which can be found in almost every city in Taiwan, are one of the best places to experience local culture. Visitors walking through the crowded lanes can try dozens of snacks, from stinky tofu to bubble tea, at prices much lower than those in restaurants.<br><br>
What makes night markets special is not only the food but also the atmosphere. Families who come after work, students looking for cheap dinners, and tourists holding their phones all share the same small space. Although some people complain about the noise and the trash, most agree that night markets show the friendly and lively side of Taiwanese life. In recent years, several cities have introduced rules requiring stalls to reduce plastic waste, a change that many visitors have welcomed.`
};

const READING_QUESTIONS = [
  { type:"閱讀理解", text:"What is the passage mainly about?", options:["Why night markets are a good way to experience Taiwanese culture","How to open a stall in a night market","Why restaurants are more expensive than night markets","The history of bubble tea"], answer:0, note:"【主旨題】第一句就說夜市是體驗在地文化最好的地方之一，後面說明原因。" },
  { type:"閱讀理解", text:"According to the passage, what can visitors do at night markets?", options:["Try many kinds of snacks at low prices","Eat in quiet restaurants","Buy cars and furniture","Watch movies for free"], answer:0, note:"【細節題】can try dozens of snacks… at prices much lower than those in restaurants。" },
  { type:"閱讀理解", text:"Which of the following is NOT mentioned as a group of people at night markets?", options:["Teachers grading homework","Families who come after work","Students looking for cheap dinners","Tourists holding their phones"], answer:0, note:"【NOT 題】文中提到家庭、學生、觀光客，沒有提到改作業的老師。" },
  { type:"閱讀理解", text:"What do some people complain about?", options:["The noise and the trash","The high prices","The bad food","The long opening hours"], answer:0, note:"【細節題】some people complain about the noise and the trash。" },
  { type:"閱讀理解", text:"What can we infer about the new rules on plastic waste?", options:["Many visitors are happy about them.","Most stalls closed because of them.","Tourists stopped coming.","They made the food more expensive."], answer:0, note:"【推論題】a change that many visitors have welcomed，表示很多遊客樂見這個改變。" },
  { type:"句子主幹", text:"In the first sentence, what is the main verb of the sentence \"Night markets, which can be found…, are one of the best places…\"?", options:["are","can be found","experience","found"], answer:0, note:"【拆句】括起 which can be found in almost every city in Taiwan，主幹是 Night markets are one of the best places。" },
  { type:"句子主幹", text:"In \"Visitors walking through the crowded lanes can try dozens of snacks,\" what is the subject?", options:["Visitors","walking","the crowded lanes","dozens of snacks"], answer:0, note:"【拆句】walking through the crowded lanes 是修飾 Visitors 的分詞片語，主詞是 Visitors。" },
  { type:"句子主幹", text:"In \"What makes night markets special is not only the food but also the atmosphere,\" what is the subject?", options:["What makes night markets special","night markets","the food","the atmosphere"], answer:0, note:"【名詞子句當主詞】整個 What makes night markets special（讓夜市特別的東西）是主詞，動詞是 is。" },
  { type:"句子主幹", text:"In the sentence about families, students, and tourists, what is the main verb?", options:["share","come","looking","holding"], answer:0, note:"【拆句】三個主詞都帶著修飾語（who come…、looking…、holding…），主要動詞是 share。" },
  { type:"句子主幹", text:"In the last sentence, what does \"a change that many visitors have welcomed\" refer to?", options:["The rules requiring stalls to reduce plastic waste","The noise in night markets","The low prices of snacks","The crowded lanes"], answer:0, note:"【同位語】逗號後的 a change… 是補充說明前面的「要求攤販減少塑膠垃圾的規定」。" }
];

const CLOZE_PASSAGE = {
  title:"A Volunteer Program",
  html:`The volunteers (1)<span class='blank'>____</span> at the animal shelter every weekend have helped hundreds of dogs find new homes. One of the volunteers, (2)<span class='blank'>____</span> started working there three years ago, says the work is tiring but meaningful.<br><br>
(3)<span class='blank'>____</span> she enjoys most is seeing a shy dog become friendly. The number of people who want to adopt pets (4)<span class='blank'>____</span> growing every year.`
};

const CLOZE_QUESTIONS = [
  { type:"克漏字 (1)", text:"選出最適合填入空格 (1) 的字：", options:["working","work","worked","are working"], answer:0, note:"【分詞片語】主要動詞是 have helped，空格修飾 volunteers，用 working（= who work）。" },
  { type:"克漏字 (2)", text:"選出最適合填入空格 (2) 的字：", options:["who","which","she","that"], answer:0, note:"【關係子句】逗號後補充說明人，用 who；非限定用法不能用 that。" },
  { type:"克漏字 (3)", text:"選出最適合填入空格 (3) 的字：", options:["What","That","Which","It"], answer:0, note:"【名詞子句】enjoys 後面缺受詞，用 What 引導名詞子句當主詞。" },
  { type:"克漏字 (4)", text:"選出最適合填入空格 (4) 的字：", options:["is","are","have","were"], answer:0, note:"【主詞動詞一致】the number of… 主詞是 number，用 is。" }
];

const LISTENING_QUESTIONS = [
  {
    type: "看圖辨義", text: "請看照片，點按鈕聽題目與三個選項，選出正確答案。",
    audioQuestion: "Which sentence describes the picture?", image: "../../course2/img/library.jpg", imageCredit: "Photo from Pexels (pexels.com)",
    options: ["The shelves filled with books stretch along the wall.", "The shelves filled with books is stretching along the wall.", "The shelves fill with books stretching along the wall."], answer: 0,
    note: "【分詞片語】filled with books 修飾 shelves，主要動詞 stretch 配複數主詞，所以答案是 (A)。"
  },
  {
    type: "看圖辨義", text: "請看照片，點按鈕聽題目與三個選項，選出正確答案。",
    audioQuestion: "Which sentence describes the picture?", image: "../../course2/img/grocery.jpg", imageCredit: "Photo from Pexels (pexels.com)",
    options: ["The fruit and vegetables on display look fresh.", "The fruit and vegetables on display looks freshly.", "The fruit and vegetables displaying look fresh."], answer: 0,
    note: "【主幹】主詞是 fruit and vegetables（複數），連綴動詞 look 接形容詞 fresh，所以答案是 (A)。"
  },
  {
    type: "看圖辨義", text: "請看照片，點按鈕聽題目與三個選項，選出正確答案。",
    audioQuestion: "Which sentence describes the picture?", image: "../../course2/img/lunch.jpg", imageCredit: "Photo from Pexels (pexels.com)",
    options: ["The students sitting at the table are having lunch together.", "The students sat at the table are having lunch together.", "The students sitting at the table is having lunch together."], answer: 0,
    note: "【分詞片語＋一致】sitting at the table 修飾 students，主要動詞用複數 are，所以答案是 (A)。"
  },
  {
    type: "看圖辨義", text: "請看照片，點按鈕聽題目與三個選項，選出正確答案。",
    audioQuestion: "Which sentence describes the picture?", image: "../../course2/img/laptop.jpg", imageCredit: "Photo from Pexels (pexels.com)",
    options: ["The woman, who is working on a laptop, seems focused.", "The woman, which is working on a laptop, seems focused.", "The woman, who working on a laptop, seems focused."], answer: 0,
    note: "【關係子句】指人用 who，子句要有完整動詞 is working，所以答案是 (A)。"
  },
  {
    type: "看圖辨義", text: "請看照片，點按鈕聽題目與三個選項，選出正確答案。",
    audioQuestion: "Which sentence describes the picture?", image: "../../course2/img/soccer.jpg", imageCredit: "Photo from Pexels (pexels.com)",
    options: ["The player chasing the ball is trying to score.", "The player chased the ball is trying to score.", "The player chasing the ball are trying to score."], answer: 0,
    note: "【分詞片語】chasing the ball 修飾 player，主要動詞 is trying，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽題目與三個選項，選出最適合的回答。",
    audioQuestion: "Who is the woman talking to the principal?", options: ["She's our new English teacher.", "She talked to him yesterday.", "Yes, she is talking."], answer: 0,
    note: "【拆句】主幹是 Who is the woman?，talking to the principal 只是修飾，問「她是誰」，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽題目與三個選項，選出最適合的回答。",
    audioQuestion: "What did the book you borrowed from the library talk about?", options: ["It was about the history of tea.", "I borrowed it last week.", "The library is closed today."], answer: 0,
    note: "【拆句】主幹是 What did the book talk about?，問書的內容，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽題目與三個選項，選出最適合的回答。",
    audioQuestion: "Where is the restaurant that you told me about last week?", options: ["It's on the corner of Main Street.", "I told you last week.", "The food there is great."], answer: 0,
    note: "【拆句】主幹是 Where is the restaurant?，問地點，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽題目與三個選項，選出最適合的回答。",
    audioQuestion: "When does the bus that goes to the airport leave?", options: ["Every twenty minutes, starting at six.", "It goes to the airport.", "At Terminal Two."], answer: 0,
    note: "【拆句】主幹是 When does the bus leave?，問時間，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽對話，選出最適合的答案。",
    audioQuestion: "A man says, The jacket I ordered online last week finally arrived, but it's too small. A woman says, You should send it back and ask for a bigger size. What is the man's problem?",
    options: ["His jacket doesn't fit.", "His jacket hasn't arrived.", "He lost his jacket."], answer: 0,
    note: "【轉折】but it's too small，外套太小、不合身，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽對話，選出最適合的答案。",
    audioQuestion: "A woman says, The concert that we were planning to go to has been moved to next month. A man says, That's fine. I was going to be busy this weekend anyway. What happened to the concert?",
    options: ["It was postponed.", "It was canceled.", "It was sold out."], answer: 0,
    note: "【拆句】主幹 The concert has been moved to next month＝延期，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽對話，選出最適合的答案。",
    audioQuestion: "A boy says, What I need right now is a long nap. A girl says, I know. The math test we took this morning was really hard. How does the boy probably feel?",
    options: ["Tired", "Hungry", "Excited"], answer: 0,
    note: "【名詞子句】What I need right now is a long nap＝他現在最需要睡個長午覺，所以很累，答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽對話，選出最適合的答案。",
    audioQuestion: "A woman says, The man sitting next to me on the train kept talking on the phone. A man says, That must have been annoying. Who was talking on the phone?",
    options: ["A man on the train", "The woman", "The train driver"], answer: 0,
    note: "【分詞片語】The man sitting next to me 是主詞，講電話的是坐在她旁邊的男人，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "（進階）請點按鈕聽廣播，選出最合理的答案。",
    audioQuestion: "Good morning, passengers. The train scheduled to leave for Kaohsiung at nine fifteen will depart from Platform Three instead of Platform Five. Passengers who have reserved seats should board at the front of the train. Where will the train to Kaohsiung leave from?",
    options: ["Platform Three", "Platform Five", "Platform Nine"], answer: 0,
    note: "【拆句】主幹 The train will depart from Platform Three instead of Platform Five，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "（進階）請點按鈕聽分享，選出最合理的答案。",
    audioQuestion: "Hi, everyone. The person who changed my life is my high school coach. Although I was not a talented runner, he never gave up on me. What he taught me was that hard work matters more than talent. What lesson did the speaker learn?",
    options: ["Hard work is more important than talent.", "Running is the best sport.", "Talent is everything."], answer: 0,
    note: "【名詞子句】What he taught me was that hard work matters more than talent，所以答案是 (A)。"
  }
];

const VOCAB_QUESTIONS = [
  { word:"structure", text:"structure 這個字的中文意思最接近：", options:["結構","溫度","表演","交通"], answer:0, note:"structure (n.) 結構；sentence structure = 句子結構。",
    example:"Understanding sentence structure helps you read faster.", exampleZh:"了解句子結構能幫助你讀得更快。",
    scrambleSentence:"The structure of this building is very strong.", zh:"這棟建築物的結構非常堅固。" },
  { word:"atmosphere", text:"atmosphere 這個字的中文意思最接近：", options:["氣氛","價格","攤位","垃圾"], answer:0, note:"atmosphere (n.) 氣氛；也有「大氣層」的意思。",
    example:"The atmosphere at the night market is lively.", exampleZh:"夜市的氣氛很熱鬧。",
    scrambleSentence:"I love the relaxing atmosphere of this cafe.", zh:"我喜歡這家咖啡店輕鬆的氣氛。" },
  { word:"experience", text:"experience 這個字的中文意思最接近：", options:["體驗、經驗","實驗","期待","解釋"], answer:0, note:"experience (n./v.) 經驗、體驗；work experience = 工作經驗。",
    example:"Traveling alone was a great experience for me.", exampleZh:"獨自旅行對我來說是很棒的經驗。",
    scrambleSentence:"You can experience local culture at the market.", zh:"你可以在市場體驗在地文化。" },
  { word:"crowded", text:"crowded 這個字的中文意思最接近：", options:["擁擠的","空曠的","乾淨的","昂貴的"], answer:0, note:"crowded (adj.) 擁擠的；crowd (n.) 人群。",
    example:"The MRT is always crowded in the morning.", exampleZh:"早上的捷運總是很擁擠。",
    scrambleSentence:"The beach was crowded with tourists.", zh:"海灘擠滿了遊客。" },
  { word:"complain", text:"complain 這個字的中文意思最接近：", options:["抱怨","稱讚","比較","完成"], answer:0, note:"complain (v.) 抱怨；complain about + 事情；名詞是 complaint。",
    example:"My neighbors complained about the noise.", exampleZh:"我的鄰居抱怨噪音。",
    scrambleSentence:"She never complains about her heavy work.", zh:"她從不抱怨她繁重的工作。" },
  { word:"introduce", text:"introduce 這個字的中文意思最接近：", options:["引進、介紹","減少","拒絕","打擾"], answer:0, note:"introduce (v.) 介紹；引進（新制度、新規定）；名詞是 introduction。",
    example:"The city introduced new rules for recycling.", exampleZh:"這座城市引進了新的回收規定。",
    scrambleSentence:"Let me introduce my friend to you.", zh:"讓我把我的朋友介紹給你。" },
  { word:"reduce", text:"reduce 這個字的中文意思最接近：", options:["減少","增加","維修","報名"], answer:0, note:"reduce (v.) 減少；名詞是 reduction。",
    example:"We should reduce plastic waste.", exampleZh:"我們應該減少塑膠垃圾。",
    scrambleSentence:"Walking more can reduce stress.", zh:"多走路可以減輕壓力。" },
  { word:"meaningful", text:"meaningful 這個字的中文意思最接近：", options:["有意義的","無聊的","危險的","便宜的"], answer:0, note:"meaningful (adj.) 有意義的；meaning (n.) 意思、意義。",
    example:"Helping others is meaningful work.", exampleZh:"幫助別人是有意義的工作。",
    scrambleSentence:"We had a meaningful talk last night.", zh:"我們昨晚有一場很有意義的談話。" },
  { word:"adopt", text:"adopt 這個字的中文意思最接近：", options:["領養、採用","放棄","出租","拜訪"], answer:0, note:"adopt (v.) 領養；採用（方法）；名詞是 adoption。",
    example:"They adopted a dog from the shelter.", exampleZh:"他們從收容所領養了一隻狗。",
    scrambleSentence:"Our school adopted a new teaching method.", zh:"我們學校採用了新的教學方法。" },
  { word:"influence", text:"influence 這個字的中文意思最接近：", options:["影響","通知","收入","邀請"], answer:0, note:"influence (n./v.) 影響；have an influence on = 對…有影響。",
    example:"My grandfather had a great influence on me.", exampleZh:"我的爺爺對我影響很大。",
    scrambleSentence:"Friends can influence the way we think.", zh:"朋友會影響我們思考的方式。" }
];

const SPEAKING_QUESTIONS = [
  { en:"Who is the person that has influenced you the most? Tell me about this person.", hint:"用 The person who… is…，再補一句理由", sample:"The person who has influenced me the most is my grandfather. He taught me to be patient and honest.", sampleZh:"影響我最多的人是我的爺爺。他教我要有耐心、要誠實。", checkType:"relwho" },
  { en:"What is a place where you feel relaxed? Describe it.", hint:"用 The place where… is…，再說兩句完整的句子", sample:"The place where I feel most relaxed is my bedroom. It is quiet, and I can listen to music there.", sampleZh:"我覺得最放鬆的地方是我的房間。那裡很安靜，我可以在那裡聽音樂。", checkType:"fullsent" },
  { en:"What do you like most about your school?", hint:"用 What I like most about… is…", sample:"What I like most about my school is the library. It has a lot of interesting books.", sampleZh:"我最喜歡學校的地方是圖書館。那裡有很多有趣的書。", checkType:"whatc" },
  { en:"Why do many people enjoy visiting night markets? Give a reason and an example.", hint:"用「回答 + because 理由 + For example 例子」", sample:"Many people enjoy visiting night markets because the food is cheap and delicious. For example, I can buy a big bowl of noodles for only fifty dollars.", sampleZh:"很多人喜歡逛夜市，因為食物便宜又好吃。例如，我只要五十元就能買一大碗麵。", checkType:"reasonex" },
  { en:"Imagine a picture of students sitting in a library. Describe the picture.", hint:"用 In this picture…、There are…、分詞片語 sitting / reading", sample:"In this picture, there are some students sitting in a library. A girl sitting by the window is reading a book.", sampleZh:"這張圖裡有幾個學生坐在圖書館裡。一個坐在窗邊的女孩正在看書。", checkType:"describe" }
];
