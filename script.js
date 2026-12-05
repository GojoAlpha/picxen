/* ---- config ---- */
// Snapgram settings. Edit this file only.
// 1) YouTube calls go through a server function that keeps the API key in an environment variable.
const YT_ENDPOINT='/api/youtube';
// 2) News sources (RSS feeds) per topic.
const FEEDS={top:'https://feeds.bbci.co.uk/news/rss.xml',india:'https://www.thehindu.com/news/national/feed/',tech:'https://feeds.bbci.co.uk/news/technology/rss.xml',sports:'https://feeds.bbci.co.uk/sport/rss.xml'};

/* ---- feed ---- */
// Feed: For you / Following tabs and follow buttons.
const FEED={tab:'foryou',following:new Set(['priya.travels'])};
function follow(u){FEED.following.has(u)?FEED.following.delete(u):FEED.following.add(u);render()}
function feedHTML(){
 const list=FEED.tab==='following'?state.posts.filter(p=>p.user===me||FEED.following.has(p.user)):state.posts;
 const tab=(k,l)=>`<button class="${FEED.tab===k?'on':''}" onclick="FEED.tab='${k}';render()">${l}</button>`;
 return `<div class="pt">${tab('foryou','For you')}${tab('following','Following')}</div>`+
  (list.length?list.map(postHTML).join(''):'<div class="empty">Follow people to see their posts here.</div>');
}

/* ---- subscription ---- */
// Subscription: plans, billing toggle, demo checkout, verified badge.
const PLANS=[
 {id:'free',name:'Free',price:[0,0],perks:['Unlimited posts and threads','Standard reels','Chat with friends']},
 {id:'plus',name:'Plus',price:[99,990],perks:['Everything in Free','Blue tick badge','Ad-free browsing','Unlimited saved posts']},
 {id:'pro',name:'Pro',price:[299,2990],hot:true,perks:['Everything in Plus','Gold tick badge','HD photo uploads','Early access to new features']}];
const SUB={yearly:false,pick:null};
let PLAN='free';
try{PLAN=localStorage.getItem('snap_plan')||'free'}catch(e){}
const planName=id=>PLANS.find(p=>p.id===id).name;
const badge=()=>PLAN==='free'?'':`<span class="vb ${PLAN}" title="${planName(PLAN)} member"><svg viewBox="0 0 24 24"><path d="M5 13l4 4L19 7"/></svg></span>`;
const planLabel=()=>PLAN==='free'?'Upgrade to Plus or Pro':`${planName(PLAN)} plan active. Manage`;
function setPlan(id){PLAN=id;try{localStorage.setItem('snap_plan',id)}catch(e){}SUB.pick=null;render()}
function pickPlan(id){id==='free'?setPlan('free'):(SUB.pick=id,render())}
function subHTML(){
 const y=SUB.yearly,pk=SUB.pick&&PLANS.find(p=>p.id===SUB.pick);
 const seg=(v,l)=>`<button class="${y===v?'on':''}" onclick="SUB.yearly=${v};render()">${l}</button>`;
 return `<header><div class="hr" style="align-items:center">${hb("go('me')",'back','Back')}<b style="font-size:18px">Subscription</b></div></header>
 <div class="sw">${seg(false,'Monthly')}${seg(true,'Yearly (2 months free)')}</div>
 ${PLANS.map(p=>{const cur=p.id===PLAN;return `<div class="plan ${p.hot?'hot':''} ${cur?'cur':''}"><div class="pn"><b>${p.name}</b>${p.hot?'<span class="tag">Popular</span>':''}</div>
 <div class="pp">${p.price[0]?'\u20b9'+p.price[y?1:0]+'<small> / '+(y?'year':'month')+'</small>':'\u20b90<small> forever</small>'}</div>
 <ul>${p.perks.map(x=>`<li>${x}</li>`).join('')}</ul>
 <button class="share" ${cur?'disabled':''} onclick="pickPlan('${p.id}')">${cur?'Current plan':p.id==='free'?'Switch to Free':'Choose '+p.name}</button></div>`}).join('')}
 <p class="fine">This is a demo checkout, so no payment is taken. Real payments need a gateway such as Razorpay or Stripe and a server.</p>
 ${pk?`<div class="sheet" onclick="SUB.pick=null;render()"><div class="sc" onclick="event.stopPropagation()"><b>Confirm ${pk.name} plan</b><div class="pp">\u20b9${pk.price[y?1:0]}<small> / ${y?'year':'month'}</small></div><button class="share" onclick="setPlan('${pk.id}')">Confirm (demo)</button><button class="ghost" onclick="SUB.pick=null;render()">Cancel</button></div></div>`:''}`;
}

/* ---- app ---- */
const P={home:'<path d="M3 10.5 12 3l9 7.5V21h-6v-7H9v7H3z"/>',
heart:'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/>',
cmt:'<path d="M21 11.5a8.4 8.4 0 0 1-12.5 7.3L3 20l1.3-5A8.4 8.4 0 1 1 21 11.5z"/>',
bm:'<path d="M19 21l-7-5-7 5V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1z"/>',
plus:'<rect x="3" y="3" width="18" height="18" rx="5"/><path d="M12 8v8M8 12h8"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
send:'<path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/>',
moon:'<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
at:'<circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8"/>',
back:'<path d="M15 18l-6-6 6-6"/>',
rep:'<path d="M17 1l4 4-4 4M3 11V9a4 4 0 0 1 4-4h14M7 23l-4-4 4-4M21 13v2a4 4 0 0 1-4 4H3"/>',
image:'<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="2"/><path d="M21 15l-5-5L5 21"/>',
camera:'<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>',
x:'<path d="M18 6 6 18M6 6l12 12"/>',
play:'<rect x="3" y="3" width="18" height="18" rx="5"/><path d="M10 8.5v7l6-3.5z"/>',
news:'<path d="M4 4h13v16H6a2 2 0 0 1-2-2zM17 9h3v9a2 2 0 0 1-2 2M7.5 8h6M7.5 12h6M7.5 16h6"/>'};
const bgOf=p=>p.img?`background:url(${p.img}) center/cover`:`background:${p.bg}`;
const I=(n,f)=>`<svg class="i${f?' f':''}" viewBox="0 0 24 24" aria-hidden="true">${P[n]}</svg>`;
const COL=['#e1306c','#405de6','#fd1d1d','#833ab4','#f77737','#2a9d8f'];
const me='alpha.dev';
let state={tab:'home',ptab:'posts',chat:null,posts:[
 {id:1,user:'priya.travels',emoji:'🏔️',bg:'#a1c4fd',cap:'Sunrise at Manali. Worth the 4am wake-up.',likes:128,liked:false,saved:false,comments:[{u:'karan',t:'Unreal view!'}]},
 {id:2,user:'chef.ravi',emoji:'🍜',bg:'#fbc2eb',cap:'Late-night ramen experiment.',likes:342,liked:false,saved:false,comments:[]},
 {id:3,user:'pixel.studio',emoji:'🎨',bg:'#ffecd2',cap:'New palette for the weekend project.',likes:87,liked:false,saved:false,comments:[{u:'meera',t:'Love these colours'}]}],
 mine:[{emoji:'💻',bg:'#cfd9df'},{emoji:'☕',bg:'#fddb92'},{emoji:'🚀',bg:'#d4fc79'}],draftImg:null,draftCap:'',
 threads:[{id:1,user:'karan',text:'Hot take: dark mode should be the default everywhere.',likes:24,liked:false,reposts:3,replies:[{u:'meera',t:'Agree, my eyes thank you'}],open:false},
 {id:2,user:'meera',text:'Just shipped my first full-stack project. Sleep can wait.',likes:61,liked:false,reposts:5,replies:[],open:false}],
 chats:[{user:'priya',msgs:[{me:0,t:'Hey! Did you see the Manali pics?'}]},{user:'karan',msgs:[{me:0,t:'Bro, project meeting at 5?'}]},{user:'meera',msgs:[]}]};
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const col=u=>COL[u.length%COL.length];
const init=u=>u[0].toUpperCase();
const av=(u,c='')=>`<div class="av ${c}" style="background:${col(u)}">${init(u)}</div>`;
const hb=(a,i,l,f)=>`<button onclick="${a}" aria-label="${l}">${I(i,f)}</button>`;

function postHTML(p){return `<article class="post">
<div class="ph">${av(p.user)}<b>${esc(p.user)}</b>${p.user===me?badge():`<button class="fol" onclick="follow('${p.user}')">${FEED.following.has(p.user)?'Following':'Follow'}</button>`}</div>
<div class="img" style="${bgOf(p)}" ondblclick="like(${p.id},true)">${p.emoji||''}<span class="heart" id="h${p.id}">${I('heart',1).replace('<svg','<svg style="width:90px;height:90px;color:#fff"')}</span></div>
<div class="acts"><button class="${p.liked?'liked':''}" onclick="like(${p.id})" aria-label="Like">${I('heart',p.liked)}</button><button onclick="document.getElementById('c${p.id}').focus()" aria-label="Comment">${I('cmt')}</button><button onclick="go('chat')" aria-label="Share">${I('send')}</button><button class="r" onclick="save(${p.id})" aria-label="Save">${I('bm',p.saved)}</button></div>
<div class="meta"><b>${p.likes.toLocaleString()} likes</b><div><b>${esc(p.user)}</b> ${esc(p.cap)}</div>
${p.comments.map(c=>`<div class="cm"><b style="color:var(--fg)">${esc(c.u)}</b> ${esc(c.t)}</div>`).join('')}</div>
<div class="cin"><input id="c${p.id}" placeholder="Add a comment" oninput="this.nextElementSibling.disabled=!this.value.trim()" onkeydown="if(event.key==='Enter')comment(${p.id})"><button disabled onclick="comment(${p.id})">Post</button></div></article>`}

function threadHTML(t){return `<div class="th">${av(t.user)}<div class="bd"><b>${esc(t.user)}</b><div>${esc(t.text)}</div>
<div class="ac"><button class="${t.liked?'liked':''}" onclick="tlike(${t.id})" aria-label="Like">${I('heart',t.liked)}${t.likes}</button><button onclick="ttog(${t.id})" aria-label="Replies">${I('cmt')}${t.replies.length}</button><button onclick="trep(${t.id})" aria-label="Repost">${I('rep')}${t.reposts}</button></div>
${t.open?t.replies.map(r=>`<div class="rep"><b>${esc(r.u)}</b> ${esc(r.t)}</div>`).join('')+`<div class="tin"><input id="r${t.id}" placeholder="Reply to ${esc(t.user)}" onkeydown="if(event.key==='Enter')treply(${t.id})"><button onclick="treply(${t.id})">Reply</button></div>`:''}</div></div>`}

function render(){
 let h='';const T=state.tab;
 if(T==='home'){
  h=`<header><span class="logo">Snapgram</span><div class="hr">${hb("go('threads')",'at','Threads')}${hb('toggleTheme()','moon','Theme')}${hb("go('chat')",'send','Messages')}</div></header>
  <div class="stories">${['you','priya','ravi','pixel','meera','karan'].map(n=>`<div class="st"><div class="ring">${av(n)}</div>${n}</div>`).join('')}</div>${feedHTML()}`;
 } else if(T==='sub'){h=subHTML();
 } else if(T==='reels'){h=reelsHTML();
 } else if(T==='news'){h=newsHTML();
 } else if(T==='threads'){
  h=`<header><b style="font-size:18px">Threads</b>${hb('toggleTheme()','moon','Theme')}</header>
  <div class="th">${av(me)}<div class="bd"><b>${me}</b><div class="tin"><input id="tn" placeholder="Start a thread..." onkeydown="if(event.key==='Enter')tpost()"><button onclick="tpost()">Post</button></div></div></div>${state.threads.map(threadHTML).join('')}`;
 } else if(T==='chat'&&state.chat===null){
  h=`<header><b style="font-size:18px">${me}</b></header>`+state.chats.map((c,i)=>{const l=c.msgs[c.msgs.length-1];return `<div class="row" onclick="openChat(${i})"><div class="ring">${av(c.user)}</div><div style="min-width:0"><b>${c.user}</b><div class="lm">${l?(l.me?'You: ':'')+esc(l.t):'Say hi'}</div></div></div>`}).join('');
 } else if(T==='chat'){
  const c=state.chats[state.chat];
  h=`<header><div class="hr" style="align-items:center">${hb('state.chat=null;render()','back','Back')}<b>${c.user}</b></div></header>
  <div class="chat"><div class="msgs" id="msgs">${c.msgs.map(m=>`<div class="m ${m.me?'me':''}">${esc(m.t)}</div>`).join('')||'<div class="empty">No messages yet. Say hi to '+c.user+'.</div>'}</div>
  <div class="cbar"><input id="mi" placeholder="Message..." onkeydown="if(event.key==='Enter')sendMsg()">${hb('sendMsg()','send','Send')}</div></div>`;
 } else if(T==='new'){
  h=`<header><b style="font-size:18px">New post</b></header>`+(state.draftImg?`<div class="pv" style="background:url(${state.draftImg}) center/cover"><button class="x" onclick="state.draftImg=null;render()" aria-label="Remove photo">${I('x')}</button></div><div class="cbar2"><input id="cap" value="${esc(state.draftCap||'')}" oninput="state.draftCap=this.value" placeholder="Add a caption..." onkeydown="if(event.key==='Enter')share()"><button class="sb" onclick="share()" aria-label="Share post">${I('send')}</button></div>`:`<div class="attach"><label class="ab"><span style="background:#7b61ff">${I('image')}</span>Gallery<input type="file" accept="image/*" hidden onchange="pickImg(this)"></label><label class="ab"><span style="background:#ff5d8f">${I('camera')}</span>Camera<input type="file" accept="image/*" capture="environment" hidden onchange="pickImg(this)"></label></div><div class="empty">Pick a photo to share. You can add a caption before posting.</div>`);
 } else {
  const sv=state.posts.filter(p=>p.saved);
  h=`<header><b>${me}${badge()}</b>${hb('toggleTheme()','moon','Theme')}</header><div class="prof">${av(me)}
  <div class="stats"><div><b>${state.mine.length}</b>posts</div><div><b>1.2k</b>followers</div><div><b>310</b>following</div></div></div>
  <div class="meta" style="padding-bottom:12px"><b>Alpha</b><br>B.Tech AI &amp; Data Science. Building things.</div>
  <div style="padding:0 14px 12px"><button class="share" style="width:100%" onclick="go('sub')">${planLabel()}</button></div><div class="pt"><button class="${state.ptab==='posts'?'on':''}" onclick="state.ptab='posts';render()">Posts</button><button class="${state.ptab==='saved'?'on':''}" onclick="state.ptab='saved';render()">Saved</button></div>
  ${state.ptab==='posts'?`<div class="grid">${state.mine.map(p=>`<div class="img" style="${bgOf(p)}">${p.emoji||''}</div>`).join('')}</div>`:(sv.length?`<div class="grid">${sv.map(p=>`<div class="img" style="${bgOf(p)}">${p.emoji||''}</div>`).join('')}</div>`:'<div class="empty">Nothing saved yet. Tap the bookmark on a post.</div>')}`;
 }
 $('#app').innerHTML=h;
 $('#nav').innerHTML=[['home','home'],['reels','play'],['new','plus'],['news','news'],['chat','send'],['me','user']].map(([t,i])=>`<button class="${T===t?'act':''}" onclick="go('${t}')" aria-label="${t}">${I(i,T===t&&t==='home')}</button>`).join('');
 const m=$('#msgs');if(m)m.scrollTop=m.scrollHeight;
 if(T==='reels')setupReels();if(T==='news'&&!NEWS.st[NEWS.cat])loadNews();
}
function go(t){state.tab=t;if(t!=='chat')state.chat=null;render();window.scrollTo(0,0)}
function like(id,dbl){const p=state.posts.find(x=>x.id===id);if(!(dbl&&p.liked)){p.liked=!p.liked;p.likes+=p.liked?1:-1}
 render();if(dbl){const h=document.getElementById('h'+id);h.classList.add('on');setTimeout(()=>h.classList.remove('on'),600)}}
function save(id){const p=state.posts.find(x=>x.id===id);p.saved=!p.saved;render()}
function comment(id){const i=document.getElementById('c'+id);const t=i.value.trim();if(!t)return;state.posts.find(x=>x.id===id).comments.push({u:me,t});render()}
function pickImg(el){const f=el.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,1080/Math.max(im.width,im.height));const c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);state.draftImg=c.toDataURL('image/jpeg',.85);render()};im.src=r.result};r.readAsDataURL(f)}
function share(){if(!state.draftImg)return;const cap=($('#cap').value||'').trim();const bgs=['#a8edea','#fed6e3','#ffeaa7','#dfe6e9','#c3cfe2'];const bg=bgs[Math.floor(Math.random()*bgs.length)];
 state.posts.unshift({id:Date.now(),user:me,img:state.draftImg,cap,likes:0,liked:false,saved:false,comments:[]});state.mine.unshift({img:state.draftImg});state.draftImg=null;state.draftCap='';go('home')}
const tf=id=>state.threads.find(x=>x.id===id);
function tlike(id){const t=tf(id);t.liked=!t.liked;t.likes+=t.liked?1:-1;render()}
function ttog(id){const t=tf(id);t.open=!t.open;render()}
function trep(id){tf(id).reposts++;render()}
function treply(id){const i=document.getElementById('r'+id);const v=i.value.trim();if(!v)return;tf(id).replies.push({u:me,t:v});render()}
function tpost(){const v=$('#tn').value.trim();if(!v)return;state.threads.unshift({id:Date.now(),user:me,text:v,likes:0,liked:false,reposts:0,replies:[],open:false});render()}
function openChat(i){state.chat=i;render();const e=$('#mi');e&&e.focus()}
const AUTO=['Haha nice!','Sounds good','Tell me more','Cool, ping me later','Same here!','Seriously? Love that'];
function sendMsg(){const e=$('#mi');const v=e.value.trim();if(!v)return;const i=state.chat;const c=state.chats[i];c.msgs.push({me:1,t:v});render();$('#mi').focus();
 setTimeout(()=>{c.msgs.push({me:0,t:AUTO[Math.floor(Math.random()*AUTO.length)]});if(state.tab==='chat'&&state.chat===i){render();$('#mi').focus()}},1000)}
const LBL={top:'Top',india:'India',tech:'Tech',sports:'Sports'};
const NEWS={cat:'top',items:{},st:{}};
const DEMO=[{title:'Live headlines load when Snapgram runs on your own site, like GitHub Pages',src:'Snapgram',date:'',link:'#'},{title:'Pick a topic above to switch the feed',src:'Snapgram',date:'',link:'#'}];
function newsHTML(){const c=NEWS.cat,s=NEWS.st[c];
 return `<header><b style="font-size:18px">Today's news</b>${hb('refreshNews()','rep','Refresh')}</header><div class="chips">${Object.keys(LBL).map(k=>`<button class="${k===c?'on':''}" onclick="NEWS.cat='${k}';render()">${LBL[k]}</button>`).join('')}</div>`+
 (s==='loading'?'<div class="empty">Loading headlines...</div>':'')+(s==='err'?'<div class="empty">Live news could not load here, so these are sample items.</div>':'')+
 (NEWS.items[c]||[]).map(n=>`<a class="nw" href="${esc(n.link)}" target="_blank" rel="noopener">${n.img?`<img src="${esc(n.img)}" alt="" onerror="this.remove()">`:''}<div><b>${esc(n.title)}</b><div class="cm">${esc(n.src)} ${esc(n.date)}</div></div></a>`).join('')}
async function loadNews(){const c=NEWS.cat;NEWS.st[c]='loading';render();
 try{const r=await fetch('https://api.rss2json.com/v1/api.json?rss_url='+encodeURIComponent(FEEDS[c]));const j=await r.json();if(j.status!=='ok')throw 0;
  NEWS.items[c]=j.items.slice(0,20).map(i=>({title:i.title,link:i.link,img:i.thumbnail||(i.enclosure&&i.enclosure.link)||'',src:j.feed.title,date:(i.pubDate||'').slice(0,10)}));NEWS.st[c]='ok'}
 catch(e){NEWS.items[c]=DEMO;NEWS.st[c]='err'}
 if(state.tab==='news'&&NEWS.cat===c)render()}
function refreshNews(){delete NEWS.st[NEWS.cat];render()}
const REELS=[];
const RF={topic:'trending',items:{},tok:{},busy:false,err:''};
const RT={trending:'viral shorts',tamil:'tamil shorts',funny:'funny shorts',tech:'tech shorts',music:'music shorts'};
const RL={trending:'Trending',tamil:'Tamil',funny:'Funny',tech:'Tech',music:'Music'};
const curList=()=>[...REELS,...(RF.items[RF.topic]||[])];
const dec=x=>{const t=document.createElement('textarea');t.innerHTML=x;return t.value};
async function loadReels(){const t=RF.topic;if(RF.busy||RF.tok[t]===null)return;
 RF.busy=true;
 try{const u=YT_ENDPOINT+'?q='+encodeURIComponent(RT[t])+(RF.tok[t]?'&pageToken='+RF.tok[t]:'');
  const r=await fetch(u);const j=await r.json();if(!r.ok)throw new Error((j.error&&j.error.message)||'Request failed');
  RF.items[t]=(RF.items[t]||[]).concat(j.items.map(i=>({yt:i.id.videoId,user:dec(i.snippet.channelTitle),cap:dec(i.snippet.title),likes:0,liked:false})));RF.tok[t]=j.nextPageToken||null;RF.err=''}
 catch(e){RF.err='Could not load shorts: '+e.message}
 RF.busy=false;if(state.tab==='reels'&&RF.topic===t)renderReelsList()}
const slideHTML=(r,i)=>`<div class="rs" data-yt="${r.yt||''}">${r.yt?`<img class="th2" src="https://i.ytimg.com/vi/${r.yt}/hqdefault.jpg" alt="" onerror="this.remove()">`:`<video src="${r.src}" loop playsinline muted onclick="if(this.muted){this.muted=false}else{this.paused?this.play():this.pause()}"></video>`}<div class="ra"><button class="${r.liked?'liked':''}" onclick="rlike(${i},this)" aria-label="Like">${I('heart',r.liked)}<span>${r.likes}</span></button></div><div class="rc"><b>${esc(r.user)}</b> ${esc(r.cap)}</div></div>`;
function reelsHTML(){const list=curList();return `<header><b style="font-size:18px">Reels</b><label style="cursor:pointer;display:grid;place-items:center" aria-label="Upload video">${I('plus')}<input type="file" accept="video/*" hidden onchange="addReel(this)"></label></header>
 <div class="chips">${Object.keys(RL).map(k=>`<button class="${k===RF.topic?'on':''}" onclick="RF.topic='${k}';render()">${RL[k]}</button>`).join('')}</div>
 <div class="tin" style="padding:0 14px 6px"><input id="yt" placeholder="Paste a YouTube or Shorts link"><button onclick="addYT()">Add</button></div>
 <div class="rl" id="rl">${list.length?list.map(slideHTML).join(''):`<div class="empty" style="padding-top:30vh">${esc(RF.err||'Loading shorts...')}</div>`}</div>`}
function renderReelsList(){const rl=$('#rl');if(!rl)return;const list=curList();const have=rl.querySelectorAll('.rs').length;
 if(!list.length){rl.innerHTML=`<div class="empty" style="padding-top:30vh">${esc(RF.err||'Loading shorts...')}</div>`;return}
 if(!have){rl.inn
