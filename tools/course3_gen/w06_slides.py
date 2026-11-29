from c3 import *

T = '關係詞進階：介系詞＋關代、準關代 as / than'

S = [
title3('w06', T, 'Advanced Relative Clauses: Preposition + which/whom, as and than', 'in which', 'as / than'),

section('本週目標與暖身', cards(2,
  card('本週目標', ul([
    '回收關代 who、which、that、whose',
    '介系詞＋whom／which：介系詞從哪裡來、可以放哪裡',
    '數量詞＋of＋whom／which：some of whom、most of which',
    '準關代 as：such…as、the same…as、as is often the case',
    '準關代 than：more…than is needed'])),
  card('暖身：介系詞跑到哪裡去了？', qas([
    ('This is the house. I grew up in the house.', '兩句合併時，in 要跟著一起走'),
    ('This is the house in which I grew up.', '介系詞放在 which 前面（正式）'),
    ('This is the house (that) I grew up in.', '介系詞留在句尾（口語）')]), 'o'))),

section('回收：關係代名詞怎麼選', table(['先行詞', '主格', '受格', '所有格'], [
  ['人', 'who／that', 'whom／who／that', 'whose'],
  ['事物、動物', 'which／that', 'which／that', 'whose／of which'],
  ['介系詞後面', '—', 'whom（人）／which（事物）', '—'],
]) + two(div(ex('The girl <b>who</b> sits next to me is from Japan.', '→ 主格'), ex('The book <b>(that)</b> I borrowed is very long.', '→ 受格可以省略')),
         div(ex('The boy <b>whose</b> bike was stolen is upset.', '→ 所有格', 'o'), note('介系詞後面只能用 whom 或 which，不能用 that、who。')))),

section('介系詞＋whom／which：介系詞從哪裡來？', cards(2,
  card('看原本的句子',
    ex('I talked <b>with</b> the man. → the man <b>with whom</b> I talked', '→ talk with') +
    ex('I am interested <b>in</b> this topic. → the topic <b>in which</b> I am interested', '→ be interested in') +
    ex('We depend <b>on</b> the river. → the river <b>on which</b> we depend', '→ depend on'), sub='From the verb phrase'),
  card('兩種位置',
    ex('This is the man <b>to whom</b> I sent the letter.', '→ 介系詞在前（正式、書面）', 'o') +
    ex('This is the man (who／that) I sent the letter <b>to</b>.', '→ 介系詞在句尾（口語）', 'o') +
    row('✗ ', '<s>the man to who I sent…</s>　<s>the man to that I sent…</s>') +
    note('片語動詞不拆開：the baby (whom) she looks after，不說 after whom she looks。'), 'o', sub='Two positions'))),

section('介系詞＋which ＝ 關係副詞', table(['介系詞＋which', '關係副詞', '例句'], [
  ['in／at which（地方）', 'where', ('This is the town <b>in which</b> I was born.', '這是我出生的小鎮＝where I was born')],
  ['on／in which（時間）', 'when', ('I remember the day <b>on which</b> we first met.', '我記得我們第一次見面的那天')],
  ['for which（理由）', 'why', ('That is the reason <b>for which</b> he left.', '那就是他離開的原因')],
  ['in which（方法）', 'how（不和 the way 連用）', ('I like the way <b>in which</b> she explains things.', '我喜歡她解釋事情的方式')],
], audio_col=2) + note('✗ <s>the way how she explains</s>：the way 和 how 只能用一個。')),

section('數量詞＋of＋whom／which', cards(2,
  card('說「其中幾個」',
    ex('I have three cousins, <b>two of whom</b> live in Canada.', '→ 其中兩個住在加拿大') +
    ex('He wrote ten songs, <b>most of which</b> became hits.', '→ 其中大部分都很紅') +
    ex('The students, <b>none of whom</b> had seen snow, were excited.', '→ 他們都沒看過雪') +
    row('常見：', 'some／many／most／all／none／both／half／one／each＋of whom／which'), sub='some of whom'),
  card('為什麼不能用 them？',
    row('✗ ', '<s>I have three cousins, two of them live in Canada.</s>') +
    row('原因：', '兩個子句只用逗號連接，缺連接詞') +
    ex('I have three cousins, and two of <b>them</b> live in Canada.', '→ 加 and 才能用 them', 'o') +
    ex('I have three cousins, two of <b>whom</b> live in Canada.', '→ 用 whom 本身就能連接', 'o') +
    note('of whom／of which 前面一定有逗號（非限定用法）。'), 'o', sub='whom, not them'))),

section('所有格：whose ＝ the＋N＋of which', cards(2,
  card('whose：人、事物都可以',
    ex('I know a girl <b>whose</b> father is a pilot.', '→ 她的爸爸是機師') +
    ex('Look at the house <b>whose</b> roof is red.', '→ 屋頂是紅色的那間房子') +
    ex('This is the author <b>whose</b> books I love.', '→ 我很愛他的書的那位作家'), sub='whose'),
  card('事物也可以用 of which',
    ex('Look at the house, <b>the roof of which</b> is red.', '→ 書面語，和 whose 同義', 'o') +
    ex('The car, <b>the price of which</b> was too high, didn\'t sell.', '→ 那輛車價格太高，沒賣出去', 'o') +
    note('口語多用 whose；of which 常出現在正式文章、學測閱讀。'), 'o', sub='the N of which'))),

section('準關代 as（一）：such…as、the same…as', cards(2,
  card('such＋名詞＋as',
    ex('I have never seen <b>such</b> a beautiful sunset <b>as</b> this.', '→ 我從沒看過像這樣美的夕陽') +
    ex('Choose <b>such</b> friends <b>as</b> will help you grow.', '→ 選擇能幫助你成長的朋友') +
    row('as 的角色：', '代替前面的名詞，當子句的主詞或受詞'), sub='such…as'),
  card('the same＋名詞＋as／that',
    ex('She wears <b>the same</b> dress <b>as</b> I do.', '→ 她穿的洋裝和我的同款', 'o') +
    ex('This is <b>the same</b> bag <b>that</b> I lost yesterday.', '→ 這就是我昨天弄丟的那個包包', 'o') +
    row('差別：', 'the same…as＝同款、同類；the same…that＝同一個') +
    note('as 後面常省略動詞：the same dress as mine。'), 'o', sub='the same…as'))),

section('準關代 as（二）：代替整個句子', table(['說法', '意思', '例句'], [
  ['as is often the case (with)', '…是常有的事', ('<b>As is often the case with</b> teenagers, he stays up late.', '青少年常這樣，他很晚睡')],
  ['as we expected', '正如我們預期', ('<b>As we expected</b>, the test was difficult.', '正如我們預期，考試很難')],
  ['as is known to all', '眾所皆知', ('<b>As is known to all</b>, the earth goes around the sun.', '眾所皆知，地球繞著太陽轉')],
  ['as you can see', '如你所見', ('<b>As you can see</b>, the room is a mess.', '你看，房間一團亂')],
], audio_col=2) + note('as 可以放句首；which 代替整句時只能放在後面：The test was difficult, which we expected.')),

section('準關代 than：比較句裡的主詞', cards(2,
  card('more／less＋名詞＋than＋動詞',
    ex('We spent <b>more money than was needed</b>.', '→ 我們花的錢比需要的還多') +
    ex('There are <b>more students than</b> can fit in the room.', '→ 學生多到教室塞不下') +
    row('than 的角色：', '代替前面的名詞，當後面動詞的主詞（不能再加 it）'), sub='than'),
  card('比較：不能再加主詞',
    row('✗ ', '<s>We spent more money than it was needed.</s>') +
    ex('He bought <b>more food than</b> we could eat.', '→ than 當 eat 的受詞', 'o') +
    ex('Don\'t take <b>more</b> medicine <b>than</b> is necessary.', '→ 不要吃超過需要的藥量', 'o') +
    note('看到 than 後面直接接 is／was／can…，就是準關代。'), 'o', sub='No extra subject'))),

section('限定 vs 非限定：有沒有逗號', table(['', '限定（沒有逗號）', '非限定（有逗號）'], [
  ['例句', 'My brother <b>who lives in Tainan</b> is a doctor.', 'My brother, <b>who lives in Tainan</b>, is a doctor.'],
  ['意思', '我有好幾個哥哥，住台南的那個是醫生', '我只有一個哥哥，他住台南，是醫生'],
  ['可以用 that 嗎？', '可以', '不可以'],
  ['可以省略關代嗎？', '受格可以', '不可以'],
]) + note('專有名詞、獨一無二的人事物（my father、Taipei 101）後面一定用非限定。')),

section('易錯：介系詞、that、them', cards(2,
  card('錯在哪裡？',
    row('✗ ', '<s>This is the room in that I study.</s>　→ in <b>which</b>') +
    row('✗ ', '<s>The man to who I spoke was kind.</s>　→ to <b>whom</b>') +
    row('✗ ', '<s>I have two sisters, both of them are tall.</s>　→ both of <b>whom</b>') +
    row('✗ ', '<s>This is the way how he solved it.</s>　→ the way <b>(in which)</b>／<b>how</b>'), sub='Common Mistakes'),
  card('檢查三步驟',
    row('1. 找介系詞：', '把子句放回原句，看缺哪個介系詞') +
    row('2. 選關代：', '介系詞後只能用 whom／which') +
    row('3. 看逗號：', '有逗號不能用 that；數量詞＋of 後用 whom／which') +
    ex('I have two sisters, both of whom are tall.', '→ 改好了', 'o'), 'o', sub='Check'))),

section('示範：拆一個學測長句', passage('The village, <b>most of whose</b> young people have moved to the city, is facing a problem <b>to which</b> there is no easy answer, and, <b>as is often the case with</b> small towns, more houses stand empty <b>than are</b> used.') + two(div(
  lead('找出四個重點形式'), qas([
    ('most of whose young people', '數量詞＋of＋whose：大多數的年輕人'),
    ('a problem to which there is no easy answer', 'an answer to a problem → to which'),
    ('as is often the case with small towns', '準關代 as：小鎮常有的情況'),
    ('more houses stand empty than are used', '準關代 than：當 are used 的主詞')])), div(
  lead('主幹與翻譯'), qas([
    ('主幹？', 'The village is facing a problem.'),
    ('中文？', '這個村子的年輕人大多搬去城市，它面臨一個沒有簡單答案的問題；而且就像小鎮常見的情況，空著的房子比有人用的還多。')])))),

section('學生最常錯的 5 句', top5([
  ('This is the school in that I studied.', 'This is the school in which I studied.', '介系詞後面不能用 that。'),
  ('The woman with who I worked was nice.', 'The woman with whom I worked was nice.', '介系詞後面的人用 whom。'),
  ('He has many books, most of them are novels.', 'He has many books, most of which are novels.', '只用逗號連接，要用 which 當連接。'),
  ('He gave me more money than it was needed.', 'He gave me more money than was needed.', 'than 已經當主詞，不能再加 it。'),
  ('As often the case, he was late.', 'As is often the case, he was late.', '慣用語是 as is often the case。'),
])),

section('快問快答 8 題', qas([
  ('This is the chair on ____ I sat. (which / that)', 'which'),
  ('The teacher to ____ I spoke was helpful. (whom / who)', 'whom'),
  ('I have two dogs, both of ____ are white. (which / them)', 'which'),
  ('He has three sons, one of ____ is a doctor. (whom / them)', 'whom'),
  ('She has the same phone ____ I do. (as / than)', 'as'),
  ('____ is often the case, the bus was late. (As / Which)', 'As'),
  ('We cooked more food ____ was needed. (than / as)', 'than'),
  ('That\'s the reason ____ which she cried. (for / in)', 'for'),
])),

section('挑錯練習與中譯英', two(div(lead('挑錯：每句有一個錯'), qas([
  ('The topic in that I am interested is history.', 'that → which'),
  ('I met ten students, some of them were from Japan.', 'them → whom'),
  ('I like the way how she sings.', '刪掉 how（或刪掉 the way）'),
])), div(lead('中譯英'), qas([
  ('這是我和他談過話的那個人。', 'This is the man with whom I talked.'),
  ('我有很多朋友，其中大多數住在台北。', 'I have many friends, most of whom live in Taipei.'),
  ('正如我們預期的，他贏了比賽。', 'As we expected, he won the game.'),
])))),

section('口說句型跟讀', lead('先按 🔊 聽，再跟著念；然後換成自己的生活。') + two(div(
  ex('This is the town <b>in which</b> I grew up.', '→ 介系詞＋which'),
  ex('My best friend is the person <b>with whom</b> I share everything.', '→ 介系詞＋whom'),
  ex('I have four cousins, <b>two of whom</b> live in Kaohsiung.', '→ 數量詞＋of whom')), div(
  ex('<b>As is often the case with</b> students, I get nervous before tests.', '→ 準關代 as', 'o'),
  ex('I always buy <b>more snacks than</b> I can eat.', '→ 準關代 than', 'o')))),

section('重點整理與測驗說明', two(div(
  table(['形式', '公式', '意思'], [
    ['介系詞＋關代', 'N＋prep.＋whom／which＋S＋V', '…的那個人／東西'],
    ['數量詞＋of', ', some／most／all＋of whom／which', '其中…'],
    ['所有格', 'whose＋N／the N of which', '…的…'],
    ['準關代 as', 'such…as、the same…as、as is often the case', '像…一樣、…是常有的'],
    ['準關代 than', 'more＋N＋than＋V', '比…更多'],
    ['介系詞＋which', 'in which＝where、on which＝when、for which＝why', '關係副詞']])), div(
  card('本週測驗：64 題', row('題型：', '文法 20．閱讀 10．克漏字 4．單字 10．聽力 15．口說 5') + ul(['文法題分成介系詞＋關代、數量詞＋of、準關代 as／than 三類', '閱讀是一篇「學校的社區菜園」的短文，文中用了很多本週句型']), 'o'),
  card('回家作業', ol(['用 the place in which… 介紹一個你喜歡的地方。', '用 …, most of whom… 介紹你的同學或家人。', '用 As is often the case with… 寫一句常見的情況。']))))),
]
