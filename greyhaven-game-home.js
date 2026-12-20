(() => {
  const places={
    inbox:['evergreen-home.html','Verdant · Jamie’s inbox','Verdant · Jamie 的私信'],
    news:['greyhaven-startpage.html','Greyhaven Gazette','格雷黑文公报'],
    forum:['growup.html','GrowUp','GrowUp 论坛'],
    research:['greyhaven-research-home.html','Institute archive','研究所档案'],
    church:['st-alder.html','St. Alder’s','St. Alder 教堂'],
    notes:['jamie-notes.html','Jamie’s notes','Jamie 的笔记']
  };
  const key='greyhaven.hub.lastPlace',resume=document.getElementById('resume');
  function render(){
    let id;try{id=localStorage.getItem(key);}catch{}
    if(!places[id])return;
    const [url,en,zh]=places[id];resume.hidden=false;
    const name=document.getElementById('resume-name');name.replaceChildren();
    [['en',en],['zh',zh]].forEach(([c,t])=>{const s=document.createElement('span');s.className=c;s.textContent=t;name.append(s);});
    document.getElementById('resume-link').href=url;
  }
  document.querySelectorAll('[data-place]').forEach(a=>a.addEventListener('click',()=>{
    try{localStorage.setItem(key,a.dataset.place);}catch{}
  }));
  document.getElementById('resume-link').addEventListener('click',()=>{
    // The resume link points to the most recent hub shortcut.
  });
  function revealChurch(){
    let ids=[];try{ids=(localStorage.getItem('greyhaven.caseClues.v1')||'').split('~')[1]?.split('.')||[]}catch{}
    const urlIds=new URLSearchParams(location.search).get('caseNotes')?.split('~')[1]?.split('.')||[];
    if(!ids.includes('k04')&&!urlIds.includes('k04')&&!ids.includes('k05')&&!urlIds.includes('k05'))return;
    const label=document.getElementById('church-map-name');label.textContent='St. Alder’s';
    document.getElementById('church-shortcut').open=true;
  }
  render();revealChurch();
  window.addEventListener('pageshow',()=>{render();revealChurch()});
})();
