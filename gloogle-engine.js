(() => {
  const normalize=s=>String(s||'').toLowerCase().normalize('NFKC')
    .replace(/[’']/g,'').replace(/[\p{P}\p{S}]+/gu,' ').replace(/\s+/g,' ').trim();
  const tokens=s=>normalize(s).split(' ').filter(t=>t.length>1);
  function score(q,row){
    const title=normalize(row.title+' '+row.zhTitle);
    const keys=(row.keys||[]).map(normalize);
    const hay=normalize([row.title,row.zhTitle,row.desc,row.zhDesc,...keys].join(' '));
    let best=0;
    for(const k of keys){
      if(!k)continue;
      if(q===k)best=Math.max(best,120+Math.min(k.length,25));
      else if(q.includes(k)&&k.length>=2)best=Math.max(best,32+Math.min(k.length,24)*2);
      else if(k.includes(q)&&q.length>=2)best=Math.max(best,18+Math.min(q.length,20));
    }
    const parts=tokens(q);
    if(parts.length>1&&parts.every(t=>hay.includes(t)))best+=35;
    if(!best&&q.length>=2&&hay.includes(q))best=16;
    if(best&&title.includes(q))best+=14;
    return best;
  }
  function search(raw,legacy){
    const q=normalize(raw);
    if(!q||/private\s*(messages?|dm|inbox)|私信|私聊|收件箱/i.test(raw))return [];
    const exactMorgan=q==='alex morgan',asksGrowUp=/grow\s*up/i.test(q);
    const indexed=(window.greyhavenSearchIndex||[]).map((row,i)=>({row,rank:score(q,row)+0.1/(i+1)}))
      .filter(x=>x.rank>=1).sort((a,b)=>b.rank-a.rank);
    const used=new Set(indexed.map(x=>x.row.href));
    const old=(legacy||[]).filter(d=>
      (!d.growupOnly||asksGrowUp)&&(!d.exactMorgan||exactMorgan)&&
      (!d.alexGeneric||q==='alex')&&(!d.href||!used.has(d.href))&&
      d.keys.some(k=>q.includes(normalize(k))&&normalize(k).length>0)
    );
    return [...indexed.map(x=>x.row),...old].slice(0,24);
  }
  function render(container,raw,legacy,zh,onSearch){
    const found=search(raw,legacy);
    container.replaceChildren();
    const count=document.createElement('div');count.className='resultcount';
    count.textContent=zh?'找到 '+found.length+' 条相关结果':' '+found.length+' relevant results';container.append(count);
    if(!found.length){
      const p=document.createElement('p');p.className='noresult';
      p.textContent=zh?'没有找到相关公开页面。试试更短的关键词，或换用英文名称。':'No matching public pages. Try a shorter keyword or a Chinese name.';container.append(p);
      const suggestions=document.createElement('div');suggestions.className='search-suggestions';
      (zh?['教堂','格雷黑文','浓雾','植物']:['church','Greyhaven','fog','plants']).forEach(term=>{
        const b=document.createElement('button');b.type='button';b.textContent=term;b.onclick=()=>onSearch(term);suggestions.append(b);
      });container.append(suggestions);return;
    }
    found.forEach(d=>{
      const article=document.createElement('article');article.className='result';
      const url=document.createElement('div');url.className='url';url.textContent=d.url;article.append(url);
      const title=document.createElement(d.href?'a':'div');
      title.className=d.href?'result-link':'resulttitle';
      title.textContent=zh?d.zhTitle:d.title;
      if(d.href)title.href=d.href;
      article.append(title);
      const desc=document.createElement('p');desc.textContent=zh?d.zhDesc:d.desc;article.append(desc);container.append(article);
    });
  }
  window.GloogleEngine={search,render};
})();
