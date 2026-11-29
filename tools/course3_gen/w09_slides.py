from c3 import *

T = '語氣與態度：情態的細微差別與作者語氣'

S = [
title3('w09', T, 'Shades of Meaning: Modals, Hedging and the Writer\'s Tone', 'must / might', '作者語氣'),

section('本週目標與暖身', cards(2,
  card('本週目標', ul([
    '確定程度：must、will、should、may、might、can\'t 差多少？',
    '義務與建議：must vs have to、mustn\'t vs don\'t have to、had better',
    '過去的遺憾：should have、needn\'t have、could have p.p.',
    '委婉與保留：Could you…、I was wondering if…、seem、tend to、likely',
    '學測態度題：從用字判斷作者的語氣'])),
  card('暖身：哪一句最確定？', qas([
    ('He must be at home.', '最確定（有證據的推測）：一定在家'),
    ('He might be at home.', '不太確定：可能在家（大約三成）'),
    ('He can\'t be at home.', '確定「不是」：不可能在家')]), 'o'))),

section('確定程度的階梯', table(['確定程度', '情態', '例句'], [
  ['幾乎 100%', 'must（推測）／will（預測）', ('The lights are on. Someone <b>must</b> be home.', '燈亮著，一定有人在家')],
  ['很可能', 'should／ought to（照理說）', ('The package <b>should</b> arrive tomorrow.', '包裹照理說明天會到')],
  ['也許', 'may', ('It <b>may</b> rain this afternoon.', '下午也許會下雨')],
  ['有一點可能', 'might／could', ('She <b>might</b> be at the library.', '她可能在圖書館')],
  ['幾乎 0%', 'can\'t／couldn\'t', ('That <b>can\'t</b> be true!', '那不可能是真的')],
], audio_col=2) + note('推測的否定用 can\'t（不可能），不用 mustn\'t（mustn\'t 是「禁止」）。')),

section('推測過去：情態＋have p.p.', cards(2,
  card('對過去的推測',
    ex('The ground is wet. It <b>must have rained</b> last night.', '→ 昨晚一定下過雨') +
    ex('She <b>might have missed</b> the bus.', '→ 她可能錯過公車了') +
    ex('He <b>can\'t have finished</b> already!', '→ 他不可能已經做完了'), sub='must／might／can\'t have p.p.'),
  card('對過去的遺憾、批評',
    ex('I <b>should have studied</b> harder.', '→ 我當時應該更用功（但沒有）', 'o') +
    ex('You <b>shouldn\'t have told</b> her.', '→ 你當時不該告訴她（但說了）', 'o') +
    ex('We <b>could have won</b> the game.', '→ 我們本來可以贏的（但沒贏）', 'o') +
    note('should have p.p.＝該做卻沒做；could have p.p.＝能做卻沒做到。'), 'o', sub='should／could have p.p.'))),

section('needn\'t have p.p. vs didn\'t need to', cards(2,
  card('needn\'t have p.p.：做了，但其實不必',
    ex('I <b>needn\'t have brought</b> an umbrella. It was sunny all day.', '→ 我帶了傘，但其實不必帶') +
    ex('You <b>needn\'t have cooked</b>. We\'ve already eaten.', '→ 你煮了，其實不必') +
    row('重點：', '事情「已經做了」'), sub='Did it, but unnecessary'),
  card('didn\'t need to：不必，所以（多半）沒做',
    ex('I <b>didn\'t need to bring</b> an umbrella, so I left it at home.', '→ 不必帶，所以沒帶', 'o') +
    ex('We <b>didn\'t have to</b> wait long.', '→ 我們不用等很久', 'o') +
    note('考試最愛考：needn\'t have p.p. 表示「多此一舉」。'), 'o', sub='Didn\'t need to'))),

section('義務與建議：語氣差在哪？', table(['說法', '語氣', '例句'], [
  ['must', '說話者自己覺得必須', ('I <b>must</b> finish this today.', '我今天一定要做完')],
  ['have to', '外在規定、不得不', ('We <b>have to</b> wear uniforms.', '我們得穿制服（學校規定）')],
  ['mustn\'t', '禁止', ('You <b>mustn\'t</b> smoke here.', '這裡禁止吸菸')],
  ['don\'t have to', '不必（可以做，但不需要）', ('You <b>don\'t have to</b> come.', '你不必來')],
  ['should／ought to', '建議', ('You <b>should</b> see a doctor.', '你應該去看醫生')],
  ['had better', '警告（不然會有後果）', ('You\'<b>d better</b> hurry, or you\'ll be late.', '你最好快一點，不然會遲到')],
], audio_col=2) + note('had better 比 should 強，帶有「不這樣做會怎樣」的意味；否定是 had better not。')),

section('委婉的說法：越長越客氣', table(['客氣程度', '說法', '例句'], [
  ['直接', 'Can you…?', ('<b>Can you</b> help me?', '你能幫我嗎？')],
  ['客氣', 'Could／Would you…?', ('<b>Could you</b> open the window?', '可以請你開窗嗎？')],
  ['更客氣', 'Would you mind V-ing…?', ('<b>Would you mind</b> closing the door?', '你介意關一下門嗎？')],
  ['非常客氣', 'I was wondering if…', ('<b>I was wondering if</b> you could lend me your notes.', '不知道你能不能借我筆記')],
  ['委婉拒絕', 'I\'m afraid…／I\'d rather not', ('<b>I\'m afraid</b> I can\'t come.', '恐怕我沒辦法來')],
], audio_col=2) + note('Would you mind…? 回答「好」要說 No, not at all.（不介意）。')),

section('保留語氣（hedging）：不把話說死', cards(2,
  card('讓說法比較保留',
    ex('Teenagers <b>tend to</b> sleep late.', '→ 青少年往往晚睡') +
    ex('The plan <b>seems to</b> be working.', '→ 這個計畫似乎有效') +
    ex('It is <b>likely</b> that prices will rise.', '→ 物價很可能會上漲') +
    row('常見：', 'seem／appear、tend to、likely、probably、perhaps、may、might'), sub='Hedging'),
  card('為什麼要保留？',
    row('科學文章：', '研究結果不一定 100%，用 may、suggest') +
    ex('The study <b>suggests</b> that coffee <b>may</b> help memory.', '→ 研究顯示咖啡可能有助記憶', 'o') +
    row('比較：', 'Coffee helps memory.（太絕對）') +
    note('學測閱讀：選項太絕對（always、never、all）常常是錯的。'), 'o', sub='Why hedge?'))),

section('作者語氣（一）：看形容詞和副詞', table(['語氣', '英文', '常見線索'], [
  ['樂觀', 'optimistic、hopeful', 'fortunately、promising、bright future'],
  ['擔心', 'concerned、worried', 'unfortunately、alarming、serious problem'],
  ['批評', 'critical、disapproving', 'should have、failed to、it is a shame'],
  ['客觀', 'objective、neutral', '數據、研究、兩邊都說'],
  ['欣賞', 'admiring、appreciative', 'remarkable、impressive、amazing'],
  ['諷刺', 'sarcastic、ironic', '說反話：Oh, great. Another Monday.'],
]) + note('學測態度題：先找文中帶感情的字（形容詞、副詞），再看整篇是正面、負面還是中立。')),

section('作者語氣（二）：一段話怎麼判斷', cards(2,
  card('看這一段',
    passage('<b>Sadly</b>, the city has <b>failed to</b> protect its old buildings. Many of them <b>could have been</b> saved, but they were torn down to build parking lots. <b>It is a shame</b> that so much history has been lost.') +
    row('線索：', 'Sadly、failed to、could have been、It is a shame'), sub='Read'),
  card('判斷',
    qas([('作者的態度？', 'critical and disappointed（批評、失望）'),
         ('為什麼不是 objective？', '用了很多帶情緒的字，只說一面'),
         ('could have been saved 的意思？', '本來可以保存（但沒有）→ 批評')]) +
    note('同樣的事，客觀的寫法：Several old buildings were replaced by parking lots last year.'), 'o', sub='Decide'))),

section('易錯：語氣用錯，意思全變', cards(2,
  card('錯在哪裡？',
    row('✗ ', '<s>He mustn\'t be at home. The lights are off.</s>　→ He <b>can\'t</b> be') +
    row('✗ ', '<s>You mustn\'t come if you are busy.</s>　→ You <b>don\'t have to</b> come') +
    row('✗ ', '<s>I should study harder last week.</s>　→ I <b>should have studied</b>') +
    row('✗ ', '<s>Would you mind to help me?</s>　→ Would you mind <b>helping</b>'), sub='Common Mistakes'),
  card('檢查三步驟',
    row('1. 時間：', '說過去要用情態＋have p.p.') +
    row('2. 意思：', '推測、義務、建議、禁止分清楚') +
    row('3. 語氣：', '對長輩、陌生人用委婉說法') +
    ex('You don\'t have to come if you are busy.', '→ 改好了', 'o'), 'o', sub='Check'))),

section('示範：拆一段學測文章', passage('The new policy <b>may</b> reduce traffic, but it <b>seems</b> unfair to people who live far from the city. The government <b>should have</b> asked them first. <b>Unfortunately</b>, it did not.') + two(div(
  lead('找出語氣線索'), qas([
    ('may reduce traffic', '保留：也許能減少車流（不確定）'),
    ('seems unfair', '保留但偏負面：似乎不公平'),
    ('should have asked them first', '批評：當初應該先問（但沒問）'),
    ('Unfortunately', '作者覺得可惜、不滿')])), div(
  lead('作者態度與翻譯'), qas([
    ('態度？', 'critical（批評）：承認可能有好處，但認為做法不公平'),
    ('中文？', '新政策也許能減少車流，但對住得離市區遠的人似乎不公平。政府當初應該先問問他們。可惜政府沒有這樣做。')])))),

section('學生最常錯的 5 句', top5([
  ('She mustn\'t be tired. She slept ten hours.', 'She can\'t be tired. She slept ten hours.', '推測「不可能」用 can\'t。'),
  ('You mustn\'t pay. It\'s free.', 'You don\'t have to pay. It\'s free.', '「不必」用 don\'t have to；mustn\'t 是禁止。'),
  ('I needn\'t bring a coat yesterday, but I did.', 'I needn\'t have brought a coat yesterday.', '做了但其實不必：needn\'t have p.p.'),
  ('You had better to go now.', 'You had better go now.', 'had better 後面接原形。'),
  ('I was wondering if you can help me.', 'I was wondering if you could help me.', '委婉說法搭配 could。'),
])),

section('快問快答 8 題', qas([
  ('The grass is wet. It ____ have rained. (must / should)', 'must'),
  ('That ____ be Tom. He is in Japan now. (can\'t / mustn\'t)', 'can\'t'),
  ('You ____ park here. It\'s not allowed. (mustn\'t / don\'t have to)', 'mustn\'t'),
  ('Tomorrow is Sunday. You ____ get up early. (don\'t have to / mustn\'t)', 'don\'t have to'),
  ('I failed. I ____ have studied more. (should / must)', 'should'),
  ('You ____ hurry, or you\'ll miss the train. (had better / would rather)', 'had better'),
  ('Would you mind ____ the window? (opening / to open)', 'opening'),
  ('Teens ____ to stay up late. (tend / tends)', 'tend'),
])),

section('挑錯練習與中譯英', two(div(lead('挑錯：每句有一個錯'), qas([
  ('He must have forget his key.', 'forget → forgotten'),
  ('You had better not to eat that.', 'not to eat → not eat'),
  ('I needn\'t have buy the ticket.', 'buy → bought'),
])), div(lead('中譯英'), qas([
  ('他一定是忘了我們的約會。', 'He must have forgotten our date.'),
  ('你不必擔心，我會處理。', 'You don\'t have to worry. I\'ll take care of it.'),
  ('不知道你能不能幫我拍張照。', 'I was wondering if you could take a picture for me.'),
])))),

section('口說句型跟讀', lead('先按 🔊 聽，再跟著念；然後換成自己的生活。') + two(div(
  ex('I <b>should have gone</b> to bed earlier last night.', '→ 過去的遺憾'),
  ex('I <b>needn\'t have brought</b> my jacket. It was warm all day.', '→ 做了但不必'),
  ex('<b>I was wondering if</b> you could help me with my homework.', '→ 委婉請求')), div(
  ex('Students <b>tend to</b> feel sleepy after lunch.', '→ 保留語氣', 'o'),
  ex('My brother <b>must have eaten</b> my cake. There are crumbs on his shirt.', '→ 推測過去', 'o')))),

section('重點整理與測驗說明', two(div(
  table(['類別', '說法', '意思'], [
    ['推測現在', 'must／may／might／can\'t＋原形', '一定／也許／可能／不可能'],
    ['推測過去', 'must／might／can\'t have p.p.', '當時一定／可能／不可能'],
    ['遺憾', 'should have p.p.／could have p.p.', '當時該／本來可以'],
    ['不必', 'needn\'t have p.p.／didn\'t need to', '做了但不必／不必'],
    ['義務', 'must／have to／mustn\'t／don\'t have to', '必須／得／禁止／不必'],
    ['委婉與保留', 'Would you mind…／I was wondering if…／tend to、seem', '客氣請求／不把話說死']])), div(
  card('本週測驗：64 題', row('題型：', '文法 20．閱讀 10．克漏字 4．單字 10．聽力 15．口說 5') + ul(['文法題分成推測、義務與遺憾、委婉與保留三類', '閱讀是一篇「手機禁令」的評論，有作者態度題']), 'o'),
  card('回家作業', ol(['用 should have p.p. 寫一件你後悔的事。', '用 I was wondering if you could… 寫一個請求。', '找一篇英文新聞，判斷作者的態度並寫出線索字。']))))),
]
