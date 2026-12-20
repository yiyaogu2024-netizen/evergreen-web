document.querySelectorAll('.post').forEach((post,index)=>{
  if([1,2,3].includes(index))post.classList.add('clue-post');
  const like=post.querySelector('.like-btn');
  if(like) like.addEventListener('click',()=>{
    const active=like.classList.toggle('liked');
    
    like.setAttribute('aria-pressed',String(active));
    const count=post.querySelector('.likes b');
    if(count) count.textContent=(parseInt(count.textContent,10)+(active?1:-1))+' likes';
  });
  const toggle=post.querySelector('.comment-toggle');
  if(!toggle) return;
  toggle.addEventListener('click',()=>{
    const old=post.querySelector('.comments');
    if(old){old.remove();post.classList.remove('clue-post-open');toggle.setAttribute('aria-expanded','false');return;}
    const pools=[
      [['Maya','That new leaf is beautiful.','新叶真好看。'],['GreenThumb','The light in your flat is perfect for it.','你家窗边的光线很适合它。']],
      [['Wren','Glad they took. The old garden is lovely this time of year.','真高兴它们生根了。这个季节的老花园很美。'],['Jamie','Those roots look so healthy!','这些根看起来长得真好！'],['PlantPal','What did you use to propagate them?','你用什么方法繁殖的？']],
      [['NightOwl','Try GrowUp. It is an anonymous forum where people can vent without using their real names.','可以试试 GrowUp。那是一个匿名论坛，大家可以不用真实姓名倾诉。'],['softstatic','Reddit has communities for venting, but check each community’s rules before posting.','Reddit 上有一些可以倾诉的社区，发帖前记得先看看各版的规则。'],['Mossy','If you would rather talk live, some Discord servers have support channels. Maybe start with a small, moderated one.','如果你更想实时聊天，有些 Discord 服务器设有互助频道。可以先找规模较小、有版主的服务器。'],['bluehour','Tumblr helped me get thoughts out of my head. You can keep a blog private or share it under a pseudonym.','Tumblr 曾帮我把脑子里的想法写出来。你可以把博客设为私密，也可以用昵称分享。']],
      [['Tilly','Milo would have nicked that ribbon before anyone lit the candles.','Milo 肯定会在大家点蜡烛前把丝带叼走。'],['Jamie','Happy birthday, Alex. That photo is so him.','生日快乐，Alex。这张照片里的 Milo 太有他的风格了。'],['FernFriend','Hope you got the biggest slice. Milo clearly claimed the best bit.','希望你吃到了最大的一块。Milo 显然已经认领了最好的部分。']],
      [['Jamie','Thinking of you both today.','今天也在想念你们。'],['Maya','Milo will always be part of your home.','Milo 永远是你们家的一份子。']],
      [['Harper','The one-return rule seems to be part of the game.','只叼回来一次，看来是游戏规则的一部分。'],['CoastWalker','Milo knew exactly when to turn fetch into a chase.','Milo 总知道什么时候该把接球游戏变成追逐战。']],
      [['Maya','Rainy-day supervisor looks very committed to that blanket.','这位雨天监工看起来很认真地守着毯子。'],['GreenThumb','That soft window light makes this feel so cosy.','窗边柔和的光线让整个画面都很温馨。']],
      [['CoastWalker','That stretch of shore looks like it belonged to him.','那段海岸看起来简直就是 Milo 的地盘。'],['Harper','The little wet paw prints must have been everywhere after this.','玩完之后，家里肯定到处都是湿漉漉的小爪印。']]
    ];
    const choices=pools[index]||[];
    const box=document.createElement('div');box.className='comments';
    const selected=index===1||index===2?choices:[choices[Math.floor(Math.random()*choices.length)]];
    selected.forEach(chosen=>{
      const isWren=chosen[0]==='Wren';
      const comment=document.createElement(isWren?'div':'p');
      if(isWren)comment.className='public-reply';
      const row=isWren?document.createElement('p'):comment;
      const avatar=document.createElement('span');
      const positions={Maya:1,Jamie:2,NightOwl:'dark',softstatic:1,Mossy:3,bluehour:4,GreenThumb:3,PlantPal:1,CoastWalker:4,Harper:2,Tilly:3,FernFriend:4};
      const pos=positions[chosen[0]]||2;
      avatar.className='comment-avatar '+(pos==='dark'?'dark':'photo photo-'+pos);
      if(isWren){avatar.className='comment-avatar';avatar.style.backgroundImage='url(assets/verdant-wren-avatar.png)';avatar.style.backgroundSize='cover'}
      const body=document.createElement('span');
      body.innerHTML='<b>'+(isWren?'<a href="verdant-wren.html">Wren</a>':chosen[0])+'</b> <span class="en">'+chosen[1]+'</span><span class="zh">'+chosen[2]+'</span>';
      row.append(avatar,body);if(isWren)comment.append(row);box.append(comment);
    });
    const form=document.createElement('form');form.innerHTML='<input placeholder="Add a comment / 写下评论"><button class="send" type="submit">Post / 发送</button>';
    box.append(form);post.querySelector('.copy').after(box);if(post.classList.contains('clue-post'))post.classList.add('clue-post-open');toggle.setAttribute('aria-expanded','true');
    form.addEventListener('submit',e=>{e.preventDefault();const input=form.querySelector('input');if(!input.value.trim())return;const p=document.createElement('p');const b=document.createElement('b');b.textContent='You';p.append(b,document.createTextNode(' '+input.value));form.before(p);input.value='';});
  });
});

document.querySelectorAll('.wren-trigger').forEach(trigger=>{
  const revealClue=()=>{
    const clue=document.querySelector('.clue');
    if(!clue)return;
    clue.classList.add('visible');
    clue.setAttribute('aria-hidden','false');
  };
  trigger.addEventListener('click',revealClue);
  trigger.addEventListener('keydown',event=>{
    if(event.key==='Enter'||event.key===' '){event.preventDefault();revealClue();}
  });
});
document.addEventListener('selectionchange',()=>{
  const selection=window.getSelection();
  if(!selection||selection.toString().trim().toLowerCase()!=='wren')return;
  const node=selection.anchorNode;
  const element=node?.nodeType===1?node:node?.parentElement;
  if(element?.closest('.wren-trigger')){const clue=document.querySelector('.clue');if(clue){clue.classList.add('visible');clue.setAttribute('aria-hidden','false');}}
});

