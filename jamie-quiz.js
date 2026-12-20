(() => {
  const questions = [
    {
      q:['Why was Alex feeling low at first?','Alex 最初为什么心情低落？'],
      choices:[['Milo died','Milo 去世了'],['He failed a class','他有一门课没及格'],['He lost his phone','他丢了手机']], correct:0,
      hint:['Read the early messages about the quiet house.','看看早期私信里关于安静的家的对话。']
    },
    {
      q:['Where did Alex say he was going on Saturday?','Alex 说自己周六要去哪里？'],
      choices:[['The old mill','旧磨坊'],['The coast','海边'],['The library','图书馆']], correct:1,
      hint:['Check the message just before he disappeared.','查看他失踪前的最后几条私信。']
    },
    {
      q:['Who is Wren?','谁是 Wren？'],
      choices:[['Daniel Reed','Daniel Reed'],['Lena','Lena'],['Rowan Ellis','Rowan Ellis']], correct:2,
      hint:['Compare the public profile with the 16 November parish bulletin.','对照公开主页和 11 月 16 日的教区简报。']
    },
    {
      q:['Which document names Wren’s real name?','哪份文件提到了 Wren 的真实姓名？'],
      choices:[['16 November parish bulletin','11 月 16 日教区简报'],['1968 petition minutes','1968 年请愿会议记录'],['1982 sermon notes','1982 年讲道笔记']], correct:0,
      hint:['Look for a contributor credit in the parish archive.','在教区档案里找撰稿人署名。']
    },
    {
      q:['What took place on 14 November?','11 月 14 日举行了什么活动？'],
      choices:[['Winter community tea','冬季社区茶会'],['Walled garden open afternoon','围墙花园开放日'],['Annual seed blessing','年度种子祝福礼']], correct:1,
      hint:['Check the date on the garden photograph and programme.','查看花园照片和节目单上的日期。']
    },
    {
      q:['What was the Alder field notebook’s location?','Alder 田野笔记记录的地点在哪里？'],
      choices:[['The old mill','旧磨坊'],['The college library','学院图书馆'],['St. Alder’s walled garden','St. Alder 围墙花园']], correct:2,
      hint:['Read the cover description in the institute’s field archive.','阅读研究所田野档案对笔记封面的描述。']
    },
    {
      q:['What was Rowan’s role at the garden open afternoon?','Rowan 在花园开放日下午负责什么？'],
      choices:[['Welcoming visitors','接待来访者'],['Leading the walk','带指导览'],['Playing the organ','演奏管风琴']], correct:0,
      hint:['The programme names separate roles for the walk and the welcome team.','节目单分别列出了导览和接待组的职责。']
    },
    {
      q:['What can the records tell us about Alex’s destination?','这些档案能说明 Alex 的去向吗？'],
      choices:[['They prove he attended the service','能证明他参加了礼拜'],['St. Alder’s is a possible lead','St. Alder 是一个可能的去向'],['They prove he stayed at the coast','能证明他一直在海边']], correct:1,
      hint:['A programme lists volunteers and events. Does it list Alex as an attendee?','节目单列出了活动和志愿者。上面有 Alex 到场的记录吗？']
    }
  ];
  const root=document.getElementById('questions'),form=document.getElementById('notes'),result=document.getElementById('result');
  const bilingual=(en,zh)=>{
    const f=document.createDocumentFragment();
    for(const [cls,txt] of [['en',en],['zh',zh]]){const span=document.createElement('span');span.className=cls;span.textContent=txt;f.append(span);}
    return f;
  };
  const selects=[],feedback=[],fields=[];
  const gate=3,locked=6;
  function makeQuestion(i){
    const q=questions[i];
    const field=document.createElement('fieldset'),legend=document.createElement('legend');
    legend.append(bilingual((i+1)+'. '+q.q[0],(i+1)+'. '+q.q[1]));field.append(legend);
    const select=document.createElement('select');select.id='answer-'+i;
    select.setAttribute('aria-label',q.q[0]+' / '+q.q[1]);
    select.add(new Option('—',''));
    q.choices.forEach((c,j)=>{const opt=new Option(c[0],String(j));opt.dataset.en=c[0];opt.dataset.zh=c[1];select.add(opt);});
    const note=document.createElement('p');note.className='feedback';note.setAttribute('aria-live','polite');
    select.addEventListener('change',()=>{
      note.replaceChildren();note.className='feedback';result.hidden=true;
      if(i===gate)updateUnlock();
      saveAnswers();
    });
    field.append(select,note);fields[i]=field;selects[i]=select;feedback[i]=note;
    return field;
  }
  questions.forEach((q,i)=>{if(i!==locked)root.append(makeQuestion(i));});
  function updateUnlock(){
    const unlocked=selects[gate].value!=='' && Number(selects[gate].value)===questions[gate].correct;
    if(unlocked && !fields[locked]){
      const field=makeQuestion(locked);
      root.insertBefore(field,fields[locked+1]);
      translateOptions();
      feedback[gate].append(bilingual('Follow-up question unlocked.','后续问题已解锁。'));
    }else if(!unlocked && fields[locked]){
      fields[locked].remove();
      delete fields[locked];delete selects[locked];delete feedback[locked];
    }
  }
  function translateOptions(){
    const zh=document.body.classList.contains('bilingual');
    selects.forEach(s=>Array.from(s.options).forEach(o=>{if(o.dataset.en)o.textContent=zh?o.dataset.zh:o.dataset.en;}));
  }
  new MutationObserver(translateOptions).observe(document.body,{attributes:true,attributeFilter:['class']});
  translateOptions();
  const answerKey='greyhaven.quizAnswers.v1';
  function saveAnswers(){try{localStorage.setItem(answerKey,JSON.stringify(questions.map((q,i)=>selects[i]?.value||'')))}catch{}}
  try{
    const saved=JSON.parse(localStorage.getItem(answerKey)||'[]');
    if(Array.isArray(saved)){
      saved.forEach((v,i)=>{if(i!==locked&&selects[i]&&['','0','1','2'].includes(v))selects[i].value=v});
      updateUnlock();if(selects[locked]&&['','0','1','2'].includes(saved[locked]))selects[locked].value=saved[locked];
    }
  }catch{}
  window.addEventListener('pageshow',updateUnlock);
  form.addEventListener('submit',e=>{
    e.preventDefault();let correct=0,answered=0;
    updateUnlock();
    questions.forEach((q,i)=>{
      if(!selects[i])return;
      const val=selects[i].value,note=feedback[i];note.replaceChildren();note.className='feedback';
      if(val===''){note.append(bilingual('Choose an answer first.','请先选择答案。'));return;}
      answered++;
      if(Number(val)===q.correct){correct++;note.classList.add('correct');note.append(bilingual(i===2?'The records support this identification.':'Matches the records.',i===2?'现有记录支持这一判断。':'与记录相符。'));}
      else{note.classList.add('incorrect');note.append(bilingual('Check again. '+q.hint[0],'再核对一下。'+q.hint[1]));}
    });
    result.replaceChildren(bilingual(correct+' / '+questions.length+' correct · '+answered+' answered', '答对 '+correct+' / '+questions.length+' 题 · 已作答 '+answered+' 题'));
    if(correct===questions.length){
      const link=document.createElement('a');link.href='final-investigation.html';
      link.append(bilingual('Begin the field investigation →','开始现场调查 →'));
      result.append(document.createElement('br'),bilingual('The clues point to St. Alder’s. Alex’s presence there remains unconfirmed.','线索指向 St. Alder，但仍无法确认 Alex 当天到场。'),document.createElement('br'),link);
    }
    result.hidden=false;result.scrollIntoView({block:'nearest',behavior:'smooth'});
  });
  form.addEventListener('reset',()=>{
    if(fields[locked]){
      fields[locked].remove();
      delete fields[locked];delete selects[locked];delete feedback[locked];
    }
    try{localStorage.removeItem(answerKey)}catch{}
    feedback.forEach(n=>{n.replaceChildren();n.className='feedback';});result.hidden=true;result.replaceChildren();
  });
})();
