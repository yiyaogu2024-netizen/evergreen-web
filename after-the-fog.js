(() => {
  const el=id=>document.getElementById(id);
  const lena=[
    ['in','Jamie, are you awake?','Jamie，你醒了吗？','8:06'],
    ['in','He’s back. Alex’s mum just called. He came home this morning.','他回来了。Alex 的妈妈刚打来电话。他今天早上回家了。','8:07'],
    ['sent','Is he okay?','他还好吗？','8:08'],
    ['in','She says he’s alright. The family has let the police know. He said something about getting lost in the fog by the coast.','她说他没事。家里已经通知警方了。他说好像是在海边起雾时迷了路。','8:10'],
    ['in','He’s sent you a message. Check your chat with him.','他给你发消息了。看看你们的私信吧。','8:11']
  ];
  const alex=[
    ['in','Hey. It’s me. I’m home.','嘿。是我。我回家了。','8:12'],
    ['sent','Alex, where were you? We were looking for you for over a week.','Alex，你到底去哪儿了？我们找了你一周多。','8:14'],
    ['in','I went to the coast on Saturday. The fog came in and I lost the path. I followed a lane until I reached St. Alder’s. They let me rest there.','周六我去了海边。后来起雾了，我找不到路，就沿着一条小路走，最后到了 St. Alder。他们让我进去休息。','8:16'],
    ['sent','You stayed at the church all that time?','你在教堂待了那么久？','8:18'],
    ['in','Yes. I needed some quiet. My phone ran out of charge, and after a while I didn’t know how to explain being gone. I’m sorry I worried you.','嗯。我当时想安静一会儿。手机后来没电了，过了几天，我反而不知道该怎么解释自己为什么不见了。让你担心了，对不起。','8:21'],
    ['sent','I found a note in the old side chapel. Was it yours?','我在旧侧礼拜堂找到一张纸条。是你留的吗？','8:23'],
    ['in','Yes. I left it in the service sheet. I wasn’t sure anyone would find it.','是。我把它夹在礼拜节目单里了。我也不知道会不会有人发现。','8:25'],
    ['sent','Did the people there help you?','那边的人帮到你了吗？','8:27'],
    ['in','They listened. Rowan told me that grief could be a way to start noticing life again. We talked about the garden and the things that stay with us after something dies.','他们愿意听我说。Rowan 说，悲伤也可以让人重新留意生命。我们聊了花园，也聊了失去之后还会留下什么。','8:30'],
    ['in','I still miss Milo. But I keep thinking about something they said about borrowing life from the land. I’m trying to put it into words.','我还是很想 Milo。可我一直在想他们说的那句话，生命是从土地借来的。我还在试着把这种感觉说清楚。','8:32'],
    ['sent','Are you safe now?','你现在真的安全吗？','8:34'],
    ['in','I’m home, really. And your cutting has roots now. I’ll save it for you.','真的，我在家。还有，要给你的那株插苗已经生根了。我给你留着。','8:36']
  ];
  let phase=0,index=0,waiting=false,active='lena',soundOn=true,audioContext;
  const history={lena:[],alex:[]},unread={lena:0,alex:0};
  try{soundOn=localStorage.getItem('jamieMessageSound')!=='off'}catch{}
  const t=(en,zh)=>{const f=document.createDocumentFragment();[['en',en],['zh',zh]].forEach(([c,v])=>{const s=document.createElement('span');s.className=c;s.textContent=v;f.append(s)});return f};
  function chime(){
    if(!soundOn)return;
    try{
      const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return;
      audioContext=audioContext||new Audio();if(audioContext.state==='suspended')audioContext.resume().catch(()=>{});
      const now=audioContext.currentTime;
      [660,880].forEach((freq,i)=>{const osc=audioContext.createOscillator(),gain=audioContext.createGain(),at=now+i*.075;osc.type='sine';osc.frequency.value=freq;gain.gain.setValueAtTime(0,at);gain.gain.linearRampToValueAtTime(.045,at+.012);gain.gain.exponentialRampToValueAtTime(.001,at+.14);osc.connect(gain);gain.connect(audioContext.destination);osc.start(at);osc.stop(at+.15)});
    }catch{}
  }
  function soundButton(){const b=el('sound-toggle');b.setAttribute('aria-pressed',String(soundOn));b.querySelector('.en').textContent=soundOn?'Sound on':'Sound off';b.querySelector('.zh').textContent=soundOn?'提示音开':'提示音关'}
  el('sound-toggle').onclick=()=>{soundOn=!soundOn;try{localStorage.setItem('jamieMessageSound',soundOn?'on':'off')}catch{}soundButton();if(soundOn)chime()};soundButton();
  function pulseContact(id){const c=el(`contact-${id}`);c.classList.remove('message-arrived');void c.offsetWidth;c.classList.add('message-arrived');setTimeout(()=>c.classList.remove('message-arrived'),1700)}
  function setPreview(id,m){const p=el(`preview-${id}`);p.replaceChildren(t(m[1],m[2]));}
  function renderThread(){
    const rows=history[active],thread=el('messages');thread.replaceChildren();
    for(const m of rows){const b=document.createElement('div');b.className='bubble '+(m[0]==='sent'?'sent':'received');b.append(t(m[1],m[2]));const time=document.createElement('time');time.textContent=m[3];b.append(time);thread.append(b)}
    el('contact').textContent=active==='lena'?'Lena':'Alex Morgan';el('avatar').textContent=active==='lena'?'L':'A';el('avatar').className='avatar '+active;
    const card=el(`contact-${active}`);document.querySelectorAll('.contact').forEach(c=>{c.classList.toggle('active',c===card);c.setAttribute('aria-pressed',String(c===card))});
    el('day').replaceChildren(t(active==='lena'?'Three days later · Morning':'Today · 8:12 AM',active==='lena'?'三天后 · 早晨':'今天 · 上午 8:12'));
    thread.lastElementChild?.scrollIntoView({block:'nearest'});
  }
  function openContact(id){active=id;unread[id]=0;el(`badge-${id}`).hidden=true;el(`contact-${id}`).classList.remove('has-unread');renderThread()}
  document.querySelectorAll('.contact').forEach(c=>c.onclick=()=>openContact(c.dataset.contact));
  function append(m,id){
    history[id].push(m);setPreview(id,m);
    if(m[0]==='in'){
      chime();
      if(active!==id){unread[id]++;const badge=el(`badge-${id}`);badge.textContent=String(unread[id]);badge.hidden=false;el(`contact-${id}`).classList.add('has-unread')}
      pulseContact(id);
    }
    if(active===id)renderThread();
  }
  function choice(en,zh,fn){const b=document.createElement('button');b.type='button';b.append(t(en,zh));b.onclick=fn;el('choices').append(b)}
  function next(){
    if(waiting||el('story').hidden)return;
    if(phase===0){
      if(index<lena.length){append(lena[index++],'lena');return}
      phase=1;index=1;waiting=true;el('next').hidden=true;
      append(alex[0],'alex');el('choices').replaceChildren();choice('Open Alex’s chat','打开 Alex 的对话',()=>{openContact('alex');el('choices').replaceChildren();waiting=false;el('next').hidden=false});return;
    }
    if(phase===1){
      if(index<alex.length){append(alex[index++],'alex');return}
      phase=2;waiting=true;el('next').hidden=true;el('choices').replaceChildren();
      choice('Ask about St. Alder','问问 St. Alder 的事',()=>selectReply(true));choice('Offer to meet for coffee','约他喝咖啡',()=>selectReply(false));return;
    }
    if(phase===2){phase=3;append(['in','When I’m ready, I’ll tell you more.','等我准备好了，会再多告诉你的。','8:40'],'alex');return}
    if(phase===3){phase=4;append(['in','And yes, coffee sounds good.','对了，咖啡好啊。','8:41'],'alex');el('next').replaceChildren(t('Open Alex’s new post','查看 Alex 的新动态'),' →');return}
    let lang='en';try{lang=localStorage.getItem('greyhaven.uiLanguage')||'en'}catch{};
    if(document.body.classList.contains('bilingual'))lang='zh';
    const nextUrl=new URL('verdant-login-prototype.html',location.href);nextUrl.searchParams.set('public','1');nextUrl.searchParams.set('reveal','after-fog');nextUrl.searchParams.set('uiLang',lang);const notes=new URLSearchParams(location.search).get('caseNotes');if(notes)nextUrl.searchParams.set('caseNotes',notes);window.open(nextUrl.href,'_blank','noopener');el('next').hidden=true;
  }
  function selectReply(ask){el('choices').replaceChildren();waiting=false;phase=2;el('next').hidden=false;append(ask?['sent','What did you see at the church, Alex?','你在教堂里到底看到了什么，Alex？','8:38']:['sent','When you’ve rested, let’s get coffee.','等你休息好了，我们一起喝杯咖啡吧。','8:38'],'alex')}
  function start(){phase=0;index=0;waiting=false;active='lena';history.lena=[];history.alex=[];unread.lena=unread.alex=0;el('badge-lena').hidden=el('badge-alex').hidden=true;document.querySelectorAll('.contact').forEach(c=>c.classList.remove('has-unread'));el('cover').hidden=true;el('epilogue').hidden=true;el('story').hidden=false;el('choices').replaceChildren();el('next').hidden=false;el('next').replaceChildren(t('Next message','下一条消息'),' →');renderThread();window.scrollTo(0,0);next()}
  el('start').onclick=start;el('next').onclick=next;
  el('replay').onclick=()=>{el('epilogue').hidden=true;el('cover').hidden=false;window.scrollTo(0,0)};
  if(new URLSearchParams(location.search).get('stage')==='ending'){el('cover').hidden=true;el('story').hidden=true;el('epilogue').hidden=false;window.scrollTo(0,0)}
  document.addEventListener('keydown',e=>{if(e.code==='Space'&&!e.repeat&&!el('story').hidden&&!waiting&&!e.target.closest('button,a,input,select,textarea')){e.preventDefault();next()}});
})();
