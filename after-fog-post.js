(() => {
  const params=new URLSearchParams(location.search);
  if(params.get('reveal')!=='after-fog'||params.get('public')!=='1')return;
  const feed=document.querySelector('.feed');
  if(!feed)return;

  const bilingual=location.search.includes('uiLang=zh')||document.body.classList.contains('bilingual');
  const dual=(en,zh)=>{const f=document.createDocumentFragment();for(const [cls,txt] of [['en',en],['zh',zh]]){const s=document.createElement('span');s.className=cls;s.textContent=txt;f.append(s)}return f};
  const post=document.createElement('article');post.className='post new-return-post';post.id='after-fog-new-post';
  const head=document.createElement('div');head.className='posthead';
  const mini=document.createElement('div');mini.className='mini';const avatar=document.createElement('img');avatar.src='assets/milo-dog.png';avatar.alt='';mini.append(avatar);
  const identity=document.createElement('div');const name=document.createElement('b');name.textContent='alex.morgan';const where=document.createElement('small');where.append(dual('Greyhaven, UK · Just now','格雷黑文 · 刚刚'));identity.append(name,where);
  const badge=document.createElement('span');badge.className='post-new-badge';badge.append(dual('NEW','新动态'));head.append(mini,identity,badge);
  const image=document.createElement('div');image.className='image return-post-image';const photo=document.createElement('img');photo.className='postphoto';photo.src='assets/alex-home-plants.png';photo.alt='Alex tending a cutting among potted plants at home';const tag=document.createElement('span');tag.className='planttag';tag.textContent='ROOTED · DAY 01';image.append(photo,tag);
  const copy=document.createElement('div');copy.className='copy';const author=document.createElement('b');author.textContent='alex.morgan';const text=document.createElement('p');text.className='new-post-copy';text.append(dual('Home again. The cutting I promised Jamie has finally rooted. Rowan used to say that a thing can be lost from sight without being lost for good. I keep thinking about that.','回家了。答应留给 Jamie 的插苗终于生根了。Rowan 曾说，有些东西只是暂时离开视线，并不代表永远失去。我一直在想这句话。'));
  const date=document.createElement('span');date.className='date';date.append(dual('POSTED JUST NOW · GREYHAVEN','刚刚发布 · 格雷黑文'));
  const link=document.createElement('a');link.className='continue-ending';link.href='after-the-fog.html?stage=ending';link.append(dual('Continue · After the Fog →','继续 · 雾散之后 →'));
  copy.append(author,text,date,link);post.append(head,image,copy);feed.prepend(post);

  const scroller=document.querySelector('.app');
  window.setTimeout(()=>{post.classList.add('post-revealed');post.scrollIntoView({block:'start',behavior:'smooth'});},120);
  let soundOn=true,audioContext,played=false;
  function chime(){
    if(played)return;played=true;
    try{
      const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return;
      audioContext=audioContext||new Audio();
      const play=()=>{const now=audioContext.currentTime;[660,880].forEach((freq,i)=>{const osc=audioContext.createOscillator(),gain=audioContext.createGain(),at=now+i*.075;osc.type='sine';osc.frequency.value=freq;gain.gain.setValueAtTime(0,at);gain.gain.linearRampToValueAtTime(.045,at+.012);gain.gain.exponentialRampToValueAtTime(.001,at+.14);osc.connect(gain);gain.connect(audioContext.destination);osc.start(at);osc.stop(at+.15)})};
      if(audioContext.state==='suspended')audioContext.resume().then(play).catch(()=>{played=false});else play();
    }catch{played=false}
  }
  window.setTimeout(chime,260);
  window.addEventListener('pointerdown',chime,{once:true});window.addEventListener('keydown',chime,{once:true});
  if(bilingual)document.body.classList.add('bilingual');
})();
