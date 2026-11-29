from c3 import *

T = '篇章銜接：指稱、替代與轉折'

S = [
title3('w08', T, 'Cohesion: Reference, Substitution and Transitions', 'this / the latter', 'however'),

section('本週目標與暖身', cards(2,
  card('本週目標', ul([
    '指稱：it、they、this、such、the former／the latter 指的是誰？',
    '摘要名詞：this problem、such behavior 把前一句包起來',
    '轉折語七大類：補充、對比、因果、舉例、順序、換句話說、結論',
    '轉折語的標點：; however,　／　. However,',
    '用銜接線索解學測「篇章結構」題'])),
  card('暖身：這段話哪裡怪？', qas([
    ('I love dogs. Therefore, my brother is afraid of them.', 'Therefore（所以）用錯，前後是對比，要用 However'),
    ('Tom and Ben are twins. The latter is taller.', 'the latter＝後者＝Ben'),
    ('Many teens sleep too little. This problem…', 'This problem 指前一整句「睡太少」')]), 'o'))),

section('什麼是銜接？句子之間的「線」', cards(2,
  card('沒有銜接：一句一句跳',
    passage('Plastic is cheap. Plastic is useful. Plastic is a big problem for the ocean. People should use less plastic.') +
    note('每句都對，但讀起來像清單，看不出關係。'), sub='Without cohesion'),
  card('有銜接：用指稱和轉折連起來',
    passage('Plastic is cheap and useful. <b>However</b>, <b>it</b> has become a big problem for the ocean. <b>For this reason</b>, people should use less of <b>it</b>.') +
    note('it 指 plastic、However 表示對比、For this reason 表示因果。'), 'o', sub='With cohesion'))),

section('指稱（一）：代名詞要找得到「前面那個」', table(['指稱詞', '指什麼', '例句'], [
  ['it／its', '前面的單數名詞', ('The museum is old, but <b>its</b> rooms are modern.', '博物館很老，但它的房間很現代')],
  ['they／them／their', '前面的複數名詞', ('Bees are small, but <b>they</b> are very important.', '蜜蜂很小，但牠們很重要')],
  ['this／that', '前面一整句或一件事', ('He lied to me. <b>This</b> made me angry.', '他對我說謊，這讓我很生氣')],
  ['these／those', '前面提過的幾件事', ('Eat well and sleep well. <b>These</b> are simple habits.', '吃好睡好，這些是簡單的習慣')],
  ['such＋名詞', '那樣的…', ('He shouted at the waiter. <b>Such</b> behavior is rude.', '他對服務生大吼，這種行為很無禮')],
], audio_col=2) + note('讀到 this、such 時停一下：它指的是前面哪一個名詞，還是一整句？')),

section('指稱（二）：the former／the latter、摘要名詞', cards(2,
  card('前者、後者',
    ex('I have a cat and a dog. <b>The former</b> is lazy; <b>the latter</b> is active.', '→ 前者（貓）很懶，後者（狗）很活潑') +
    ex('Should I study art or science? <b>The latter</b> seems more useful.', '→ 後者（科學）似乎比較有用') +
    note('只有兩個東西時才用 the former／the latter。'), sub='the former / the latter'),
  card('摘要名詞：用一個名詞包住前一句',
    ex('Prices keep going up. <b>This trend</b> worries many families.', '→ 這個趨勢', 'o') +
    ex('Some students cheat on tests. <b>This problem</b> must be solved.', '→ 這個問題', 'o') +
    ex('We could take the bus or walk. <b>Both options</b> are fine.', '→ 兩個選擇', 'o') +
    row('常見：', 'this problem／situation／idea／change／decision／trend'), 'o', sub='Summary nouns'))),

section('替代與換詞：同一個東西換個說法', cards(2,
  card('不要一直重複同一個字',
    ex('Taipei 101 is very tall. <b>The building</b> was once the tallest in the world.', '→ 用上位詞 the building') +
    ex('Ms. Lin is my teacher. <b>The 40-year-old teacher</b> has taught for 15 years.', '→ 加上新資訊再說一次') +
    note('學測閱讀常把同一個人事物換三、四種說法，讀到要知道是同一個。'), sub='Repetition with new words'),
  card('回收第 7 週：one、that、do so',
    ex('My old phone broke, so I bought a new <b>one</b>.', '→ one＝phone', 'o') +
    ex('The climate here is drier than <b>that</b> of Hualien.', '→ that＝the climate', 'o') +
    ex('If you want to leave early, you may <b>do so</b>.', '→ do so＝leave early', 'o'), 'o', sub='Substitution'))),

section('轉折語（一）：補充、對比', table(['功能', '轉折語', '例句'], [
  ['補充', 'moreover、furthermore、in addition、besides、also', ('The hotel is cheap. <b>Moreover</b>, it is close to the station.', '這間旅館很便宜，而且離車站很近')],
  ['對比', 'however、nevertheless、on the other hand、in contrast', ('The test was hard. <b>Nevertheless</b>, most of us passed.', '考試很難，然而大部分人都過了')],
  ['相反', 'on the contrary、instead', ('He isn\'t lazy. <b>On the contrary</b>, he works very hard.', '他不懶，正好相反，他非常努力')],
], audio_col=2) + note('on the other hand＝另一方面（兩面都對）；on the contrary＝正好相反（前面的說法是錯的）。')),

section('轉折語（二）：因果、舉例、順序、換句話說、結論', table(['功能', '轉折語', '例句'], [
  ['因果', 'therefore、as a result、thus、consequently、for this reason', ('It rained hard. <b>As a result</b>, the game was canceled.', '雨下很大，因此比賽取消')],
  ['舉例', 'for example、for instance、such as', ('Some fruits, <b>such as</b> lemons, are sour.', '有些水果，例如檸檬，是酸的')],
  ['順序', 'first、then、meanwhile、finally', ('Mix the flour. <b>Meanwhile</b>, heat the pan.', '攪拌麵粉，同時把鍋子加熱')],
  ['換句話說', 'in other words、that is', ('He is a night owl. <b>In other words</b>, he stays up late.', '他是夜貓子，也就是說他很晚睡')],
  ['結論', 'in short、in conclusion、overall', ('<b>In short</b>, exercise makes us healthier.', '簡單說，運動讓我們更健康')],
], audio_col=2)),

section('轉折語的標點與位置', cards(2,
  card('轉折語是「副詞」，不是連接詞',
    ex('It was late. <b>However,</b> he kept working.', '→ 句號＋However＋逗號') +
    ex('It was late<b>; however,</b> he kept working.', '→ 分號＋however＋逗號') +
    ex('He, <b>however,</b> kept working.', '→ 也可以放句中') +
    row('✗ ', '<s>It was late, however he kept working.</s>　只用逗號不行'), sub='Punctuation'),
  card('連接詞 vs 轉折語',
    row('連接詞：', 'but、so、and、although、because（可以直接連兩個子句）') +
    row('轉折語：', 'however、therefore、moreover（要用句號或分號）') +
    ex('It was late, <b>but</b> he kept working.', '→ but 是連接詞，逗號就可以', 'o') +
    note('寫作時想用 however，先檢查前面是不是句號或分號。'), 'o', sub='Conjunction vs adverb'))),

section('學測篇章結構：怎麼找線索', cards(2,
  card('三種線索',
    row('1. 指稱：', '空格後面有 this、they、such → 前面要有它指的東西') +
    row('2. 轉折：', '空格後面是 However → 空格內容要和後面相反') +
    row('3. 換詞：', '同一個東西換說法，例如 bees → these insects') +
    note('先看空格「前一句」和「後一句」，再看選項。'), sub='Clues'),
  card('小練習',
    passage('Bees are disappearing in many countries. ____ <b>These insects</b> pollinate a third of the food we eat. <b>Without them</b>, our meals would be much less colorful.') +
    qas([('哪一句最適合放進空格？(A) This is a serious problem. (B) Bees can sting people.', '(A)：後面說蜜蜂很重要，「這是嚴重的問題」最連貫')]), 'o', sub='Practice'))),

section('易錯：指稱不清、轉折用錯', cards(2,
  card('錯在哪裡？',
    row('✗ ', '<s>I like tea. Therefore, my sister likes coffee.</s>　→ <b>However／On the other hand</b>') +
    row('✗ ', '<s>He was tired, however he kept going.</s>　→ tired<b>; however,</b>') +
    row('✗ ', '<s>She isn\'t shy. On the other hand, she loves talking.</s>　→ <b>On the contrary</b>') +
    row('✗ ', '<s>Tom met Ben and he gave him a book.</s>　→ 指稱不清，寫出名字'), sub='Common Mistakes'),
  card('檢查三步驟',
    row('1. 關係：', '前後是補充、對比，還是因果？') +
    row('2. 選詞：', '選同一類的轉折語') +
    row('3. 標點：', 'however 前面用句號或分號') +
    ex('I like tea. On the other hand, my sister likes coffee.', '→ 改好了', 'o'), 'o', sub='Check'))),

section('示範：拆一段學測文章', passage('Many cities are building bike lanes. <b>This change</b> has made cycling safer. <b>However</b>, some drivers complain about the narrower roads. <b>The former group</b> wants more lanes; <b>the latter</b> wants fewer. <b>In short</b>, the debate is far from over.') + two(div(
  lead('找出銜接詞'), qas([
    ('This change', '摘要名詞：指「城市在蓋自行車道」'),
    ('However', '對比：前面說好處，後面說抱怨'),
    ('The former group／the latter', '前者（騎單車的人）／後者（開車的人）'),
    ('In short', '結論：爭論還沒結束')])), div(
  lead('翻譯'), qas([
    ('中文？', '很多城市在蓋自行車道，這個改變讓騎單車更安全。然而，有些駕駛抱怨道路變窄。前者想要更多車道，後者想要更少。簡單說，這場爭論還遠遠沒有結束。'),
    ('注意', 'the former group 這裡指的是「騎單車的人」，要從上下文推出來。')])))),

section('學生最常錯的 5 句', top5([
  ('It rained. However the game went on.', 'It rained. However, the game went on.', 'However 放句首後面要加逗號。'),
  ('I was sick, therefore I stayed home.', 'I was sick; therefore, I stayed home.', 'therefore 前面要用分號或句號。'),
  ('He failed. As a result of, he cried.', 'He failed. As a result, he cried.', 'as a result of 後面要接名詞。'),
  ('He is smart, besides he is kind.', 'He is smart. Besides, he is kind.', 'besides 當「而且」是副詞，前面用句號或分號，後面加逗號。'),
  ('Some fruits, for example apples are sweet.', 'Some fruits, such as apples, are sweet.', 'for example 插在句中要前後加逗號；舉名詞的例子用 such as 最自然。'),
])),

section('快問快答 8 題', qas([
  ('It was cold. ____, we went swimming. (However / Therefore)', 'However'),
  ('She studied hard. ____, she passed. (As a result / In contrast)', 'As a result'),
  ('The food is good. ____, it is cheap. (Moreover / Instead)', 'Moreover'),
  ('He isn\'t rich. ____, he is quite poor. (On the contrary / For example)', 'On the contrary'),
  ('I have a pen and a pencil. ____ is red. (The former / The formers)', 'The former'),
  ('Prices are rising. ____ worries people. (This trend / These trend)', 'This trend'),
  ('He is a bookworm. ____, he loves reading. (In other words / Instead)', 'In other words'),
  ('It was late; ____, he kept working. (however / but)', 'however'),
])),

section('挑錯練習與中譯英', two(div(lead('挑錯：每句有一個錯'), qas([
  ('I love math. Therefore, my brother hates it.', 'Therefore → However'),
  ('She was tired, nevertheless she finished.', 'tired; nevertheless, she finished'),
  ('He didn\'t take the bus. Instead of, he walked.', 'Instead of → Instead'),
])), div(lead('中譯英'), qas([
  ('這家店很便宜，而且東西很好吃。', 'The restaurant is cheap. Moreover, the food is delicious.'),
  ('他不懶，正好相反，他很勤勞。', 'He isn\'t lazy. On the contrary, he is very hard-working.'),
  ('雨下很大，因此比賽延期了。', 'It rained heavily. As a result, the game was postponed.'),
])))),

section('口說句型跟讀', lead('先按 🔊 聽，再跟著念；然後換成自己的想法。') + two(div(
  ex('Living in the city is convenient. <b>On the other hand</b>, it is noisy.', '→ 對比'),
  ex('I didn\'t sleep well. <b>As a result</b>, I felt tired all day.', '→ 因果'),
  ex('Exercise is fun. <b>In addition</b>, it keeps us healthy.', '→ 補充')), div(
  ex('I have a brother and a sister. <b>The former</b> loves sports; <b>the latter</b> loves music.', '→ 前者／後者', 'o'),
  ex('Many students use phones in class. <b>This problem</b> worries teachers.', '→ 摘要名詞', 'o')))),

section('重點整理與測驗說明', two(div(
  table(['類別', '常見說法', '用途'], [
    ['指稱', 'it、they、this、such＋N', '指前面的名詞或整句'],
    ['前者後者', 'the former／the latter', '兩個東西中的第一個／第二個'],
    ['摘要名詞', 'this problem／trend／change', '包住前一句'],
    ['補充／對比', 'moreover、in addition／however、on the other hand', '加資訊／相反'],
    ['因果／舉例', 'therefore、as a result／for example、such as', '結果／例子'],
    ['換句話說／結論', 'in other words／in short、in conclusion', '重說／總結']])), div(
  card('本週測驗：64 題', row('題型：', '文法 20．閱讀 10．克漏字 4．單字 10．聽力 15．口說 5') + ul(['文法題分成指稱、轉折語、標點三類', '閱讀是一篇「快時尚」的短文，有指稱題和篇章結構題']), 'o'),
  card('回家作業', ol(['用 On the other hand 寫一個優點、一個缺點。', '用 the former／the latter 介紹兩個家人或朋友。', '用 This problem… 寫一個你們學校的問題。']))))),
]
