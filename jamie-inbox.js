(() => {
  const threads = {
    alex: {name:'Alex Morgan', initial:'A', sub:['Friends since school','从学生时代就是朋友'], date:'Today', msgs:window.jamieAlexMessages},
    lena: {name:'Lena', initial:'L', sub:['College friend','大学好友'], date:'Today', msgs:[
      ['day','Three weeks ago · Monday','三周前 · 周一'],
      ['received','Did you get the slides from today? Mine stopped loading halfway through.','你拿到今天的课件了吗？我的加载到一半就卡住了。','5:06 PM'],
      ['sent','Yep! I’ll send them over. The last diagram is blurry though.','拿到了！我发你。不过最后那张图有点糊。','5:10 PM'],
      ['received','You’re a lifesaver. Coffee’s on me next time.','救命之恩。下次咖啡我请。','5:12 PM'],
      ['sent','I’m holding you to that ☕','这可是你说的 ☕','5:13 PM'],
      ['day','Two weeks ago · Thursday','两周前 · 周四'],
      ['sent','Are you going to the library study group tonight?','你今晚去图书馆学习小组吗？','12:41 PM'],
      ['received','Probably! I need to redo half my biology notes. You coming?','应该去！我得重整一半生物笔记。你来吗？','12:45 PM'],
      ['sent','After my seminar. Save me a seat near the plug?','研讨课结束就来。帮我留个靠插座的位置？','12:48 PM'],
      ['received','Only if you bring those biscuits again.','看你愿不愿意再带上次那种饼干了。','12:50 PM'],
      ['day','Eight days ago','八天前'],
      ['received','How did your presentation go? You sounded so stressed yesterday.','你汇报得怎么样？昨天听着特别紧张。','6:03 PM'],
      ['sent','Better than I thought. I lost my place once but nobody noticed, I think.','比想象中顺利。中途忘词了一次，应该没人发现吧。','6:09 PM'],
      ['received','See? Told you. Want to get noodles after class tomorrow?','看吧，我就说没问题。明天下课去吃面吗？','6:11 PM'],
      ['sent','I’m in. I owe you coffee anyway, right?','好啊。反正我还欠你一杯咖啡，对吧？','6:14 PM'],
      ['received','Other way round! We’ll call it even.','是我欠你的啦！那就扯平。','6:16 PM'],
      ['day','Six days ago · Sunday','六天前 · 周日'],
      ['received','Hey, did Alex make it back from the coast? He wasn’t at the study group.','嘿，Alex 从海边回来了吗？他没来学习小组。','3:18 PM'],
      ['sent','Not sure. He said he was going on Saturday. I’ll text him.','不确定。他说周六去。我给他发个消息。','3:22 PM'],
      ['day','Five days ago · Monday','五天前 · 周一'],
      ['sent','Still nothing from Alex. I called this morning too.','Alex 还是没回。我早上也打了电话。','10:06 AM'],
      ['received','He missed the seminar. Mr. Hayes asked if we’d seen him.','他没来研讨课。Hayes 老师问我们有没有见过他。','10:10 AM'],
      ['sent','I thought he wanted a bit of space. Things have been rough since Milo died.','我以为他想静一静。Milo 去世后他一直挺难受的。','10:14 AM'],
      ['day','Four days ago · Tuesday','四天前 · 周二'],
      ['received','His mum called. He hasn’t been home since Saturday. Have you heard anything?','他妈妈打电话来了。他周六之后就没回家。你有消息吗？','7:24 PM'],
      ['sent','No. I told her what he said about the coast. She’s spoken to the police now.','没有。我把他说要去海边的事告诉她了。她已经联系警方了。','7:29 PM'],
      ['received','Okay. I’ll send her the last time I saw him in class.','好。我把最后一次在课上见到他的时间发给她。','7:32 PM'],
      ['day','Three days ago · Wednesday','三天前 · 周三'],
      ['sent','I checked our chat again. He didn’t say who he was meeting. I wish I’d asked.','我又翻了我们的聊天。他没说要见谁。真希望当时问一句。','8:11 PM'],
      ['received','You couldn’t have known. Let’s stick to what we know when we talk to his mum.','你当时没法知道。跟他妈妈说的时候，我们就讲确定的事吧。','8:16 PM'],
      ['day','Yesterday','昨天'],
      ['received','The Greyhaven community site posted an update. I’ll send you the page. Heard anything from Alex?','格雷黑文社区网站发了新消息。我把页面发你。Alex 有回消息吗？','5:42 PM','greyhaven-startpage.html'],
      ['sent','Not that I know of. I’m going to look at his public posts tonight.','据我所知还没有。我今晚去看看他的公开动态。','5:48 PM'],
      ['day','Today · 9:12 AM','今天 · 9:12 AM'],
      ['received','I had a look at Alex’s plant posts. There’s someone called Wren in the comments. Do you know them?','我看了 Alex 的植物动态。评论里有个叫 Wren 的人，你认识吗？','9:12 AM'],
      ['sent','Wren? Doesn’t ring a bell. I don’t think he ever mentioned them to me.','Wren？没印象。他好像没跟我提过这个人。','9:16 AM'],
      ['received','Me neither. Take another look at his Verdant profile, especially the plant posts and comments. Maybe you’ll spot something I missed.','我也不认识。你再看看他的 Verdant 主页，尤其是植物动态和评论。说不定能发现我漏掉的东西。','9:20 AM','verdant-login-prototype.html?public=1'],
      ['sent','I’ll look now. Thanks for checking in, Lena.','我现在就去看。谢谢你一直帮忙，Lena。','9:23 AM']
    ]}
  };
  const list=document.getElementById('contacts'), thread=document.getElementById('thread');
  let soundOn=true, audioContext, lenaOpened=false;
  try { soundOn=localStorage.getItem('jamieMessageSound')!=='off' } catch {}
  const soundButton=document.getElementById('sound-toggle');
  function updateSoundButton(){
    soundButton.setAttribute('aria-pressed',String(soundOn));
    soundButton.querySelector('.en').textContent=soundOn?'Sound on':'Sound off';
    soundButton.querySelector('.zh').textContent=soundOn?'提示音开':'提示音关';
  }
  function chime(){
    if(!soundOn)return;
    try {
      const Audio=window.AudioContext||window.webkitAudioContext;
      if(!Audio)return;
      audioContext=audioContext||new Audio();
      if(audioContext.state==='suspended')audioContext.resume().catch(()=>{});
      const now=audioContext.currentTime;
      [660,880].forEach((freq,i)=>{
        const osc=audioContext.createOscillator(),gain=audioContext.createGain(),t=now+i*.075;
        osc.type='sine';osc.frequency.value=freq;gain.gain.setValueAtTime(0,t);
        gain.gain.linearRampToValueAtTime(.045,t+.012);gain.gain.exponentialRampToValueAtTime(.001,t+.14);
        osc.connect(gain);gain.connect(audioContext.destination);osc.start(t);osc.stop(t+.15);
      });
    } catch {}
  }
  soundButton.onclick=()=>{soundOn=!soundOn;try{localStorage.setItem('jamieMessageSound',soundOn?'on':'off')}catch{}updateSoundButton();if(soundOn)chime()};
  updateSoundButton();
  const dual=(en,zh)=>{const f=document.createDocumentFragment();for(const [cls,txt] of [['en',en],['zh',zh]]){const s=document.createElement('span');s.className=cls;s.textContent=txt;f.append(s)}return f};
  let selected='alex';
  const lenaMessages=threads.lena.msgs;
  let lenaVisible=lenaMessages.findIndex(m=>m[1]==='Hey, did Alex make it back from the coast? He wasn’t at the study group.')+1;
  function renderList(){
    const query=document.getElementById('filter').value.trim().toLowerCase();list.replaceChildren();let count=0;
    for(const [id,t] of Object.entries(threads)){
      if(!t.name.toLowerCase().includes(query))continue;count++;
      const b=document.createElement('button');b.type='button';b.className='contact'+(selected===id?' active':'');b.setAttribute('aria-pressed',String(selected===id));
      const av=document.createElement('span');av.className='avatar '+id;av.textContent=t.initial;
      const info=document.createElement('span');info.className='contact-text';const name=document.createElement('strong');name.textContent=t.name;
      const preview=document.createElement('small');const last=t.msgs[id==='lena'?lenaVisible-1:t.msgs.length-1];preview.append(dual(last[1],last[2]));info.append(name,preview);
      const time=document.createElement('time');time.textContent=t.date;b.append(av,info,time);b.onclick=()=>{selected=id;renderList();renderThread();if(id==='lena'&&!lenaOpened){lenaOpened=true;chime()}};list.append(b);
    }
    document.getElementById('empty').hidden=count>0;
  }
  function renderThread(){
    const t=threads[selected],av=document.getElementById('thread-avatar');av.className='avatar '+selected;av.textContent=t.initial;
    document.getElementById('thread-name').textContent=t.name;
    const sub=document.getElementById('thread-sub');sub.replaceChildren(dual(...t.sub));thread.replaceChildren();
    const visible=selected==='lena'?t.msgs.slice(0,lenaVisible):t.msgs;
    for(const [kind,en,zh,time,url] of visible){
      const el=document.createElement('div');el.className=kind==='day'?'day':'bubble '+kind;el.append(dual(en,zh));
      if(url){const link=document.createElement('a');link.href=url;link.className='message-link';
        link.append(url.startsWith('greyhaven')?dual('Greyhaven homepage ↗','格雷黑文首页 ↗'):dual('Alex’s public Verdant profile ↗','Alex 的 Verdant 公开主页 ↗'));el.append(link)}
      if(time){const stamp=document.createElement('small');stamp.textContent=time;el.append(stamp)}thread.append(el);
    }
    if(selected==='alex'){
      const next=document.createElement('button');next.type='button';next.className='next-message';
      next.append(dual('Lena has messages too · Open her chat →','Lena 也发来了消息 · 查看她的对话 →'));
      next.onclick=()=>{selected='lena';renderList();renderThread();thread.scrollTop=thread.scrollHeight;chime()};thread.append(next);
    }
    if(selected==='lena' && lenaVisible===t.msgs.length){
      const next=document.createElement('a');next.className='next-message';next.href='verdant-login-prototype.html?public=1';
      next.append(dual('Review Alex’s public posts →','查看 Alex 的公开动态 →'));thread.append(next);
    }
    if(selected==='lena' && lenaVisible<t.msgs.length){
      const next=document.createElement('button');next.type='button';next.className='next-message';
      next.append(dual('Click or press Space for the next message','点击或按空格显示下一条消息'));
      next.onclick=e=>{e.stopPropagation();advance()};thread.append(next);
    }
  }
  function advance(){
    if(selected!=='lena' || lenaVisible>=lenaMessages.length)return;
    do {lenaVisible++} while(lenaVisible<lenaMessages.length && lenaMessages[lenaVisible][0]==='day');
    renderList();renderThread();chime();
    const bubbles=thread.querySelectorAll('.bubble');bubbles[bubbles.length-1]?.scrollIntoView({block:'nearest',behavior:'smooth'});
  }
  thread.addEventListener('click',e=>{if(!e.target.closest('button,a'))advance()});
  document.addEventListener('keydown',e=>{
    if(e.code!=='Space' || e.repeat || selected!=='lena' || lenaVisible>=lenaMessages.length ||
       e.target.closest('input,textarea,button,a,[contenteditable]'))return;
    e.preventDefault();advance();
  });
  document.getElementById('filter').addEventListener('input',renderList);renderList();renderThread();
})();
