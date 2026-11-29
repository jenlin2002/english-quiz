const GRAMMAR_QUESTIONS = [
  { text:"<span class='blank'>______</span> is not easy to make friends in a new school.", options:["It","That","This","There"], answer:0, note:"【虛主詞】真正的主詞是 to make friends…，前面用 It 占位。" },
  { text:"It is important <span class='blank'>______</span> students to drink enough water.", options:["for","of","to","with"], answer:0, note:"【for 人】important 在說「這件事」，用 for 人。" },
  { text:"It is very kind <span class='blank'>______</span> you to carry my bags.", options:["of","for","to","by"], answer:0, note:"【of 人】kind 在說「你這個人」，用 of 人（You are kind.）。" },
  { text:"It was careless <span class='blank'>______</span> to leave the window open in the rain.", options:["of him","for him","him","to him"], answer:0, note:"【of 人】careless 形容人的個性，用 of him。" },
  { text:"It <span class='blank'>______</span> me an hour to finish the science report.", options:["took","spent","cost","paid"], answer:0, note:"【It takes】花時間：It takes＋人＋時間＋to V。spend 的主詞要是人。" },
  { text:"It <span class='blank'>______</span> my parents a lot of money to fix the roof.", options:["cost","spent","took","paid"], answer:0, note:"【It costs】花錢：It costs＋人＋錢＋to V（cost 三態同形）。" },
  { text:"<span class='blank'>______</span> that the museum will be closed next month.", options:["It is said","It says","They are said","It said to"], answer:0, note:"【It is said that】據說：It is said that＋子句。" },
  { text:"It <span class='blank'>______</span> that nobody noticed the mistake until the next day.", options:["seemed","was seemed","seemed to","seeming"], answer:0, note:"【It seems that】似乎：It seemed that＋子句；seem 不用被動。" },
  { text:"It is no use <span class='blank'>______</span> about the test now. It's over.", options:["worrying","to worry","worry","worried"], answer:0, note:"【慣用】It is no use＋V-ing＝做…也沒用。" },
  { text:"It doesn't matter <span class='blank'>______</span> you are late; just come.", options:["whether","which","who","what"], answer:0, note:"【虛主詞＋whether 子句】你遲不遲到都沒關係：It doesn't matter whether…。" },
  { text:"I find <span class='blank'>______</span> difficult to remember people's names.", options:["it","that","this","X（不用填）"], answer:0, note:"【虛受詞】find it＋形容詞＋to V，it 不能省略。" },
  { text:"The heavy traffic made it impossible <span class='blank'>______</span> on time.", options:["to arrive","arriving","arrive","arrived"], answer:0, note:"【虛受詞】make it＋形容詞＋to V：真正的受詞是 to arrive on time。" },
  { text:"My grandfather makes <span class='blank'>______</span> a rule to take a walk after dinner.", options:["it","that","him","X（不用填）"], answer:0, note:"【慣用】make it a rule to V＝固定、習慣做某事。" },
  { text:"We shouldn't take it for granted <span class='blank'>______</span> our parents will always be there.", options:["that","which","what","if"], answer:0, note:"【慣用】take it for granted that…＝把…視為理所當然。" },
  { text:"The fact <span class='blank'>______</span> he didn't call me made me worried.", options:["that","which","what","whether"], answer:0, note:"【同位語】that 後面是完整句（he didn't call me），說明 fact 的內容。" },
  { text:"We were excited by the news <span class='blank'>______</span> our class had won the contest.", options:["that","which","what","when"], answer:0, note:"【同位語】news 的內容是 our class had won…，用 that，不能用 which。" },
  { text:"There is a good chance <span class='blank'>______</span> it will rain this afternoon.", options:["that","which","of","for"], answer:0, note:"【同位語】a chance that＋完整句＝…的可能性。" },
  { text:"The question <span class='blank'>______</span> we should cancel the trip hasn't been decided.", options:["whether","that","which","what"], answer:0, note:"【同位語 whether】「該不該」取消：The question whether…。" },
  { text:"Which sentence uses \"that\" as a RELATIVE PRONOUN, not an appositive clause?", options:["The story that Grandpa told us was funny.","The idea that we can fly is exciting.","The news that he won spread quickly.","There is no doubt that she is honest."], answer:0, note:"【同位語 vs 關代】Grandpa told us ___ 缺受詞，that 是關代；其他 that 後面都是完整句。" },
  { text:"Which sentence is CORRECT?", options:["It is kind of you to help me with my homework.","It is kind for you to help me with my homework.","Is kind of you to help me with my homework.","It is kind of you helping me with my homework."], answer:0, note:"【綜合】It＋is＋kind＋of 人＋to V。" }
];

const READING_PASSAGE = {
  title:"Phones and Sleep",
  html:`Many students keep their phones next to their beds. It seems harmless to check messages before sleeping, but scientists have found that this habit can hurt our sleep. The blue light from screens makes it harder for the brain to feel sleepy.<br><br>
My cousin Jenny learned this the hard way. Last year, it often took her more than an hour to fall asleep, and she felt tired every morning. At first she ignored the problem. Then her doctor told her something surprising: the fact that she was using her phone in bed was the main cause.<br><br>
Jenny decided to make it a rule to leave her phone in the living room at night. It was not easy for her to give up the habit, and for the first few nights she felt bored. But after two weeks, it took her only fifteen minutes to fall asleep. "I used to take it for granted that I could sleep well anytime," she says. "Now I know it is important to protect my sleep."`
};

const READING_QUESTIONS = [
  { type:"閱讀理解", text:"What is the passage mainly about?", options:["How using phones in bed can affect sleep","How to choose a good phone","Why doctors don't like phones","How to wake up early in the morning"], answer:0, note:"【主旨題】全文說睡前用手機影響睡眠，以及 Jenny 的改變。" },
  { type:"閱讀理解", text:"According to scientists, why does using a phone before bed hurt sleep?", options:["The blue light makes it harder for the brain to feel sleepy.","The messages are always bad news.","Phones are too heavy to hold in bed.","Phones make the room too cold."], answer:0, note:"【細節題】The blue light from screens makes it harder for the brain to feel sleepy。" },
  { type:"閱讀理解", text:"What was Jenny's problem last year?", options:["She needed more than an hour to fall asleep.","She lost her phone.","She couldn't hear her alarm clock.","She slept too much every day."], answer:0, note:"【細節題】it often took her more than an hour to fall asleep。" },
  { type:"閱讀理解", text:"What rule did Jenny make?", options:["Leave her phone in the living room at night","Turn off her phone during school","Go to bed at nine every night","Read a book for an hour before bed"], answer:0, note:"【細節題】make it a rule to leave her phone in the living room at night。" },
  { type:"閱讀理解", text:"What can we infer about Jenny now?", options:["She sleeps better than before.","She still feels tired every morning.","She bought a new phone.","She stopped seeing her doctor because he was wrong."], answer:0, note:"【推論題】現在十五分鐘就睡著，也懂得保護睡眠＝睡得比以前好。" },
  { type:"句型判斷", text:"In \"It seems harmless to check messages before sleeping,\" what is the real subject?", options:["to check messages before sleeping","It","harmless","messages"], answer:0, note:"【虛主詞】It 只是占位，真正主詞是 to check messages before sleeping。" },
  { type:"句型判斷", text:"In \"makes it harder for the brain to feel sleepy,\" the word \"it\" refers to ______.", options:["for the brain to feel sleepy","the blue light","the screen","the phone"], answer:0, note:"【虛受詞】it 代替後面的 (for the brain) to feel sleepy。" },
  { type:"句型判斷", text:"\"It often took her more than an hour to fall asleep\" means ______.", options:["She needed more than an hour to fall asleep.","She slept for more than an hour.","She woke up after an hour.","She took her phone for an hour."], answer:0, note:"【It takes】It took her＋時間＋to V＝她花了…才…。" },
  { type:"句型判斷", text:"In \"the fact that she was using her phone in bed,\" the that-clause ______.", options:["explains what the fact is","describes the doctor","is a relative clause that is missing an object","can be replaced by \"which\""], answer:0, note:"【同位語子句】that 後面是完整句，說明 fact 的內容，不能換成 which。" },
  { type:"句型判斷", text:"\"I used to take it for granted that I could sleep well anytime\" means Jenny ______.", options:["never thought sleeping well was something special","always had trouble sleeping","took sleeping pills","gave her phone to her parents"], answer:0, note:"【慣用】take it for granted that…＝視為理所當然。" }
];

const CLOZE_PASSAGE = {
  title:"A Message from the Library",
  html:`Dear readers,<br><br>
(1)<span class='blank'>____</span> is our pleasure to announce that the library will open on Sundays starting next month. We know (2)<span class='blank'>____</span> takes many students a long time to find a quiet place to study on weekends.<br><br>
Please note that it is necessary (3)<span class='blank'>____</span> all visitors to keep their voices down. We also want to correct the rumor (4)<span class='blank'>____</span> the library will start charging for Wi-Fi. It is not true. See you soon!<br><br>
Library Staff`
};

const CLOZE_QUESTIONS = [
  { type:"克漏字 (1)", text:"選出最適合填入空格 (1) 的字：", options:["It","This","That","There"], answer:0, note:"【虛主詞】It is our pleasure to announce…，真正主詞是 to announce…。" },
  { type:"克漏字 (2)", text:"選出最適合填入空格 (2) 的字：", options:["it","that","they","there"], answer:0, note:"【It takes】it takes many students a long time to find…。" },
  { type:"克漏字 (3)", text:"選出最適合填入空格 (3) 的字：", options:["for","of","to","by"], answer:0, note:"【for 人】necessary 在說「這件事」，用 for 人。" },
  { type:"克漏字 (4)", text:"選出最適合填入空格 (4) 的字：", options:["that","which","what","who"], answer:0, note:"【同位語】the rumor that＋完整句，說明謠言的內容。" }
];

const LISTENING_QUESTIONS = [
  {
    type: "看圖辨義", text: "請看照片，點按鈕聽題目與三個選項，選出正確答案。",
    audioQuestion: "Which sentence fits the picture?", image: "../../course2/img/kitchen.jpg", imageCredit: "Photo from Pexels (pexels.com)",
    options: ["It takes some time to cook a good meal.", "It takes some time cooking a good meal to.", "It spends some time to cook a good meal."], answer: 0,
    note: "【It takes】It takes＋時間＋to V，所以答案是 (A)。"
  },
  {
    type: "看圖辨義", text: "請看照片，點按鈕聽題目與三個選項，選出正確答案。",
    audioQuestion: "Which sentence fits the picture?", image: "../../course2/img/library.jpg", imageCredit: "Photo from Pexels (pexels.com)",
    options: ["It is nice of the student to read the book aloud to a friend.", "It is nice for the student to read the book aloud to a friend.", "Is nice of the student to read the book aloud to a friend."], answer: 0,
    note: "【of 人】nice 在說這個人，用 of；(C) 少了 It，所以答案是 (A)。"
  },
  {
    type: "看圖辨義", text: "請看照片，點按鈕聽題目與三個選項，選出正確答案。",
    audioQuestion: "Which sentence fits the picture?", image: "../../course2/img/bus.jpg", imageCredit: "Photo from Pexels (pexels.com)",
    options: ["It seems that the student is happy to go to school.", "It seems the student that is happy to go to school.", "It is seemed that the student is happy to go to school."], answer: 0,
    note: "【It seems that】It seems that＋子句，seem 不用被動，所以答案是 (A)。"
  },
  {
    type: "看圖辨義", text: "請看照片，點按鈕聽題目與三個選項，選出正確答案。",
    audioQuestion: "Which sentence fits the picture?", image: "../../course2/img/grocery.jpg", imageCredit: "Photo from Pexels (pexels.com)",
    options: ["The shopper finds it hard to reach the top shelf.", "The shopper finds hard to reach the top shelf.", "The shopper finds it hard reaching to the top shelf."], answer: 0,
    note: "【虛受詞】find it＋形容詞＋to V，it 不能省略，所以答案是 (A)。"
  },
  {
    type: "看圖辨義", text: "請看照片，點按鈕聽題目與三個選項，選出正確答案。",
    audioQuestion: "Which sentence fits the picture?", image: "../../course2/img/lunch.jpg", imageCredit: "Photo from Pexels (pexels.com)",
    options: ["It is important for children to eat a healthy lunch.", "It is important of children to eat a healthy lunch.", "It is important children eating a healthy lunch."], answer: 0,
    note: "【for 人】important 說的是這件事，用 for 人，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽題目與三個選項，選出最適合的回答。",
    audioQuestion: "How long does it take you to get to school?", options: ["It takes me about twenty minutes by bike.", "I take my bike to the park on weekends.", "School starts at eight o'clock."], answer: 0,
    note: "【It takes】問上學要多久，用 It takes me…回答，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽題目與三個選項，選出最適合的回答。",
    audioQuestion: "Thanks for lending me your umbrella.", options: ["No problem. It was nice of you to return it so quickly.", "It is raining very hard now.", "Yes, I bought a new umbrella."], answer: 0,
    note: "【of 人】回應謝謝，也稱讚對方很快歸還，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽題目與三個選項，選出最適合的回答。",
    audioQuestion: "Have you heard the news that our school trip is canceled?", options: ["Yes. It's a pity that we can't go.", "Yes, the trip is on Friday as planned.", "No, I didn't take the bus."], answer: 0,
    note: "【同位語＋It is a pity that】聽到取消的消息，回答很可惜，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽題目與三個選項，選出最適合的回答。",
    audioQuestion: "Why do you always do your homework at the library?", options: ["I find it easier to concentrate there.", "The library opens at nine.", "I find my homework in my bag."], answer: 0,
    note: "【虛受詞】find it easier to concentrate＝在那裡比較容易專心，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽對話，選出最適合的答案。",
    audioQuestion: "A man says, It cost me five hundred dollars to fix my phone screen. A woman says, That's expensive. You should get a phone case. How much did the man pay?",
    options: ["Five hundred dollars", "Fifty dollars", "Nothing"], answer: 0,
    note: "【It costs】It cost me five hundred dollars to fix…，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽對話，選出最適合的答案。",
    audioQuestion: "A girl says, It is said that the new teacher used to be a pilot. A boy says, Really? That's cool. What do they say about the new teacher?",
    options: ["The teacher was a pilot before.", "The teacher wants to become a pilot.", "The teacher is afraid of flying."], answer: 0,
    note: "【It is said that】據說新老師以前是飛行員，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽對話，選出最適合的答案。",
    audioQuestion: "A woman says, Do you jog every day? A man says, Yes. I make it a rule to jog before breakfast. When does the man jog?",
    options: ["Before breakfast", "After dinner", "Only on weekends"], answer: 0,
    note: "【make it a rule to V】固定在早餐前慢跑，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽對話，選出最適合的答案。",
    audioQuestion: "A boy says, The rumor that we will have a math test tomorrow isn't true. A girl says, Great! Then I can watch the game tonight. What is true?",
    options: ["There is no math test tomorrow.", "There is a math test tomorrow.", "The girl will study for the test tonight."], answer: 0,
    note: "【同位語】要考數學的謠言不是真的＝明天沒考試，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "（進階）請點按鈕聽廣播，選出最合理的答案。",
    audioQuestion: "Good morning, students. It is our pleasure to welcome our new principal, Ms. Chen. Please note that it is necessary for everyone to wear a jacket at the outdoor ceremony, because it is going to be cold. What should students do?",
    options: ["Wear a jacket", "Bring an umbrella", "Stay in the classroom"], answer: 0,
    note: "【It is necessary for 人 to V】大家都要穿外套，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "（進階）請點按鈕聽新聞，選出最合理的答案。",
    audioQuestion: "In today's news, scientists have found evidence that drinking water before meals helps people eat less. They say it is not necessary to drink a lot; one glass is enough. What did the scientists find?",
    options: ["Drinking water before meals can help people eat less.", "People should drink ten glasses of water before meals.", "Water makes people hungry."], answer: 0,
    note: "【同位語】evidence that＋完整句：喝水能讓人吃少一點，所以答案是 (A)。"
  }
];

const VOCAB_QUESTIONS = [
  { word:"harmless", text:"harmless 這個字的中文意思最接近：", options:["無害的","無用的","無聊的","無助的"], answer:0, note:"harmless (adj.) 無害的；harm (n./v.) 傷害；harmful (adj.) 有害的。",
    example:"It seems harmless to check messages before sleeping.", exampleZh:"睡前看訊息似乎無害。",
    scrambleSentence:"The snake looks scary but is harmless.", zh:"那條蛇看起來可怕，但是無害。" },
  { word:"habit", text:"habit 這個字的中文意思最接近：", options:["習慣","嗜好","棲息地","歷史"], answer:0, note:"habit (n.) 習慣；form a habit＝養成習慣；break a habit＝改掉習慣。",
    example:"It was not easy for her to give up the habit.", exampleZh:"要她改掉這個習慣並不容易。",
    scrambleSentence:"Reading before bed is a good habit.", zh:"睡前閱讀是好習慣。" },
  { word:"ignore", text:"ignore 這個字的中文意思最接近：", options:["忽視","想像","改善","包含"], answer:0, note:"ignore (v.) 忽視；ignorant (adj.) 無知的。",
    example:"At first she ignored the problem.", exampleZh:"一開始她忽視這個問題。",
    scrambleSentence:"Don't ignore your teacher's advice.", zh:"不要忽視老師的建議。" },
  { word:"announce", text:"announce 這個字的中文意思最接近：", options:["宣布","回答","解釋","比較"], answer:0, note:"announce (v.) 宣布；announcement (n.) 公告、廣播。",
    example:"It is our pleasure to announce that the library will open on Sundays.", exampleZh:"我們很高興宣布圖書館週日也會開放。",
    scrambleSentence:"The principal announced the winners this morning.", zh:"校長今天早上宣布了得獎者。" },
  { word:"rumor", text:"rumor 這個字的中文意思最接近：", options:["謠言、傳聞","房間","規則","幽默"], answer:0, note:"rumor (n.) 謠言；the rumor that＋子句（同位語）。",
    example:"We want to correct the rumor that the library will charge for Wi-Fi.", exampleZh:"我們想更正圖書館要收網路費的謠言。",
    scrambleSentence:"The rumor spread quickly at school.", zh:"那個謠言在學校很快傳開了。" },
  { word:"evidence", text:"evidence 這個字的中文意思最接近：", options:["證據","事件","經驗","活動"], answer:0, note:"evidence (n.) 證據（不可數）；evidence that＋子句；evident (adj.) 明顯的。",
    example:"Scientists have found evidence that water helps people eat less.", exampleZh:"科學家找到喝水能讓人少吃的證據。",
    scrambleSentence:"The police found no evidence in the house.", zh:"警方在房子裡沒找到證據。" },
  { word:"concentrate", text:"concentrate 這個字的中文意思最接近：", options:["專心","慶祝","聯絡","繼續"], answer:0, note:"concentrate (v.) 專心；concentrate on＋N；concentration (n.)。",
    example:"I find it easier to concentrate in the library.", exampleZh:"我覺得在圖書館比較容易專心。",
    scrambleSentence:"Please concentrate on your work.", zh:"請專心工作。" },
  { word:"necessary", text:"necessary 這個字的中文意思最接近：", options:["必要的","自然的","緊張的","負面的"], answer:0, note:"necessary (adj.) 必要的；It is necessary for 人 to V；necessity (n.)。",
    example:"It is necessary for everyone to wear a jacket.", exampleZh:"每個人都必須穿外套。",
    scrambleSentence:"Is it necessary to bring my passport?", zh:"有必要帶護照嗎？" },
  { word:"pity", text:"pity 這個字的中文意思最接近：", options:["可惜的事、同情","寵物","城市","價格"], answer:0, note:"pity (n.) 可惜的事、同情；It is a pity that…＝真可惜；What a pity!",
    example:"It's a pity that we can't go on the trip.", exampleZh:"我們不能去旅行真可惜。",
    scrambleSentence:"It is a pity that you missed the party.", zh:"你錯過派對真可惜。" },
  { word:"granted", text:"take it for granted 的中文意思最接近：", options:["視為理所當然","表示感謝","給予許可","拿去用"], answer:0, note:"take it for granted that…＝把…視為理所當然；grant (v.) 給予、同意。",
    example:"We shouldn't take it for granted that our parents will always help us.", exampleZh:"我們不該把父母總會幫我們視為理所當然。",
    scrambleSentence:"Don't take your friends for granted.", zh:"不要把朋友的好視為理所當然。" }
];

const SPEAKING_QUESTIONS = [
  { en:"What is something that is hard for you? Explain it with It is… for me to….", hint:"用 It is＋形容詞＋for me＋to V", sample:"It is hard for me to wake up early on Monday mornings.", sampleZh:"星期一早上早起對我來說很難。", checkType:"itsubj" },
  { en:"How long does it take you to get to school? How do you get there?", hint:"用 It takes me＋時間＋to V", sample:"It takes me about thirty minutes to get to school by bus.", sampleZh:"我搭公車到學校大約要三十分鐘。", checkType:"itsubj" },
  { en:"What do you find interesting or difficult about learning English?", hint:"用 I find it＋形容詞＋to V", sample:"I find it interesting to watch English videos, but I find it difficult to speak fast.", sampleZh:"我覺得看英文影片很有趣，但覺得說得快很難。", checkType:"itobj" },
  { en:"Tell me about some news that surprised you recently.", hint:"用 The news that＋完整句…", sample:"The news that our school will build a new gym surprised me.", sampleZh:"我們學校要蓋新體育館的消息讓我很驚訝。", checkType:"thatclause" },
  { en:"What is an idea or a belief that you agree with?", hint:"用 I agree with the idea that＋完整句", sample:"I agree with the idea that students should have more time to rest.", sampleZh:"我同意學生應該有更多休息時間的想法。", checkType:"thatclause" }
];
