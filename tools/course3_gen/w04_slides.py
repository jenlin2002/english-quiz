from c3 import *

T = '虛主詞、虛受詞與同位語子句'

S = [
title3('w04', T, 'Dummy "it" and Appositive Clauses', '虛主詞 it', 'the fact that'),

section('本週目標與暖身', cards(2,
  card('本週目標', ul([
    '主詞太長時，用 it 先站在主詞的位置：虛主詞',
    'It is＋形容詞＋(for／of 人)＋to V、It is＋形容詞＋that…',
    'It seems that…、It is said that…、It takes 人 時間 to V',
    '受詞太長時，用 it 先站在受詞的位置：find it＋形容詞＋to V',
    '同位語子句：the fact／news／idea that＋完整句'])),
  card('暖身：哪一句比較好讀？', qas([
    ('To finish this report by Friday is impossible.', '文法對，但主詞太長、頭重腳輕'),
    ('It is impossible to finish this report by Friday.', '用 it 先當主詞，真正的主詞放後面，比較自然'),
    ('The news that our team won made everyone happy.', 'that 子句說明 news 的內容：同位語子句')]), 'o'))),

section('為什麼要用虛主詞 it？', cards(2,
  card('長的主詞往後放',
    ex('To learn a new language takes time.', '→ 不定詞當主詞（少用）') +
    ex('<b>It</b> takes time <b>to learn a new language</b>.', '→ it 先占位，真正主詞在後面') +
    ex('That he forgot my birthday surprised me.', '→ that 子句當主詞（少用）') +
    ex('<b>It</b> surprised me <b>that he forgot my birthday</b>.', '→ 比較自然'), sub='Why "it"?'),
  card('虛主詞 it 不翻成「它」',
    row('真正主詞：', 'to V、V-ing、that 子句、wh- 子句') +
    ex('<b>It</b> doesn\'t matter <b>what you wear</b>.', '→ 你穿什麼不重要', 'o') +
    ex('<b>It</b> is no use <b>crying</b> over spilled milk.', '→ 覆水難收（哭也沒用）', 'o') +
    note('看到 It is…to／that，先找後面真正的主詞，再翻譯。'), 'o', sub='Real subject'))),

section('虛主詞（一）：It is＋形容詞＋(for／of 人)＋to V', cards(2,
  card('for 人：說「這件事」怎麼樣',
    ex('It is <b>hard for me</b> to wake up early.', '→ 對我來說早起很難') +
    ex('It is <b>important for students</b> to get enough sleep.', '→ 學生睡飽很重要') +
    row('常見形容詞：', 'easy、hard、difficult、important、necessary、possible、dangerous'), sub='for + 人'),
  card('of 人：說「這個人」怎麼樣',
    ex('It is <b>kind of you</b> to help me.', '→ 你人真好，願意幫我', 'o') +
    ex('It was <b>careless of him</b> to leave the door open.', '→ 他真粗心，沒關門', 'o') +
    row('常見形容詞：', 'kind、nice、polite、rude、careless、stupid、wise、brave') +
    note('檢查：能說 You are kind. → 用 of；不能說 I am hard. → 用 for。'), 'o', sub='of + 人'))),

section('虛主詞（二）：It is＋形容詞／名詞＋that 子句', table(['句型', '例句', '中文'], [
  ['It is＋形容詞＋that', ('<b>It is clear that</b> he didn\'t do his homework.', '很明顯他沒寫功課'), '明顯、確定、可惜…'],
  ['It is＋名詞＋that', ('<b>It is a pity that</b> you can\'t come.', '你不能來真可惜'), 'a pity、a shame、no wonder'],
  ['It seems／appears that', ('<b>It seems that</b> the rain will never stop.', '看來雨永遠不會停了'), '看起來、似乎'],
  ['It happens that', ('<b>It happened that</b> I was at home when he called.', '他打來時我剛好在家'), '碰巧'],
  ['It is said that', ('<b>It is said that</b> the old house is haunted.', '據說那間老房子鬧鬼'), '據說（被動）'],
], audio_col=1) + note('It is said that S＋V ＝ S is said to V：The old house is said to be haunted.')),

section('It takes／costs：花時間、花錢', cards(2,
  card('It takes＋(人)＋時間＋to V',
    ex('<b>It takes</b> me twenty minutes <b>to walk</b> to school.', '→ 我走路上學要二十分鐘') +
    ex('How long does <b>it take</b> to fly to Japan?', '→ 飛到日本要多久？') +
    row('主詞是：', '「做這件事」，不是人') +
    note('✗ <s>I take twenty minutes to walk…</s> 中文思考常這樣說，但英文不自然。'), sub='It takes'),
  card('It costs＋(人)＋錢＋to V',
    ex('<b>It cost</b> us 3,000 dollars <b>to fix</b> the car.', '→ 修車花了我們三千元', 'o') +
    row('比較：', '人＋spend＋時間／錢＋(in) V-ing') +
    ex('We <b>spent</b> 3,000 dollars <b>fixing</b> the car.', '→ 同樣意思，換人當主詞', 'o') +
    ex('It is no use／no good <b>arguing</b> with him.', '→ 跟他吵也沒用', 'o'), 'o', sub='It costs'))),

section('虛受詞 it：find／make／think＋it＋補語＋to V／that', cards(2,
  card('動詞＋it＋形容詞／名詞＋to V',
    ex('I find <b>it</b> hard <b>to remember</b> new words.', '→ 我覺得記新單字很難') +
    ex('The noise made <b>it</b> impossible <b>to sleep</b>.', '→ 噪音讓人無法入睡') +
    ex('She makes <b>it</b> a rule <b>to jog</b> every morning.', '→ 她每天早上固定慢跑') +
    row('常見動詞：', 'find、make、think、consider、feel、believe'), sub='V + it + adj. + to V'),
  card('動詞＋it＋補語＋that 子句',
    ex('I think <b>it</b> strange <b>that he left without a word</b>.', '→ 我覺得他一聲不響就走很奇怪', 'o') +
    ex('We take <b>it</b> for granted <b>that our parents will help us</b>.', '→ 我們把父母的幫忙視為理所當然', 'o') +
    row('慣用：', 'take it for granted that、see to it that（務必）') +
    note('✗ <s>I find hard to remember new words.</s> it 不能省略。'), 'o', sub='V + it + C + that'))),

section('分辨三種 It', table(['種類', '例句', '怎麼認'], [
  ['天氣、時間、距離', ('<b>It</b> is ten o\'clock now.', '現在十點'), 'it 沒有真正代替的東西'],
  ['虛主詞', ('<b>It</b> is important that we recycle.', '我們做回收很重要'), '拿掉 It is…，後面不是完整句'],
  ['強調句', ('<b>It</b> was Tom that broke the window.', '打破窗戶的是湯姆'), '拿掉 It was…that，剩下 Tom broke the window 是完整句'],
], audio_col=1) + note('強調句 It is…that 中間放名詞、副詞；虛主詞 It is…that 中間放形容詞或名詞補語。')),

section('同位語子句：名詞＋that＋完整句', cards(2,
  card('that 子句說明前面名詞的內容',
    ex('<b>The fact that</b> he lied made me angry.', '→ 他說謊這件事讓我很生氣') +
    ex('We heard <b>the news that</b> the bridge had collapsed.', '→ 我們聽到橋倒塌的消息') +
    ex('I like <b>the idea that</b> everyone can join the club.', '→ 我喜歡每個人都能加入社團的想法') +
    row('常見名詞：', 'fact、news、idea、belief、hope、rumor、possibility、feeling、chance、evidence'), sub='N + that'),
  card('that 後面是完整句，that 不翻譯',
    row('結構：', 'the fact that＋主詞＋動詞＋…（什麼都不缺）') +
    ex('There is <b>a chance that</b> it will snow tonight.', '→ 今晚有可能下雪', 'o') +
    ex('<b>The rumor that</b> our teacher is leaving isn\'t true.', '→ 老師要離開的謠言不是真的', 'o') +
    note('同位語 that 不能省略，也不能換成 which。'), 'o', sub='Complete clause'))),

section('同位語 that vs 關係代名詞 that', table(['', '同位語子句', '形容詞子句（關代）'], [
  ['例句', 'The news <b>that he won</b> surprised us.', 'The news <b>that he told us</b> surprised us.'],
  ['that 後面', '完整句（he won）', '缺受詞（told us ___）'],
  ['that 的角色', '只是連接詞，不當主詞受詞', '代替 news，當 told 的受詞'],
  ['能換 which 嗎？', '不能', '可以：the news which he told us'],
  ['能省略嗎？', '不能', '當受詞時可以：the news he told us'],
]) + note('判斷方法：把 that 後面拿出來，是完整句子 → 同位語；缺東西 → 關代。')),

section('同位語的變化：whether、隔開、其他連接詞', cards(2,
  card('不是 that 的同位語',
    ex('The question <b>whether we should go</b> is still open.', '→ 我們該不該去，這個問題還沒決定') +
    ex('I have no idea <b>what she wants</b>.', '→ 我不知道她想要什麼') +
    ex('There is no doubt <b>that he is right</b>.', '→ 毫無疑問他是對的'), sub='whether／wh-'),
  card('同位語子句被隔開',
    ex('<b>The news</b> came <b>that the war was over</b>.', '→ 戰爭結束的消息傳來了', 'o') +
    ex('<b>A rumor</b> spread <b>that the school would close</b>.', '→ 學校要關閉的謠言傳開了', 'o') +
    note('主詞的同位語很長、動詞很短時，常把同位語子句放到動詞後面，句子比較平衡。'), 'o', sub='Separated'))),

section('易錯：it 不能省、that 不能錯', cards(2,
  card('錯在哪裡？',
    row('✗ ', '<s>Is important to wear a helmet.</s>　→ <b>It</b> is important') +
    row('✗ ', '<s>It is kind for you to help me.</s>　→ kind <b>of</b> you') +
    row('✗ ', '<s>I found difficult to answer the question.</s>　→ found <b>it</b> difficult') +
    row('✗ ', '<s>The fact which he lied made me angry.</s>　→ The fact <b>that</b>'), sub='Common Mistakes'),
  card('檢查三步驟',
    row('1. 主詞位置：', '長的 to V／that 子句往後放，前面補 It') +
    row('2. for 還是 of：', '形容詞在說人 → of；說事情 → for') +
    row('3. that 後面：', '完整句是同位語，缺東西是關代') +
    ex('It is kind of you to help me.', '→ 改好了', 'o'), 'o', sub='Check'))),

section('示範：拆一個學測長句', passage('<b>It is widely believed that</b> reading for pleasure improves vocabulary, but <b>the fact that</b> many teenagers rarely read outside school makes <b>it</b> difficult <b>to test this idea</b> in real classrooms.') + two(div(
  lead('找出三個重點形式'), qas([
    ('It is widely believed that…', '虛主詞＋被動：大家普遍相信…'),
    ('the fact that many teenagers rarely read…', '同位語子句：說明 fact 的內容'),
    ('makes it difficult to test this idea', '虛受詞：it 代替 to test this idea')])), div(
  lead('主幹與翻譯'), qas([
    ('主幹？', 'It is believed that…, but the fact makes it difficult to test this idea.'),
    ('中文？', '一般普遍相信為樂趣而閱讀能增加字彙，但許多青少年在校外很少閱讀，這個事實讓人很難在真實課堂中驗證這個想法。')])))),

section('學生最常錯的 5 句', top5([
  ('Is not easy to make new friends.', 'It is not easy to make new friends.', '英文句子一定要有主詞，用虛主詞 It。'),
  ('It is very nice for you to say so.', 'It is very nice of you to say so.', 'nice 在說「人」，用 of。'),
  ('I take an hour to do my homework.', 'It takes me an hour to do my homework.', '花時間做某事：It takes 人 時間 to V。'),
  ('I think impossible to finish it today.', 'I think it impossible to finish it today.', '虛受詞 it 不能省略。'),
  ('There is a rumor which the store will close.', 'There is a rumor that the store will close.', '同位語子句用 that，不能用 which。'),
])),

section('快問快答 8 題', qas([
  ('____ is dangerous to swim here. (It / That)', 'It'),
  ('It is kind ____ you to help. (of / for)', 'of'),
  ('It is necessary ____ us to leave early. (for / of)', 'for'),
  ('It ____ me two hours to clean my room. (took / spent)', 'took'),
  ('I find ____ hard to concentrate at home. (it / X)', 'it'),
  ('The news ____ he passed the test made us happy. (that / which)', 'that'),
  ('____ is said that the singer will retire. (It / He)', 'It'),
  ('It is no use ____ about it now. (worrying / to worry)', 'worrying'),
])),

section('挑錯練習與中譯英', two(div(lead('挑錯：每句有一個錯'), qas([
  ('It is careless for him to lose his key again.', 'for → of'),
  ('She made a rule to read before bed.', 'made a rule → made it a rule'),
  ('I heard the news which our class won first prize.', 'which → that'),
])), div(lead('中譯英'), qas([
  ('每天運動對我們很重要。', 'It is important for us to exercise every day.'),
  ('我覺得用英文寫日記很有趣。', 'I find it interesting to keep a diary in English.'),
  ('他是對的這件事很明顯。', 'The fact that he is right is clear.'),
])))),

section('口說句型跟讀', lead('先按 🔊 聽，再跟著念；然後換成自己的生活。') + two(div(
  ex('<b>It is important for me to</b> get enough sleep before a test.', '→ It is＋形容詞＋for 人＋to V'),
  ex('<b>It takes me</b> thirty minutes <b>to</b> get to school by bus.', '→ It takes＋人＋時間＋to V'),
  ex('I <b>find it</b> relaxing <b>to</b> listen to music after school.', '→ 虛受詞 it')), div(
  ex('<b>The fact that</b> my best friend moved away makes me sad.', '→ 同位語子句', 'o'),
  ex('I like <b>the idea that</b> students can choose their own projects.', '→ 同位語子句', 'o')))),

section('重點整理與測驗說明', two(div(
  table(['形式', '公式', '意思'], [
    ['虛主詞 to V', 'It is＋adj.＋for／of 人＋to V', '做…是…的'],
    ['虛主詞 that', 'It is＋adj.／n.＋that…', '…是…的'],
    ['It seems／is said', 'It seems that…／It is said that…', '似乎…／據說…'],
    ['It takes／costs', 'It takes＋人＋時間＋to V', '做…要花…'],
    ['虛受詞', 'find／make／think＋it＋補語＋to V／that', '覺得做…是…的'],
    ['同位語子句', 'the fact／news／idea＋that＋完整句', '…這件事、…的消息']])), div(
  card('本週測驗：64 題', row('題型：', '文法 20．閱讀 10．克漏字 4．單字 10．聽力 15．口說 5') + ul(['文法題分成虛主詞、虛受詞、同位語子句三類', '閱讀是一篇「睡眠與手機」的短文，文中用了很多本週句型']), 'o'),
  card('回家作業', ol(['用 It is＋形容詞＋for me＋to V 寫一件對你很難的事。', '用 I find it＋形容詞＋to V 寫你的興趣。', '用 the fact that… 寫一件讓你驚訝的事。']))))),
]
