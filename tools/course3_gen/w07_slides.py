from c3 import *

T = '讓步倒裝、省略與替代'

S = [
title3('w07', T, 'Concessive Inversion, Ellipsis and Substitution', 'Tired as I was', 'I hope so'),

section('本週目標與暖身', cards(2,
  card('本週目標', ul([
    '讓步倒裝：Tired as he was…、Much as I like it…',
    'however／no matter how＋形容詞＋主詞＋動詞、whatever、wherever…',
    '省略：When young…、If possible…、Though tired…',
    '替代：I think so／I hope not、do so、one／ones、that／those',
    '在閱讀裡找回被省略、被替代的東西'])),
  card('暖身：這幾句少了什麼？', qas([
    ('Though tired, she kept running.', '少了 she was：Though she was tired'),
    ('"Will it rain?" "I hope not."', 'not 代替 it won\'t rain'),
    ('The weather here is hotter than that in Taipei.', 'that 代替 the weather')]), 'o'))),

section('回收：讓步的基本說法', table(['連接詞／介系詞', '後面接', '例句'], [
  ['although／though', '子句', ('<b>Although</b> it was late, he kept studying.', '雖然很晚了，他還在讀書')],
  ['even though／even if', '子句（even if＝即使）', ('<b>Even if</b> it rains, we will go.', '即使下雨我們也會去')],
  ['despite／in spite of', '名詞、V-ing', ('<b>Despite</b> the rain, we went out.', '儘管下雨，我們還是出門')],
  ['while', '子句（雖然、然而）', ('<b>While</b> I like the idea, I can\'t agree.', '雖然我喜歡這個想法，但不能同意')],
], audio_col=2) + note('第二期學過：although 和 but 不能一起用。本週學更「書面」的讓步說法。')),

section('讓步倒裝：形容詞／副詞／名詞＋as＋主詞＋動詞', cards(2,
  card('把要強調的字搬到最前面',
    ex('Although he was tired, he kept working.', '→ 一般寫法') +
    ex('<b>Tired as he was</b>, he kept working.', '→ 雖然很累，他還是繼續工作') +
    ex('<b>Hard as she tried</b>, she couldn\'t open the jar.', '→ 不管她多努力，就是打不開罐子') +
    ex('<b>Much as I like</b> him, I can\'t lend him money.', '→ 雖然我很喜歡他，但不能借他錢'), sub='Adj./Adv. + as + S + V'),
  card('名詞放前面：去掉冠詞',
    ex('Although he is a child, he knows a lot.', '→ 一般寫法', 'o') +
    ex('<b>Child as he is</b>, he knows a lot.', '→ 雖然是個孩子，他懂很多', 'o') +
    row('✗ ', '<s>A child as he is…</s>　冠詞要去掉') +
    ex('<b>Try as he might</b>, he couldn\'t win.', '→ 不管他怎麼努力，都贏不了', 'o') +
    note('as 也可以換成 though：Tired though he was…'), 'o', sub='N (no article) + as'))),

section('however／no matter how：無論多麼…', cards(2,
  card('however＋形容詞／副詞＋主詞＋動詞',
    ex('<b>However hard</b> you try, you can\'t please everyone.', '→ 無論你多努力，都不能讓每個人滿意') +
    ex('<b>However tired</b> I am, I always brush my teeth.', '→ 無論多累，我都會刷牙') +
    row('＝', 'No matter how hard you try, …') +
    note('✗ <s>However you try hard…</s>　形容詞／副詞要緊跟在 however 後面。'), sub='however + adj.'),
  card('whatever、whoever、wherever、whenever',
    ex('<b>Whatever</b> you decide, I will support you.', '→ 不論你決定什麼，我都支持你', 'o') +
    ex('<b>Wherever</b> you go, I\'ll be thinking of you.', '→ 不論你去哪裡，我都會想著你', 'o') +
    ex('Call me <b>whenever</b> you need help.', '→ 你需要幫忙時隨時打給我', 'o') +
    row('＝', 'no matter what／where／when…'), 'o', sub='-ever words'))),

section('讓步說法一次比較', table(['說法', '例句', '中文'], [
  ['Although＋子句', ('Although it was cold, we swam.', '雖然很冷，我們還是游泳'), '最基本'],
  ['形容詞＋as＋S＋V', ('Cold as it was, we swam.', '雖然很冷，我們還是游泳'), '強調 cold'],
  ['However＋形容詞＋S＋V', ('However cold it was, we swam.', '不管多冷，我們都游泳'), '「再怎麼…都」'],
  ['Despite＋名詞', ('Despite the cold, we swam.', '儘管天冷，我們還是游泳'), '後面接名詞'],
  ['Whether…or not', ('Whether it is cold or not, we swim.', '不管冷不冷，我們都游泳'), '兩種情況都一樣'],
], audio_col=1)),

section('省略（一）：副詞子句省略「主詞＋be」', cards(2,
  card('主詞相同＋be 動詞 → 可以省略',
    ex('When (I was) young, I lived in Hualien.', '→ <b>When young</b>, I lived in Hualien.') +
    ex('Though (she was) tired, she kept running.', '→ <b>Though tired</b>, she kept running.') +
    ex('While (I was) waiting for the bus, I read a book.', '→ <b>While waiting</b>…') +
    note('只有「主詞一樣」而且「動詞是 be」時才能省略。'), sub='Conj. + adj./V-ing/p.p.'),
  card('固定說法：If possible、When necessary',
    ex('Please reply <b>as soon as possible</b>.', '→ 請盡快回覆', 'o') +
    ex('<b>If necessary</b>, we can change the plan.', '→ 必要的話，我們可以改計畫', 'o') +
    ex('<b>When in doubt</b>, ask your teacher.', '→ 不確定時，問老師', 'o') +
    ex('<b>Unless told</b> otherwise, keep your seat.', '→ 除非另外通知，請留在座位上', 'o'), 'o', sub='Fixed phrases'))),

section('省略（二）：重複的部分不必再說', table(['省略的地方', '例句', '補回來'], [
  ['對等句的動詞', ('I like coffee, and my sister tea.', '我喜歡咖啡，我妹妹喜歡茶'), 'my sister (likes) tea'],
  ['不定詞後的動詞', ('"Do you want to come?" "I\'d love to."', '「你要來嗎？」「我很想來」'), 'love to (come)'],
  ['助動詞後的動詞', ('He can swim, but I can\'t.', '他會游泳，但我不會'), 'can\'t (swim)'],
  ['比較的後半', ('She runs faster than I do.', '她跑得比我快'), 'than I (run)'],
], audio_col=1) + note('閱讀時遇到「少一半」的句子，往前找同樣的結構把它補回來。')),

section('替代（一）：so／not 代替子句', cards(2,
  card('肯定用 so',
    ex('"Is the store open?" "I <b>think so</b>."', '→ 我想是開著的') +
    ex('"Will he come?" "I <b>hope so</b>."', '→ 希望他會來') +
    ex('"Is it true?" "I\'m <b>afraid so</b>."', '→ 恐怕是真的') +
    row('常見：', 'think、hope、guess、suppose、believe、be afraid＋so'), sub='so'),
  card('否定用 not 或 don\'t think so',
    ex('"Will it rain?" "I <b>hope not</b>."', '→ 希望不會', 'o') +
    ex('"Did we win?" "I\'m <b>afraid not</b>."', '→ 恐怕沒有', 'o') +
    ex('"Is he coming?" "I <b>don\'t think so</b>."', '→ 我想他不會來', 'o') +
    note('think 習慣說 I don\'t think so；hope、be afraid 說 I hope not、I\'m afraid not。'), 'o', sub='not'))),

section('替代（二）：do so、one／ones、that／those', table(['替代', '代替什麼', '例句'], [
  ['do so', '前面的動作', ('The teacher asked us to clean up, and we <b>did so</b>.', '老師要我們打掃，我們就照做')],
  ['one／ones', '同類的另一個（可數）', ('This shirt is too small. Do you have a bigger <b>one</b>?', '這件太小，有大一點的嗎？')],
  ['that（單數、不可數）', '前面提過的名詞', ('The weather here is warmer than <b>that</b> in Taipei.', '這裡的天氣比台北的暖和')],
  ['those（複數）', '前面提過的複數名詞', ('The prices here are lower than <b>those</b> in the city.', '這裡的價格比城市的低')],
], audio_col=2) + note('比較句兩邊要比「同一種東西」：天氣比天氣，不是天氣比台北。')),

section('易錯：倒裝、省略、替代', cards(2,
  card('錯在哪裡？',
    row('✗ ', '<s>A child as he is, he knows a lot.</s>　→ <b>Child</b> as he is') +
    row('✗ ', '<s>However you work hard, you can\'t finish it.</s>　→ <b>However hard you work</b>') +
    row('✗ ', '<s>When young, my father took me fishing.</s>　→ When <b>I was</b> young（主詞不同不能省）') +
    row('✗ ', '<s>Her voice is sweeter than her sister.</s>　→ than <b>that of</b> her sister'), sub='Common Mistakes'),
  card('檢查三步驟',
    row('1. 倒裝：', '要強調的字放 as 前面，名詞去冠詞') +
    row('2. 省略：', '主詞一樣、動詞是 be 才能省') +
    row('3. 替代：', '找到它代替的東西，單複數要對') +
    ex('Her voice is sweeter than that of her sister.', '→ 改好了', 'o'), 'o', sub='Check'))),

section('示範：拆一個學測長句', passage('<b>Small as it is</b>, the island attracts more visitors each year than <b>those</b> much larger, and <b>whatever</b> the season, tourists keep coming, <b>some by boat and others by plane</b>.') + two(div(
  lead('找出四個重點形式'), qas([
    ('Small as it is', '讓步倒裝：雖然它很小'),
    ('than those much larger', 'those＝islands：比那些大很多的島'),
    ('whatever the season', '＝whatever the season is：不論什麼季節（省略 is）'),
    ('some by boat and others by plane', '省略 come：有些人搭船來、有些搭飛機來')])), div(
  lead('主幹與翻譯'), qas([
    ('主幹？', 'The island attracts more visitors…, and tourists keep coming.'),
    ('中文？', '這座島雖然小，每年吸引的遊客卻比那些大得多的島還多；不論什麼季節，遊客都不斷前來，有的搭船，有的搭飛機。')])))),

section('學生最常錯的 5 句', top5([
  ('A student as she is, she runs a company.', 'Student as she is, she runs a company.', '名詞放在 as 前面時去掉冠詞。'),
  ('However you are busy, call your mom.', 'However busy you are, call your mom.', '形容詞要緊跟在 however 後面。'),
  ('"Is it going to rain?" "I don\'t hope so."', '"Is it going to rain?" "I hope not."', 'hope 的否定說 I hope not。'),
  ('While walk to school, I saw an accident.', 'While walking to school, I saw an accident.', '省略主詞和 be 後，留下的是 V-ing。'),
  ('The population of Taipei is larger than Tainan.', 'The population of Taipei is larger than that of Tainan.', '人口比人口，要用 that of。'),
])),

section('快問快答 8 題', qas([
  ('____ as he was, he finished the race. (Tired / Tiring)', 'Tired'),
  ('____ as he is, he is very wise. (Child / A child)', 'Child'),
  ('However ____ you are, you must sleep. (busy / busily)', 'busy'),
  ('____ you say, I won\'t change my mind. (Whatever / However)', 'Whatever'),
  ('When ____, I lived in the country. (young / was young)', 'young'),
  ('"Will it be sunny?" "I hope ____." (so / it)', 'so'),
  ('"Did you lose your key?" "I\'m afraid ____." (so / yes)', 'so'),
  ('Her grades are better than ____ of her brother. (those / that)', 'those'),
])),

section('挑錯練習與中譯英', two(div(lead('挑錯：每句有一個錯'), qas([
  ('Much as I like it, but I can\'t buy it.', '刪掉 but'),
  ('However the box is heavy, I can carry it.', 'However heavy the box is'),
  ('If possibly, please come early.', 'possibly → possible'),
])), div(lead('中譯英'), qas([
  ('雖然很累，他還是幫我搬家。', 'Tired as he was, he helped me move.'),
  ('不論你去哪裡，都要注意安全。', 'Wherever you go, be careful.'),
  ('「他會贏嗎？」「我想會。」', '"Will he win?" "I think so."'),
])))),

section('口說句型跟讀', lead('先按 🔊 聽，再跟著念；然後換成自己的生活。') + two(div(
  ex('<b>Tired as I was</b>, I finished my homework before bed.', '→ 讓步倒裝'),
  ex('<b>However busy</b> my mom is, she always cooks dinner for us.', '→ however＋形容詞'),
  ex('<b>When young</b>, I was afraid of dogs.', '→ 省略主詞＋be')), div(
  ex('"Will you join the club?" "<b>I think so.</b>"', '→ 替代 so', 'o'),
  ex('My phone is newer than <b>the one</b> my brother has.', '→ 替代 one', 'o')))),

section('重點整理與測驗說明', two(div(
  table(['形式', '公式', '意思'], [
    ['讓步倒裝', 'Adj.／Adv.／N＋as＋S＋V', '雖然…'],
    ['however', 'However＋adj.／adv.＋S＋V', '無論多麼…'],
    ['-ever', 'whatever／wherever／whoever＋S＋V', '不論什麼／哪裡／誰'],
    ['省略', 'When／Though／If＋adj.／V-ing／p.p.', '省掉相同主詞＋be'],
    ['替代 so／not', 'I think so、I hope not、I\'m afraid not', '代替整個子句'],
    ['替代名詞', 'one／ones、that／those (of)', '代替前面的名詞']])), div(
  card('本週測驗：64 題', row('題型：', '文法 20．閱讀 10．克漏字 4．單字 10．聽力 15．口說 5') + ul(['文法題分成讓步倒裝、省略、替代三類', '閱讀是一篇「小島上的燈塔守護者」的短文，文中用了很多本週句型']), 'o'),
  card('回家作業', ol(['用「形容詞＋as I was」寫一件你很累還是完成的事。', '用 However＋形容詞＋S＋V 寫一個你一定會做的習慣。', '用 that of／those of 比較兩個地方或兩個人。']))))),
]
