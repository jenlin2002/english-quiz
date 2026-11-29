const GRAMMAR_QUESTIONS = [
  { text:"This is the house <span class='blank'>______</span> my grandparents lived for forty years.", options:["in which","which","in that","on which"], answer:0, note:"【介系詞＋which】lived in the house → the house in which…。介系詞後不能用 that。" },
  { text:"The woman <span class='blank'>______</span> I spoke on the phone was very polite.", options:["to whom","to who","to that","whom to"], answer:0, note:"【介系詞＋whom】spoke to the woman → the woman to whom I spoke。" },
  { text:"The topic <span class='blank'>______</span> she is most interested is space travel.", options:["in which","which","on which","in that"], answer:0, note:"【介系詞從哪來】be interested in → in which。" },
  { text:"Clean water is something <span class='blank'>______</span> all living things depend.", options:["on which","which","in which","that"], answer:0, note:"【介系詞從哪來】depend on → on which。" },
  { text:"I still remember the day <span class='blank'>______</span> I first came to this school.", options:["on which","in that","which","at whom"], answer:0, note:"【on which＝when】on the day → on which（＝when）。" },
  { text:"That is the reason <span class='blank'>______</span> he quit the team.", options:["for which","in which","on which","which"], answer:0, note:"【for which＝why】for the reason → for which（＝why）。" },
  { text:"I like the way <span class='blank'>______</span> our teacher explains grammar.", options:["in which","how","which","for which"], answer:0, note:"【the way】the way in which＝the way＝how；the way how 不能一起用。" },
  { text:"I have three cousins, two of <span class='blank'>______</span> live in Canada.", options:["whom","them","who","which"], answer:0, note:"【數量詞＋of whom】只用逗號連接，要用 whom，不能用 them。" },
  { text:"He has written ten novels, most of <span class='blank'>______</span> have been made into movies.", options:["which","them","that","whom"], answer:0, note:"【數量詞＋of which】novels 是事物，用 most of which。" },
  { text:"The students, none of <span class='blank'>______</span> had seen snow before, were very excited.", options:["whom","them","who","that"], answer:0, note:"【none of whom】學生們都沒看過雪。" },
  { text:"I have two older brothers, both of whom <span class='blank'>______</span> engineers.", options:["are","is","be","being"], answer:0, note:"【主詞動詞一致】both of whom＝兩個人，用 are。" },
  { text:"Look at the mountain <span class='blank'>______</span> top is covered with snow.", options:["whose","which","that","of which"], answer:0, note:"【whose】山「的」山頂：whose top。" },
  { text:"The old car, the engine <span class='blank'>______</span> was broken, was sold for very little money.", options:["of which","whose","which","of that"], answer:0, note:"【the N of which】the engine of which＝whose engine。" },
  { text:"I have never met such a kind person <span class='blank'>______</span> your mother.", options:["as","than","that","which"], answer:0, note:"【such…as】像…這樣的：such a kind person as your mother。" },
  { text:"Tom bought the same sneakers <span class='blank'>______</span> I did.", options:["as","than","like","which"], answer:0, note:"【the same…as】同款的鞋：the same sneakers as I did。" },
  { text:"<span class='blank'>______</span> is often the case with young children, Amy is afraid of the dark.", options:["As","Which","What","It"], answer:0, note:"【準關代 as】As is often the case with…＝…是常有的事。" },
  { text:"<span class='blank'>______</span> we expected, the final exam was very difficult.", options:["As","Which","What","That"], answer:0, note:"【準關代 as】As we expected＝正如我們預期，可以放句首。" },
  { text:"We ordered more pizza than <span class='blank'>______</span> needed for the party.", options:["was","it was","we","they were"], answer:0, note:"【準關代 than】than 當 was needed 的主詞，不能再加 it。" },
  { text:"Don't take more medicine than <span class='blank'>______</span> by the doctor.", options:["is suggested","it is suggested","suggests","you suggested"], answer:0, note:"【準關代 than】than 當 is suggested 的主詞：比醫生建議的還多。" },
  { text:"Which sentence is CORRECT?", options:["The friend with whom I traveled to Japan speaks Japanese well.","The friend with who I traveled to Japan speaks Japanese well.","The friend with that I traveled to Japan speaks Japanese well.","The friend with whom I traveled to Japan with speaks Japanese well."], answer:0, note:"【綜合】介系詞＋whom；(D) 介系詞 with 重複了。" }
];

const READING_PASSAGE = {
  title:"Our School Garden",
  html:`Two years ago, our school turned an empty corner of the playground into a garden. The idea came from Ms. Lin, a science teacher with whom many students love to talk. "I wanted a place in which students could learn by doing," she explained.<br><br>
About forty students joined the garden club, most of whom had never planted anything before. As is often the case with new gardeners, they made many mistakes. Some plants got too much water, and others got none at all. But the students kept trying, and by the second spring they had grown more vegetables than the club could eat.<br><br>
Instead of wasting the extra food, they gave it to the school kitchen and to a center for elderly people, many of whom now visit the garden on weekends. Ms. Lin says the garden has become a place on which the whole community depends. "Such a project as this," she says, "teaches students things that no textbook can."`
};

const READING_QUESTIONS = [
  { type:"閱讀理解", text:"What is the passage mainly about?", options:["How a school garden helped students and the community","How to become a science teacher","Why students should not waste food","How to cook vegetables at school"], answer:0, note:"【主旨題】全文說學校菜園的開始、困難和對社區的幫助。" },
  { type:"閱讀理解", text:"Why did Ms. Lin want to start the garden?", options:["She wanted students to learn by doing.","She needed vegetables for her family.","The school asked her to grow food.","She wanted to stop students from playing."], answer:0, note:"【細節題】a place in which students could learn by doing。" },
  { type:"閱讀理解", text:"What was true about most of the students in the club?", options:["They had never planted anything before.","They were science teachers.","They were elderly people.","They had large gardens at home."], answer:0, note:"【細節題】most of whom had never planted anything before。" },
  { type:"閱讀理解", text:"What did the club do with the extra vegetables?", options:["They gave them to the school kitchen and a center for elderly people.","They sold them at a market.","They threw them away.","They took them home to their families."], answer:0, note:"【細節題】gave it to the school kitchen and to a center for elderly people。" },
  { type:"閱讀理解", text:"What does Ms. Lin believe about the project?", options:["It teaches lessons that books cannot.","It is too difficult for students.","It should be closed after two years.","It is only useful for science class."], answer:0, note:"【推論題】teaches students things that no textbook can。" },
  { type:"句型判斷", text:"In \"a science teacher with whom many students love to talk,\" why is \"with\" used?", options:["Because we say \"talk with\" someone","Because \"whom\" always needs \"with\"","Because the teacher is a woman","It is a mistake"], answer:0, note:"【介系詞從哪來】talk with the teacher → with whom。" },
  { type:"句型判斷", text:"\"most of whom had never planted anything before\" refers to ______.", options:["most of the forty students","most of the teachers","most of the plants","most of the elderly people"], answer:0, note:"【數量詞＋of whom】whom 指前面的 forty students。" },
  { type:"句型判斷", text:"\"As is often the case with new gardeners\" means ______.", options:["This often happens to new gardeners.","New gardeners are never wrong.","New gardeners are often busy.","This is a case for new gardeners."], answer:0, note:"【準關代 as】As is often the case with…＝…常有的情況。" },
  { type:"句型判斷", text:"\"they had grown more vegetables than the club could eat\" means ______.", options:["The club had too many vegetables to eat.","The club didn't have enough vegetables.","The club ate all the vegetables.","The club stopped growing vegetables."], answer:0, note:"【準關代 than】種的比吃得完的還多＝吃不完。" },
  { type:"句型判斷", text:"Which phrase means the same as \"a place on which the whole community depends\"?", options:["a place that the whole community depends on","a place where the whole community depends","a place which the whole community depends","a place in that the whole community depends"], answer:0, note:"【介系詞位置】on which 可以改成 that／which…on（介系詞放句尾）；depend on 不是「在某地」，不能換成 where。" }
];

const CLOZE_PASSAGE = {
  title:"Thank-You Note from the Coach",
  html:`Dear team,<br><br>
Thank you for a great season. I will never forget the game (1)<span class='blank'>____</span> we came back from 20 points behind. Our team has twelve players, all of (2)<span class='blank'>____</span> worked hard every day.<br><br>
(3)<span class='blank'>____</span> is often the case with young teams, we lost some close games at first. But in the end, we won more games (4)<span class='blank'>____</span> anyone expected. I'm proud of you!<br><br>
Coach Wang`
};

const CLOZE_QUESTIONS = [
  { type:"克漏字 (1)", text:"選出最適合填入空格 (1) 的字：", options:["in which","which","in that","for which"], answer:0, note:"【介系詞＋which】in the game → in which。" },
  { type:"克漏字 (2)", text:"選出最適合填入空格 (2) 的字：", options:["whom","them","who","which"], answer:0, note:"【all of whom】只用逗號連接，人用 whom。" },
  { type:"克漏字 (3)", text:"選出最適合填入空格 (3) 的字：", options:["As","Which","What","It"], answer:0, note:"【準關代 as】As is often the case with…。" },
  { type:"克漏字 (4)", text:"選出最適合填入空格 (4) 的字：", options:["than","as","that","which"], answer:0, note:"【比較＋than】more games than anyone expected。" }
];

const LISTENING_QUESTIONS = [
  {
    type: "看圖辨義", text: "請看照片，點按鈕聽題目與三個選項，選出正確答案。",
    audioQuestion: "Which sentence fits the picture?", image: "../../course2/img/library.jpg", imageCredit: "Photo from Pexels (pexels.com)",
    options: ["This is the library in which the two students study after school.", "This is the library in that the two students study after school.", "This is the library which the two students study after school."], answer: 0,
    note: "【介系詞＋which】study in the library → in which，所以答案是 (A)。"
  },
  {
    type: "看圖辨義", text: "請看照片，點按鈕聽題目與三個選項，選出正確答案。",
    audioQuestion: "Which sentence fits the picture?", image: "../../course2/img/lunch.jpg", imageCredit: "Photo from Pexels (pexels.com)",
    options: ["There are five children at the table, all of whom are eating lunch.", "There are five children at the table, all of them are eating lunch.", "There are five children at the table, all of which is eating lunch."], answer: 0,
    note: "【all of whom】人用 whom，所以答案是 (A)。"
  },
  {
    type: "看圖辨義", text: "請看照片，點按鈕聽題目與三個選項，選出正確答案。",
    audioQuestion: "Which sentence fits the picture?", image: "../../course2/img/girls-reading.jpg", imageCredit: "Photo from Pexels (pexels.com)",
    options: ["Two students are reading books, both of which look very old.", "Two students are reading books, both of them look very old.", "Two students are reading books, both of whom look very old."], answer: 0,
    note: "【both of which】書是事物，用 which，所以答案是 (A)。"
  },
  {
    type: "看圖辨義", text: "請看照片，點按鈕聽題目與三個選項，選出正確答案。",
    audioQuestion: "Which sentence fits the picture?", image: "../../course2/img/soccer.jpg", imageCredit: "Photo from Pexels (pexels.com)",
    options: ["As is often the case in soccer, the players are standing in a wall.", "Which is often the case in soccer, the players are standing in a wall.", "As often the case in soccer, the players are standing in a wall."], answer: 0,
    note: "【準關代 as】放句首用 As is often the case，所以答案是 (A)。"
  },
  {
    type: "看圖辨義", text: "請看照片，點按鈕聽題目與三個選項，選出正確答案。",
    audioQuestion: "Which sentence fits the picture?", image: "../../course2/img/grocery.jpg", imageCredit: "Photo from Pexels (pexels.com)",
    options: ["The shop sells more kinds of sauce than the shopper can count.", "The shop sells more kinds of sauce than it the shopper can count.", "The shop sells more kinds of sauce as the shopper can count."], answer: 0,
    note: "【準關代 than】more…than＋子句，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽題目與三個選項，選出最適合的回答。",
    audioQuestion: "Who is the person with whom you spend the most time?", options: ["My sister. We share a room.", "I spend a lot of money on snacks.", "It takes me ten minutes."], answer: 0,
    note: "【介系詞＋whom】問最常一起相處的人，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽題目與三個選項，選出最適合的回答。",
    audioQuestion: "How many of your classmates live near the school?", options: ["We have thirty students, most of whom live nearby.", "Our school is near the station.", "I live with my parents."], answer: 0,
    note: "【most of whom】大部分住在附近，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽題目與三個選項，選出最適合的回答。",
    audioQuestion: "Was the concert as crowded as you expected?", options: ["Yes. As we expected, there were people everywhere.", "Yes, I expected a new phone.", "The concert is next Friday."], answer: 0,
    note: "【As we expected】正如我們預期，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽題目與三個選項，選出最適合的回答。",
    audioQuestion: "Why is there so much food left?", options: ["We cooked more food than we could eat.", "We are very hungry now.", "The food was cooked yesterday."], answer: 0,
    note: "【準關代 than】煮得比吃得完的多，所以剩很多，答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽對話，選出最適合的答案。",
    audioQuestion: "A woman says, Is this the café in which you met your best friend? A man says, Yes. We sat at that table by the window. What are they talking about?",
    options: ["The café where the man met his best friend", "A new café that just opened", "The man's favorite drink"], answer: 0,
    note: "【in which＝where】在這家咖啡店認識好友，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽對話，選出最適合的答案。",
    audioQuestion: "A girl says, I have four cats, one of which is very shy. A boy says, Can I see the shy one? How many shy cats does the girl have?",
    options: ["One", "Four", "None"], answer: 0,
    note: "【one of which】四隻中有一隻很害羞，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽對話，選出最適合的答案。",
    audioQuestion: "A boy says, I bought the same backpack as yours. A girl says, Really? Now people will think we're twins. What is true?",
    options: ["Their backpacks look the same.", "The boy took the girl's backpack.", "They are real twins."], answer: 0,
    note: "【the same…as】買了同款背包，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽對話，選出最適合的答案。",
    audioQuestion: "A man says, That's the reason for which I moved to Taichung: my new job. A woman says, I see. Do you like it there? Why did the man move?",
    options: ["Because of his new job", "Because of the weather", "Because of his family"], answer: 0,
    note: "【for which＝why】搬家的原因是新工作，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "（進階）請點按鈕聽廣播，選出最合理的答案。",
    audioQuestion: "Welcome to the City Museum. Today we have three special guides, all of whom speak English and Japanese. The room in which the famous paintings are shown is on the second floor. Please do not take more photos than are allowed. Where are the famous paintings?",
    options: ["On the second floor", "On the first floor", "In the gift shop"], answer: 0,
    note: "【in which】The room in which the famous paintings are shown is on the second floor，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "（進階）請點按鈕聽新聞，選出最合理的答案。",
    audioQuestion: "In today's news, a storm hit the east coast last night. Hundreds of trees fell, many of which blocked the roads. As is often the case after big storms, some areas lost power. Workers are fixing the lines, most of which should be working again by tonight. What happened to many of the fallen trees?",
    options: ["They blocked the roads.", "They were sold.", "They hit the power plant."], answer: 0,
    note: "【many of which】倒下的樹很多擋住了道路，所以答案是 (A)。"
  }
];

const VOCAB_QUESTIONS = [
  { word:"community", text:"community 這個字的中文意思最接近：", options:["社區、群體","通訊","比賽","委員會"], answer:0, note:"community (n.) 社區、群體；community center＝社區中心。",
    example:"The garden has become a place on which the whole community depends.", exampleZh:"菜園成了整個社區依靠的地方。",
    scrambleSentence:"Our community has a small library.", zh:"我們社區有一間小圖書館。" },
  { word:"elderly", text:"elderly 這個字的中文意思最接近：", options:["年長的","早期的","電子的","優雅的"], answer:0, note:"elderly (adj.) 年長的（比 old 有禮貌）；the elderly＝老年人。",
    example:"They gave food to a center for elderly people.", exampleZh:"他們把食物送給一間長者中心。",
    scrambleSentence:"We should help elderly people cross the street.", zh:"我們應該幫助長者過馬路。" },
  { word:"waste", text:"waste 這個字的中文意思最接近：", options:["浪費","等待","清洗","警告"], answer:0, note:"waste (v./n.) 浪費；a waste of time＝浪費時間。",
    example:"Instead of wasting the extra food, they gave it away.", exampleZh:"他們沒有浪費多出來的食物，而是送了出去。",
    scrambleSentence:"Don't waste water when you brush your teeth.", zh:"刷牙時不要浪費水。" },
  { word:"depend", text:"depend 這個字的中文意思最接近：", options:["依靠、取決於","描述","辯論","防守"], answer:0, note:"depend on (v.) 依靠、取決於；dependent (adj.) 依賴的。",
    example:"Clean water is something on which all living things depend.", exampleZh:"乾淨的水是所有生物依靠的東西。",
    scrambleSentence:"Our plan depends on the weather.", zh:"我們的計畫取決於天氣。" },
  { word:"textbook", text:"textbook 這個字的中文意思最接近：", options:["教科書","練習本","筆記","字典"], answer:0, note:"textbook (n.) 教科書；workbook＝習作。",
    example:"Such a project teaches students things that no textbook can.", exampleZh:"這樣的計畫教學生課本教不了的東西。",
    scrambleSentence:"Please open your textbook to page ten.", zh:"請把課本翻到第十頁。" },
  { word:"engineer", text:"engineer 這個字的中文意思最接近：", options:["工程師","引擎","建築","駕駛"], answer:0, note:"engineer (n.) 工程師；engineering (n.) 工程學。",
    example:"I have two older brothers, both of whom are engineers.", exampleZh:"我有兩個哥哥，兩人都是工程師。",
    scrambleSentence:"My uncle is an engineer at a big company.", zh:"我叔叔是一家大公司的工程師。" },
  { word:"novel", text:"novel 這個字的中文意思最接近：", options:["小說","新聞","筆記","劇本"], answer:0, note:"novel (n.) 小說；novelist (n.) 小說家；novel (adj.) 新奇的。",
    example:"He has written ten novels, most of which have been made into movies.", exampleZh:"他寫了十本小說，大部分都拍成了電影。",
    scrambleSentence:"I finished reading the novel last night.", zh:"我昨晚讀完那本小說。" },
  { word:"expect", text:"expect 這個字的中文意思最接近：", options:["預期、期待","解釋","出口","經驗"], answer:0, note:"expect (v.) 預期；As we expected＝正如我們預期；expectation (n.)。",
    example:"As we expected, the final exam was very difficult.", exampleZh:"正如我們預期，期末考非常難。",
    scrambleSentence:"I didn't expect to see you here.", zh:"我沒想到會在這裡見到你。" },
  { word:"block", text:"block 這個字的中文意思最接近：", options:["擋住、阻塞","打破","吹","借"], answer:0, note:"block (v.) 擋住；(n.) 街區、塊。",
    example:"Hundreds of trees fell, many of which blocked the roads.", exampleZh:"數百棵樹倒下，很多擋住了道路。",
    scrambleSentence:"A big truck blocked the street.", zh:"一輛大卡車擋住了街道。" },
  { word:"shy", text:"shy 這個字的中文意思最接近：", options:["害羞的","閃亮的","乾燥的","聰明的"], answer:0, note:"shy (adj.) 害羞的；shyness (n.)。",
    example:"I have four cats, one of which is very shy.", exampleZh:"我有四隻貓，其中一隻很害羞。",
    scrambleSentence:"My little brother is shy around new people.", zh:"我弟弟在陌生人面前很害羞。" }
];

const SPEAKING_QUESTIONS = [
  { en:"Describe a place that is important to you.", hint:"用 the place in which／at which I…", sample:"The park near my house is the place in which I feel most relaxed.", sampleZh:"我家附近的公園是我覺得最放鬆的地方。", checkType:"relprep" },
  { en:"Who is a person you can talk to about anything?", hint:"用 the person with whom／to whom I…", sample:"My older sister is the person to whom I can talk about anything.", sampleZh:"我姊姊是我什麼都能跟她說的人。", checkType:"relprep" },
  { en:"Tell me about your family or your classmates.", hint:"用 …, most／some／two of whom…", sample:"I have twenty-eight classmates, most of whom like playing basketball.", sampleZh:"我有二十八個同學，其中大部分喜歡打籃球。", checkType:"quantof" },
  { en:"Describe something that often happens to students.", hint:"用 As is often the case with…", sample:"As is often the case with students, I feel sleepy in the afternoon.", sampleZh:"就像學生常有的情況，我下午會覺得很睏。", checkType:"quasias" },
  { en:"Talk about a time you had too much of something.", hint:"用 more＋名詞＋than＋I could…", sample:"Last weekend I bought more snacks than I could eat.", sampleZh:"上週末我買了多到吃不完的零食。", checkType:"quasias" }
];
