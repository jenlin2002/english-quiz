T = '統整第 6–9 週（銜接第二次段考）'

# 每週文法 5 題、單字 2～3 個、聽力看圖 1～2＋問答 1＋對話 1（進階 2 題分給第 7、9 週）、口說 1～2 題
PICK = {
    'w06': {'G': [0, 5, 10, 15, 19], 'V': [0, 7], 'L': [0, 2, 5, 9], 'S': [2]},
    'w07': {'G': [0, 5, 10, 15, 19], 'V': [4, 5, 9], 'L': [1, 5, 9, 13], 'S': [0]},
    'w08': {'G': [0, 5, 10, 15, 19], 'V': [0, 5], 'L': [3, 5, 9], 'S': [0]},
    'w09': {'G': [0, 5, 10, 15, 19], 'V': [3, 6, 7], 'L': [0, 5, 9, 14], 'S': [0, 3]},
}

READING_PASSAGE = {
    'title': 'The Library That Almost Closed',
    'html': ("Our town library, in which I spent most of my childhood, almost closed last year. As is often the case with small towns, "
             "there was not enough money to keep it open.<br><br>"
             "Small as our town is, its people refused to give up. Some volunteered at the front desk; others raised money online. "
             "The former kept the doors open, and the latter paid for new books. As a result, the library is now busier than ever.<br><br>"
             "At the reopening ceremony, the mayor admitted, \"We should have supported the library much earlier.\""),
}

READING_QUESTIONS = [
    {'type': '閱讀理解', 'text': 'What is the passage mainly about?', 'options': ['How a town saved its library', 'Why libraries are expensive', 'How to raise money online', 'A mayor who closed the library'], 'answer': 0, 'note': '【主旨題】全文說小鎮居民怎麼救回圖書館。'},
    {'type': '閱讀理解', 'text': 'Why did the library almost close?', 'options': ['There was not enough money.', 'Nobody used it.', 'The building was too old.', 'The mayor wanted a new park.'], 'answer': 0, 'note': '【細節題】there was not enough money to keep it open（第 6 週準關代 as）。'},
    {'type': '指稱題', 'text': 'In paragraph 2, "the latter" refers to ______.', 'options': ['the people who raised money online', 'the people who volunteered at the front desk', 'the new books', 'the town'], 'answer': 0, 'note': '【the latter】前一句的兩群人中，後者是網路募款的人（第 8 週）。'},
    {'type': '句型判斷', 'text': '"Small as our town is" is closest in meaning to ______.', 'options': ['Although our town is small', 'Because our town is small', 'As small as our town', 'When our town was small'], 'answer': 0, 'note': '【讓步倒裝】Small as our town is＝Although our town is small（第 7 週）。'},
    {'type': '語氣判斷', 'text': 'What does the mayor mean by "We should have supported the library much earlier"?', 'options': ['The town government regrets not helping sooner.', 'The town helped the library a long time ago.', 'The library should close earlier each day.', 'The mayor is angry at the volunteers.'], 'answer': 0, 'note': '【should have p.p.】當初應該更早支持（但沒有）→ 遺憾（第 9 週）。'},
]

CLOZE_PASSAGE = {
    'title': 'A Letter to the Mayor',
    'html': ("Dear Mayor Wu,<br><br>"
             "I am writing about the park (1)<span class='blank'>____</span> my friends and I play basketball every weekend. "
             "(2)<span class='blank'>____</span> as the court is, it is still very popular. (3)<span class='blank'>____</span>, the lights there stopped working last month, "
             "so we cannot play after dark.<br><br>"
             "I was wondering if you (4)<span class='blank'>____</span> have them fixed soon. Thank you for your time.<br><br>"
             "Sincerely,<br>Jason Lin"),
}

CLOZE_QUESTIONS = [
    {'type': '克漏字 (1)', 'text': '選出最適合填入空格 (1) 的字：', 'options': ['in which', 'which', 'in that', 'on whom'], 'answer': 0, 'note': '【介系詞＋which】play in the park → in which（第 6 週）。'},
    {'type': '克漏字 (2)', 'text': '選出最適合填入空格 (2) 的字：', 'options': ['Old', 'An old', 'Older', 'It is old'], 'answer': 0, 'note': '【讓步倒裝】Old as the court is＝雖然球場很舊（第 7 週）。'},
    {'type': '克漏字 (3)', 'text': '選出最適合填入空格 (3) 的字：', 'options': ['However', 'Therefore', 'For example', 'In other words'], 'answer': 0, 'note': '【對比】很受歡迎，但燈壞了：However（第 8 週）。'},
    {'type': '克漏字 (4)', 'text': '選出最適合填入空格 (4) 的字：', 'options': ['could', 'must', 'should have', 'had better'], 'answer': 0, 'note': '【委婉請求】I was wondering if you could…（第 9 週）。'},
]
