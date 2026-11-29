from c3 import *

T = '完成式被動與完成式不定詞、分詞'

S = [
title3('w01', T, 'Perfect Passives, Perfect Infinitives and Perfect Participles', '完成被動', '完成不定詞'),

section('本週目標與暖身', cards(2,
  card('本週目標', ul([
    '把「完成式」和「被動」合在一起：has been done、had been done、will have been done',
    '用完成式不定詞 to have p.p. 表示「比主要動詞更早」的事',
    '用完成式分詞／動名詞 having p.p. 表示「先做完」或「做過」',
    '在學測、英檢中高級的長句裡認出這些形式，判斷時間先後'])),
  card('暖身：這件事是「被做」還是「主動做」？', qas([
    ('The bridge has ___ (repair) twice this year.', 'been repaired（橋是被修）'),
    ('She seems ___ (finish) her homework already.', 'to have finished（比 seems 更早）'),
    ('___ (eat) dinner, we went for a walk.', 'Having eaten（先吃完才散步）')]), 'o'))),

section('回收：第二期學過的完成式與被動', lead('這週的形式，其實就是兩個舊東西合起來。') + cards(2,
  card('完成式（have＋p.p.）',
    ex('I <b>have finished</b> the report.', '→ 現在完成：已經做完') +
    ex('The movie <b>had started</b> before we arrived.', '→ 過去完成：比過去更早')),
  card('被動（be＋p.p.）',
    ex('The report <b>is written</b> in English.', '→ 現在式被動') +
    ex('The window <b>was broken</b> last night.', '→ 過去式被動', 'o'), 'o'))),

section('完成式被動：have／has／had been＋p.p.', table(['時態', '公式', '例句'], [
  ['現在完成被動', 'have／has been＋p.p.', ('The road <b>has been closed</b> since Monday.', '這條路從星期一起就封閉了')],
  ['過去完成被動', 'had been＋p.p.', ('The tickets <b>had been sold out</b> before we got there.', '我們到之前票就賣完了')],
  ['未來完成被動', 'will have been＋p.p.', ('The bridge <b>will have been rebuilt</b> by next year.', '到明年這座橋將已重建完成')],
  ['助動詞＋完成被動', 'should／must have been＋p.p.', ('The mistake <b>should have been noticed</b> earlier.', '這個錯誤應該早點被發現')],
], audio_col=2) + note('口訣：完成式的 have＋被動的 be → have been＋p.p.。been 後面一定是過去分詞。')),

section('對比：have been doing vs have been done', cards(2,
  card('主動進行（have been V-ing）',
    ex('The workers <b>have been repairing</b> the road all week.', '→ 工人一直在修路（主動、持續）') +
    ex('She <b>has been writing</b> the novel for two years.', '→ 她一直在寫小說'), sub='Perfect Progressive'),
  card('被動完成（have been p.p.）',
    ex('The road <b>has been repaired</b>.', '→ 路已經被修好了（被動、完成）', 'o') +
    ex('The novel <b>has been translated</b> into ten languages.', '→ 小說已被譯成十種語言', 'o') +
    note('看主詞：人做動作 → V-ing；東西被處理 → p.p.'), 'o', sub='Perfect Passive'))),

section('完成式不定詞：to have＋p.p.', table(['用法', '說明', '例句'], [
  ['seem／appear', '現在看起來，過去已經發生', ('He <b>seems to have lost</b> his keys.', '他似乎把鑰匙弄丟了')],
  ['be said／believed', '據說過去…', ('The castle <b>is said to have been built</b> in 1600.', '據說這座城堡建於 1600 年')],
  ['would like', '當初本來想…（但沒做到）', ('I <b>would like to have seen</b> the show.', '我本來很想去看那場表演')],
  ['be lucky／sorry', '對已經發生的事的感覺', ('I am <b>lucky to have met</b> such a good teacher.', '我很幸運遇到這麼好的老師')],
], audio_col=2) + note('to V 和主要動詞「同時」；to have p.p. 比主要動詞「更早」。')),

section('對比：to V vs to have p.p.', cards(2,
  card('同時：to V',
    ex('He seems <b>to be</b> busy.', '→ 現在看起來，現在很忙') +
    ex('She is said <b>to live</b> in Paris.', '→ 據說她（現在）住在巴黎'), sub='Same Time'),
  card('更早：to have p.p.',
    ex('He seems <b>to have been</b> busy.', '→ 現在看起來，之前一直很忙', 'o') +
    ex('She is said <b>to have lived</b> in Paris.', '→ 據說她（以前）住過巴黎', 'o') +
    row('改寫：', 'It seems that he <b>was</b> busy. = He seems <b>to have been</b> busy.'), 'o', sub='Earlier Time'))),

section('完成式分詞：Having＋p.p.（分詞構句）', cards(2,
  card('先做完 A，才做 B',
    ex('<b>Having finished</b> his homework, he went out to play.', '→ 寫完功課後，他出去玩') +
    ex('<b>Having lived</b> in Japan for years, she speaks Japanese well.', '→ 因為在日本住了很多年'), sub='Active'),
  card('被動：Having been＋p.p.（being／having been 常省略）',
    ex('<b>Having been told</b> the news, she began to cry.', '→ 被告知消息後，她哭了起來', 'o') +
    ex('<b>(Having been) Written</b> in a hurry, the letter had many mistakes.', '→ 因為寫得匆忙', 'o') +
    note('主句主詞要和分詞的動作者一致，否則是錯的「懸垂分詞」。'), 'o', sub='Passive'))),

section('完成式動名詞：having＋p.p.', table(['動詞／片語', '意思', '例句'], [
  ['deny', '否認做過', ('He <b>denied having taken</b> the money.', '他否認拿了那筆錢')],
  ['regret', '後悔做過', ('I <b>regret having said</b> those words.', '我後悔說了那些話')],
  ['admit', '承認做過', ('She <b>admitted having made</b> a mistake.', '她承認犯了錯')],
  ['be proud of', '以做過…為榮', ('We are <b>proud of having won</b> the game.', '我們以贏得比賽為榮')],
  ['被動', 'having been＋p.p.', ('He was angry about <b>having been ignored</b>.', '他對被忽視感到生氣')],
], audio_col=2) + note('口語上 deny taking 也可以；having taken 更清楚表示「之前做過」。')),

section('易錯：形式少一塊', cards(2,
  card('錯在哪裡？',
    row('✗ ', '<s>The house has built for fifty years.</s>　→ 房子是被建：has <b>been</b> built') +
    row('✗ ', '<s>He seems to have finish the work.</s>　→ to have 後面要 p.p.：finished') +
    row('✗ ', '<s>Having finished the homework, the TV was turned on.</s>　→ 電視不會寫功課，主詞要一致'), sub='Common Mistakes'),
  card('檢查三步驟',
    row('1. 找主詞：', '主詞是「做」還是「被做」？') +
    row('2. 看時間：', '比主要動詞早 → have／having＋p.p.') +
    row('3. 數零件：', 'have＋been＋p.p.，一個都不能少') +
    ex('Having finished my homework, <b>I</b> turned on the TV.', '→ 主詞改成 I 就對了', 'o'), 'o', sub='Check'))),

section('示範：拆一個學測長句', passage('The ancient temple, which is believed <b>to have been built</b> over 800 years ago, <b>has been carefully restored</b>, and it <b>will have been reopened</b> to visitors by next spring.') + two(div(
  lead('找出三個重點形式'), qas([
    ('to have been built', '完成式被動不定詞：據說「已經被建」，比 believed 更早'),
    ('has been carefully restored', '現在完成被動：已經被仔細修復'),
    ('will have been reopened', '未來完成被動：到明年春天將已重新開放')])), div(
  lead('主幹與翻譯'), qas([
    ('主幹？', 'The ancient temple has been restored, and it will have been reopened.'),
    ('中文？', '這座據信建於八百多年前的古廟已經被仔細修復，到明年春天將重新對遊客開放。')])))),

section('學生最常錯的 5 句', top5([
  ('The work has been finish.', 'The work has been finished.', 'been 後面一定接過去分詞。'),
  ('She seems to have been knew the answer.', 'She seems to have known the answer.', '主動的事用 to have p.p.，不用加 been。'),
  ('Having been finished my homework, I went out.', 'Having finished my homework, I went out.', '是我主動寫完功課，不是被動。'),
  ('The letter had been wrote before he came.', 'The letter had been written before he came.', 'write 的過去分詞是 written。'),
  ('He denied to have stolen the bike.', 'He denied having stolen the bike.', 'deny 後面接動名詞。'),
])),

section('快問快答 8 題', qas([
  ('The results ____ yet. (haven\'t been announced / haven\'t announced)', 'haven\'t been announced'),
  ('By 2030, the tower ____. (will have been completed / will complete)', 'will have been completed'),
  ('He appears ____ sick last week. (to be / to have been)', 'to have been'),
  ('____ the movie before, I didn\'t want to see it again. (Having seen / Seeing)', 'Having seen'),
  ('She regrets ____ the job offer. (having refused / to have refused)', 'having refused'),
  ('The bag must ____ on the bus. (have been left / have left)', 'have been left'),
  ('The painting is said ____ by a famous artist. (to have been painted / to have painted)', 'to have been painted'),
  ('When we arrived, the food ____ all eaten. (had been / has been)', 'had been'),
])),

section('挑錯練習與中譯英', two(div(lead('挑錯：每句有一個錯'), qas([
  ('The museum has been visit by many tourists.', 'visit → visited'),
  ('He is believed to has left the country.', 'has → have'),
  ('Having told the truth, the teacher forgave him.', '主詞不一致：Having heard the truth, the teacher…'),
])), div(lead('中譯英'), qas([
  ('那座橋已經被修好了。', 'The bridge has been repaired.'),
  ('他似乎已經忘了這件事。', 'He seems to have forgotten about it.'),
  ('看完那本書後，我把它還給圖書館。', 'Having finished the book, I returned it to the library.'),
])))),

section('口說句型跟讀', lead('先按 🔊 聽，再跟著念；然後換成自己的經驗。') + two(div(
  ex('My bike <b>has been stolen</b> twice this year.', '→ 現在完成被動'),
  ex('I seem <b>to have caught</b> a cold.', '→ 完成式不定詞'),
  ex('<b>Having lived</b> in Taipei for ten years, I know the city well.', '→ 完成式分詞構句')), div(
  ex('I am proud of <b>having finished</b> my first marathon.', '→ 完成式動名詞', 'o'),
  ex('I would like <b>to have studied</b> harder last year.', '→ 本來想做卻沒做', 'o')))),

section('重點整理與測驗說明', two(div(
  table(['形式', '公式', '意思'], [
    ['完成被動', 'have／had／will have been＋p.p.', '已經被…'],
    ['完成不定詞', 'to have＋p.p.', '比主要動詞更早'],
    ['完成被動不定詞', 'to have been＋p.p.', '更早、而且是被動'],
    ['完成分詞／動名詞', 'having＋p.p.', '先做完、做過'],
    ['被動完成分詞', 'having been＋p.p.', '先被…']]),
  note('看到 have／having 先想「比較早」，看到 been 再想「被動」。')), div(
  card('本週測驗：64 題', row('題型：', '文法 20．閱讀 10．克漏字 4．單字 10．聽力 15．口說 5') + ul(['文法題分成完成被動、完成不定詞、having p.p. 三類', '閱讀是一篇古蹟修復的報導，文中用了很多本週句型']), 'o'),
  card('回家作業', ol(['找三則新聞標題或句子，標出 has been p.p.。', '用 seem to have p.p. 說三件你猜朋友做過的事。', '用 Having + p.p. 寫一句描述你今天先後做的事。']))))),
]
