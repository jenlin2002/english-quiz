const GRAMMAR_QUESTIONS = [
  { text:"Please be <span class='blank'>______</span> when you cross the street.", options:["careful","care","carefully","carefulness"], answer:0, note:"【詞性】be 動詞後面接形容詞：careful（小心的）。" },
  { text:"She made a quick <span class='blank'>______</span> to join the team.", options:["decision","decide","decisive","decided"], answer:0, note:"【詞性】a quick 後面要名詞：decision（-sion 名詞字尾）。" },
  { text:"He speaks English very <span class='blank'>______</span>.", options:["fluently","fluent","fluency","fluents"], answer:0, note:"【詞性】修飾動詞 speaks 要用副詞：fluently。" },
  { text:"Hard work is the key to <span class='blank'>______</span>.", options:["success","succeed","successful","successfully"], answer:0, note:"【詞性】介系詞 to（the key to…）後面接名詞：success。" },
  { text:"It is <span class='blank'>______</span> to finish the project in one day.", options:["impossible","unpossible","dispossible","nonpossible"], answer:0, note:"【否定字首】possible 碰到 p，in- 變成 im-：impossible。" },
  { text:"Driving after drinking is <span class='blank'>______</span>.", options:["illegal","unlegal","inlegal","dislegal"], answer:0, note:"【否定字首】legal 碰到 l，in- 變成 il-：illegal（違法的）。" },
  { text:"I'm sorry. I <span class='blank'>______</span> your question.", options:["misunderstood","disunderstood","ununderstood","reunderstood"], answer:0, note:"【字首 mis-】mis- 表示「錯誤地」：misunderstood（誤解了）。" },
  { text:"Many people <span class='blank'>______</span> with the new rule, so they protested.", options:["disagreed","unagreed","misagreed","inagreed"], answer:0, note:"【字首 dis-】agree 的相反是 disagree。" },
  { text:"Your essay has many mistakes. Please <span class='blank'>______</span> it.", options:["rewrite","prewrite","miswrite","unwrite"], answer:0, note:"【字首 re-】re- 表示「再」：rewrite（重寫）。" },
  { text:"The <span class='blank'>______</span> between the two pictures is very small.", options:["difference","different","differ","differently"], answer:0, note:"【詞性】The ___ between… 要名詞：difference（-ence 名詞字尾）。" },
  { text:"My sister wants to be a <span class='blank'>______</span> when she grows up.", options:["scientist","science","scientific","scientifically"], answer:0, note:"【字尾 -ist】a 後面要「人」：scientist（科學家）。" },
  { text:"This sofa is very <span class='blank'>______</span>; I could sleep on it.", options:["comfortable","comfort","comfortably","comforting"], answer:0, note:"【字尾 -able】be 動詞後面接形容詞 comfortable（舒適的）。" },
  { text:"Eating too much sugar is <span class='blank'>______</span> to your teeth.", options:["harmful","harm","harmless","harmfully"], answer:0, note:"【字尾 -ful／-less】be ___ to… 對…有害，用 harmful；harmless 是「無害的」，意思相反。" },
  { text:"The teacher asked us to <span class='blank'>______</span> the meaning of the poem.", options:["explain","explanation","explanatory","explaining"], answer:0, note:"【詞性】to 後面接原形動詞：explain。" },
  { text:"We should do more to protect the <span class='blank'>______</span>.", options:["environment","environmental","environmentally","environ"], answer:0, note:"【字尾 -ment】the 後面要名詞：environment。" },
  { text:"Thank you for your <span class='blank'>______</span>. You really helped me a lot.", options:["kindness","kind","kindly","kinder"], answer:0, note:"【字尾 -ness】your 後面要名詞：kindness（親切）。" },
  { text:"He was so <span class='blank'>______</span> that he left his phone on the bus.", options:["careless","careful","care","carelessly"], answer:0, note:"【字尾 -less】so + 形容詞 + that；把手機忘在公車上是 careless（粗心的）。" },
  { text:"Taiwan <span class='blank'>______</span> a lot of computer chips to other countries.", options:["exports","imports","transports","reports"], answer:0, note:"【字根 port】ex-（向外）＋port（運）＝出口；to other countries 表示送出去。" },
  { text:"Scientists <span class='blank'>______</span> that sea levels will continue to rise.", options:["predict","contradict","dictate","addict"], answer:0, note:"【字根 dict】pre-（事先）＋dict（說）＝預測。" },
  { text:"The old bridge was <span class='blank'>______</span> after the earthquake.", options:["reconstructed","preconstructed","misconstructed","unconstructed"], answer:0, note:"【字首 re-】地震後「重建」：re-（再）＋construct（建造）。" }
];

const READING_PASSAGE = {
  title:"Learning Words the Smart Way",
  html:`Many students feel hopeless when they see a long, unfamiliar word in a reading test. However, a word like "unbelievable" is not as difficult as it looks. If you divide it into three parts, un- (not), believe, and -able (can be), you can easily guess that it means "too surprising to believe."<br><br>
Experts say that more than half of the English words in high school textbooks can be broken down this way. Knowing just twenty common prefixes and suffixes can make a huge difference. For example, once you know that "dis-" usually means "not" and "-ment" turns a verb into a noun, the word "disappointment" is no longer a mystery. Of course, this method does not work for every word, so a dictionary is still useful. But it can help you read more confidently and remember new words longer.`
};

const READING_QUESTIONS = [
  { type:"閱讀理解", text:"What is the passage mainly about?", options:["Using word parts to understand new words","Why dictionaries are useless","How to write a long essay","The history of the English language"], answer:0, note:"【主旨題】全文說明把字拆成字首、字根、字尾來猜生字。" },
  { type:"閱讀理解", text:"According to the passage, how can students understand \"unbelievable\"?", options:["By dividing it into three parts","By asking the teacher","By looking at a picture","By reading it aloud"], answer:0, note:"【細節題】If you divide it into three parts… you can easily guess…" },
  { type:"閱讀理解", text:"According to experts, how many textbook words can be broken down into parts?", options:["More than half","About ten percent","All of them","None of them"], answer:0, note:"【細節題】more than half of the English words in high school textbooks。" },
  { type:"閱讀理解", text:"What does the writer say about dictionaries?", options:["They are still useful.","Students should stop using them.","They are too expensive.","They only explain prefixes."], answer:0, note:"【細節題】this method does not work for every word, so a dictionary is still useful。" },
  { type:"閱讀理解", text:"What can we infer about the writer's attitude toward the method?", options:["Positive but realistic","Completely negative","Not interested","Angry"], answer:0, note:"【態度題】作者認為這方法很有用，但也承認不是每個字都適用：正面但務實。" },
  { type:"構詞判斷", text:"In the passage, \"hopeless\" most likely means ______.", options:["without hope","full of hope","hoping again","before hoping"], answer:0, note:"【字尾 -less】-less 表示「沒有」：hopeless 沒有希望的、絕望的。" },
  { type:"構詞判斷", text:"\"Unfamiliar\" most likely means ______.", options:["not known well","very famous","well known","friendly"], answer:0, note:"【字首 un-】un-（不）＋familiar（熟悉的）＝不熟悉的。" },
  { type:"構詞判斷", text:"In \"disappointment,\" the part \"-ment\" tells us the word is a(n) ______.", options:["noun","verb","adjective","adverb"], answer:0, note:"【字尾 -ment】文中說 -ment turns a verb into a noun。" },
  { type:"構詞判斷", text:"Which word in the passage is an adverb?", options:["confidently","unbelievable","common","mystery"], answer:0, note:"【字尾 -ly】形容詞 confident＋-ly＝副詞 confidently，修飾 read。" },
  { type:"構詞判斷", text:"Which pair has the same prefix meaning \"not\"?", options:["unfamiliar / disappointment","rewrite / prepare","international / interview","export / transport"], answer:0, note:"【字首】un- 和 dis- 都表示「不、相反」。" }
];

const CLOZE_PASSAGE = {
  title:"A Message from the Principal",
  html:`Dear students,<br>Our school will hold an (1)<span class='blank'>____</span> culture fair next month. Students from Japan, Korea, and Thailand will join us. Please be (2)<span class='blank'>____</span> to our guests and help them feel at home.<br><br>
Last year's fair was a great (3)<span class='blank'>____</span>, and we hope this year will be even better. If you have any questions, please contact the office as (4)<span class='blank'>____</span> as possible.`
};

const CLOZE_QUESTIONS = [
  { type:"克漏字 (1)", text:"選出最適合填入空格 (1) 的字：", options:["international","nation","nationally","internationally"], answer:0, note:"【字首 inter-】an ___ culture fair 要形容詞：international（國際的），因為有其他國家的學生。" },
  { type:"克漏字 (2)", text:"選出最適合填入空格 (2) 的字：", options:["helpful","help","helpfully","helpless"], answer:0, note:"【字尾 -ful】be 後面接形容詞；對客人要「樂於助人的」helpful，helpless 是無助的。" },
  { type:"克漏字 (3)", text:"選出最適合填入空格 (3) 的字：", options:["success","succeed","successful","successfully"], answer:0, note:"【詞性】a great 後面要名詞：success。" },
  { type:"克漏字 (4)", text:"選出最適合填入空格 (4) 的字：", options:["soon","quick","quickness","sooner"], answer:0, note:"【片語】as soon as possible＝盡快。" }
];

const LISTENING_QUESTIONS = [
  {
    type: "看圖辨義", text: "請看照片，點按鈕聽題目與三個選項，選出正確答案。",
    audioQuestion: "Which sentence describes the picture?", image: "../../course2/img/kitchen.jpg", imageCredit: "Photo from Pexels (pexels.com)",
    options: ["The woman is carefully preparing a meal.", "The woman is careful preparing a meal.", "The woman is carefulness preparing a meal."], answer: 0,
    note: "【詞性】修飾動作 preparing 要用副詞 carefully，所以答案是 (A)。"
  },
  {
    type: "看圖辨義", text: "請看照片，點按鈕聽題目與三個選項，選出正確答案。",
    audioQuestion: "Which sentence describes the picture?", image: "../../course2/img/girls-reading.jpg", imageCredit: "Photo from Pexels (pexels.com)",
    options: ["The girls seem interested in their books.", "The girls seem interesting in their books.", "The girls seem interest in their books."], answer: 0,
    note: "【字尾 -ed】人「感到」有興趣用 interested，所以答案是 (A)。"
  },
  {
    type: "看圖辨義", text: "請看照片，點按鈕聽題目與三個選項，選出正確答案。",
    audioQuestion: "Which sentence describes the picture?", image: "../../course2/img/bus.jpg", imageCredit: "Photo from Pexels (pexels.com)",
    options: ["School buses provide transportation for students.", "School buses provide transportable for students.", "School buses provide transported for students."], answer: 0,
    note: "【字尾 -tion】provide 後面要名詞當受詞：transportation（交通運輸），所以答案是 (A)。"
  },
  {
    type: "看圖辨義", text: "請看照片，點按鈕聽題目與三個選項，選出正確答案。",
    audioQuestion: "Which sentence describes the picture?", image: "../../course2/img/laptop.jpg", imageCredit: "Photo from Pexels (pexels.com)",
    options: ["The woman is working on a portable computer.", "The woman is working on a report computer.", "The woman is working on an import computer."], answer: 0,
    note: "【字根 port】port（帶）＋able（可…的）＝可攜帶的；筆電是 portable computer，所以答案是 (A)。"
  },
  {
    type: "看圖辨義", text: "請看照片，點按鈕聽題目與三個選項，選出正確答案。",
    audioQuestion: "Which sentence describes the picture?", image: "../../course2/img/grocery.jpg", imageCredit: "Photo from Pexels (pexels.com)",
    options: ["There is a wide variety of fruit and vegetables.", "There is a wide various of fruit and vegetables.", "There is a wide vary of fruit and vegetables."], answer: 0,
    note: "【詞性】a wide ___ of 要名詞：variety（多樣），所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽題目與三個選項，選出最適合的回答。",
    audioQuestion: "Do you agree with the new dress code?", options: ["No, I totally disagree with it.", "No, I totally unagree with it.", "Yes, I'm totally disagreeable."], answer: 0,
    note: "【字首 dis-】agree 的相反是 disagree，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽題目與三個選項，選出最適合的回答。",
    audioQuestion: "What do you want to be in the future?", options: ["I want to be a journalist.", "I want to be journalism.", "I want to be a journal."], answer: 0,
    note: "【字尾 -ist】職業是「人」：journalist（記者），所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽題目與三個選項，選出最適合的回答。",
    audioQuestion: "How was the movie last night?", options: ["It was really disappointing.", "It was really disappointed.", "It was really disappoint."], answer: 0,
    note: "【字尾 -ing】電影「令人」失望用 disappointing，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽題目與三個選項，選出最適合的回答。",
    audioQuestion: "Can you read my handwriting?", options: ["Sorry, it's a bit unclear.", "Sorry, it's a bit clearly.", "Sorry, it's a bit clearness."], answer: 0,
    note: "【字首 un-】be 後面接形容詞；看不清楚是 unclear，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽對話，選出最適合的答案。",
    audioQuestion: "A woman says, I can't believe I failed the driving test again. A man says, Don't be so hopeless. You can retake it next month. What will the woman probably do next month?",
    options: ["Take the driving test again", "Buy a new car", "Give up driving"], answer: 0,
    note: "【字首 re-】retake＝再考一次，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽對話，選出最適合的答案。",
    audioQuestion: "A man says, This printer is useless. It keeps jamming. A woman says, Let's ask the technician to fix it. What is wrong with the printer?",
    options: ["It isn't working well.", "It's brand new.", "It's too expensive."], answer: 0,
    note: "【字尾 -less】useless＝沒用的，印表機一直卡紙，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽對話，選出最適合的答案。",
    audioQuestion: "A girl says, I think I misread the question on the test. A boy says, That's too bad. You should read more carefully next time. What did the girl do?",
    options: ["She read the question wrongly.", "She didn't take the test.", "She got a perfect score."], answer: 0,
    note: "【字首 mis-】misread＝看錯，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽對話，選出最適合的答案。",
    audioQuestion: "A man says, The new phone is lighter and more powerful than the old one. A woman says, But the battery life is disappointing. What does the woman think of the new phone?",
    options: ["She isn't happy with the battery.", "She loves everything about it.", "She thinks it's too heavy."], answer: 0,
    note: "【轉折】But the battery life is disappointing，她不滿意電池，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "（進階）請點按鈕聽廣播，選出最合理的答案。",
    audioQuestion: "Attention, please. Due to unexpected heavy rain, today's outdoor concert has been moved indoors to the school auditorium. Tickets remain valid, and seats will be available on a first-come, first-served basis. Why was the concert moved?",
    options: ["Because of unexpected heavy rain", "Because the tickets were sold out", "Because the band was late"], answer: 0,
    note: "【字首 un-】unexpected＝出乎意料的；Due to unexpected heavy rain，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "（進階）請點按鈕聽分享，選出最合理的答案。",
    audioQuestion: "Hello, everyone. I used to be very shy and unconfident. Then I joined the drama club. Performing in front of people was uncomfortable at first, but it slowly made me more confident. Now I even enjoy public speaking. How did the drama club help the speaker?",
    options: ["It made the speaker more confident.", "It made the speaker shyer.", "It helped the speaker get better grades."], answer: 0,
    note: "【構詞】unconfident → more confident，戲劇社讓說話者變得有自信，所以答案是 (A)。"
  }
];

const VOCAB_QUESTIONS = [
  { word:"prefix", text:"prefix 這個字的中文意思最接近：", options:["字首","字尾","字根","句子"], answer:0, note:"prefix (n.) 字首；pre-（前）＋fix（固定）＝放在前面的部分。suffix 是字尾。",
    example:"The prefix \"un-\" means \"not.\"", exampleZh:"字首 un- 的意思是「不」。",
    scrambleSentence:"Adding a prefix can change the meaning of a word.", zh:"加上字首可以改變一個字的意思。" },
  { word:"unfamiliar", text:"unfamiliar 這個字的中文意思最接近：", options:["不熟悉的","很有名的","友善的","家庭的"], answer:0, note:"unfamiliar (adj.) 不熟悉的；be unfamiliar with＝對…不熟。",
    example:"I was unfamiliar with the city at first.", exampleZh:"我一開始對這座城市不熟。",
    scrambleSentence:"Don't be afraid of unfamiliar words.", zh:"不要害怕不熟悉的單字。" },
  { word:"divide", text:"divide 這個字的中文意思最接近：", options:["分開、劃分","結合","增加","重複"], answer:0, note:"divide (v.) 分開；divide A into B＝把 A 分成 B；名詞是 division。",
    example:"Divide the word into three parts.", exampleZh:"把這個字分成三個部分。",
    scrambleSentence:"The teacher divided us into four groups.", zh:"老師把我們分成四組。" },
  { word:"predict", text:"predict 這個字的中文意思最接近：", options:["預測","預防","保護","出版"], answer:0, note:"predict (v.) 預測；pre-（事先）＋dict（說）；名詞是 prediction。",
    example:"Nobody can predict the future.", exampleZh:"沒有人能預測未來。",
    scrambleSentence:"Scientists predict a hot summer this year.", zh:"科學家預測今年夏天會很熱。" },
  { word:"export", text:"export 這個字的中文意思最接近：", options:["出口","進口","運輸","報告"], answer:0, note:"export (v./n.) 出口；ex-（向外）＋port（運）。相反是 import（進口）。",
    example:"Taiwan exports many electronic products.", exampleZh:"臺灣出口很多電子產品。",
    scrambleSentence:"This country exports rice to Japan.", zh:"這個國家出口米到日本。" },
  { word:"disappointment", text:"disappointment 這個字的中文意思最接近：", options:["失望","約會","任命","開心"], answer:0, note:"disappointment (n.) 失望；disappoint (v.)、disappointed／disappointing (adj.)。",
    example:"To my disappointment, the show was canceled.", exampleZh:"讓我失望的是，表演取消了。",
    scrambleSentence:"He couldn't hide his disappointment.", zh:"他藏不住他的失望。" },
  { word:"confidently", text:"confidently 這個字的中文意思最接近：", options:["有自信地","秘密地","安靜地","粗心地"], answer:0, note:"confidently (adv.) 有自信地；confident (adj.)、confidence (n.)。",
    example:"She answered the question confidently.", exampleZh:"她有自信地回答了問題。",
    scrambleSentence:"Practice helps you speak more confidently.", zh:"練習幫助你說得更有自信。" },
  { word:"variety", text:"variety 這個字的中文意思最接近：", options:["多樣、種類","村莊","價值","勝利"], answer:0, note:"variety (n.) 多樣性；a variety of＝各式各樣的；various (adj.)、vary (v.)。",
    example:"The store sells a variety of snacks.", exampleZh:"這家店賣各式各樣的零食。",
    scrambleSentence:"We need a variety of food to stay healthy.", zh:"我們需要多樣的食物來保持健康。" },
  { word:"construct", text:"construct 這個字的中文意思最接近：", options:["建造","破壞","指導","消費"], answer:0, note:"construct (v.) 建造；con-（一起）＋struct（建）；名詞是 construction。",
    example:"They plan to construct a new stadium.", exampleZh:"他們計畫建造一座新的體育場。",
    scrambleSentence:"The bridge was constructed in 1990.", zh:"這座橋建於 1990 年。" },
  { word:"harmful", text:"harmful 這個字的中文意思最接近：", options:["有害的","無害的","有幫助的","和平的"], answer:0, note:"harmful (adj.) 有害的；be harmful to＝對…有害；harmless 是無害的。",
    example:"Smoking is harmful to your health.", exampleZh:"抽菸有害健康。",
    scrambleSentence:"Too much screen time is harmful to your eyes.", zh:"太長的螢幕時間對眼睛有害。" }
];

const SPEAKING_QUESTIONS = [
  { en:"Describe a movie or book that you found interesting. How did it make you feel?", hint:"用 -ing（令人…的）和 -ed（感到…的）形容詞", sample:"The movie was really exciting. I was amazed by the ending.", sampleZh:"那部電影很刺激，結局讓我很驚訝。", checkType:"edging" },
  { en:"What kind of person are you? Use at least two adjectives.", hint:"用兩個以上的形容詞，例如 creative、helpful、careful", sample:"I am a kind and funny person. My friends say I am also very helpful.", sampleZh:"我是一個善良又有趣的人。朋友說我也很樂於助人。", checkType:"adjs2" },
  { en:"How do you usually study for a big test?", hint:"用 -ly 副詞，例如 carefully、quietly、regularly", sample:"I usually study carefully at the library. I review my notes slowly and quietly.", sampleZh:"我通常在圖書館仔細讀書，慢慢地、安靜地複習筆記。", checkType:"adverbly" },
  { en:"What is the key to success? Give a reason and an example.", hint:"用「回答 + because 理由 + For example 例子」", sample:"I think the key to success is hard work because talent alone is not enough. For example, my brother practiced the piano every day and won a contest.", sampleZh:"我認為成功的關鍵是努力，因為只有天分是不夠的。例如，我哥哥每天練鋼琴，後來贏得比賽。", checkType:"reasonex" },
  { en:"Imagine a picture of a woman cooking in a kitchen. Describe the picture.", hint:"用 In this picture…、There is…、be + V-ing，加一個 -ly 副詞", sample:"In this picture, there is a woman in a kitchen. She is carefully cooking dinner for her family.", sampleZh:"這張圖裡有一位女士在廚房。她正在仔細地幫家人煮晚餐。", checkType:"describe" }
];
