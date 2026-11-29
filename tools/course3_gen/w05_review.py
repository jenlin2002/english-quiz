T = '統整第 1–4 週（銜接第一次段考）'

# 每週文法 5 題、單字 2～3 個、聽力看圖 1～2＋問答 1＋對話 1（進階 2 題分給第 2、4 週）、口說 1～2 題
PICK = {
    'w01': {'G': [0, 5, 10, 15, 19], 'V': [0, 6, 7], 'L': [0, 5, 9], 'S': [0]},
    'w02': {'G': [0, 5, 10, 15, 19], 'V': [1, 7], 'L': [2, 5, 9, 13], 'S': [0, 2]},
    'w03': {'G': [0, 5, 10, 15, 19], 'V': [1, 7, 8], 'L': [0, 2, 5, 9], 'S': [3]},
    'w04': {'G': [0, 5, 10, 15, 19], 'V': [5, 6], 'L': [0, 5, 9, 14], 'S': [0]},
}

READING_PASSAGE = {
    'title': 'The Old Bridge',
    'html': ("The old stone bridge in our town has finally been repaired. It is said that the bridge was built more than a hundred years ago. "
             "Had the town not raised enough money, it would have been torn down.<br><br>"
             "The work having been finished, the mayor held a small ceremony last Sunday. Hundreds of people came, many of them with their children "
             "sitting on their shoulders. It took the workers two years to complete the project, and the fact that the bridge looks exactly the same as before "
             "surprised many visitors.<br><br>"
             "\"Should you ever visit our town, don't miss the bridge,\" the mayor said with a smile."),
}

READING_QUESTIONS = [
    {'type': '閱讀理解', 'text': 'What is the passage mainly about?', 'options': ['An old bridge that has been repaired', 'How to build a new bridge', 'Why the town has no money', 'A mayor who wants to leave the town'], 'answer': 0, 'note': '【主旨題】全文說老橋修好、舉行典禮的經過。'},
    {'type': '閱讀理解', 'text': 'What would have happened if the town had not raised enough money?', 'options': ['The bridge would have been torn down.', 'The bridge would have been painted.', 'The mayor would have paid for it.', 'The ceremony would have been bigger.'], 'answer': 0, 'note': '【Had 倒裝】Had the town not raised enough money, it would have been torn down。'},
    {'type': '閱讀理解', 'text': 'How long did it take to repair the bridge?', 'options': ['Two years', 'One hundred years', 'One Sunday', 'Two months'], 'answer': 0, 'note': '【It takes】It took the workers two years to complete the project。'},
    {'type': '句型判斷', 'text': '"The work having been finished" is closest in meaning to ______.', 'options': ['After the work had been finished', 'Before the work was finished', 'Although the work was not finished', 'If the work is finished'], 'answer': 0, 'note': '【獨立分詞構句】主詞 the work＋having been p.p.：工作完成以後。'},
    {'type': '句型判斷', 'text': 'In "the fact that the bridge looks exactly the same as before," the that-clause ______.', 'options': ['tells us what the fact is', 'describes the visitors', 'is missing a subject', 'can be replaced by "which"'], 'answer': 0, 'note': '【同位語子句】that 後面是完整句，說明 fact 的內容。'},
]

CLOZE_PASSAGE = {
    'title': 'A Letter to Grandma',
    'html': ("Dear Grandma,<br><br>"
             "My new bike (1)<span class='blank'>____</span> today! (2)<span class='blank'>____</span> I known it was this light, I would have bought it last year.<br><br>"
             "Tomorrow, (3)<span class='blank'>____</span>, I will ride it to the lake near your house. It (4)<span class='blank'>____</span> me about an hour to get there, "
             "so please wait for me at lunchtime!<br><br>Love,<br>Ben"),
}

CLOZE_QUESTIONS = [
    {'type': '克漏字 (1)', 'text': '選出最適合填入空格 (1) 的字：', 'options': ['has been delivered', 'has delivered', 'have been delivered', 'is delivering'], 'answer': 0, 'note': '【完成式被動】腳踏車「被送到」了：has been delivered（第 1 週）。'},
    {'type': '克漏字 (2)', 'text': '選出最適合填入空格 (2) 的字：', 'options': ['Had', 'Have', 'Should', 'Were'], 'answer': 0, 'note': '【Had 倒裝】與過去相反：Had I known…, I would have bought…（第 2 週）。'},
    {'type': '克漏字 (3)', 'text': '選出最適合填入空格 (3) 的字：', 'options': ['weather permitting', 'weather permitted', 'the weather permits it', 'permitting weather'], 'answer': 0, 'note': '【慣用獨立分詞】weather permitting＝天氣許可的話（第 3 週）。'},
    {'type': '克漏字 (4)', 'text': '選出最適合填入空格 (4) 的字：', 'options': ['takes', 'spends', 'costs', 'pays'], 'answer': 0, 'note': '【It takes】It takes＋人＋時間＋to V（第 4 週）。'},
]
