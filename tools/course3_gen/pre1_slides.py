from c3 import *

T = '長句拆解：找主幹與修飾語'

S = [
title3('pre1', T, 'Breaking Down Long Sentences', '主幹', '修飾語'),

section('本週目標與暖身', cards(2,
  card('本週目標', ul([
    '看到長句先找「主幹」：主詞＋動詞（＋受詞／補語）',
    '認出五種常見修飾語：介系詞片語、分詞片語、不定詞片語、關係子句、副詞子句',
    '學會「括號法」：把修飾語括起來，句子就變短了',
    '用拆句的方法讀懂學測、英檢中高級的長句'])),
  card('暖身：這句的主詞和動詞是哪兩個字？', qas([
    ('The boy in the red jacket is my brother.', '主詞 boy、動詞 is'),
    ('The books on the top shelf belong to my teacher.', '主詞 books、動詞 belong'),
    ('Students who finish early may leave the room.', '主詞 Students、動詞 may leave')]), 'o'))),

section('為什麼要拆句？', lead('高中和英檢中高級的閱讀，一句常常超過 25 個字。看不懂通常不是單字不會，而是找不到句子的「骨架」。') + cards(2,
  card('長句的真面目',
    ex('The new library, <i>which opened last month</i>, <i>with its huge glass windows</i>, <b>has become</b> the most popular place <i>in town</i>.', '新圖書館上個月開幕，有大片玻璃窗，已經成為鎮上最受歡迎的地方。') +
    note('把斜體的修飾語拿掉：The new library has become the most popular place. 主幹只有 8 個字。')),
  card('拆句三步驟',
    row('1. 圈動詞：', '先找有時態的主要動詞（is、has become、opened…）') +
    row('2. 括修飾語：', '把介系詞片語、分詞、關係子句、副詞子句括起來') +
    row('3. 讀主幹：', '剩下的「主詞＋動詞＋受詞／補語」就是重點'), 'o', sub='Find → Bracket → Read'))),

section('主幹：五大句型複習', table(['句型', '結構', '例句'], [
  ['S + V', '主詞＋不及物動詞', ('Prices <b>rose</b>.', '物價上漲了')],
  ['S + V + C', '主詞＋連綴動詞＋補語', ('The plan <b>sounds</b> reasonable.', '這個計畫聽起來很合理')],
  ['S + V + O', '主詞＋及物動詞＋受詞', ('Scientists <b>discovered</b> a new species.', '科學家發現了一個新物種')],
  ['S + V + O + O', '給誰＋什麼', ('The school <b>offered</b> us a free course.', '學校提供我們一門免費課程')],
  ['S + V + O + C', '受詞＋受詞補語', ('The news <b>made</b> everyone nervous.', '這個消息讓大家很緊張')],
], audio_col=2) + note('不管句子多長，主幹一定是這五種之一。修飾語再多，都只是在「加資訊」。')),

section('修飾語 1：介系詞片語與分詞片語', cards(2,
  card('介系詞片語（in、of、with、for…）',
    ex('The price <i>of fresh vegetables</i> <b>has gone up</b>.', '→ 主詞是 price，不是 vegetables，所以用 has') +
    ex('A girl <i>with long hair</i> <b>was waiting</b> <i>at the gate</i>.', '→ 主幹：A girl was waiting.'), sub='Prepositional Phrases'),
  card('分詞片語（V-ing／p.p.）',
    ex('The man <i>standing by the door</i> <b>is</b> our new coach.', '→ standing 不是主要動詞，is 才是', 'o') +
    ex('The products <i>made in this factory</i> <b>are sold</b> worldwide.', '→ made 是過去分詞，修飾 products', 'o'), 'o', sub='Participle Phrases'))),

section('修飾語 2：不定詞片語與關係子句', cards(2,
  card('不定詞片語（to V）',
    ex('He has a lot of work <i>to finish</i> <i>before Friday</i>.', '→ to finish 修飾 work：要完成的工作') +
    ex('<i>To pass the exam</i>, she <b>studied</b> every night.', '→ 句首 To V 表示目的：為了'), sub='Infinitive Phrases'),
  card('關係子句（who、which、that、where…）',
    ex('The teacher <i>who taught us math last year</i> <b>has moved</b> to Tainan.', '→ 子句裡的 taught 不是主要動詞', 'o') +
    ex('The city <i>where I was born</i> <b>is</b> famous for its night markets.', '→ 主幹：The city is famous.', 'o'), 'o', sub='Relative Clauses'))),

section('修飾語 3：副詞子句與插入語', cards(2,
  card('副詞子句（when、because、although、if…）',
    ex('<i>Although the tickets were expensive</i>, the concert <b>was</b> sold out.', '→ 逗號前是副詞子句，主幹在逗號後') +
    ex('We <b>will cancel</b> the trip <i>if it keeps raining</i>.', '→ if 子句放句尾也一樣是修飾'), sub='Adverb Clauses'),
  card('插入語與同位語（逗號、破折號中間）',
    ex('My uncle, <i>a doctor in Taipei</i>, <b>works</b> very long hours.', '→ 兩個逗號中間的同位語先跳過', 'o') +
    ex('The result, <i>however</i>, <b>was</b> disappointing.', '→ however 是插入的轉折語', 'o'), 'o', sub='Parenthetical Elements'))),

section('對比：哪一個才是主要動詞？', table(['長得像動詞', '其實是', '例句'], [
  ['V-ing', '分詞或動名詞（不是主要動詞）', ('The girl <b>singing</b> on the stage <u>is</u> my classmate.', '在台上唱歌的女孩是我同學')],
  ['p.p.', '過去分詞（被動修飾）', ('The letter <b>written</b> in French <u>was</u> hard to read.', '那封用法文寫的信很難讀')],
  ['to V', '不定詞（目的、修飾）', ('The best way <b>to learn</b> a language <u>is</u> to use it.', '學語言最好的方法是去用它')],
  ['子句裡的動詞', '關係子句、名詞子句的動詞', ('What he <b>said</b> <u>surprised</u> everyone.', '他說的話讓大家很驚訝')],
], audio_col=2) + note('一個句子（不算子句）只有一個主要動詞。數一數：動詞比連接詞多一個，句子才是正確的。')),

section('易錯：主詞和動詞離很遠', cards(2,
  card('錯在哪裡？',
    row('✗ ', '<s>The students in my class <b>is</b> friendly.</s>　→ 主詞是 students，要用 are') +
    row('✗ ', '<s>The box of apples <b>are</b> heavy.</s>　→ 主詞是 box，要用 is') +
    row('✗ ', '<s>One of the girls who sing in the choir <b>are</b> my sister.</s>　→ 主詞是 One，要用 is'), sub='Common Mistakes'),
  card('檢查方法',
    row('1. 括號法：', '把 of…、in…、who… 括起來') +
    row('2. 看剩下的主詞：', '單數還是複數？') +
    row('3. 動詞配合：', 'is／are、has／have、was／were') +
    ex('The box (of apples) <b>is</b> heavy.', '→ 括起來就不會錯', 'o'), 'o', sub='Bracket Check'))),

section('示範：一步一步拆一個學測長句', passage('Many young people <i>who move to big cities</i> <i>in search of better jobs</i> <b>find</b> that the cost of living <i>there</i> is much higher <i>than they expected</i>.') + two(div(
  lead('步驟 1：圈動詞'), qas([
    ('這句有哪些動詞？', 'move、find、is、expected'),
    ('哪一個是主要動詞？', 'find（主詞是 Many young people）')])), div(
  lead('步驟 2、3：括修飾語、讀主幹'), qas([
    ('括號裡有哪些？', 'who move to big cities、in search of better jobs、than they expected'),
    ('主幹是？', 'Many young people find that the cost of living is much higher.'),
    ('中文意思？', '很多為了找更好的工作搬到大城市的年輕人，發現那裡的生活費比他們預期的高很多。')])))),

section('名詞子句當主詞或受詞', cards(2,
  card('整個子句當一個名詞',
    ex('<i>That he passed the test</i> <b>surprised</b> his parents.', '→ That 子句當主詞＝「他考過這件事」') +
    ex('<i>Whether we go or not</i> <b>depends</b> on the weather.', '→ Whether 子句當主詞，動詞用單數') +
    ex('I <b>wonder</b> <i>why she left so early</i>.', '→ why 子句當受詞'), sub='Noun Clauses'),
  card('虛主詞 It 讓句子變好讀',
    ex('<b>It</b> is clear <i>that we need more time</i>.', '→ 真正的主詞是 that 子句', 'o') +
    ex('<b>It</b> is important <i>to protect the environment</i>.', '→ 真正的主詞是 to protect…', 'o') +
    note('主詞太長時，英文習慣先用 It 頂替，把長的放後面。'), 'o', sub='Dummy It'))),

section('學生最常錯的 5 句', top5([
  ('The people who lives next door is noisy.', 'The people who live next door are noisy.', '先行詞 people 是複數，子句和主要動詞都用複數。'),
  ('The girl stood by the window is my sister.', 'The girl standing by the window is my sister.', '已經有主要動詞 is，修飾語要用分詞 standing。'),
  ('Although it rained, but we went hiking.', 'Although it rained, we went hiking.', 'although 和 but 不能同時用。'),
  ('Learning English are fun.', 'Learning English is fun.', '動名詞當主詞，用單數動詞。'),
  ('What he said it was true.', 'What he said was true.', 'What he said 已經是主詞，不能再加 it。'),
])),

section('快問快答 8 題：主要動詞是哪一個？', qas([
  ('The cake my mom made for my birthday was delicious.', 'was'),
  ('Reading novels in English helps you learn new words.', 'helps'),
  ('The woman sitting next to me on the bus kept talking.', 'kept'),
  ('All the students invited to the party came on time.', 'came'),
  ('The reason why he was late is still unknown.', 'is'),
  ('To finish the report on time, we worked all night.', 'worked'),
  ('The house with the blue roof belongs to Mr. Lin.', 'belongs'),
  ('Whoever wins the race will get a prize.', 'will get'),
])),

section('挑錯練習與拆句翻譯', two(div(lead('挑錯：每句有一個錯'), qas([
  ('The number of cars on the roads are increasing.', 'are → is'),
  ('The boy broke the window ran away.', 'broke → who broke'),
  ('Each of the players have a uniform.', 'have → has'),
])), div(lead('拆句翻譯：先找主幹再翻'), qas([
  ('The museum, which was built in 1920, attracts thousands of visitors every year.', '這座建於 1920 年的博物館，每年吸引數千名遊客。'),
  ('People living near the airport often complain about the noise.', '住在機場附近的人常抱怨噪音。'),
  ('What surprised me most was his calm attitude.', '最讓我驚訝的是他冷靜的態度。'),
])))),

section('口說：用一個長句介紹人、地方', lead('先按 🔊 聽，再跟著念；然後換成自己的人和地方。') + two(div(
  ex('The person <b>who</b> influenced me the most <b>is</b> my grandfather.', '→ 主幹＋關係子句'),
  ex('The place <b>where</b> I feel most relaxed <b>is</b> my bedroom.', '→ where 子句修飾地方'),
  ex('<b>What</b> I like most about my school <b>is</b> the library.', '→ What 子句當主詞')), div(
  ex('My best friend, <i>a girl with a great sense of humor</i>, always makes me laugh.', '→ 同位語', 'o'),
  ex('<i>Living in a big city</i>, I can easily take the MRT anywhere.', '→ 分詞片語放句首', 'o')))),

section('重點整理與測驗說明', two(div(
  table(['修飾語', '長相', '怎麼認'], [
    ['介系詞片語', 'in／of／with＋名詞', '括起來，主詞在它前面'],
    ['分詞片語', 'V-ing／p.p.＋…', '沒有 be 動詞，不是主要動詞'],
    ['不定詞片語', 'to V＋…', '目的或修飾名詞'],
    ['關係子句', 'who／which／that＋子句', '子句裡的動詞不是主要動詞'],
    ['副詞子句', 'when／because／although＋子句', '常用逗號和主句隔開']]),
  note('拆句口訣：圈動詞、括修飾、讀主幹。先懂骨架，再補細節。')), div(
  card('本週測驗：64 題', row('題型：', '文法 20．閱讀 10．克漏字 4．單字 10．聽力 15．口說 5') + ul(['文法題考「找主要動詞」「主詞動詞一致」「修飾語用對形式」', '閱讀是一篇有很多長句的短文，第 6–10 題問句子的主幹']), 'o'),
  card('回家作業', ol(['從課本或新聞找 3 個超過 20 字的句子，用括號法標出修飾語。', '把每句的主幹寫下來，再翻成中文。', '用 The person who… is… 的句型說一段介紹。']))))),
]
