(() => {
  const scenes = [
    {id:'outside',name:['Churchyard','教堂外庭'],image:'st-alder-exterior-evening.png',alt:['St. Alder’s stone church at blue hour','暮色中的 St. Alder 石砌教堂'],items:[
      ['door',38,64,['Arched entrance','拱形入口'],['The entrance is open for visitors. A notice inside lists the parish office hours and the last garden open afternoon.','入口向来访者开放。里面的公告列有教区办公室时间和最近一次花园开放日。']],
      ['wall',79,75,['Garden wall','花园石墙'],['The old wall runs toward the south gate. The garden programme describes a welcome table just inside it.','老石墙一直延伸到南门。花园节目单提到，门内设有接待桌。']],
      ['tower',28,27,['Bell tower','钟楼'],['The stone tower rises above the older chapel. Parish history dates the present church building to 1846.','石砌钟楼高于旧礼拜堂。教区历史记载，现存教堂建于 1846 年。']]
    ]},
    {id:'hall',name:['Church hall','教堂大厅'],image:'st-alder-hall-evening.png',alt:['Stone church interior with wooden pews','有木质长椅的教堂内部'],items:[
      ['notice',77,37,['Parish notice','教区公告'],['A printed notice thanks the volunteers who welcomed visitors on 14 November. The south gate was the meeting point for the garden walk.','印刷公告感谢 11 月 14 日接待来访者的志愿者。花园导览在南门集合。']],
      ['window',20,29,['Stained glass','彩色玻璃窗'],['Light from the tall window falls across the pews. The parish still holds its regular services in this hall.','高窗的光落在长椅上。教区仍在这座大厅举行固定礼拜。']],
      ['pews',34,85,['Wooden pews','木质长椅'],['A folded service sheet rests on a pew. Its readings mention the parish’s care for the valley and the people who live here.','长椅上放着折叠的礼拜节目单。朗读内容提到教区对河谷及当地居民的关怀。']]
    ]},
    {id:'garden',name:['Walled garden','围墙花园'],image:'st-alder-garden-evening.png',alt:['Autumn garden beside the old stone wall','老石墙旁的秋季花园'],items:[
      ['ledger',64,54,['Welcome register','接待登记'],['At the bench, a copy of the 14 November programme names Daniel Reed as walk leader and Rowan Ellis on the welcome team. It does not list all visitors.','长椅旁有一份 11 月 14 日节目单，列出 Daniel Reed 带指导览，Rowan Ellis 负责接待。节目单没有列出所有来访者。']],
      ['gate',34,50,['South gate','南门'],['The gate matches the one in parish photo 18. In the photograph Rowan Ellis stands on the right holding the programmes.','这扇门与教区照片 18 中的南门相同。照片右侧拿着节目单的是 Rowan Ellis。']],
      ['beds',82,73,['Planting beds','花圃'],['A small label recalls the 2004 restoration. Local neighbours replanted the beds and reopened the garden that autumn.','小标签记载了 2004 年的修复。邻居们重新种植花圃，并在当年秋天开放花园。']]
    ]},
    {id:'archive',name:['Parish archive','教区档案室'],image:'st-alder-archive-evening.png',alt:['An open parish register and archival papers','翻开的教区登记簿与档案纸张'],items:[
      ['bulletin',53,72,['November bulletin','十一月简报'],['The 16 November bulletin credits Rowan Ellis for the garden note and photo caption. It says Rowan uses the name Wren in the GrowUp gardening discussions.','11 月 16 日的简报注明花园短文和照片图注由 Rowan Ellis 撰写，并写明 Rowan 在 GrowUp 园艺讨论中使用网名 Wren。']],
      ['sermon',83,30,['Reading-group notes','读书会记录'],['A parish bulletin lists “Vascular continuity and senescence” as a discussion text. The note describes the paper as a debated comparison.','教区简报将《脉络连续性与衰老》列为讨论读物，并称其为一项存在争议的比较研究。']],
      ['minutes',22,39,['Parish minutes','教区会议记录'],['The 1968 minutes record complaints about the river. Later records show how caring for the valley became part of parish life.','1968 年会议记录收录了居民对河流的投诉。后来的记录显示，照护河谷逐渐成为教区生活的一部分。']]
    ]},
    {id:'chapel',name:['Old side chapel','旧侧礼拜堂'],image:'st-alder-chapel-evening.png',alt:['Quiet stone side chapel with a bench and candles','有长椅与蜡烛的安静石砌侧礼拜堂'],items:[
      ['letter',86,59,['Folded note','折叠的便笺'],['A folded note is tucked into a service sheet: “Jamie, I know you may have been looking for me. I came to see the garden for myself. I’ve stayed longer than I meant to. I need a little time to think. I’m sorry I didn’t say goodbye. — A.” The signature alone does not establish who wrote it.','礼拜节目单里夹着一张便笺：“Jamie，我知道你可能一直在找我。我想亲眼看看花园，结果待得比原计划久了。我需要一点时间想清楚。抱歉，没有好好道别。—— A。”仅凭署名无法确定是谁写的。']],
      ['bench',20,77,['Side bench','侧边长椅'],['The bench faces the memorial ledge. The annual quiet service uses this chapel for a reading and a period of silence.','长椅朝向纪念石台。年度静默礼在这座小礼拜堂朗读并默哀。']],
      ['glass',51,26,['Chapel window','礼拜堂窗户'],['Through the narrow window, the garden wall is just visible. The chapel is quiet, with no sign of Alex in the room.','透过窄窗可以看见花园石墙。礼拜堂很安静，房间里没有 Alex 的身影。']]
    ]}
  ];
  const byId=Object.fromEntries(scenes.map(s=>[s.id,s]));
  const required=['notice','ledger','bulletin'],key='greyhaven.investigation.v1';
  let seen=new Set(),scene='outside',selected=null;
  try{const saved=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(saved))seen=new Set(saved.filter(v=>scenes.some(s=>s.items.some(i=>i[0]===v))));}catch{}
  const save=()=>{try{localStorage.setItem(key,JSON.stringify([...seen]));}catch{}};
  const el=id=>document.getElementById(id);
  function dual(pair){
    const f=document.createDocumentFragment();
    ['en','zh'].forEach((c,i)=>{const s=document.createElement('span');s.className=c;s.textContent=pair[i];f.append(s);});
    return f;
  }
  function button(pair,fn){const b=document.createElement('button');b.type='button';b.append(dual(pair));b.onclick=fn;return b;}
  const unlocked=()=>required.every(id=>seen.has(id));
  function inspect(id){
    const item=byId[scene].items.find(i=>i[0]===id);if(!item)return;
    selected=id;seen.add(id);save();render();
  }
  function change(id){if(id==='chapel'&&!unlocked())return;scene=id;selected=null;render();}
  function render(){
    const s=byId[scene],index=scenes.indexOf(s);
    el('scene-number').textContent='SCENE '+String(index+1).padStart(2,'0')+' / 05';
    el('scene-title').replaceChildren(dual(s.name));
    el('scene-image').src='assets/'+s.image;
    el('scene-image').alt=s.alt[0];
    const nav=el('scene-nav');nav.replaceChildren();
    scenes.forEach((v,i)=>{
      const b=button([String(i+1).padStart(2,'0')+' · '+v.name[0],String(i+1).padStart(2,'0')+' · '+v.name[1]],()=>change(v.id));
      b.setAttribute('aria-current',String(v.id===scene));b.disabled=v.id==='chapel'&&!unlocked();
      if(b.disabled)b.title='Inspect the notice, garden register and bulletin first / 先查看公告、花园登记和简报';
      nav.append(b);
    });
    const spots=el('hotspots'),list=el('item-list');spots.replaceChildren();list.replaceChildren();
    s.items.forEach(([id,x,y,title],i)=>{
      const spot=document.createElement('button');spot.type='button';spot.className='hotspot'+(seen.has(id)?' seen':'');
      spot.style.left=x+'%';spot.style.top=y+'%';spot.textContent=String(i+1);
      spot.setAttribute('aria-label',title.join(' / '));spot.setAttribute('aria-pressed',String(selected===id));spot.onclick=()=>inspect(id);spots.append(spot);
      const b=button([String(i+1)+'. '+title[0],String(i+1)+'. '+title[1]],()=>inspect(id));b.setAttribute('aria-pressed',String(selected===id));list.append(b);
    });
    const panel=el('inspection');panel.replaceChildren();
    const item=s.items.find(i=>i[0]===selected);
    if(item){
      const h=document.createElement('h3');h.append(dual(item[3]));const p=document.createElement('p');p.append(dual(item[4]));panel.append(h,p);
      const limits={
        ledger:['The programme records the welcome team. It does not establish that Alex attended.','节目单记录了接待组，无法证明 Alex 到场。'],
        bulletin:['The bulletin identifies Wren’s GrowUp name. The link to the Verdant account is an inference to compare with the messages.','简报确认了 GrowUp 上的 Wren 网名。与 Verdant 账号的联系仍需结合私信对照。'],
        letter:['The note is signed A. Its author remains unconfirmed until Alex replies.','纸条署名 A，作者仍需等待 Alex 回复确认。']
      };
      if(limits[selected]){const note=document.createElement('p');note.className='case-evidence-boundary';note.append(dual(limits[selected]));panel.append(note)}
      if(selected==='letter'){
        const a=document.createElement('a');a.href='after-the-fog.html';
        a.append(dual(['Record the note and continue →','记录纸条并继续 →']));
        a.className='outline';a.style.display='inline-block';a.style.textDecoration='none';panel.append(a);
      }
      const route={door:['hall','Enter the hall →','进入大厅 →'],wall:['garden','Walk to the garden →','前往花园 →'],notice:['archive','Visit the parish archive →','前往教区档案室 →'],gate:['hall','Return to the hall →','返回大厅 →']}[selected];
      if(route){const b=button([route[1],route[2]],()=>change(route[0]));b.className='outline';panel.append(b);}
    } else {const p=document.createElement('p');p.append(dual(['Look around the scene. Select a numbered marker to read the detail and add it to your notes.','观察当前场景。点击编号标记，阅读细节并将其记入笔记。']));panel.append(p);}
    if(unlocked()&&scene!=='chapel'){
      const b=button(['Visit the side chapel →','前往侧礼拜堂 →'],()=>change('chapel'));b.className='outline';panel.append(b);
    }
    const requiredList=el('field-required');
    if(requiredList){
      requiredList.replaceChildren();
      const labels={notice:['Hall notice','大厅公告'],ledger:['Garden programme','花园节目单'],bulletin:['Parish bulletin','教区简报']};
      required.forEach(id=>{
        const li=document.createElement('li'),mark=seen.has(id)?'✓ ':'○ ';
        li.append(dual([mark+labels[id][0],mark+labels[id][1]]));requiredList.append(li);
      });
    }
    const log=el('log');log.replaceChildren();
    scenes.forEach(v=>v.items.forEach(([id,x,y,title])=>{if(seen.has(id)){const li=document.createElement('li');li.append(dual([v.name[0]+' · '+title[0],v.name[1]+' · '+title[1]]));log.append(li);}}));
    const total=scenes.reduce((n,v)=>n+v.items.length,0);
    el('progress-fill').style.width=(seen.size/total*100)+'%';
    el('progress-label').replaceChildren(dual(['Inspected '+seen.size+' / '+total+' · Key notes '+required.filter(id=>seen.has(id)).length+' / 3','已查看 '+seen.size+' / '+total+' · 关键记录 '+required.filter(id=>seen.has(id)).length+' / 3']));
    if(!unlocked()){const li=document.createElement('li');li.append(dual(['The side chapel opens after the hall notice, garden register and parish bulletin are inspected.','查看大厅公告、花园登记和教区简报后，可前往侧礼拜堂。']));log.append(li);}
  }
  el('reset').onclick=()=>{seen.clear();scene='outside';selected=null;save();render();};
  render();
})();
