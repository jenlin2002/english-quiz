from c3 import *

T = '假設語氣進階：should 省略、were to、but for'

S = [
title3('w02', T, 'Advanced Conditionals: Inversion, were to and but for', 'were to', 'but for'),

section('本週目標與暖身', cards(2,
  card('本週目標', ul([
    '回收三種條件句：與現在相反、與過去相反、未來可能',
    '省略 if 的倒裝：Were I…、Had I p.p.…、Should you…',
    '用 were to 說「萬一、假如真的」不太可能的未來',
    '用 but for／without／if it were not for 說「要不是…」',
    'suggest／insist／It is important that＋主詞＋(should) 原形'])),
  card('暖身：這句話在說哪個時間？', qas([
    ('If I had wings, I would fly to school.', '與現在相反（現在沒有翅膀）'),
    ('If I had left earlier, I would have caught the bus.', '與過去相反（當時沒早走）'),
    ('If it rains tomorrow, we will stay home.', '未來真的可能發生（不是假設語氣）')]), 'o'))),

section('回收：第二期學過的三種條件句', table(['類型', '公式', '例句'], [
  ['與現在相反', 'If＋過去式（be 用 were）, would＋原形', ('If I <b>were</b> you, I <b>would</b> take the job.', '如果我是你，我會接受這份工作')],
  ['與過去相反', 'If＋had p.p., would have p.p.', ('If she <b>had studied</b>, she <b>would have passed</b>.', '如果她當時有讀書，就會及格了')],
  ['混合型', 'If＋had p.p., would＋原形（now）', ('If I <b>had slept</b> more, I <b>wouldn\'t be</b> so tired now.', '如果我昨晚多睡一點，現在就不會這麼累')],
], audio_col=2) + note('混合型：條件是「過去」，結果是「現在」。看到 now、today 就用 would＋原形。')),

section('省略 if 的倒裝（一）：Were／Had', cards(2,
  card('Were＋主詞…（與現在相反）',
    ex('If I were rich, I would buy a farm.', '→ 一般寫法') +
    ex('<b>Were I</b> rich, I would buy a farm.', '→ 省略 if，were 搬到主詞前') +
    ex('<b>Were he</b> here, he would help us.', '→ 如果他在這裡，他就會幫我們'), sub='Were I…'),
  card('Had＋主詞＋p.p.…（與過去相反）',
    ex('If we had known, we would have come.', '→ 一般寫法', 'o') +
    ex('<b>Had we known</b>, we would have come.', '→ 省略 if，had 搬到主詞前', 'o') +
    note('否定：Had I not seen it… 不能寫成 Hadn\'t I seen it…'), 'o', sub='Had I known…'))),

section('省略 if 的倒裝（二）：Should（萬一）', cards(2,
  card('If＋主詞＋should＋原形',
    ex('If you should need help, please call me.', '→ 萬一你需要幫忙，請打給我') +
    row('語氣：', '比 If you need… 更客氣、更「不太可能」') +
    row('後半句：', '常用祈使句、will、can'), sub='Should = 萬一'),
  card('省略 if：Should＋主詞＋原形',
    ex('<b>Should you need</b> help, please call me.', '→ 萬一你需要幫忙', 'o') +
    ex('<b>Should the flight be</b> delayed, we will text you.', '→ 萬一班機延誤，我們會傳簡訊給你', 'o') +
    note('常見於公告、信件、說明書：Should you have any questions, …'), 'o', sub='Should you…'))),

section('三種倒裝一次整理', table(['原本', '倒裝', '例句'], [
  ['If I were…', 'Were I…', ('<b>Were I</b> taller, I would join the basketball team.', '如果我高一點，我就會加入籃球隊')],
  ['If I had p.p.…', 'Had I p.p.…', ('<b>Had I left</b> earlier, I wouldn\'t have missed the train.', '要是我早點出門，就不會錯過火車')],
  ['If you should V…', 'Should you V…', ('<b>Should you see</b> Tom, please say hello for me.', '萬一你見到湯姆，請幫我問好')],
], audio_col=2) + note('只有 were、had、should 可以這樣倒裝；If I knew… 不能寫成 Knew I…')),

section('were to：萬一、假如真的（不太可能的未來）', cards(2,
  card('If＋主詞＋were to＋原形, would＋原形',
    ex('If the sun <b>were to</b> disappear, all life would end.', '→ 假如太陽消失，所有生命都會結束') +
    ex('If you <b>were to</b> win the lottery, what would you do?', '→ 假如你中了樂透，你會做什麼？') +
    row('語氣：', '比 If＋過去式 更「不太可能」、更像想像'), sub='were to'),
  card('倒裝：Were＋主詞＋to＋原形',
    ex('<b>Were it to</b> rain tomorrow, the game would be canceled.', '→ 假如明天下雨，比賽就會取消', 'o') +
    ex('<b>Were you to</b> move abroad, where would you go?', '→ 假如你要搬到國外，你會去哪裡？', 'o') +
    note('were to 主詞不分單複數都用 were。'), 'o', sub='Were it to…'))),

section('比較：should vs were to', cards(2,
  card('If＋should：萬一（有一點可能）',
    row('後半句：', '祈使句、will、can 都可以') +
    ex('If it <b>should</b> rain, take an umbrella.', '→ 萬一下雨，帶把傘') +
    ex('If anyone <b>should</b> call, I will be in the office.', '→ 萬一有人打來，我會在辦公室'), sub='should'),
  card('If＋were to：假如真的（很不可能）',
    row('後半句：', '一定用 would／could＋原形') +
    ex('If it <b>were to</b> snow in Taipei, people would be shocked.', '→ 假如台北下雪，大家會很震驚', 'o') +
    ex('If I <b>were to</b> meet a famous singer, I would ask for a photo.', '→ 假如我遇到名歌手，我會要求合照', 'o'), 'o', sub='were to'))),

section('but for／without：要不是…', cards(2,
  card('與現在相反',
    ex('<b>But for</b> your help, I would fail.', '→ 要不是有你幫忙，我會失敗') +
    ex('<b>Without</b> water, nothing could live.', '→ 沒有水，什麼都活不了') +
    row('＝', 'If it were not for your help, I would fail.') +
    row('倒裝：', '<b>Were it not for</b> your help, I would fail.'), sub='現在'),
  card('與過去相反',
    ex('<b>But for</b> the map, we would have gotten lost.', '→ 要不是有地圖，我們早就迷路了', 'o') +
    row('＝', 'If it had not been for the map, we would have gotten lost.') +
    row('倒裝：', '<b>Had it not been for</b> the map, we would have gotten lost.') +
    note('but for／without 後面接名詞；看後半句判斷是現在還是過去。'), 'o', sub='過去'))),

section('其他「暗藏條件」的說法', table(['說法', '意思', '例句'], [
  ['otherwise', '否則（前面是事實）', ('I took a taxi; <b>otherwise</b> I would have been late.', '我搭了計程車，不然就會遲到')],
  ['or', '否則', ('Hurry up, <b>or</b> you will miss the bus.', '快一點，否則你會錯過公車')],
  ['with', '有了…的話', ('<b>With</b> a little more time, I could finish it.', '再多一點時間的話，我就能完成')],
  ['supposing／suppose', '假設', ('<b>Supposing</b> you lost your job, what would you do?', '假設你丟了工作，你會怎麼辦？')],
], audio_col=2)),

section('should 省略：建議、要求、必要 that 子句', cards(2,
  card('動詞＋that＋主詞＋(should)＋原形',
    ex('The doctor suggested that he <b>(should) rest</b> for a week.', '→ 醫生建議他休息一週') +
    ex('She insisted that her son <b>be</b> home by ten.', '→ 她堅持兒子十點前到家') +
    row('常見動詞：', 'suggest、recommend、insist、demand、require、request、propose'), sub='Verb + that'),
  card('It is＋形容詞＋that＋主詞＋(should)＋原形',
    ex('It is important that every student <b>attend</b> the meeting.', '→ 每位學生都參加會議很重要', 'o') +
    ex('It is necessary that the report <b>be finished</b> today.', '→ 報告今天必須完成', 'o') +
    row('常見形容詞：', 'important、necessary、essential、urgent') +
    note('省略 should 後，不管主詞是誰都用原形：he rest（不是 rests）、be（不是 is）。'), 'o', sub='It is + adj. + that'))),

section('易錯：形式和時間對不上', cards(2,
  card('錯在哪裡？',
    row('✗ ', '<s>Had I know the truth, I would have told you.</s>　→ Had I <b>known</b>') +
    row('✗ ', '<s>Hadn\'t she helped me, I would have failed.</s>　→ <b>Had she not</b> helped me') +
    row('✗ ', '<s>He suggested that she goes to bed early.</s>　→ she <b>(should) go</b>') +
    row('✗ ', '<s>But for your advice, I would make a mistake yesterday.</s>　→ would <b>have made</b>'), sub='Common Mistakes'),
  card('檢查三步驟',
    row('1. 看時間：', '現在相反用過去式；過去相反用 had p.p.') +
    row('2. 看倒裝：', '只有 Were／Had／Should 能搬到前面') +
    row('3. 看後半：', 'would／would have 要和時間配合') +
    ex('Had she not helped me, I would have failed.', '→ 改好了', 'o'), 'o', sub='Check'))),

section('示範：拆一個學測長句', passage('<b>Had it not been for</b> the volunteers who worked day and night after the earthquake, many more people <b>would have lost</b> their homes, and <b>were</b> another disaster <b>to</b> happen, the town <b>would</b> still <b>need</b> their help.') + two(div(
  lead('找出三個重點形式'), qas([
    ('Had it not been for…', '＝If it had not been for…：要不是有志工（過去）'),
    ('would have lost', '與過去相反的結果：當時更多人會失去家園'),
    ('were another disaster to happen', '＝if another disaster were to happen：萬一再發生災難（未來）')])), div(
  lead('主幹與翻譯'), qas([
    ('主幹？', 'Many more people would have lost their homes, and the town would still need their help.'),
    ('中文？', '要不是地震後日夜工作的志工，會有更多人失去家園；而萬一再發生災難，小鎮仍會需要他們的幫助。')])))),

section('學生最常錯的 5 句', top5([
  ('If I was you, I would apologize.', 'If I were you, I would apologize.', '與現在相反的假設，be 動詞一律用 were。'),
  ('Had I knew it, I would have come.', 'Had I known it, I would have come.', 'Had 後面要接過去分詞 known。'),
  ('Should you will need help, call me.', 'Should you need help, call me.', 'Should 後面直接接原形動詞。'),
  ('Without your help, I would not finish it last week.', 'Without your help, I would not have finished it last week.', 'last week 是過去，要用 would have p.p.。'),
  ('It is important that he knows the rules.', 'It is important that he (should) know the rules.', 'It is important that 後面用原形。'),
])),

section('快問快答 8 題', qas([
  ('____ I you, I would take the offer. (Were / Was)', 'Were'),
  ('____ I known, I would have helped. (Had / Have)', 'Had'),
  ('____ you have any questions, please ask. (Should / Would)', 'Should'),
  ('If the earth ____ stop turning, what would happen? (were to / will)', 'were to'),
  ('But for the rain, we ____ the game yesterday. (would have won / would win)', 'would have won'),
  ('____ it not for music, life would be boring. (Were / Had)', 'Were'),
  ('The teacher insisted that he ____ the test again. (take / takes)', 'take'),
  ('I left early; ____ I would have been stuck in traffic. (otherwise / unless)', 'otherwise'),
])),

section('挑錯練習與中譯英', two(div(lead('挑錯：每句有一個錯'), qas([
  ('Were I to won the prize, I would buy a car.', 'won → win'),
  ('Had not it been for you, I would have failed.', 'Had it not been for you'),
  ('She demanded that he pays back the money.', 'pays → (should) pay'),
])), div(lead('中譯英'), qas([
  ('要是我早知道，我就會告訴你了。', 'Had I known, I would have told you.'),
  ('萬一你迷路了，就打電話給我。', 'Should you get lost, call me.'),
  ('要不是有網路，我們的生活會很不一樣。', 'But for the Internet, our lives would be very different.'),
])))),

section('口說句型跟讀', lead('先按 🔊 聽，再跟著念；然後換成自己的想法。') + two(div(
  ex('<b>Had I known</b> about the test, I would have studied harder.', '→ Had 倒裝（過去）'),
  ex('<b>Should you need</b> anything, just let me know.', '→ Should 倒裝（萬一）'),
  ex('If I <b>were to</b> live on the moon, I would miss my family.', '→ were to（想像未來）')), div(
  ex('<b>But for</b> my friends, I would feel lonely at school.', '→ but for（要不是）', 'o'),
  ex('My mom suggested that I <b>go</b> to bed earlier.', '→ suggest that＋原形', 'o')))),

section('重點整理與測驗說明', two(div(
  table(['形式', '公式', '意思'], [
    ['Were 倒裝', 'Were＋主詞…, would＋原形', '如果（現在）…'],
    ['Had 倒裝', 'Had＋主詞＋p.p., would have p.p.', '要是當時…'],
    ['Should 倒裝', 'Should＋主詞＋原形, 祈使句／will', '萬一…'],
    ['were to', 'If＋主詞＋were to＋原形, would…', '假如真的（很不可能）'],
    ['but for／without', '＋名詞, would (have)…', '要不是…'],
    ['(should) 原形', 'suggest／It is important that＋S＋原形', '建議、必要']])), div(
  card('本週測驗：64 題', row('題型：', '文法 20．閱讀 10．克漏字 4．單字 10．聽力 15．口說 5') + ul(['文法題分成倒裝條件句、were to、but for、should 省略四類', '閱讀是一篇「沒有網路的一天」的短文，文中用了很多本週句型']), 'o'),
  card('回家作業', ol(['用 Had I known… 寫一句你後悔的事。', '用 If I were to… 想像一件不太可能的事，說出你會怎麼做。', '用 But for… 說一個你很感謝的人或東西。']))))),
]
