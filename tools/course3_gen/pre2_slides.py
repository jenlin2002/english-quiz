from c3 import *

T = '構詞入門：字首、字根、字尾'

S = [
title3('pre2', T, 'Word Building: Prefixes, Roots and Suffixes', '字首字根', '字尾詞性'),

section('本週目標與暖身', cards(2,
  card('本週目標', ul([
    '把一個長字拆成「字首＋字根＋字尾」，猜出意思',
    '認識 10 個常見字首（un-、dis-、re-、pre-、mis-…）',
    '用字尾判斷詞性：名詞、動詞、形容詞、副詞',
    '在詞彙題、克漏字裡用「詞性」找到正確答案'])),
  card('暖身：猜猜看是什麼意思', qas([
    ('unbelievable', 'un（不）＋believe（相信）＋able（可以…的）→ 難以置信的'),
    ('rewrite', 're（再）＋write（寫）→ 重寫'),
    ('careless', 'care（小心）＋less（沒有）→ 粗心的')]), 'o'))),

section('一個字的三個部分', lead('很多英文長字就像積木：字首改變意思，字根是核心意思，字尾決定詞性。') + table(['例字', '字首', '字根', '字尾', '意思'], [
  ['<b>dis</b>agree<b>ment</b>', 'dis-（不）', 'agree（同意）', '-ment（名詞）', '意見不合'],
  ['<b>in</b>vis<b>ible</b>', 'in-（不）', 'vis（看）', '-ible（可…的）', '看不見的'],
  ['<b>pre</b>dict<b>ion</b>', 'pre-（事先）', 'dict（說）', '-ion（名詞）', '預測'],
  ['<b>re</b>port<b>er</b>', 're-（回）', 'port（帶、運）', '-er（人）', '記者'],
]) + note('不是每個字都能拆，但學測和英檢中高級的生字，大約有一半能用這個方法猜到大概。')),

section('常見字首 1：表示「否定、相反」', table(['字首', '意思', '例句'], [
  ['un-', '不、相反', ('The answer was <b>unclear</b>, so I asked again.', '答案不清楚，所以我又問了一次')],
  ['in- / im- / il- / ir-', '不', ('It is <b>impossible</b> to finish this in an hour.', '一小時內做完這個是不可能的')],
  ['dis-', '不、相反', ('I <b>disagree</b> with your idea.', '我不同意你的想法')],
  ['mis-', '錯誤地', ('Sorry, I <b>misunderstood</b> the question.', '抱歉，我誤解了這個問題')],
  ['non-', '非', ('This is a <b>nonprofit</b> organization.', '這是一個非營利組織')],
], audio_col=2) + note('in- 碰到 p、b、m 變 im-（impolite），碰到 l 變 il-（illegal），碰到 r 變 ir-（irregular）。')),

section('常見字首 2：表示「時間、位置、數量」', table(['字首', '意思', '例句'], [
  ['re-', '再、回', ('Please <b>rewrite</b> the last paragraph.', '請重寫最後一段')],
  ['pre-', '事先', ('We should <b>prepare</b> for the worst.', '我們應該做好最壞的準備')],
  ['inter-', '在…之間', ('The <b>Internet</b> connects people around the world.', '網路連結全世界的人')],
  ['over-', '過度', ('Don\'t <b>overeat</b> before bed.', '睡前不要吃太多')],
  ['multi-', '多', ('She speaks several languages; she is <b>multilingual</b>.', '她會說好幾種語言')],
], audio_col=2)),

section('常見字根：一個字根，一家人', cards(2,
  card('看、說、寫',
    row('vis / vid（看）：', 'visit、vision、video、evidence') +
    row('dict（說）：', 'dictionary、predict、contradict') +
    row('scrib / script（寫）：', 'describe、subscribe、script') +
    ex('Scientists <b>predict</b> that the weather will get hotter.', '科學家預測天氣會越來越熱'), sub='Roots 1'),
  card('帶、建、動',
    row('port（帶、運）：', 'import、export、transport、portable') +
    row('struct（建造）：', 'structure、construct、instruction') +
    row('mot / mov（動）：', 'motion、motor、remove、movement') +
    ex('Taiwan <b>exports</b> many computer chips.', '臺灣出口很多電腦晶片', 'o'), 'o', sub='Roots 2'))),

section('字尾決定詞性', table(['詞性', '常見字尾', '例字'], [
  ['名詞（事物）', '-tion、-sion、-ment、-ness、-ity、-ence', 'decision、movement、kindness、ability、difference'],
  ['名詞（人）', '-er、-or、-ist、-ian、-ee', 'driver、visitor、scientist、musician、employee'],
  ['動詞', '-ize、-ify、-en、-ate', 'realize、simplify、widen、create'],
  ['形容詞', '-ful、-less、-ous、-able、-ive、-al、-ic', 'helpful、careless、dangerous、comfortable、active、national、scientific'],
  ['副詞', '形容詞＋-ly', 'carefully、easily、finally'],
]) + note('考試看到空格，先問「這裡缺什麼詞性」，再從選項的字尾找答案。')),

section('對比：同一家族，詞性不同', table(['名詞', '動詞', '形容詞／副詞', '例句'], [
  ['success', 'succeed', 'successful／successfully', ('Hard work is the key to <b>success</b>.', '努力是成功的關鍵')],
  ['decision', 'decide', 'decisive', ('She made a quick <b>decision</b>.', '她很快做了決定')],
  ['difference', 'differ', 'different／differently', ('Can you tell the <b>difference</b>?', '你分得出差別嗎？')],
  ['creation', 'create', 'creative／creatively', ('He is a very <b>creative</b> designer.', '他是很有創意的設計師')],
], audio_col=3)),

section('易錯：詞性放錯位置', cards(2,
  card('錯在哪裡？',
    row('✗ ', '<s>He is a <b>success</b> person.</s>　→ 名詞前要形容詞：successful') +
    row('✗ ', '<s>She sings <b>beautiful</b>.</s>　→ 修飾動詞要副詞：beautifully') +
    row('✗ ', '<s>We need to make a <b>decide</b>.</s>　→ a 後面要名詞：decision'), sub='Common Mistakes'),
  card('判斷位置的口訣',
    row('a / the / my ＋ ___ ', '→ 名詞（或形容詞＋名詞）') +
    row('be 動詞 ＋ ___ ', '→ 形容詞（或名詞）') +
    row('動詞 ＋ ___ ', '→ 副詞（修飾動作）') +
    row('to ＋ ___ ', '→ 原形動詞') +
    ex('He answered the question <b>correctly</b>.', '→ 修飾 answered，用副詞', 'o'), 'o', sub='Position Check'))),

section('示範：用構詞猜生字', passage('The government plans to <b>reconstruct</b> the old bridge, which has become <b>unsafe</b> after the earthquake.') + two(div(
  lead('拆字'), qas([
    ('reconstruct', 're（再）＋construct（建造）→ 重建'),
    ('unsafe', 'un（不）＋safe（安全）→ 不安全的')])), div(
  lead('整句意思'), qas([
    ('主幹是？', 'The government plans to reconstruct the old bridge.'),
    ('中文？', '政府計畫重建那座在地震後變得不安全的舊橋。')])))),

section('學生最常錯的 5 句', top5([
  ('I am very interesting in music.', 'I am very interested in music.', '人「感到」有興趣用 -ed：interested。'),
  ('Thank you for your kind.', 'Thank you for your kindness.', 'your 後面要名詞：kindness。'),
  ('He drives very careful.', 'He drives very carefully.', '修飾動詞 drives 要用副詞。'),
  ('This is an unpossible task.', 'This is an impossible task.', 'possible 的否定是 impossible。'),
  ('She is a famous science.', 'She is a famous scientist.', '指「人」要用 scientist；science 是科學。'),
])),

section('快問快答 8 題：選對詞性', qas([
  ('Please be ____. (care / careful)', 'careful'),
  ('His ____ surprised everyone. (decide / decision)', 'decision'),
  ('She speaks English ____. (fluent / fluently)', 'fluently'),
  ('The movie was a big ____. (succeed / success)', 'success'),
  ('This chair is very ____. (comfort / comfortable)', 'comfortable'),
  ('Can you ____ this word? (explain / explanation)', 'explain'),
  ('I ____ with you. (disagree / unagree)', 'disagree'),
  ('Smoking is ____ to your health. (harm / harmful)', 'harmful'),
])),

section('挑錯練習與拆字練習', two(div(lead('挑錯：每句有一個錯'), qas([
  ('The test was very difficulty.', 'difficulty → difficult'),
  ('We should protect the environmental.', 'environmental → environment'),
  ('He answered the question correct.', 'correct → correctly'),
])), div(lead('拆字：猜意思'), qas([
  ('misunderstand', 'mis（錯）＋understand → 誤解'),
  ('international', 'inter（之間）＋national → 國際的'),
  ('transportation', 'trans（越過）＋port（運）＋ation → 交通運輸'),
])))),

section('口說：用不同詞性介紹自己', lead('先按 🔊 聽，再跟著念；然後換成自己的內容。') + two(div(
  ex('I am a <b>creative</b> person, and I enjoy <b>creating</b> videos.', '→ creative 形容詞、creating 動名詞'),
  ex('My biggest <b>weakness</b> is that I am sometimes <b>careless</b>.', '→ weakness 名詞、careless 形容詞'),
  ex('I want to become a <b>scientist</b> because I love <b>science</b>.', '→ 人和學科')), div(
  ex('I try to speak English <b>confidently</b> in class.', '→ 副詞修飾 speak', 'o'),
  ex('<b>Success</b> comes from hard work, not luck.', '→ 名詞當主詞', 'o')))),

section('重點整理與測驗說明', two(div(
  table(['部分', '功能', '例子'], [
    ['字首', '改變意思', 'un-、dis-、re-、pre-、mis-、inter-'],
    ['字根', '核心意思', 'vis（看）、dict（說）、port（帶）、struct（建）'],
    ['字尾', '決定詞性', '-tion 名詞、-ize 動詞、-ful 形容詞、-ly 副詞']]),
  note('考詞彙題時：先看空格要什麼詞性，再看字首字根猜意思。')), div(
  card('本週測驗：64 題', row('題型：', '文法 20．閱讀 10．克漏字 4．單字 10．聽力 15．口說 5') + ul(['文法題考「詞性判斷」「字首否定」「同一家族的字」', '單字題都可以用拆字的方法猜']), 'o'),
  card('回家作業', ol(['找 5 個有 un-、dis-、re- 的字，寫出意思。', '選一個字根（vis、dict、port），寫出 3 個同家族的字。', '用 creative、confident、success 各造一個句子。']))))),
]
