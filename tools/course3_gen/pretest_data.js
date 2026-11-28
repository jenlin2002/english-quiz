const GRAMMAR_QUESTIONS = [
  { type:"時態", text:"She <span class='blank'>______</span> English for six years, and she still loves it.", options:["has been studying","studies","studied","is studied"], answer:0, note:"【第二期 W2】從過去持續到現在、還在進行，用現在完成進行式。" },
  { type:"時態", text:"By the time the police arrived, the thief <span class='blank'>______</span>.", options:["had escaped","has escaped","escapes","would escape"], answer:0, note:"【第二期 W2】by the time + 過去式，更早發生的事用過去完成式。" },
  { type:"被動", text:"The new stadium <span class='blank'>______</span> right now, so the road is closed.", options:["is being built","is building","has built","builds"], answer:0, note:"【第二期 W4】正在被建造：進行式被動 is being + p.p.。" },
  { type:"使役", text:"I had my car <span class='blank'>______</span> yesterday.", options:["washed","wash","washing","to wash"], answer:0, note:"【第二期 W4】have + 物 + p.p.：請人把車洗好。" },
  { type:"助動詞", text:"You look exhausted. You <span class='blank'>______</span> up late last night.", options:["must have stayed","must stay","should stay","can't stay"], answer:0, note:"【第二期 W6】對過去很有把握的推測：must have + p.p.。" },
  { type:"假設語氣", text:"If I <span class='blank'>______</span> about the party, I would have gone.", options:["had known","knew","know","have known"], answer:0, note:"【第二期 W7】與過去事實相反：If + had p.p., would have p.p.。" },
  { type:"假設語氣", text:"I wish I <span class='blank'>______</span> more time to practice now.", options:["had","have","will have","had had"], answer:0, note:"【第二期 W8】wish 表示和現在事實相反，用過去式 had。" },
  { type:"動名詞／不定詞", text:"He stopped <span class='blank'>______</span> because he wanted to stay healthy.", options:["smoking","to smoke","smoke","smoked"], answer:0, note:"【第二期 W9】stop V-ing＝停止做某事；stop to V 是停下來去做另一件事。" },
  { type:"關係詞", text:"This is the café <span class='blank'>______</span> we first met.", options:["where","which","who","what"], answer:0, note:"【第二期 W11】先行詞是地點，後面句子完整，用 where。" },
  { type:"關係詞", text:"My cousin, <span class='blank'>______</span> lives in Canada, is visiting us.", options:["who","that","which","whom"], answer:0, note:"【第二期 W11】非限定用法（有逗號）指人用 who，不能用 that。" },
  { type:"間接問句", text:"Could you tell me <span class='blank'>______</span>?", options:["where the museum is","where is the museum","where does the museum","the museum is where"], answer:0, note:"【第二期 W13】間接問句用直述語序：疑問詞 + 主詞 + 動詞。" },
  { type:"分詞構句", text:"<span class='blank'>______</span> in a hurry, the letter had many mistakes.", options:["Written","Writing","Wrote","To write"], answer:0, note:"【第二期 W14】信是「被寫」，被動分詞構句用 Written。" },
  { type:"比較", text:"The more you practice, <span class='blank'>______</span> you will become.", options:["the more confident","more confident","the most confident","most confident"], answer:0, note:"【第二期 W16】the + 比較級…, the + 比較級：越…就越…。" },
  { type:"倒裝", text:"Not until midnight <span class='blank'>______</span> home.", options:["did he come","he came","he did come","came he"], answer:0, note:"【第二期 W17】Not until 放句首，主要子句倒裝：did he come。" },
  { type:"一致", text:"Neither the students nor the teacher <span class='blank'>______</span> happy with the result.", options:["was","were","are","have been"], answer:0, note:"【第二期 W18】neither A nor B，動詞配靠近的 B（the teacher，單數）。" }
];

const READING_PASSAGE = { title:"", html:"" };
const READING_QUESTIONS = [];
const CLOZE_PASSAGE = { title:"", html:"" };
const CLOZE_QUESTIONS = [];
const LISTENING_QUESTIONS = [];
const VOCAB_QUESTIONS = [];
const SPEAKING_QUESTIONS = [];
