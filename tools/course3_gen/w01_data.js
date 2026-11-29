const GRAMMAR_QUESTIONS = [
  { text:"The old bridge <span class='blank'>______</span> twice since 2010.", options:["has been repaired","has repaired","has been repairing","was repairing"], answer:0, note:"【現在完成被動】橋是「被修」，since 2010 用現在完成：has been repaired。" },
  { text:"When we got to the theater, all the tickets <span class='blank'>______</span>.", options:["had been sold","had sold","have been sold","were selling"], answer:0, note:"【過去完成被動】到達（過去）之前票已經被賣完：had been sold。" },
  { text:"By the end of next year, the new MRT line <span class='blank'>______</span>.", options:["will have been completed","will have completed","will be completing","has been completed"], answer:0, note:"【未來完成被動】by the end of next year＋捷運線「被完成」：will have been completed。" },
  { text:"The results of the contest <span class='blank'>______</span> yet.", options:["haven't been announced","haven't announced","didn't announce","aren't announcing"], answer:0, note:"【現在完成被動】結果是「被宣布」，yet 用現在完成：haven't been announced。" },
  { text:"The workers <span class='blank'>______</span> the road all week, so traffic is terrible.", options:["have been repairing","have been repaired","has been repaired","are repaired"], answer:0, note:"【對比】主詞是工人，主動且持續：have been repairing。" },
  { text:"Your bag must <span class='blank'>______</span> on the bus. Let's call the bus company.", options:["have been left","have left","be leaving","had been left"], answer:0, note:"【助動詞＋完成被動】包包是「被留」在公車上，對過去的推測：must have been left。" },
  { text:"The mistake should <span class='blank'>______</span> much earlier.", options:["have been noticed","have noticed","be noticing","has been noticed"], answer:0, note:"【助動詞＋完成被動】錯誤「應該早點被發現」（但沒有）：should have been noticed。" },
  { text:"He seems <span class='blank'>______</span> his wallet. He keeps checking his pockets.", options:["to have lost","to lose","losing","to be lost"], answer:0, note:"【完成式不定詞】弄丟發生在「看起來」之前：to have lost。" },
  { text:"The castle is said <span class='blank'>______</span> over 400 years ago.", options:["to have been built","to have built","to be built","to build"], answer:0, note:"【完成被動不定詞】城堡是「被建」，而且比 is said 更早：to have been built。" },
  { text:"She appears <span class='blank'>______</span> very busy right now.", options:["to be","to have been","having been","be"], answer:0, note:"【同時 vs 更早】right now＝和 appears 同時，用 to be。" },
  { text:"I'm lucky <span class='blank'>______</span> such a kind teacher last year.", options:["to have had","to have","having","had"], answer:0, note:"【完成式不定詞】last year 比 I'm lucky（現在）更早：to have had。" },
  { text:"I would like <span class='blank'>______</span> the concert, but I was sick that day.", options:["to have seen","to see","seeing","having seen"], answer:0, note:"【would like to have p.p.】本來想去看卻沒做到：to have seen。" },
  { text:"<span class='blank'>______</span> his homework, he went out to play basketball.", options:["Having finished","Having been finished","Finishing to","Finished"], answer:0, note:"【完成式分詞構句】他主動「先寫完」功課才出去：Having finished。" },
  { text:"<span class='blank'>______</span> the bad news, she couldn't stop crying.", options:["Having been told","Having told","Telling","To tell"], answer:0, note:"【被動完成分詞】她是「被告知」消息：Having been told。" },
  { text:"<span class='blank'>______</span> in Japan for ten years, Mr. Lin speaks Japanese fluently.", options:["Having lived","Having been lived","Lived","To have lived"], answer:0, note:"【完成式分詞構句】先在日本住了十年（原因）：Having lived；live 不及物，沒有被動。" },
  { text:"The boy denied <span class='blank'>______</span> the window.", options:["having broken","to have broken","to break","having been broken"], answer:0, note:"【完成式動名詞】deny 後面接動名詞；否認「做過」：having broken。" },
  { text:"I regret <span class='blank'>______</span> so rude to my sister yesterday.", options:["having been","to have been","to be","having"], answer:0, note:"【完成式動名詞】regret V-ing＝後悔做過；昨天的事：having been。" },
  { text:"He was upset about <span class='blank'>______</span> from the team.", options:["having been dropped","having dropped","to have dropped","dropping"], answer:0, note:"【被動完成動名詞】他是「被踢出」隊伍：having been dropped。" },
  { text:"Having finished the report, <span class='blank'>______</span>.", options:["Amy sent it to her boss","the report was sent to the boss","it was sent quickly","the boss was happy"], answer:0, note:"【懸垂分詞】寫完報告的是人，主句主詞要是 Amy。" },
  { text:"The novel, which <span class='blank'>______</span> into twenty languages, is now a movie.", options:["has been translated","has translated","is translating","have been translated"], answer:0, note:"【現在完成被動】小說是「被翻譯」，主詞 novel 單數：has been translated。" }
];

const READING_PASSAGE = {
  title:"Bringing an Old Temple Back to Life",
  html:`The Lin Family Temple in central Taiwan is believed to have been built in the early 1800s. For many years, it was almost forgotten. Its roof had been damaged by typhoons, and many of its wooden carvings had been stolen.<br><br>
In 2019, a group of local volunteers decided to save it. Having studied old photos and records, they asked experts to help them repair the building in the traditional way. So far, the roof has been completely rebuilt, and more than half of the carvings have been replaced with copies made by local artists. Some older residents seem to have been moved to tears when they saw the temple shine again. The project is expected to have been finished by the end of next year, and the temple will then be open to the public as a small museum.`
};

const READING_QUESTIONS = [
  { type:"閱讀理解", text:"What is the passage mainly about?", options:["How volunteers are restoring an old temple","Why typhoons hit Taiwan","How to make wooden carvings","A new museum built in 2019"], answer:0, note:"【主旨題】全文說明志工如何修復一座老廟。" },
  { type:"閱讀理解", text:"According to the passage, what happened to the temple before 2019?", options:["Its roof was damaged and carvings were stolen.","It was turned into a museum.","It was rebuilt by experts.","It was sold to an artist."], answer:0, note:"【細節題】Its roof had been damaged… carvings had been stolen。" },
  { type:"閱讀理解", text:"What did the volunteers do before asking experts for help?", options:["They studied old photos and records.","They sold the carvings.","They built a new roof.","They opened a museum."], answer:0, note:"【細節題】Having studied old photos and records, they asked experts…（先研究才找專家）。" },
  { type:"閱讀理解", text:"How did some older residents feel when they saw the temple again?", options:["Deeply touched","Bored","Angry","Confused"], answer:0, note:"【推論題】moved to tears＝感動到流淚。" },
  { type:"閱讀理解", text:"When will the temple probably open to the public?", options:["After the project is finished next year","Right now","In the early 1800s","In 2019"], answer:0, note:"【細節題】預計明年底完成，then be open to the public。" },
  { type:"句型判斷", text:"\"The temple is believed to have been built in the early 1800s\" means ______.", options:["People think the temple was built in the early 1800s.","People will build the temple in the 1800s.","The temple is being built now.","People built a temple in 2019."], answer:0, note:"【完成被動不定詞】to have been built 表示比 is believed 更早、被建造。" },
  { type:"句型判斷", text:"Which happened FIRST?", options:["The roof was damaged by typhoons.","The volunteers decided to save the temple.","The roof was rebuilt.","Older residents saw the temple shine."], answer:0, note:"【時間先後】had been damaged（過去完成被動）比 2019 年更早。" },
  { type:"句型判斷", text:"In \"the roof has been completely rebuilt,\" the roof ______.", options:["was rebuilt by people and is now finished","is rebuilding itself","will be rebuilt someday","has not been touched"], answer:0, note:"【現在完成被動】屋頂已經「被」重建完成。" },
  { type:"句型判斷", text:"\"Some older residents seem to have been moved to tears\" can be rewritten as ______.", options:["It seems that some older residents were moved to tears.","It seems that some older residents move people to tears.","Some older residents will be moved to tears.","Some older residents moved the temple."], answer:0, note:"【改寫】seem to have been p.p. = It seems that … were p.p.（比 seem 早、被動）。" },
  { type:"句型判斷", text:"In the passage, \"replaced with copies\" means the old carvings ______.", options:["were substituted by new ones that look the same","were sold to other countries","were stolen again","were painted gold"], answer:0, note:"【字義】replace A with B＝用 B 取代 A；copies＝複製品。" }
];

const CLOZE_PASSAGE = {
  title:"A Lost Phone",
  html:`Last Friday, my phone (1)<span class='blank'>____</span> on the MRT. At first I thought it (2)<span class='blank'>____</span>, but the station staff told me that many lost phones are simply turned in.<br><br>
(3)<span class='blank'>____</span> the lost-and-found form, I went home and waited. The next morning, I got a call: my phone (4)<span class='blank'>____</span> by a kind high school student. I was so happy!`
};

const CLOZE_QUESTIONS = [
  { type:"克漏字 (1)", text:"選出最適合填入空格 (1) 的字：", options:["was left","left","has left","was leaving"], answer:0, note:"【被動】手機是「被留」在捷運上：was left。" },
  { type:"克漏字 (2)", text:"選出最適合填入空格 (2) 的字：", options:["had been stolen","had stolen","has stolen","was stealing"], answer:0, note:"【過去完成被動】我（過去）以為它（更早）已經被偷：had been stolen。" },
  { type:"克漏字 (3)", text:"選出最適合填入空格 (3) 的字：", options:["Having filled out","Having been filled out","Filled out","To have filled"], answer:0, note:"【完成式分詞構句】我先填完表格才回家：Having filled out。" },
  { type:"克漏字 (4)", text:"選出最適合填入空格 (4) 的字：", options:["had been found","had found","has found","was finding"], answer:0, note:"【過去完成被動】接到電話之前手機已經「被找到」：had been found。" }
];

const LISTENING_QUESTIONS = [
  {
    type: "看圖辨義", text: "請看照片，點按鈕聽題目與三個選項，選出正確答案。",
    audioQuestion: "Which sentence describes the picture?", image: "../../course2/img/library.jpg", imageCredit: "Photo from Pexels (pexels.com)",
    options: ["The books have been neatly arranged on the shelves.", "The books have neatly arranged on the shelves.", "The books have been neatly arranging on the shelves."], answer: 0,
    note: "【現在完成被動】書是「被排好」的：have been arranged，所以答案是 (A)。"
  },
  {
    type: "看圖辨義", text: "請看照片，點按鈕聽題目與三個選項，選出正確答案。",
    audioQuestion: "Which sentence describes the picture?", image: "../../course2/img/grocery.jpg", imageCredit: "Photo from Pexels (pexels.com)",
    options: ["The fruit has been put on display.", "The fruit has put on display.", "The fruit has been putting on display."], answer: 0,
    note: "【現在完成被動】水果是「被擺出來」：has been put，所以答案是 (A)。"
  },
  {
    type: "看圖辨義", text: "請看照片，點按鈕聽題目與三個選項，選出正確答案。",
    audioQuestion: "Which sentence describes the picture?", image: "../../course2/img/kitchen.jpg", imageCredit: "Photo from Pexels (pexels.com)",
    options: ["The vegetables seem to have been washed already.", "The vegetables seem to have washed already.", "The vegetables seem having been washed already."], answer: 0,
    note: "【完成被動不定詞】菜看起來「已經被洗好」：seem to have been washed，所以答案是 (A)。"
  },
  {
    type: "看圖辨義", text: "請看照片，點按鈕聽題目與三個選項，選出正確答案。",
    audioQuestion: "Which sentence describes the picture?", image: "../../course2/img/laptop.jpg", imageCredit: "Photo from Pexels (pexels.com)",
    options: ["The woman appears to have been working for hours.", "The woman appears to have been worked for hours.", "The woman appears having worked for hours."], answer: 0,
    note: "【完成進行不定詞】她（主動）似乎已經工作好幾個小時：to have been working，所以答案是 (A)。"
  },
  {
    type: "看圖辨義", text: "請看照片，點按鈕聽題目與三個選項，選出正確答案。",
    audioQuestion: "Which sentence describes the picture?", image: "../../course2/img/bus.jpg", imageCredit: "Photo from Pexels (pexels.com)",
    options: ["Having arrived at school, the student is getting off the bus.", "Having been arrived at school, the student is getting off the bus.", "Having arrived at school, the bus is getting off the student."], answer: 0,
    note: "【完成式分詞構句】學生先到學校才下車，arrive 沒有被動，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽題目與三個選項，選出最適合的回答。",
    audioQuestion: "Has the meeting room been booked for Friday?", options: ["Yes, I booked it this morning.", "Yes, I'm booking a flight.", "No, the meeting was great."], answer: 0,
    note: "【完成被動問句】問會議室是否已被預訂，(A) 回答已經訂了，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽題目與三個選項，選出最適合的回答。",
    audioQuestion: "Why is the road closed?", options: ["It's being repaired after the flood.", "Because I closed the door.", "It's about two kilometers."], answer: 0,
    note: "【Why 問原因】路封閉的原因是正在被修理，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽題目與三個選項，選出最適合的回答。",
    audioQuestion: "You look upset. What happened?", options: ["My bike has been stolen.", "I have stolen a bike.", "My bike is very new."], answer: 0,
    note: "【完成被動】腳踏車「被偷了」所以難過，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽題目與三個選項，選出最適合的回答。",
    audioQuestion: "Do you regret quitting the piano?", options: ["Yes, I regret having given it up so early.", "Yes, I regret to give it up so early.", "No, I'm playing the guitar now loudly."], answer: 0,
    note: "【完成式動名詞】regret having p.p.＝後悔做過，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽對話，選出最適合的答案。",
    audioQuestion: "A man says, Where's the report? I thought you'd finished it. A woman says, I had, but it's been sent back for some changes. What happened to the report?",
    options: ["It was returned to be changed.", "It was never written.", "It was lost on the way."], answer: 0,
    note: "【完成被動】it's been sent back＝已經被退回修改，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽對話，選出最適合的答案。",
    audioQuestion: "A woman says, Tom seems to have left early. A man says, Yes, he said he had a dentist appointment. Where is Tom probably now?",
    options: ["At the dentist", "At his desk", "On vacation"], answer: 0,
    note: "【完成式不定詞】seems to have left＝似乎已經離開；他去看牙醫，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽對話，選出最適合的答案。",
    audioQuestion: "A boy says, Having missed the last bus, I had to take a taxi home. A girl says, That must have been expensive. What happened first?",
    options: ["The boy missed the bus.", "The boy took a taxi.", "The girl paid for the taxi."], answer: 0,
    note: "【完成式分詞構句】Having missed the last bus 先發生，才搭計程車，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "請點按鈕聽對話，選出最適合的答案。",
    audioQuestion: "A woman says, Is the new library open yet? A man says, Not yet. It's expected to have been finished by June. When will the library probably be finished?",
    options: ["By June", "Next week", "It's already open."], answer: 0,
    note: "【完成被動不定詞】expected to have been finished by June＝預計六月前完成，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "（進階）請點按鈕聽廣播，選出最合理的答案。",
    audioQuestion: "Attention, shoppers. A small black backpack has been found near the main entrance. It is believed to have been left there this morning. If it belongs to you, please come to the service desk on the first floor. Where should the owner go?",
    options: ["To the service desk on the first floor", "To the main entrance", "To the parking lot"], answer: 0,
    note: "【英檢廣播題】please come to the service desk on the first floor，所以答案是 (A)。"
  },
  {
    type: "問答理解", text: "（進階）請點按鈕聽新聞，選出最合理的答案。",
    audioQuestion: "In local news, the city's oldest movie theater has been reopened after two years of repairs. The building, which is said to have been designed by a Japanese architect in 1935, will now show both new and classic films. What is said about the theater?",
    options: ["It was designed in 1935 and has just reopened.", "It was closed down forever.", "It only shows new films."], answer: 0,
    note: "【完成被動】has been reopened＋is said to have been designed in 1935，所以答案是 (A)。"
  }
];

const VOCAB_QUESTIONS = [
  { word:"restore", text:"restore 這個字的中文意思最接近：", options:["修復、恢復","儲存","餐廳","休息"], answer:0, note:"restore (v.) 修復、恢復；名詞是 restoration。",
    example:"The old temple has been carefully restored.", exampleZh:"那座老廟已經被仔細修復了。",
    scrambleSentence:"Experts helped restore the old painting.", zh:"專家幫忙修復那幅舊畫。" },
  { word:"damage", text:"damage 這個字的中文意思最接近：", options:["損壞","管理","維修","打掃"], answer:0, note:"damage (v./n.) 損壞、損害；不可數名詞，cause damage to＝對…造成損害。",
    example:"The roof was damaged by the typhoon.", exampleZh:"屋頂被颱風損壞了。",
    scrambleSentence:"The flood caused serious damage to the town.", zh:"洪水對小鎮造成嚴重的損害。" },
  { word:"volunteer", text:"volunteer 這個字的中文意思最接近：", options:["志工","專家","居民","觀光客"], answer:0, note:"volunteer (n./v.) 志工；自願；voluntary (adj.) 自願的。",
    example:"Many volunteers helped clean the beach.", exampleZh:"很多志工幫忙清理海灘。",
    scrambleSentence:"She volunteers at the hospital every weekend.", zh:"她每個週末都在醫院當志工。" },
  { word:"resident", text:"resident 這個字的中文意思最接近：", options:["居民","總統","客人","代表"], answer:0, note:"resident (n.) 居民；reside (v.) 居住；residence (n.) 住所。",
    example:"Local residents welcomed the new park.", exampleZh:"當地居民歡迎這座新公園。",
    scrambleSentence:"The residents complained about the noise.", zh:"居民抱怨噪音。" },
  { word:"announce", text:"announce 這個字的中文意思最接近：", options:["宣布","否認","預約","延期"], answer:0, note:"announce (v.) 宣布；名詞是 announcement。",
    example:"The results will be announced tomorrow.", exampleZh:"結果明天會公布。",
    scrambleSentence:"The school announced a new rule.", zh:"學校宣布了一條新規定。" },
  { word:"deny", text:"deny 這個字的中文意思最接近：", options:["否認","承認","後悔","延遲"], answer:0, note:"deny (v.) 否認；deny V-ing／having p.p.；名詞是 denial。",
    example:"He denied having taken the money.", exampleZh:"他否認拿了那筆錢。",
    scrambleSentence:"She denied breaking the vase.", zh:"她否認打破了花瓶。" },
  { word:"regret", text:"regret 這個字的中文意思最接近：", options:["後悔","重複","登記","回覆"], answer:0, note:"regret (v./n.) 後悔；regret V-ing＝後悔做過；regret to V＝很遺憾要（告知）。",
    example:"I regret having wasted so much time.", exampleZh:"我後悔浪費了那麼多時間。",
    scrambleSentence:"You will regret it if you don't try.", zh:"如果你不試，你會後悔的。" },
  { word:"translate", text:"translate 這個字的中文意思最接近：", options:["翻譯","運輸","交易","轉學"], answer:0, note:"translate (v.) 翻譯；translate A into B；名詞是 translation、translator。",
    example:"The book has been translated into many languages.", exampleZh:"這本書已被翻譯成很多種語言。",
    scrambleSentence:"Can you translate this sentence into English?", zh:"你可以把這個句子翻成英文嗎？" },
  { word:"architect", text:"architect 這個字的中文意思最接近：", options:["建築師","藝術家","考古學家","工程車"], answer:0, note:"architect (n.) 建築師；architecture (n.) 建築（學）。",
    example:"The building was designed by a famous architect.", exampleZh:"這棟建築是一位知名建築師設計的。",
    scrambleSentence:"My cousin wants to become an architect.", zh:"我表哥想成為建築師。" },
  { word:"complete", text:"complete 這個字的中文意思最接近：", options:["完成；完整的","比較","抱怨","競爭"], answer:0, note:"complete (v./adj.) 完成；完整的；completely (adv.) 完全地。",
    example:"The project will have been completed by June.", exampleZh:"這個計畫到六月時將已完成。",
    scrambleSentence:"Please complete the form before you leave.", zh:"離開前請填完表格。" }
];

const SPEAKING_QUESTIONS = [
  { en:"Has anything of yours ever been lost, stolen, or broken? What happened?", hint:"用 has／have been + 過去分詞", sample:"Yes, my bike has been stolen twice. The first time, it was taken from outside my school.", sampleZh:"有，我的腳踏車被偷過兩次。第一次是在學校外面被偷走的。", checkType:"perfpass" },
  { en:"Look at your friend. Guess what he or she did last night.", hint:"用 seem／appear to have + 過去分詞", sample:"My friend seems to have stayed up late last night. She looks very tired.", sampleZh:"我朋友昨晚似乎熬夜了。她看起來很累。", checkType:"perfinf" },
  { en:"Describe two things you did today, one after the other.", hint:"用 Having + 過去分詞, 主詞 + 動詞", sample:"Having finished my breakfast, I took the bus to school.", sampleZh:"吃完早餐後，我搭公車去上學。", checkType:"havingpp" },
  { en:"What is something you are proud of having done? Give a reason.", hint:"用 I am proud of having + 過去分詞，再加 because", sample:"I am proud of having finished my first half marathon because I trained for three months.", sampleZh:"我以跑完第一場半馬為榮，因為我訓練了三個月。", checkType:"havingpp" },
  { en:"Imagine a picture of an old temple that has just been repaired. Describe the picture.", hint:"用 In this picture…、has been + 過去分詞、people are + V-ing", sample:"In this picture, there is an old temple. It has been repaired, and some visitors are taking photos.", sampleZh:"這張圖裡有一座老廟。它已經被修好了，有些遊客正在拍照。", checkType:"describe" }
];
