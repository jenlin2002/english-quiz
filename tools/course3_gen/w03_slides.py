from c3 import *

T = '獨立分詞構句與 with 附帶狀況'

S = [
title3('w03', T, 'Absolute Phrases and the "with" Structure', '主詞＋V-ing', 'with＋O'),

section('本週目標與暖身', cards(2,
  card('本週目標', ul([
    '回收第二期第 14 週的分詞構句：主詞要一致',
    '主詞不一樣時，保留主詞：獨立分詞構句',
    'There being／It being、主詞＋p.p.、主詞＋having p.p.',
    '慣用的獨立分詞：generally speaking、judging from、weather permitting…',
    'with＋受詞＋V-ing／p.p.／形容詞／副詞／介系詞片語'])),
  card('暖身：這兩句哪裡不一樣？', qas([
    ('Finishing my homework, I went to bed.', '寫完功課的是「我」，主詞一樣，可以省略'),
    ('My homework finished, I went to bed.', '「功課」被寫完，主詞不一樣，要保留 my homework'),
    ('He sat there with his eyes closed.', 'with＋受詞＋p.p.：他閉著眼睛坐著（附帶狀況）')]), 'o'))),

section('回收：分詞構句的主詞要一致', cards(2,
  card('第二期學過：主詞一樣才能省略',
    ex('When I opened the door, I saw a cat.', '→ 兩個子句的主詞都是 I') +
    ex('<b>Opening</b> the door, I saw a cat.', '→ 省略 When 和 I，動詞改 V-ing') +
    note('分詞的「動作者」就是主要子句的主詞。'), sub='Review'),
  card('主詞不一樣，不能直接省略',
    ex('When the bell rang, the students left.', '→ 響的是鈴、離開的是學生', 'o') +
    row('✗ ', '<s>Ringing, the students left.</s>　→ 變成「學生在響」') +
    ex('<b>The bell ringing</b>, the students left.', '→ 保留主詞 the bell：獨立分詞構句', 'o'), 'o', sub='Different subjects'))),

section('獨立分詞構句（一）：主詞＋V-ing（主動）', cards(2,
  card('怎麼改',
    row('1.', '去掉連接詞（because、when、after…）') +
    row('2.', '保留這個子句自己的主詞') +
    row('3.', '動詞改成 V-ing（be 動詞改成 being）') +
    ex('Because my parents were away, I cooked dinner.', '→ 一般寫法') +
    ex('<b>My parents being away</b>, I cooked dinner.', '→ 爸媽不在，我自己煮晚餐'), sub='Subject + V-ing'),
  card('更多例句',
    ex('<b>The sun setting</b>, the farmers went home.', '→ 太陽下山，農夫們回家了', 'o') +
    ex('<b>The phone ringing</b>, I ran to answer it.', '→ 電話響了，我跑去接', 'o') +
    ex('<b>Night falling</b>, the streets became quiet.', '→ 夜幕降臨，街道安靜下來', 'o') +
    note('多用在書面語、故事、新聞；口語常用 because、when 句。'), 'o', sub='Examples'))),

section('獨立分詞構句（二）：主詞＋p.p.／having p.p.', cards(2,
  card('主詞＋p.p.（被動、完成）',
    ex('After the work was done, we went to the movies.', '→ 一般寫法') +
    ex('<b>The work done</b>, we went to the movies.', '→ 工作做完了，我們去看電影') +
    ex('<b>All things considered</b>, it was a good trip.', '→ 全部考慮進去，這是一趟不錯的旅行') +
    note('being 常常省略：The work (being) done…'), sub='Subject + p.p.'),
  card('主詞＋having p.p.（先發生）',
    ex('After the rain had stopped, we went out.', '→ 一般寫法', 'o') +
    ex('<b>The rain having stopped</b>, we went out.', '→ 雨停了以後，我們出門', 'o') +
    ex('<b>The guests having left</b>, Mom began to clean up.', '→ 客人走了以後，媽媽開始收拾', 'o') +
    row('意思：', '這件事比主要子句更早發生'), 'o', sub='Subject + having p.p.'))),

section('There being／It being：虛主詞也要保留', cards(2,
  card('There being＋名詞',
    ex('Because there was no bus, we walked home.', '→ 一般寫法') +
    ex('<b>There being</b> no bus, we walked home.', '→ 沒有公車，我們走路回家') +
    ex('<b>There being</b> nothing to do, the kids went to bed early.', '→ 沒事可做，孩子們早早上床'), sub='There being'),
  card('It being＋時間、天氣',
    ex('Because it was Sunday, the bank was closed.', '→ 一般寫法', 'o') +
    ex('<b>It being</b> Sunday, the bank was closed.', '→ 因為是星期天，銀行沒開', 'o') +
    ex('<b>It being</b> a sunny day, we went to the beach.', '→ 天氣晴朗，我們去了海邊', 'o') +
    note('✗ <s>Being Sunday, the bank was closed.</s>　It 不能省略，否則變成「銀行是星期天」。'), 'o', sub='It being'))),

section('慣用的獨立分詞（主詞省略也可以）', table(['說法', '意思', '例句'], [
  ['generally speaking', '一般來說', ('<b>Generally speaking</b>, girls learn languages faster than boys.', '一般來說，女生學語言比男生快')],
  ['frankly／honestly speaking', '坦白說', ('<b>Frankly speaking</b>, I don\'t like this movie.', '坦白說，我不喜歡這部電影')],
  ['judging from／by', '從…判斷', ('<b>Judging from</b> his accent, he must be from Tainan.', '從他的口音判斷，他一定是台南人')],
  ['considering', '考慮到、以…來說', ('<b>Considering</b> his age, he runs very fast.', '以他的年紀來說，他跑得很快')],
  ['weather permitting', '天氣許可的話', ('<b>Weather permitting</b>, we will go hiking tomorrow.', '天氣許可的話，我們明天去爬山')],
  ['speaking of', '說到', ('<b>Speaking of</b> music, have you heard her new song?', '說到音樂，你聽過她的新歌嗎？')],
], audio_col=2) + note('這些說法的主詞是「說話的人」或「大家」，已經變成固定用法，不算主詞不一致。')),

section('with 附帶狀況（一）：with＋受詞＋V-ing／p.p.', cards(2,
  card('with＋受詞＋V-ing（受詞主動在做）',
    ex('She stood there <b>with tears running</b> down her face.', '→ 她站在那裡，眼淚流下臉頰') +
    ex('<b>With winter coming</b>, we need warm clothes.', '→ 冬天快到了，我們需要保暖的衣服') +
    ex('He fell asleep <b>with the radio playing</b>.', '→ 他開著收音機睡著了') +
    row('判斷：', '眼淚「在流」、冬天「在來」→ 主動 V-ing'), sub='with + O + V-ing'),
  card('with＋受詞＋p.p.（受詞被…）',
    ex('He sat on the sofa <b>with his arms folded</b>.', '→ 他雙手交叉坐在沙發上', 'o') +
    ex('She listened <b>with her eyes closed</b>.', '→ 她閉著眼睛聆聽', 'o') +
    ex('<b>With the homework done</b>, I can relax.', '→ 功課做完了，我可以放鬆', 'o') +
    row('判斷：', '手臂「被交叉」、眼睛「被閉上」→ 被動 p.p.'), 'o', sub='with + O + p.p.'))),

section('with 附帶狀況（二）：形容詞、副詞、介系詞片語、to V', table(['with＋受詞＋…', '例句', '中文'], [
  ['形容詞', ('Don\'t talk <b>with your mouth full</b>.', '嘴巴塞滿東西時別說話'), '嘴巴（是）滿的'],
  ['副詞 on／off', ('He fell asleep <b>with the TV on</b>.', '他開著電視睡著了'), '電視（是）開著的'],
  ['介系詞片語', ('She came in <b>with a book in her hand</b>.', '她手裡拿著一本書走進來'), '書（在）手上'],
  ['to V（還沒做）', ('<b>With so much work to do</b>, I can\'t go out.', '有這麼多工作要做，我不能出去'), '工作（要）做'],
], audio_col=1) + note('with 附帶狀況＝「with＋受詞＋（省略 being 的）補語」，說明主要動作發生時的狀態或原因。')),

section('判斷 V-ing 還是 p.p.：看受詞和動作的關係', table(['句子', '關係', '答案'], [
  [('He walked in with his shoes <b>covered</b> in mud.', '他走進來，鞋子沾滿泥巴'), '鞋子「被」泥巴覆蓋', 'p.p.'],
  [('She sat there with her legs <b>crossed</b>.', '她翹著腿坐在那裡'), '腿「被」交叉', 'p.p.'],
  [('With the clock <b>ticking</b>, we had to hurry.', '時間一分一秒過去，我們得趕快'), '時鐘自己「在走」', 'V-ing'],
  [('The bus <b>having left</b>, we took a taxi.', '公車已經開走，我們搭計程車'), '公車自己開走，而且先發生', 'having p.p.'],
], audio_col=0) + note('問自己：「受詞／主詞自己在做嗎？」是 → V-ing；被做 → p.p.；先做完 → having p.p.')),

section('三種說法互換', cards(2,
  card('同一個意思，三種寫法',
    ex('Because the exam was over, the students cheered.', '→ 連接詞子句') +
    ex('<b>The exam (being) over</b>, the students cheered.', '→ 獨立分詞構句') +
    ex('<b>With the exam over</b>, the students cheered.', '→ with 附帶狀況'), sub='Rewrite'),
  card('再練一次',
    ex('As the door was locked, the thief couldn\'t get in.', '→ 連接詞子句', 'o') +
    ex('<b>The door locked</b>, the thief couldn\'t get in.', '→ 獨立分詞構句', 'o') +
    ex('<b>With the door locked</b>, the thief couldn\'t get in.', '→ with 附帶狀況', 'o') +
    note('with 版本最常見，口語、寫作都好用。'), 'o', sub='Practice'))),

section('易錯：主詞、時間、形式', cards(2,
  card('錯在哪裡？',
    row('✗ ', '<s>Being a holiday, the shops were crowded.</s>　→ <b>It being</b> a holiday') +
    row('✗ ', '<s>The bell rang, the students left.</s>　→ The bell <b>ringing／having rung</b>') +
    row('✗ ', '<s>He sat with his eyes closing.</s>　→ with his eyes <b>closed</b>') +
    row('✗ ', '<s>Don\'t sleep with the light turning on.</s>　→ with the light <b>on</b>'), sub='Common Mistakes'),
  card('檢查三步驟',
    row('1. 找主詞：', '兩邊主詞一樣才能省略，不一樣就保留') +
    row('2. 看主被動：', '自己在做用 V-ing，被做用 p.p.') +
    row('3. 看時間：', '更早發生用 having p.p.') +
    ex('It being a holiday, the shops were crowded.', '→ 改好了', 'o'), 'o', sub='Check'))),

section('示範：拆一個學測長句', passage('<b>The typhoon having passed</b>, the villagers returned to their homes, <b>some of them carrying</b> boxes of food <b>and others walking</b> slowly <b>with their children asleep in their arms</b>.') + two(div(
  lead('找出三個重點形式'), qas([
    ('The typhoon having passed', '主詞＋having p.p.：颱風過去以後（先發生）'),
    ('some of them carrying… others walking…', '主詞＋V-ing：有些人搬著、有些人走著（同時的狀況）'),
    ('with their children asleep in their arms', 'with＋受詞＋形容詞＋介系詞片語：孩子在懷裡睡著')])), div(
  lead('主幹與翻譯'), qas([
    ('主幹？', 'The villagers returned to their homes.'),
    ('中文？', '颱風過後，村民回到家中，有些人搬著一箱箱食物，有些人抱著懷裡熟睡的孩子慢慢走著。')])))),

section('學生最常錯的 5 句', top5([
  ('Being Sunday, the museum was closed.', 'It being Sunday, the museum was closed.', '主詞不一樣，It 要保留：It being Sunday。'),
  ('There was no taxi, we had to walk.', 'There being no taxi, we had to walk.', '兩個子句中間只有逗號，前面要改成 There being。'),
  ('She listened to music with her eyes closing.', 'She listened to music with her eyes closed.', '眼睛是「被閉上」，用 p.p. closed。'),
  ('With the clock ticked, we hurried.', 'With the clock ticking, we hurried.', '時鐘自己在走，用 V-ing。'),
  ('Generally speak, the food here is good.', 'Generally speaking, the food here is good.', '慣用說法是 generally speaking。'),
])),

section('快問快答 8 題', qas([
  ('____ no bus, we walked home. (There being / There was)', 'There being'),
  ('____ Sunday, the bank was closed. (It being / Being)', 'It being'),
  ('The rain ____, we went out. (having stopped / has stopped)', 'having stopped'),
  ('The work ____, we went to the movies. (done / doing)', 'done'),
  ('____, we will go hiking tomorrow. (Weather permitting / Weather permitted)', 'Weather permitting'),
  ('He sat with his arms ____. (folded / folding)', 'folded'),
  ('She stood there with tears ____ down her face. (running / run)', 'running'),
  ('Don\'t talk with your mouth ____. (full / filling)', 'full'),
])),

section('挑錯練習與中譯英', two(div(lead('挑錯：每句有一個錯'), qas([
  ('Being a rainy day, we stayed home.', 'Being → It being'),
  ('He came in with his shoes covering in mud.', 'covering → covered'),
  ('Judged from her smile, she passed the test.', 'Judged → Judging'),
])), div(lead('中譯英'), qas([
  ('功課寫完了，我去打籃球。', 'My homework finished, I went to play basketball.'),
  ('他閉著眼睛聽音樂。', 'He listened to music with his eyes closed.'),
  ('天氣許可的話，我們週末去露營。', 'Weather permitting, we will go camping this weekend.'),
])))),

section('口說句型跟讀', lead('先按 🔊 聽，再跟著念；然後換成自己的生活。') + two(div(
  ex('<b>It being</b> a holiday, my family went to the beach.', '→ It being（因為是假日）'),
  ex('<b>My homework finished</b>, I played basketball with my friends.', '→ 主詞＋p.p.（做完以後）'),
  ex('<b>Generally speaking</b>, the teachers at my school are very kind.', '→ 慣用獨立分詞')), div(
  ex('My dad often falls asleep <b>with the TV on</b>.', '→ with＋受詞＋副詞', 'o'),
  ex('In this photo, I am standing on the beach <b>with my arms raised</b>.', '→ with＋受詞＋p.p.', 'o')))),

section('重點整理與測驗說明', two(div(
  table(['形式', '公式', '意思'], [
    ['獨立分詞（主動）', '主詞＋V-ing（be → being）, 主要子句', '因為、當…的時候'],
    ['獨立分詞（被動）', '主詞＋p.p., 主要子句', '…被做了以後'],
    ['獨立分詞（先發生）', '主詞＋having p.p., 主要子句', '…已經…以後'],
    ['虛主詞', 'There being／It being…', '因為有／因為是…'],
    ['慣用說法', 'generally speaking、judging from…', '一般來說、從…判斷'],
    ['with 附帶狀況', 'with＋受詞＋V-ing／p.p.／adj.／adv.／介片', '帶著…的狀態']])), div(
  card('本週測驗：64 題', row('題型：', '文法 20．閱讀 10．克漏字 4．單字 10．聽力 15．口說 5') + ul(['文法題分成獨立分詞構句、慣用說法、with 附帶狀況三類', '閱讀是一篇「第一次跑馬拉松」的短文，文中用了很多本週句型']), 'o'),
  card('回家作業', ol(['用 It being… 或 There being… 寫一句假日發生的事。', '用「主詞＋p.p.」寫一句做完某件事以後做了什麼。', '用 with＋受詞＋分詞，描述一張你最喜歡的照片。']))))),
]
