(() => {
  'use strict';
  const page=decodeURIComponent(location.pathname.split('/').pop()||'');
  const key='greyhaven.caseClues.v1', param='caseNotes';
  const clues=[
    ['k01','Saturday plans','周六的去向'],
    ['k02','A name in the plant discussion','植物动态中的网名'],
    ['k03','The research title','研究题名'],
    ['k04','The field notebook’s location','田野笔记地点'],
    ['k05','The garden programme','花园活动记录'],
    ['k06','The parish bulletin’s credit','教区简报署名']
  ];
  const valid=new Set(clues.map(c=>c[0]));
  const empty=()=>({stamp:0,ids:[]});
  function decode(value){
    if(!value)return empty();
    const [stamp,list]=value.split('~');
    return {stamp:Number(stamp)||0,ids:[...new Set((list||'').split('.').filter(id=>valid.has(id)))]};
  }
  function encode(s){return s.stamp+'~'+s.ids.join('.')}
  function stored(){try{return decode(localStorage.getItem(key))}catch{return empty()}}
  const fromUrl=decode(new URL(location.href).searchParams.get(param));
  let state=stored();if(fromUrl.stamp>state.stamp)state=fromUrl;
  function persist(){try{localStorage.setItem(key,encode(state))}catch{}}
  persist();
  function words(en,zh){
    const f=document.createDocumentFragment();
    for(const [cls,text] of [['case-en',en],['case-zh',zh]]){
      const s=document.createElement('span');s.className=cls;s.textContent=text;f.append(s);
    }
    return f;
  }
  function element(tag,cls,en,zh){
    const el=document.createElement(tag);if(cls)el.className=cls;
    if(en!==undefined)el.append(words(en,zh));return el;
  }
  function localLink(a){
    const raw=a.getAttribute('href');
    if(!raw||raw.startsWith('#'))return;
    let u;try{u=new URL(raw,location.href)}catch{return}
    const folder=new URL('.',location.href);
    if(u.protocol!==location.protocol||u.host!==location.host||
       !u.pathname.startsWith(folder.pathname)||!/\.html?$/i.test(u.pathname))return;
    if(state.stamp)u.searchParams.set(param,encode(state));
    else u.searchParams.delete(param);
    if(a.href!==u.href)a.href=u.href;
  }
  function links(){
    document.querySelectorAll('a[href]').forEach(localLink);
    for(const form of document.querySelectorAll('form.search')){
      let action;try{action=new URL(form.getAttribute('action')||location.href,location.href)}catch{continue}
      const folder=new URL('.',location.href);
      if(action.protocol!==location.protocol||action.host!==location.host||
         !action.pathname.startsWith(folder.pathname)||!/\.html?$/i.test(action.pathname))continue;
      let input=form.querySelector('input[data-case-state]');
      if(!state.stamp){if(input)input.remove();continue}
      if(!input){
        input=document.createElement('input');input.type='hidden';input.name=param;
        input.dataset.caseState='';form.append(input);
      }
      input.value=encode(state);
    }
  }
  function setState(ids){
    state={stamp:Math.max(Date.now(),state.stamp+1),ids:[...ids]};
    persist();links();paintRecords();paintProgress();
    try{
      const u=new URL(location.href);u.searchParams.set(param,encode(state));
      history.replaceState(history.state,'',u.href);
    }catch{}
  }
  function toggle(id){
    const ids=new Set(state.ids);if(ids.has(id))ids.delete(id);else ids.add(id);
    setState(ids);
  }
  const rules={
    'evergreen-home.html':[['k01','.bubble','我周六要去海边']],
    'verdant-inbox.html':[['k01','.bubble','我周六要去海边']],
    'verdant-messages.html':[['k01','.bubble','我周六要去海边']],
    'verdant-login-prototype.html':[['k02','.public-reply','真高兴它们生根了']],
    'verdant-wren.html':[['k02','#garden-note','根系总能找到彼此'],['k05','#welcome-table','花园开放日下午节目单']],
    'growup.html':[['k03','.archive-post','脉络连续性与衰老']],
    'growup-board-plants.html':[['k03','.post','脉络连续性与衰老']],
    'greyhaven-research.html':[['k04','section.archive','笔记封面将观察地点标注']],
    'st-alder-documents.html':[['k05','#programme','Rowan Ellis'],['k06','#volunteer-bulletin','网名 Wren']],
    'st-alder-event-garden-day.html':[['k05','figure','Rowan Ellis']],
    'st-alder-people.html':[['k05','.parish-card','Rowan Ellis']]
  };
  function paintRecord(box){
    const id=box.dataset.caseRecord,done=state.ids.includes(id);
    box.replaceChildren();
    box.append(element('span','case-badge',done?'◆ Investigation clue · Recorded':'◆ Investigation clue',done?'◆ 调查线索 · 已记录':'◆ 调查线索'));
    const b=element('button','',done?'Remove note':'Save this passage',done?'撤销记录':'记入笔记');
    b.type='button';b.setAttribute('aria-pressed',String(done));b.onclick=()=>toggle(id);box.append(b);
    if(done){
      const a=element('a','','View notes →','查看笔记 →');a.href='jamie-notes.html';localLink(a);box.append(a);
    }
  }
  function paintRecords(){document.querySelectorAll('[data-case-record]').forEach(paintRecord)}
  function bind(){
    for(const [id,selector,needle] of rules[page]||[]){
      document.querySelectorAll(selector).forEach(el=>{
        if(el.dataset.caseBound||!el.textContent.includes(needle))return;
        el.dataset.caseBound=id;
        const post=el.closest('.feed .post');if(post)post.classList.add('clue-post');
        const box=element('div','case-record');box.dataset.caseRecord=id;paintRecord(box);
        if(/^H[1-6]$/.test(el.tagName))el.after(box);else el.append(box);
      });
    }
    readingLabel();links();
  }
  const backgrounds=new Set([
    'greyhaven-culture.html','greyhaven-report-fog.html',
    'greyhaven-research-methods.html',
    'st-alder-about.html','st-alder-history.html','st-alder-garden.html',
    'st-alder-event-memorial.html','st-alder-event-seed-blessing.html'
  ]);
  const extensions=new Set([
    'greyhaven-community.html','greyhaven-environment.html','greyhaven-opinion.html',
    'greyhaven-report-fire.html','greyhaven-report-river.html','greyhaven-report-plants.html',
    'growup-board-lounge.html','growup-board-topics.html','growup-board-weird.html',
    'growup-board-creative.html','st-alder-worship.html','st-alder-event-candlelight.html','st-alder-event-tea.html'
  ]);
  function readingLabel(){
    if(!backgrounds.has(page)&&!extensions.has(page))return;
    if(document.querySelector('.case-reading-label'))return;
    const main=document.querySelector('main');if(!main)return;
    const ext=extensions.has(page);
    const label=element('div','case-reading-label'+(ext?' extension':''),ext?'▤ Further reading · Optional':'◇ Background reading',ext?'▤ 延伸阅读 · 可自由浏览':'◇ 背景资料');
    const heading=main.querySelector('h1');
    if(heading)heading.after(label);else main.prepend(label);
  }
  function paintProgress(){
    const panel=document.getElementById('case-progress');if(!panel)return;
    panel.replaceChildren();
    panel.append(element('h2','','Investigation record','调查记录'));
    panel.append(element('p','',`Recorded ${state.ids.length} of ${clues.length} passages`,`已记录 ${state.ids.length} / ${clues.length} 处线索`));
    const meter=element('div','case-meter'),bar=element('span','');
    bar.style.width=(state.ids.length/clues.length*100)+'%';meter.append(bar);panel.append(meter);
    const ul=element('ul','');
    for(const [id,en,zh] of clues){
      const done=state.ids.includes(id),li=element('li',done?'done':'pending');
      li.append(words(done?'✓ Recorded · '+en:'○ Undiscovered clue',done?'✓ 已记录 · '+zh:'○ 尚未发现的线索'));ul.append(li);
    }
    panel.append(ul,element('p','','Use “Save this passage” to keep a reference. Recording is optional for answering and continuing.','在网页点击“记入笔记”即可添加。记录方便回看，不影响作答或继续调查。'));
    const reset=element('button','','Clear recorded passages','清除线索记录');reset.type='button';
    reset.onclick=()=>{const zh=document.body.classList.contains('bilingual');if(confirm(zh?'清除已记录的线索？':'Clear recorded passages?'))setState([])};panel.append(reset);
  }
  const hints=[
    {name:['Messages','私信'],steps:[
      ['Separate what Alex said from what friends later guessed.','区分 Alex 自己说过的话与朋友后来的猜测。'],
      ['Open Jamie’s inbox and read the exchange just before the weekend.','打开 Jamie 的收件箱，阅读周末前的对话。','evergreen-home.html'],
      ['Compare Alex’s Saturday plan with Lena’s first message after he stopped replying.','对照 Alex 的周六计划与他不再回复后 Lena 的第一条消息。','evergreen-home.html']]},
    {name:['The public comment','公开评论'],steps:[
      ['Look for a name that appears beside a plant photo.','留意植物照片旁出现的名字。'],
      ['Open Alex’s Verdant profile and read the comments on the cuttings post.','打开 Alex 的 Verdant 主页，阅读插苗动态下的评论。','verdant-login-prototype.html?public=1'],
      ['Follow the commenter’s profile and compare its garden details with public parish records.','查看评论者主页，将其中的花园细节与教区公开记录对照。','verdant-wren.html']]},
    {name:['Forum and research','论坛与研究'],steps:[
      ['A distinctive phrase can lead to a source document.','一个特别的词组可以帮助你找到原始资料。'],
      ['Look in the GrowUp plant discussion or Alex’s member archive.','查看 GrowUp 植物讨论或 Alex 的会员档案。','growup.html'],
      ['Search the full research title, then follow the Alder field notebook reference.','用完整研究题名搜索，再查看 Alder 田野笔记的引文。','greyhaven-research.html#alder-notebook']]},
    {name:['Parish records','教区记录'],steps:[
      ['A programme can identify a role. A signed note can explain a name.','节目单可以说明职责，署名短文可以解释名字。'],
      ['Browse St. Alder’s document reader and compare the November entries.','打开 St. Alder 的档案阅览，对照十一月的条目。','st-alder-documents.html'],
      ['Compare the 14 November programme and photo 18 with the 16 November bulletin’s contributor credit. Ask what each actually establishes.','对照 11 月 14 日节目单、照片 18 与 11 月 16 日简报的撰稿署名，分别判断它们能说明什么。','st-alder-documents.html#volunteer-bulletin']]},
    {name:['Account access','账号入口'],steps:[
      ['The public display name and the account ID can differ. The birthday post gives a date and age.','公开昵称与账号 ID 可能不同。生日动态给出了日期和年龄。'],
      ['Find Alex Morgan in Gloogle and inspect the Verdant profile’s account ID.','在 Gloogle 搜索 Alex Morgan，查看 Verdant 主页的账号 ID。','gloogle.html?q=Alex+Morgan'],
      ['Use the dated 21st-birthday post to calculate the birth year. The fictional login uses YYYYMMDD.','根据标注日期的 21 岁生日动态推算出生年份。游戏中的登录密码格式为 YYYYMMDD。','verdant-login-prototype.html?public=1']]}
  ];
  function buildHints(){
    const placeholder=document.getElementById('case-hints-placeholder');if(!placeholder)return;
    const panel=element('section','case-hints');
    panel.append(element('h2','','Investigation hints','调查提示'));
    panel.append(element('p','','Open a topic to see its first hint. Get more hints as needed.','展开主题即可查看第一条提示，需要时可获取更多提示。'));
    const hintKey='greyhaven.hints.v1';
    let savedHints={};try{savedHints=JSON.parse(localStorage.getItem(hintKey)||'{}')||{}}catch{}
    function saveHint(index,count,open){try{savedHints[index]={count,open};localStorage.setItem(hintKey,JSON.stringify(savedHints))}catch{}}
    for(const [topicIndex,topic] of hints.entries()){
      const detail=element('details',''),summary=element('summary','',...topic.name);
      detail.append(summary);
      const levels=element('div','');detail.append(levels);
      let next=0;
      const more=element('button','','Get more hints','获取更多提示');more.type='button';
      function reveal(){
        const [en,zh,url]=topic.steps[next++];
        const box=element('div','hint-level');
        box.append(element('p','',en,zh));
        if(url){const a=element('a','','Open source →','打开资料 →');a.href=url;localLink(a);box.append(a)}
        levels.append(box);
        if(next===topic.steps.length)more.hidden=true;
      }
      more.onclick=()=>{reveal();saveHint(topicIndex,next,detail.open)};
      detail.append(more);reveal();
      const stored=savedHints[topicIndex]||{};
      while(next<Math.min(topic.steps.length,Number(stored.count)||1))reveal();
      detail.open=!!stored.open;
      detail.addEventListener('toggle',()=>saveHint(topicIndex,next,detail.open));
      panel.append(detail);
    }
    placeholder.replaceWith(panel);
  }
  if(page==='jamie-notes.html'){
    const form=document.getElementById('notes');
    if(form){const panel=element('section','case-progress');panel.id='case-progress';form.before(panel);paintProgress()}
    buildHints();
  }
  let queued=false;
  function schedule(){if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;bind()})}
  bind();
  new MutationObserver(schedule).observe(document.body,{childList:true,subtree:true});
  for(const type of ['click','auxclick','contextmenu']){
    document.addEventListener(type,e=>{const a=e.target.closest&&e.target.closest('a[href]');if(a)localLink(a)},true);
  }
  function sync(){
    const s=stored();if(s.stamp>state.stamp){state=s;paintRecords();paintProgress();links()}
  }
  window.addEventListener('storage',sync);window.addEventListener('pageshow',sync);
})();
