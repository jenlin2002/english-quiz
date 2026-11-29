const GRAMMAR_QUESTIONS = [
  { text:"The hotel was expensive. <span class='blank'>______</span>, the room was small and dirty.", options:["Moreover","However","Instead","For example"], answer:0, note:"【補充】前後都是缺點，用 Moreover（而且）。" },
  { text:"Jack studied very hard. <span class='blank'>______</span>, he failed the test.", options:["However","Therefore","Moreover","In other words"], answer:0, note:"【對比】很努力卻沒過，前後相反，用 However。" },
  { text:"It snowed heavily all night. <span class='blank'>______</span>, schools were closed the next day.", options:["As a result","In contrast","For instance","Besides"], answer:0, note:"【因果】下大雪 → 學校停課，用 As a result。" },
  { text:"My brother isn't lazy. <span class='blank'>______</span>, he is the hardest worker in our family.", options:["On the contrary","On the other hand","For example","As a result"], answer:0, note:"【正好相反】前面說法（懶）是錯的，用 On the contrary。" },
  { text:"Living in the city is convenient. <span class='blank'>______</span>, it can be noisy and crowded.", options:["On the other hand","On the contrary","Therefore","Moreover"], answer:0, note:"【另一方面】兩面都對（方便／吵），用 On the other hand。" },
  { text:"Many animals sleep in winter. <span class='blank'>______</span>, bears may sleep for months.", options:["For example","However","Instead","In contrast"], answer:0, note:"【舉例】熊是冬眠動物的例子，用 For example。" },
  { text:"Ben is a night owl. <span class='blank'>______</span>, he often stays up until 2 a.m.", options:["In other words","Nevertheless","Instead","On the contrary"], answer:0, note:"【換句話說】夜貓子＝很晚睡，用 In other words。" },
  { text:"We didn't take the MRT. <span class='blank'>______</span>, we rode our bikes to the park.", options:["Instead","Instead of","Besides","As a result"], answer:0, note:"【替代】沒搭捷運，改騎單車：Instead（副詞）；instead of 後面要接名詞。" },
  { text:"Mix the eggs and sugar. <span class='blank'>______</span>, heat the oven to 180 degrees.", options:["Meanwhile","In contrast","For instance","On the contrary"], answer:0, note:"【順序】同時預熱烤箱：Meanwhile。" },
  { text:"<span class='blank'>______</span>, regular exercise makes both our bodies and minds healthier.", options:["In short","For example","Instead","On the contrary"], answer:0, note:"【結論】總結全段：In short。" },
  { text:"Which sentence is punctuated CORRECTLY?", options:["The road was icy; however, he drove carefully.","The road was icy, however he drove carefully.","The road was icy however, he drove carefully.","The road was icy, however, he drove carefully."], answer:0, note:"【標點】however 是副詞，前面用分號（或句號），後面加逗號。" },
  { text:"I had a bad cold, <span class='blank'>______</span> I stayed home all day.", options:["so","therefore","however","moreover"], answer:0, note:"【連接詞】只用逗號連兩個子句，要用連接詞 so；therefore 前面要用分號或句號。" },
  { text:"I have a cat and a parrot. The <span class='blank'>______</span> can say \"hello.\"", options:["latter","later","former","last"], answer:0, note:"【the latter】會說 hello 的是鸚鵡（後者）。latter 和 later 不同。" },
  { text:"Tea and coffee are both popular. The former comes from China; the <span class='blank'>______</span> comes from Africa.", options:["latter","former","later","other one"], answer:0, note:"【the former／the latter】前者茶、後者咖啡。" },
  { text:"Some students copy answers from the Internet. <span class='blank'>______</span> is unfair to others.", options:["This behavior","These behavior","Such behaviors it","This behaviors"], answer:0, note:"【摘要名詞】behavior 不可數，用 This behavior 包住前一句。" },
  { text:"The city built a new park last year. <span class='blank'>______</span> has made the neighborhood much nicer.", options:["This change","These changes","It's change","Such a changes"], answer:0, note:"【摘要名詞】單數的 This change＝蓋新公園這件事。" },
  { text:"Elephants have excellent memories. <span class='blank'>______</span> can remember friends for many years.", options:["They","It","He","This"], answer:0, note:"【指稱】elephants 是複數，用 They。" },
  { text:"Taipei 101 opened in 2004. For several years, <span class='blank'>______</span> was the tallest in the world.", options:["the building","the buildings","they","those"], answer:0, note:"【換詞】Taipei 101 換成 the building（單數）。" },
  { text:"He shouted at the waiter in front of everyone. I have never seen <span class='blank'>______</span> rude behavior.", options:["such","so","this a","such a"], answer:0, note:"【such＋不可數名詞】such rude behavior；behavior 不可數，不加 a。" },
  { text:"Which word best fills the blank? \"Online classes save time. ____, many students miss seeing their friends.\"", options:["However","Moreover","Therefore","For example"], answer:0, note:"【篇章】前面是優點、後面是缺點，用 However。" }
];

const READING_PASSAGE = {
  title:"The Real Cost of Cheap Clothes",
  html:`Fast fashion means clothes that are made quickly and sold cheaply. Stores change their styles every few weeks, so shoppers keep coming back. (A) ____<br><br>
However, this trend has a hidden cost. Making a single cotton T-shirt can use about 2,700 liters of water. Moreover, many factories pay their workers very little. These problems are rarely shown on price tags.<br><br>
Some shoppers are fighting back. They buy fewer but better clothes, or they shop at secondhand stores. Others repair their clothes instead of throwing them away. The former choice saves money; the latter saves resources. In short, what we wear is not only about style. It is also about the kind of world we want to live in.`
};

const READING_QUESTIONS = [
  { type:"閱讀理解", text:"What is the passage mainly about?", options:["The hidden problems of fast fashion and how some people respond","How to design popular clothes","Why cotton is better than other materials","How stores choose their prices"], answer:0, note:"【主旨題】說快時尚的隱藏成本，以及有些人怎麼應對。" },
  { type:"篇章結構", text:"Which sentence best fits blank (A)?", options:["As a result, people buy more clothes than ever before.","For example, cotton grows in many countries.","On the contrary, nobody likes new styles.","In other words, clothes are never cheap."], answer:0, note:"【篇章結構】前面說款式常換、顧客一直回來 → 結果大家買更多衣服；下一段 However, this trend… 也對得上。" },
  { type:"閱讀理解", text:"How much water can it take to make one cotton T-shirt?", options:["About 2,700 liters","About 270 liters","About 27 liters","About 27,000 liters"], answer:0, note:"【細節題】about 2,700 liters of water。" },
  { type:"閱讀理解", text:"Which is NOT mentioned as a way people are fighting back?", options:["Buying clothes online","Buying fewer but better clothes","Shopping at secondhand stores","Repairing their clothes"], answer:0, note:"【NOT 題】文中沒提到網購。" },
  { type:"閱讀理解", text:"What does the writer want readers to think about?", options:["That clothing choices affect the world","That fashion is not important","That they should buy more T-shirts","That factories should close"], answer:0, note:"【推論題】It is also about the kind of world we want to live in。" },
  { type:"指稱題", text:"In paragraph 2, \"this trend\" refers to ______.", options:["fast fashion and buying clothes often","saving water","repairing clothes","paying workers more"], answer:0, note:"【摘要名詞】this trend＝第一段說的快時尚、一直買衣服的趨勢。" },
  { type:"指稱題", text:"\"These problems\" refers to ______.", options:["using a lot of water and paying workers little","high prices and bad styles","secondhand stores","the shoppers who come back"], answer:0, note:"【摘要名詞】These problems＝前面兩句說的用水多、工資低。" },
  { type:"指稱題", text:"In paragraph 3, \"the latter\" refers to ______.", options:["repairing clothes instead of throwing them away","buying fewer but better clothes","shopping at secondhand stores","fast fashion"], answer:0, note:"【the latter】前一句的兩個選擇中，後者是修補衣服（Others repair their clothes…）。" },
  { type:"轉折判斷", text:"Why does the writer use \"Moreover\" in paragraph 2?", options:["To add another problem","To show a contrast","To give a result","To give an example of water use"], answer:0, note:"【補充】Moreover 再加一個問題（工資低）。" },
  { type:"轉折判斷", text:"What does \"In short\" introduce?", options:["The writer's conclusion","A new example","A problem with secondhand stores","A contrast with paragraph 2"], answer:0, note:"【結論】In short 帶出全文結論。" }
];

const CLOZE_PASSAGE = {
  title:"Should Students Wear Uniforms?",
  html:`Many schools in Taiwan ask students to wear uniforms. Supporters say uniforms save time in the morning. (1)<span class='blank'>____</span>, they make students feel like part of a team.<br><br>
(2)<span class='blank'>____</span>, many students dislike uniforms because they cannot show their own style. Some schools have tried a middle way: students wear uniforms on Mondays and their own clothes on other days. (3)<span class='blank'>____</span> seems to make both sides happy. (4)<span class='blank'>____</span>, the debate may finally be coming to an end.`
};

const CLOZE_QUESTIONS = [
  { type:"克漏字 (1)", text:"選出最適合填入空格 (1) 的字：", options:["Moreover","However","Instead","In contrast"], answer:0, note:"【補充】再加一個支持穿制服的理由：Moreover。" },
  { type:"克漏字 (2)", text:"選出最適合填入空格 (2) 的字：", options:["On the other hand","As a result","For example","In addition"], answer:0, note:"【對比】換成反對的一方：On the other hand。" },
  { type:"克漏字 (3)", text:"選出最適合填入空格 (3) 的字：", options:["This solution","These solution","Such a solutions","It's solution"], answer:0, note:"【摘要名詞】This solution＝前一句的折衷辦法。" },
  { type:"克漏字 (4)", text:"選出最適合填入空格 (4) 的字：", options:["As a result","Instead","On the contrary","For instance"], answer:0, note:"【因果】雙方都滿意 → 結果爭論可能快結束了。" }
];

const LISTENING_QUESTIONS = [
  {
    type: "看圖辨義", text: "請看照片，點按鈕聽題目與三個選項，選出正確答案。",
    audioQuestion: "Which sentence fits the picture?", image: "../../course2/img/girls-reading.jpg", imageCredit: "Photo from Pexels (pexels.com)",
    options: ["Two students are reading. The former holds a red book; the latter holds a green one.", "Two students are reading. The former holds a red book; the later holds a green one.", "Two students are reading. The former holds a red book; therefore, the latter holds a green one."], answer: 0,
    note: "【the former／the latter】latter 不是 later；兩件事沒有因果，不用 therefore，所以答案是 (A)。"
  },
  {
    type: "看圖辨義", text: "請看照片，點按鈕聽題目與三個選項，選出正確答案。",
    audioQuestion: "Which sentence fits the picture?", image: "../../course2/img/laptop.jpg", imageCredit: "Photo from Pexels (pexels.com)",
    options: ["The person is working on a laptop. Meanwhile, the coffee is getting cold.", "The person is working on a laptop. For example, the coffee is getting cold.", "The person is working on a laptop. On the contrary, the coffee is getting cold."], answer: 0,
    note: "【順序】Meanwhile＝在此同時，所以答案是 (A)。"
  },
  {
    type: "看圖辨義", text: "請看照片，點按鈕聽題目與三個選項，選出正確答案。",
    audioQuestion: "Which sentence fits the picture?", image: "../../course2/img/soccer.jpg", imageCredit: "Photo from Pexels (pexels.com)",
    options: ["The boy is about to kick the ball. As a result, the other players are protecting themselves.", "The boy is about to kick the ball. In contrast, the other players are protecting themselves.", "The boy is about to kick the ball. In other words, the other players are protecting themselves."], answer: 0,
    note: "【因果】要踢球了 → 其他人護住自己，所以答案是 (A)。"
  },
  {
    type: "看圖辨義", text: "請看照片，點按鈕聽題目與三個選項，選出正確答案。",
    audioQuestion: "Which sentence fits the picture?", image: "../../course2/img/lunch.jpg", imageCredit: "Photo from Pexels (pexels.com)",
    options: ["The children brought healthy food, such as fruit and vegetables.", "The children brought healthy food, for example of fruit and vegetables.", "The children brought healthy food, instead fruit and vegetables."], answer: 0,
    note: "【舉例】such as＋名詞，所以答案是 (A)。"
  },
  {
    type: "看圖辨義", text: "請看照片，點按鈕聽題目與三個選項，選出正確答案。",
    audioQuestion: "Which sentence fits the picture?", image: "../../course2/img/library.jpg", imageCredit: "Photo from Pexels (pexels.com)",
    options: ["The library has thousands of books. This collection took many years to build.", "The library has thousands of books. These collection took many years to build.", "The library has thousands of books. It collections took many years to build."], answer: 0,
    note: "【摘要名詞】單數 This collection，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽題目與三個選項，選出最適合的回答。",
    audioQuestion: "Do you prefer the mountains or the beach?", options: ["The latter. I love swimming.", "The later, please.", "Yes, I prefer them."], answer: 0,
    note: "【the latter】後者＝海邊，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽題目與三個選項，選出最適合的回答。",
    audioQuestion: "Was the new restaurant good?", options: ["The food was great. However, the service was slow.", "The food was great. Therefore, the service was slow.", "The restaurant is on Main Street."], answer: 0,
    note: "【對比】菜好但服務慢，用 However，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽題目與三個選項，選出最適合的回答。",
    audioQuestion: "Why were you late for school?", options: ["My bus broke down. As a result, I had to walk.", "My bus broke down. For example, I had to walk.", "I will be late tomorrow."], answer: 0,
    note: "【因果】公車壞了，所以只好走路，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽題目與三個選項，選出最適合的回答。",
    audioQuestion: "Is your brother shy?", options: ["Not at all. On the contrary, he talks to everyone.", "Yes. On the contrary, he is shy.", "He is my older brother."], answer: 0,
    note: "【正好相反】一點也不害羞，正好相反，跟誰都聊，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽對話，選出最適合的答案。",
    audioQuestion: "A woman says, I have two job offers, one in Taipei and one in Tainan. A man says, The latter pays less, but the rent is cheaper. Which job pays less?",
    options: ["The job in Tainan", "The job in Taipei", "Both jobs pay the same"], answer: 0,
    note: "【the latter】後者＝台南的工作，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽對話，選出最適合的答案。",
    audioQuestion: "A boy says, Many people throw trash on the beach. A girl says, This problem is getting worse every summer. What problem are they talking about?",
    options: ["People leaving trash on the beach", "The hot weather in summer", "Too many people swimming"], answer: 0,
    note: "【摘要名詞】This problem＝在海邊亂丟垃圾，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽對話，選出最適合的答案。",
    audioQuestion: "A man says, We didn't go to the movies. Instead, we stayed home and played board games. A woman says, That sounds fun. What did the man do?",
    options: ["He played board games at home.", "He went to the movies.", "He bought board games."], answer: 0,
    note: "【Instead】沒去看電影，改在家玩桌遊，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽對話，選出最適合的答案。",
    audioQuestion: "A girl says, Our teacher is very strict. In other words, she never lets us leave early. A boy says, Mine is the same. What does the girl mean?",
    options: ["Her teacher doesn't let students leave early.", "Her teacher lets students leave early.", "Her teacher is new."], answer: 0,
    note: "【換句話說】In other words 解釋 strict 的意思，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "（進階）請點按鈕聽演講，選出最合理的答案。",
    audioQuestion: "Today I'll talk about two kinds of energy: coal and solar power. The former is cheap but pollutes the air. The latter is clean; however, it depends on the weather. In short, each has its own problems. Which kind of energy pollutes the air?",
    options: ["Coal", "Solar power", "Both of them"], answer: 0,
    note: "【the former】前者＝煤，會污染空氣，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "（進階）請點按鈕聽新聞，選出最合理的答案。",
    audioQuestion: "In today's news, the city will close Main Street to cars every Sunday. This decision has made many shop owners happy. However, some drivers are angry. As a result, the city will test the plan for three months first. What will the city do first?",
    options: ["Test the plan for three months", "Close the street every day", "Cancel the plan"], answer: 0,
    note: "【因果】As a result 後面說先試辦三個月，所以答案是 (A)。"
  }
];

const VOCAB_QUESTIONS = [
  { word:"trend", text:"trend 這個字的中文意思最接近：", options:["趨勢、潮流","信任","寶藏","火車"], answer:0, note:"trend (n.) 趨勢、潮流；trendy (adj.) 時髦的。",
    example:"However, this trend has a hidden cost.", exampleZh:"然而，這個趨勢有隱藏的代價。",
    scrambleSentence:"Online shopping is a growing trend.", zh:"網購是一個成長中的趨勢。" },
  { word:"hidden", text:"hidden 這個字的中文意思最接近：", options:["隱藏的","瘋狂的","有幫助的","生病的"], answer:0, note:"hidden (adj.) 隱藏的；hide (v.) 隱藏，三態 hide-hid-hidden。",
    example:"This trend has a hidden cost.", exampleZh:"這個趨勢有隱藏的代價。",
    scrambleSentence:"We found a hidden door in the old house.", zh:"我們在老房子裡發現一扇暗門。" },
  { word:"factory", text:"factory 這個字的中文意思最接近：", options:["工廠","事實","農場","大學"], answer:0, note:"factory (n.) 工廠；複數 factories。",
    example:"Many factories pay their workers very little.", exampleZh:"很多工廠付給工人很少的錢。",
    scrambleSentence:"My aunt works in a shoe factory.", zh:"我阿姨在鞋廠工作。" },
  { word:"secondhand", text:"secondhand 這個字的中文意思最接近：", options:["二手的","第二名的","秒針","雙手的"], answer:0, note:"secondhand (adj.) 二手的；a secondhand store＝二手店。",
    example:"They shop at secondhand stores.", exampleZh:"他們到二手店購物。",
    scrambleSentence:"I bought a secondhand bike for my brother.", zh:"我買了一台二手腳踏車給我弟弟。" },
  { word:"repair", text:"repair 這個字的中文意思最接近：", options:["修理","準備","重複","報告"], answer:0, note:"repair (v./n.) 修理＝fix；under repair＝維修中。",
    example:"Others repair their clothes instead of throwing them away.", exampleZh:"其他人修補衣服，而不是丟掉。",
    scrambleSentence:"The workers are repairing the road.", zh:"工人正在修路。" },
  { word:"resource", text:"resource 這個字的中文意思最接近：", options:["資源","研究","原因","餐廳"], answer:0, note:"resource (n.) 資源；natural resources＝自然資源。",
    example:"The latter saves resources.", exampleZh:"後者節省資源。",
    scrambleSentence:"Water is a precious resource.", zh:"水是珍貴的資源。" },
  { word:"debate", text:"debate 這個字的中文意思最接近：", options:["辯論、爭論","日期","債務","決定"], answer:0, note:"debate (n./v.) 辯論、爭論；a debate about／over…。",
    example:"The debate may finally be coming to an end.", exampleZh:"這場爭論也許終於要結束了。",
    scrambleSentence:"Our class had a debate about homework.", zh:"我們班針對功課進行辯論。" },
  { word:"supporter", text:"supporter 這個字的中文意思最接近：", options:["支持者","晚餐","供應商","超人"], answer:0, note:"supporter (n.) 支持者；support (v./n.) 支持。",
    example:"Supporters say uniforms save time in the morning.", exampleZh:"支持者說制服可以節省早上的時間。",
    scrambleSentence:"The team has many loyal supporters.", zh:"這支球隊有很多忠實的支持者。" },
  { word:"pollute", text:"pollute 這個字的中文意思最接近：", options:["污染","禮貌","投票","收集"], answer:0, note:"pollute (v.) 污染；pollution (n.)。",
    example:"Coal is cheap but pollutes the air.", exampleZh:"煤很便宜，但會污染空氣。",
    scrambleSentence:"Factories should not pollute the river.", zh:"工廠不應該污染河川。" },
  { word:"decision", text:"decision 這個字的中文意思最接近：", options:["決定","描述","設計","討論"], answer:0, note:"decision (n.) 決定；make a decision；decide (v.)。",
    example:"This decision has made many shop owners happy.", exampleZh:"這個決定讓很多店家很開心。",
    scrambleSentence:"It was a hard decision for me.", zh:"這對我來說是個困難的決定。" }
];

const SPEAKING_QUESTIONS = [
  { en:"Talk about one good point and one bad point of smartphones.", hint:"用 …. On the other hand, …", sample:"Smartphones are very useful. On the other hand, they can waste a lot of our time.", sampleZh:"智慧型手機很有用。另一方面，它們會浪費我們很多時間。", checkType:"linker2" },
  { en:"Tell me about something that happened and what happened because of it.", hint:"用 …. As a result, …", sample:"I forgot to set my alarm. As a result, I missed the bus.", sampleZh:"我忘了設鬧鐘，結果錯過了公車。", checkType:"linker2" },
  { en:"Give two reasons why you like your favorite place.", hint:"用 …. In addition／Moreover, …", sample:"I like the library because it is quiet. In addition, it has free Wi-Fi.", sampleZh:"我喜歡圖書館，因為它很安靜。此外，它還有免費網路。", checkType:"linker2" },
  { en:"Compare two people you know.", hint:"用 the former…; the latter…", sample:"I have two best friends, Amy and Ben. The former loves music; the latter loves sports.", sampleZh:"我有兩個好朋友 Amy 和 Ben，前者喜歡音樂，後者喜歡運動。", checkType:"refer" },
  { en:"Describe a problem at your school and how people feel about it.", hint:"先說問題，再用 This problem／This situation…", sample:"Many students are late for school. This problem makes our teachers worried.", sampleZh:"很多學生上學遲到，這個問題讓老師很擔心。", checkType:"refer" }
];
