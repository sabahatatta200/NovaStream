(() => {
'use strict';
/* NovaStream - a portfolio demo by Sabahat Atta. All data is fictional and stays in this browser. */
const STORAGE='novastreamDemoV3';
const DEMO_EMAIL='demo@novastream.test', DEMO_PASS='demo123';
const PORTFOLIO_URL='https://sabahatatta200.github.io/Portfolio/';
const REPO_URL='https://github.com/sabahatatta200/NovaStream';

const creators={
  kestrel:{id:'kestrel',name:'Kestrel Roads',tag:'kestrelroads',avatar:'assets/avatars/avatar_1.jpg',followers:1280000,featured:true,bio:'Road trips, mountain light and slow travel stories from northern valleys and beyond.'},
  quietwatt:{id:'quietwatt',name:'Quietwatt Rides',tag:'quietwatt',avatar:'assets/avatars/avatar_7.jpg',followers:842000,featured:true,bio:'Electric bikes, city commuting and practical long-term gear notes.'},
  mina:{id:'mina',name:'Mina at the Counter',tag:'minacounter',avatar:'assets/avatars/avatar_8.jpg',followers:391000,featured:true,bio:'Coffee, café-style recipes and simple food made with everyday equipment.'},
  lumen:{id:'lumen',name:'Lumen Atlas',tag:'lumenatlas',avatar:'assets/avatars/avatar_5.jpg',followers:2150000,featured:true,bio:'Astronomy, night skies and big science questions explained with clear visuals.'},
  desk:{id:'desk',name:'Desk & Draft',tag:'deskanddraft',avatar:'assets/avatars/avatar_4.jpg',followers:638000,featured:true,bio:'Calm workspaces, front-end practice and the process behind making things.'},
  grain:{id:'grain',name:'Grain & Glance',tag:'grainglance',avatar:'assets/avatars/avatar_3.jpg',followers:274000,featured:false,bio:'Street photography, composition and visual storytelling.'},
  mossline:{id:'mossline',name:'Mossline Wildlife',tag:'mossline',avatar:'assets/avatars/avatar_6.jpg',followers:1100000,featured:true,bio:'Quiet wildlife encounters, trails and nature filmed with patience.'},
  pocketlab:{id:'pocketlab',name:'Pocket Lab Notes',tag:'pocketlab',avatar:'assets/avatars/avatar_2.jpg',followers:765000,featured:true,bio:'Everyday science, movement and curious questions made easy to follow.'},
  me:{id:'me',name:'Rumi Calder',tag:'rumicalder',avatar:'assets/avatars/avatar_9.jpg',followers:1240,featured:false,bio:'Learning in public: creative technology, workspaces and weekend projects.'}
};

const videos=[
{id:'v1',title:'Driving the Karakoram Highway: A Slow Road Trip',creator:'kestrel',thumb:'assets/thumbnails/thumb_travel.jpg',duration:'14:32',plays:2400000,age:'2 days ago',category:'Travel',video:'assets/videos/travel.mp4',description:'A road trip through high mountain passes, quiet valleys and changing weather. This demo plays a short preview clip.',likes:84000},
{id:'v2',title:'E-Bike Commuting for 30 Days: What Surprised Me',creator:'quietwatt',thumb:'assets/thumbnails/thumb_auto.jpg',duration:'11:08',plays:682000,age:'5 days ago',category:'Technology',video:'assets/videos/auto.mp4',description:'A practical month-long look at range, comfort, charging and what everyday city commuting actually feels like.',likes:24000},
{id:'v3',title:'Café-Style Espresso at Home, Step by Step',creator:'mina',thumb:'assets/thumbnails/thumb_food.jpg',duration:'9:41',plays:913000,age:'1 week ago',category:'Food',video:'assets/videos/food.mp4',description:'Simple espresso workflow, milk texture and café-style presentation using realistic home equipment.',likes:46000},
{id:'v4',title:'What You Can Actually See Through a Backyard Telescope',creator:'lumen',thumb:'assets/thumbnails/thumb_space.jpg',duration:'18:06',plays:5100000,age:'3 weeks ago',category:'Science',video:'assets/videos/space.mp4',description:'A beginner-friendly tour of the Moon, bright stars and what a modest telescope can realistically reveal.',likes:192000},
{id:'v5',title:'A Calm Creator Desk for 2026',creator:'desk',thumb:'assets/thumbnails/thumb_creator.jpg',duration:'16:24',plays:1200000,age:'4 days ago',category:'Design',video:'assets/videos/creator.mp4',description:'A clean workspace focused on lighting, audio, storage and an editing setup that stays out of the way.',likes:71000},
{id:'v6',title:'Designing a Clean Workspace That Helps You Focus',creator:'desk',thumb:'assets/thumbnails/thumb_design.jpg',duration:'8:53',plays:314000,age:'8 days ago',category:'Design',video:'assets/videos/design.mp4',description:'Small layout, lighting and desk choices that reduce clutter and make focused work easier.',likes:13000},
{id:'v7',title:'Street Photography in the City: A 35mm Walk',creator:'grain',thumb:'assets/thumbnails/thumb_photo.jpg',duration:'12:47',plays:529000,age:'2 weeks ago',category:'Photography',video:'assets/videos/photo.mp4',description:'A city photo walk about timing, framing and reacting quickly without overthinking every shot.',likes:22000},
{id:'v8',title:'A Quiet Morning With Wild Deer',creator:'mossline',thumb:'assets/thumbnails/thumb_nature.jpg',duration:'10:12',plays:3400000,age:'6 days ago',category:'Nature',video:'assets/videos/nature.mp4',description:'A patient morning in the woods with a few unexpected wildlife moments and no staged encounters.',likes:144000},
{id:'v9',title:'Inside a Modern Lab: How Microscopes Reveal Cells',creator:'pocketlab',thumb:'assets/thumbnails/thumb_science.jpg',duration:'7:38',plays:764000,age:'1 day ago',category:'Science',video:'assets/videos/science.mp4',description:'A visual introduction to microscopy, sample preparation and how researchers observe structures too small for the eye.',likes:31000},
{id:'v10',title:'10 Minutes of Yoga to Reset Your Day',creator:'pocketlab',thumb:'assets/thumbnails/thumb_health.jpg',duration:'13:05',plays:446000,age:'3 days ago',category:'Fitness',video:'assets/videos/health.mp4',description:'A gentle outdoor mobility and balance session designed as a simple break from sitting.',likes:18000},
{id:'v11',title:'Build a Tiny Front-End Project, Start to Finish',creator:'desk',thumb:'assets/thumbnails/thumb_code.jpg',duration:'15:20',plays:284000,age:'9 days ago',category:'Technology',video:'assets/videos/code.mp4',description:'Plain HTML, CSS and JavaScript: plan a small page, build it in steps and tidy it up at the end.',likes:12000},
{id:'v12',title:'30-Minute Outdoor Run at an Easy Pace',creator:'pocketlab',thumb:'assets/thumbnails/thumb_fitness.jpg',duration:'30:00',plays:198000,age:'12 hours ago',category:'Fitness',video:'assets/videos/fitness.mp4',description:'A relaxed outdoor running session for an easy day, with a short preview clip in this demo.',likes:8400}
];

const clipItems=[
{id:'s1',title:'Espresso in 20 seconds ☕',creator:'mina',thumb:'assets/thumbnails/clip_1.jpg',plays:628000,likes:48000},
{id:'s2',title:'Street portrait setup',creator:'grain',thumb:'assets/thumbnails/clip_2.jpg',plays:813000,likes:72000},
{id:'s3',title:'Easy run motivation',creator:'pocketlab',thumb:'assets/thumbnails/clip_3.jpg',plays:1100000,likes:93000},
{id:'s4',title:'Tonight’s Moon through a lens',creator:'lumen',thumb:'assets/thumbnails/clip_4.jpg',plays:471000,likes:35000},
{id:'s5',title:'Simple studio portrait tip',creator:'grain',thumb:'assets/thumbnails/clip_5.jpg',plays:386000,likes:27000}
];

const now=Date.now();
const defaultState={
 session:null,localAccount:null,profile:null,following:['quietwatt','mina','desk','lumen','mossline','kestrel'],liked:[],saved:['v4'],
 history:[
  {id:'v5',progress:68,watchedAt:now-32*60*1000},
  {id:'v1',progress:27,watchedAt:now-4*60*60*1000},
  {id:'v3',progress:91,watchedAt:now-28*60*60*1000},
  {id:'v4',progress:43,watchedAt:now-3*24*60*60*1000}
 ],
 clipHistory:[
  {id:'s1',watchedAt:now-27*60*60*1000},
  {id:'s2',watchedAt:now-29*60*60*1000},
  {id:'s4',watchedAt:now-4*24*60*60*1000}
 ],comments:{},clipLikes:[],uploads:[],
 notifications:[
  {id:'n1',creator:'quietwatt',text:'posted: New battery test after 1,000 km',time:'2 hours ago',read:false},
  {id:'n2',creator:'desk',text:'replied to your comment on “A Calm Creator Desk”',time:'Yesterday',read:false},
  {id:'n3',creator:'mina',text:'posted a new café recipe',time:'2 days ago',read:true}
 ],
 settings:{dark:true,autoplay:false,focusFilter:false,historyPaused:false}
};
let state=loadState();

function copyState(v){return JSON.parse(JSON.stringify(v))}
function arr(v,fallback){return Array.isArray(v)?v:fallback}
function normalizeState(saved){
  const base=copyState(defaultState),src=saved&&typeof saved==='object'?saved:{};
  const merged={...base,...src,
    settings:{...base.settings,...(src.settings||{})},
    notifications:arr(src.notifications,base.notifications),
    comments:src.comments&&typeof src.comments==='object'?src.comments:{},
    uploads:arr(src.uploads,[]),liked:arr(src.liked,[]),saved:arr(src.saved,base.saved),
    following:arr(src.following,base.following),clipLikes:arr(src.clipLikes,[]),
    history:arr(src.history,base.history),clipHistory:arr(src.clipHistory,base.clipHistory)};
  merged.history=merged.history.filter(x=>x&&typeof x.id==='string').map(x=>({id:x.id,progress:Number.isFinite(+x.progress)?Math.max(0,Math.min(100,+x.progress)):0,watchedAt:Number.isFinite(+x.watchedAt)?+x.watchedAt:Date.now()}));
  merged.clipHistory=merged.clipHistory.filter(x=>x&&typeof x.id==='string').map(x=>({id:x.id,watchedAt:Number.isFinite(+x.watchedAt)?+x.watchedAt:Date.now()}));
  return merged;
}
function loadState(){
  let saved=null;
  try{saved=JSON.parse(localStorage.getItem(STORAGE)||'null')}catch(e){saved=null}
  return normalizeState(saved);
}
function save(){
  try{localStorage.setItem(STORAGE,JSON.stringify(state))}catch(e){toast('Browser storage is full. Remove large uploads or reset demo data.')}
}
function allVideos(){return [...state.uploads,...videos]}
function byId(id){return allVideos().find(v=>v.id===id)}
function cr(id){if(id==='me')return {...creators.me,...(state.profile||{})};return creators[id]||cr('me')}
function qp(name){return new URLSearchParams(location.search).get(name)}
function fmt(n){if(n>=1e6)return (n/1e6).toFixed(n>=1e7?0:1).replace('.0','')+'M';if(n>=1e3)return (n/1e3).toFixed(n>=1e5?0:1).replace('.0','')+'K';return String(n)}
function plays(n){return `${fmt(n)} plays`}
function followerCount(c){return c.followers+(state.following.includes(c.id)?1:0)}
function esc(s=''){return String(s).replace(/[&<>'"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[m]))}
function badge(c){return c.featured?'<span class="featured-badge" title="Featured creator">★</span>':''}

const icons={
 discover:'<circle cx="12" cy="12" r="8.8"/><path d="m15.4 8.6-2.1 4.7-4.7 2.1 2.1-4.7z"/>',
 clips:'<rect x="6.5" y="2.8" width="11" height="18.4" rx="3"/><path d="M12.9 7.6 10.4 12h3.2l-2.5 4.4"/>',
 following:'<circle cx="9" cy="8.5" r="3.2"/><path d="M3.3 19.2a5.7 5.7 0 0 1 11.4 0"/><path d="M15.6 5.7a3 3 0 0 1 0 5.6M17.6 14.3a5.2 5.2 0 0 1 3.1 4.9"/>',
 collection:'<rect x="3.5" y="8" width="17" height="12" rx="2.5"/><path d="M6 5h12M8.5 2.5h7"/>',
 history:'<path d="M3.5 5.5v5h5"/><path d="M4.7 10.5A8 8 0 1 0 7 6"/><path d="M12 8v4.5l3.5 2"/>',
 mypage:'<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><circle cx="12" cy="10" r="3"/><path d="M7 18a5.5 5.5 0 0 1 10 0"/>',
 settings:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
 play:'<path fill="currentColor" stroke="none" d="m9 7 9 5-9 5V7Z"/>',
 search:'<circle cx="10.8" cy="10.8" r="6.7"/><path d="m16 16 4.2 4.2"/>',
 create:'<path d="M12 5v14M5 12h14"/>',
 bell:'<path d="M18 9a6 6 0 0 0-12 0c0 5.5-2.4 6.6-2.4 8h16.8c0-1.4-2.4-2.5-2.4-8Z"/><path d="M9.5 20a2.7 2.7 0 0 0 5 0"/>',
 more:'<circle cx="5.5" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="18.5" cy="12" r="1.4" fill="currentColor" stroke="none"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
 logout:'<path d="M10 4H4v16h6M14 8l4 4-4 4M8 12h10"/>',
 share:'<path d="M12 3v12M8 7l4-4 4 4"/><path d="M5 12v7.5h14V12"/>',
 save:'<path d="M6 4h12v17l-6-4-6 4z"/>',
 comment:'<path d="M4 5h16v11H9l-5 4z"/>',
 spark:'<path d="m12 3.5 1.9 5.1 5.1 1.9-5.1 1.9-1.9 5.1-1.9-5.1-5.1-1.9 5.1-1.9z"/><path d="m18.5 16 .7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z"/>',
 trash:'<path d="M4 7h16M9 7V4h6v3M7 7l1 14h8l1-14M10 11v6M14 11v6"/>',
 upload:'<path d="m12 15.5V4M8 8l4-4 4 4M5 15.5v4.5h14v-4.5"/>',
 close:'<path d="M5 5l14 14M19 5 5 19"/>',
 moon:'<path d="M20 15.2A8.5 8.5 0 0 1 8.8 4 8.5 8.5 0 1 0 20 15.2Z"/>'
};
function icon(name,cls=''){return `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${icons[name]||icons.more}</svg>`}

function toast(msg){
 let stack=document.querySelector('.toast-stack');if(!stack){stack=document.createElement('div');stack.className='toast-stack';document.body.appendChild(stack)}
 const el=document.createElement('div');el.className='toast';el.textContent=msg;stack.appendChild(el);setTimeout(()=>el.remove(),2600);
}
function go(url){save();location.href=url}
function footerHTML(){return `<footer class="site-footer"><span>© 2026 NovaStream, a portfolio demo by Sabahat Atta</span><nav aria-label="About this demo"><a href="${PORTFOLIO_URL}" target="_blank" rel="noopener">Portfolio</a><a href="${REPO_URL}" target="_blank" rel="noopener">Source code</a></nav></footer>`}

function init(){
 document.body.classList.toggle('dark',!!state.settings.dark);
 const page=document.body.dataset.page;
 if(page==='login'){initLogin();return}
 if(!state.session){location.replace('index.html');return}
 renderShell(page);
 renderPage(page);
 bindShell();
}

function initLogin(){
 if(state.session){location.replace('discover.html');return}
 const form=document.getElementById('loginForm'),u=document.getElementById('username'),p=document.getElementById('password'),err=document.getElementById('loginError');
 document.getElementById('togglePassword').addEventListener('click',e=>{const show=p.type==='password';p.type=show?'text':'password';e.currentTarget.textContent=show?'Hide':'Show'});
 document.getElementById('fillDemo').addEventListener('click',()=>{u.value=DEMO_EMAIL;p.value=DEMO_PASS;err.textContent=''});
 form.addEventListener('submit',e=>{e.preventDefault();err.textContent='';const uv=u.value.trim().toLowerCase(),pv=p.value;
   const local=state.localAccount&&uv===state.localAccount.username&&pv===state.localAccount.password;
   if((uv===DEMO_EMAIL&&pv===DEMO_PASS)||local){state.session={username:uv,loginAt:Date.now()};save();go('discover.html')}
   else err.textContent='Those details do not match. Use the demo account shown above.';
 });
 document.getElementById('createDemoAccount').addEventListener('click',openSignup);
}

function openSignup(){
 const wrap=document.createElement('div');wrap.className='modal-backdrop';wrap.innerHTML=`<section class="modal" role="dialog" aria-modal="true" aria-labelledby="signupTitle"><div class="modal-head"><h2 id="signupTitle">Create a local demo account</h2><button class="icon-btn close-modal" aria-label="Close">${icon('close')}</button></div><form id="signupForm"><div class="modal-body"><p class="muted">Everything stays in this browser. Do not use a real password.</p><div class="field"><label for="suUser">Made-up email or username</label><input id="suUser" required minlength="3" autocomplete="off" placeholder="you@example.test"></div><div class="field"><label for="suPass">Demo password</label><input id="suPass" type="password" required minlength="6" autocomplete="new-password" placeholder="At least 6 characters"></div><p class="form-error" id="suError"></p></div><div class="modal-footer"><button class="secondary-btn close-modal" type="button">Cancel</button><button class="primary-btn" type="submit">Create demo account</button></div></form></section>`;
 document.body.appendChild(wrap);wrap.querySelectorAll('.close-modal').forEach(b=>b.onclick=()=>wrap.remove());wrap.onclick=e=>{if(e.target===wrap)wrap.remove()};
 wrap.querySelector('#signupForm').onsubmit=e=>{e.preventDefault();const user=wrap.querySelector('#suUser').value.trim().toLowerCase(),pass=wrap.querySelector('#suPass').value;if(user.length<3||pass.length<6){wrap.querySelector('#suError').textContent='Use at least 3 characters for the name and 6 for the password.';return}if(user===DEMO_EMAIL){wrap.querySelector('#suError').textContent='Choose a different name.';return}state.localAccount={username:user,password:pass};save();document.getElementById('username').value=user;document.getElementById('password').value=pass;wrap.remove();toast('Local demo account created. Select “Enter the demo”.')};
}

function nav(href,ico,label,active){return `<a class="nav-item ${active?'active':''}" href="${href}"${active?' aria-current="page"':''}><span class="nav-icon">${icon(ico)}</span><span>${label}</span></a>`}
function sidebar(page){const mine=page==='creator'&&(qp('id')||'me')==='me';return `<aside class="sidebar nova-sidebar" aria-label="Main navigation">
 <div class="nova-nav-stack">
  ${nav('discover.html','discover','Discover',page==='discover')}
  ${nav('following.html','following','Following',page==='following')}
  ${nav('clips.html','clips','Clips',page==='clips')}
  <div class="nova-nav-rule"></div>
  ${nav('collection.html','collection','Collection',page==='collection')}
  ${nav('history.html','history','History',page==='history')}
  ${nav('creator.html?id=me','mypage','My page',mine)}
  ${nav('preferences.html','settings','Preferences',page==='preferences')}
 </div>
 <div class="nova-sidebar-foot"><span class="status-pulse"></span><strong>NovaStream</strong><small>portfolio demo</small></div>
 </aside>`}
function mobileNav(page){const m=(href,ico,label,active)=>`<a href="${href}" class="${active?'active':''}"${active?' aria-current="page"':''}><span class="nav-icon">${icon(ico)}</span><span>${label}</span></a>`;
 return `<nav class="mobile-bottom" aria-label="Mobile navigation">${m('discover.html','discover','Discover',page==='discover')}${m('following.html','following','Following',page==='following')}${m('clips.html','clips','Clips',page==='clips')}${m('collection.html','collection','Collection',page==='collection')}${m('history.html','history','History',page==='history')}</nav>`}

function renderShell(page){
 const unread=state.notifications.filter(n=>!n.read).length;
 const q=page==='search'?(qp('q')||''):'';
 document.getElementById('app').innerHTML=`
  <header class="topbar nova-topbar"><div class="topbar-left"><a class="brand nova-brand" href="discover.html" aria-label="NovaStream discover"><span class="nova-mark"><span></span></span><span class="brand-copy"><b>NovaStream</b><small>portfolio demo</small></span></a></div>
  <div class="search-shell"><form class="search-form" id="topSearch" role="search"><span class="search-leading">${icon('search')}</span><input class="search-input" id="topSearchInput" aria-label="Search NovaStream" placeholder="Search videos, creators, topics" value="${esc(q)}"><button class="search-submit" aria-label="Search"><span>Find</span></button></form></div>
  <div class="topbar-right"><button class="create-pill nova-publish" data-upload aria-label="Publish a video"><span class="create-plus" aria-hidden="true">+</span><span>Publish</span></button><button class="icon-btn notifications-top" id="notifBtn" aria-label="Updates">${icon('bell')}${unread?`<span class="badge-dot">${unread>9?'9+':unread}</span>`:''}</button><button class="profile-chip" id="profileBtn" aria-label="Account menu"><img class="avatar" src="${esc(cr('me').avatar)}" alt=""><span>${esc(cr('me').name.split(' ')[0])}</span></button></div></header>
  ${sidebar(page)}<main class="app-main"><div id="pageContent" class="content"></div>${footerHTML()}</main>${mobileNav(page)}<div class="toast-stack"></div>`;
}

function bindShell(){
 document.getElementById('topSearch').onsubmit=e=>{e.preventDefault();const q=document.getElementById('topSearchInput').value.trim();if(q)go(`search.html?q=${encodeURIComponent(q)}`)};
 document.querySelectorAll('[data-upload]').forEach(b=>b.onclick=openUpload);
 document.getElementById('notifBtn').onclick=e=>{e.stopPropagation();toggleNotifications()};
 document.getElementById('profileBtn').onclick=e=>{e.stopPropagation();toggleProfileMenu()};
 document.addEventListener('click',e=>{if(!e.target.closest('.dropdown'))document.querySelectorAll('.dropdown').forEach(x=>x.remove())});
}

function toggleNotifications(){
 const had=document.querySelector('.dropdown.updates-menu');document.querySelectorAll('.dropdown').forEach(x=>x.remove());if(had)return;
 const d=document.createElement('div');d.className='dropdown updates-menu';d.innerHTML=`<div class="dropdown-head">Updates</div>${state.notifications.map(n=>`<a class="dropdown-item" href="creator.html?id=${encodeURIComponent(n.creator)}"><img class="avatar md" src="${esc(cr(n.creator).avatar)}" alt=""><div class="grow"><div><strong>${esc(cr(n.creator).name)}</strong> ${esc(n.text)}</div><small>${esc(n.time)}${n.read?'':' · New'}</small></div></a>`).join('')}`;document.body.appendChild(d);state.notifications.forEach(n=>n.read=true);save();document.querySelector('.badge-dot')?.remove();
}
function accountItem(ico,label,id){return `<button class="account-row" id="${id}" type="button"><span class="account-icon">${icon(ico)}</span><span>${label}</span></button>`}
function toggleProfileMenu(){
 const had=document.querySelector('.dropdown.account-menu');document.querySelectorAll('.dropdown').forEach(x=>x.remove());if(had)return;
 const me=cr('me'),d=document.createElement('div');d.className='dropdown account-menu nova-account-menu';d.innerHTML=`
  <div class="account-head"><img class="avatar lg" src="${esc(me.avatar)}" alt=""><div class="grow"><strong>${esc(me.name)}</strong><small>Local demo profile · ${esc(state.session?.username||DEMO_EMAIL)}</small><a href="creator.html?id=me">Open my page</a></div></div>
  <div class="menu-divider"></div>
  ${accountItem('upload','Publish a video','menuPublish')}${accountItem('save','Saved collection','menuSaved')}${accountItem('history','Watch history','menuHistory')}
  <div class="menu-divider"></div>
  ${accountItem('moon',`Theme: ${state.settings.dark?'Midnight':'Daylight'}`,'menuTheme')}${accountItem('settings','Preferences','menuPrefs')}${accountItem('logout','Sign out of the demo','menuLogout')}`;
 document.body.appendChild(d);
 d.querySelector('#menuPublish').onclick=()=>{d.remove();openUpload()};
 d.querySelector('#menuSaved').onclick=()=>go('collection.html#saved');
 d.querySelector('#menuHistory').onclick=()=>go('history.html');
 d.querySelector('#menuPrefs').onclick=()=>go('preferences.html');
 d.querySelector('#menuTheme').onclick=()=>{state.settings.dark=!state.settings.dark;save();document.body.classList.toggle('dark',state.settings.dark);d.remove();toggleProfileMenu()};
 d.querySelector('#menuLogout').onclick=()=>{state.session=null;save();go('index.html')};
}

function renderPage(page){
 const renders={discover:renderDiscover,clips:renderClips,following:renderFollowing,search:renderSearch,watch:renderWatch,creator:renderCreator,collection:renderCollection,history:renderHistory,preferences:renderPreferences};
 (renders[page]||renderDiscover)();
}

function videoCard(v,showAvatar=true){
 const c=cr(v.creator),progress=state.history.find(h=>h.id===v.id)?.progress||0,isSaved=state.saved.includes(v.id);
 return `<article class="video-card" data-video="${esc(v.id)}" tabindex="0"><div class="thumb-wrap"><img class="thumb" loading="lazy" src="${esc(v.thumb)}" alt=""><div class="thumb-actions"><button class="thumb-action ${isSaved?'on':''}" data-quick-save="${esc(v.id)}" title="${isSaved?'Remove from saved':'Save for later'}" aria-label="${isSaved?'Remove from saved':'Save for later'}">${icon('save')}</button></div><span class="duration">${esc(v.duration)}</span>${progress?`<span class="watch-progress"><span style="width:${Math.min(100,progress)}%"></span></span>`:''}</div><div class="video-meta">${showAvatar?`<a href="creator.html?id=${encodeURIComponent(v.creator)}" onclick="event.stopPropagation()"><img class="avatar md" src="${esc(c.avatar)}" alt="${esc(c.name)}"></a>`:''}<div><h3 class="video-title">${esc(v.title)}</h3><div class="creator-line">${esc(c.name)}${badge(c)}</div><div class="stats-line">${plays(v.plays)} · ${esc(v.age)}</div></div></div></article>`
}
function bindVideoCards(root=document){
 root.querySelectorAll('[data-video]').forEach(card=>{const open=()=>go(`watch.html?id=${encodeURIComponent(card.dataset.video)}`);card.onclick=e=>{if(!e.target.closest('a,button'))open()};card.onkeydown=e=>{if(e.key==='Enter'&&e.target===card)open()}});
 root.querySelectorAll('[data-quick-save]').forEach(b=>b.onclick=e=>{e.stopPropagation();const id=b.dataset.quickSave;toggleArray('saved',id);const on=state.saved.includes(id);b.classList.toggle('on',on);b.title=on?'Remove from saved':'Save for later';b.setAttribute('aria-label',b.title);toast(on?'Saved to your collection':'Removed from your collection')});
}
const CHIPS=['All picks','Travel','Tech','Food','Science','Design','Photography','Nature','Fitness','Newest','In progress'];
function chipRow(active='All picks'){return `<div class="chips nova-chips" role="toolbar" aria-label="Filter picks">${CHIPS.map(c=>`<button class="chip ${c===active?'active':''}" data-chip="${c}" aria-pressed="${c===active}">${c}</button>`).join('')}</div>`}
function heroCard(v){const c=cr(v.creator);return `<article class="nova-hero" data-video="${esc(v.id)}" tabindex="0"><div class="nova-hero-media"><img src="${esc(v.thumb)}" alt=""><span class="hero-duration">${esc(v.duration)}</span><span class="hero-play">${icon('play')}</span></div><div class="nova-hero-copy"><span class="eyebrow">FEATURED PICK</span><h2>${esc(v.title)}</h2><p>${esc(v.description)}</p><div class="hero-creator"><img class="avatar md" src="${esc(c.avatar)}" alt=""><div><strong>${esc(c.name)}</strong><span>${plays(v.plays)} · ${esc(v.age)}</span></div></div></div></article>`}
function creatorRail(){const ids=state.following.filter(id=>creators[id]).slice(0,6);return `<section class="creator-rail"><div class="creator-rail-head"><div><span class="eyebrow">YOUR CIRCLE</span><h2>Creators you follow</h2></div><a href="following.html">View all</a></div>${ids.length?`<div class="creator-bubbles">${ids.map(id=>{const c=cr(id);return `<a class="creator-bubble" href="creator.html?id=${id}"><span class="avatar-ring"><img src="${esc(c.avatar)}" alt=""></span><strong>${esc(c.name.split(' ')[0])}</strong><small>${fmt(followerCount(c))}</small></a>`}).join('')}</div>`:'<p class="muted">Follow a creator to see them here.</p>'}</section>`}
function clipTile(s){return `<article class="clip-tile" data-clip="${esc(s.id)}" tabindex="0"><div class="clip-cover"><img loading="lazy" src="${esc(s.thumb)}" alt=""></div><h3>${esc(s.title)}</h3><p>${plays(s.plays)}</p></article>`}
function renderDiscover(){
 const pc=document.getElementById('pageContent');const source=allVideos(),featured=videos[7],rest=source.filter(v=>v.id!==featured.id),fresh=rest.slice(0,6),more=rest.slice(6);
 pc.innerHTML=`<section class="home-intro"><div><span class="eyebrow">CURATED FOR YOU</span><h1>Discover something worth your time.</h1><p>Fresh stories, practical ideas and creators you already enjoy, picked for a slower kind of watching.</p></div><div class="mood-card"><span>Today’s mix</span><strong>Learn · Explore · Create</strong></div></section>${creatorRail()}<section class="hero-layout">${heroCard(featured)}<div class="hero-side">${fresh.slice(0,2).map(v=>`<article class="hero-mini" data-video="${esc(v.id)}" tabindex="0"><img src="${esc(v.thumb)}" alt=""><div><span class="eyebrow">${esc(v.category)}</span><h3>${esc(v.title)}</h3><p>${esc(cr(v.creator).name)} · ${esc(v.age)}</p></div></article>`).join('')}</div></section>${chipRow()}<div class="section-heading"><div><span class="eyebrow">FRESH PICKS</span><h2 id="gridTitle">Recommended today</h2></div><button class="soft-action" id="shuffleMix">Shuffle mix</button></div><section id="homeGrid" class="video-grid nova-grid">${fresh.map(v=>videoCard(v)).join('')}</section><section class="clips-shelf nova-clips"><div class="shelf-head"><div><span class="eyebrow">QUICK WATCH</span><h2 class="section-title"><span class="clips-badge"><span class="clips-glyph">${icon('clips')}</span> Clips</span></h2></div><a class="soft-link" href="clips.html">Open Clips</a></div><div class="clip-strip">${clipItems.map(clipTile).join('')}</div></section>${more.length?`<div class="section-heading"><div><span class="eyebrow">KEEP EXPLORING</span><h2>More on NovaStream</h2></div></div><section class="video-grid nova-grid">${more.map(v=>videoCard(v)).join('')}</section>`:''}`;
 bindVideoCards(pc);
 const grid=pc.querySelector('#homeGrid');
 const paint=list=>{grid.innerHTML=list.length?list.slice(0,6).map(v=>videoCard(v)).join(''):'<div class="empty-state slim"><h2>Nothing here yet</h2><p>Try another topic.</p></div>';bindVideoCards(grid)};
 pc.querySelectorAll('[data-chip]').forEach(b=>b.onclick=()=>{pc.querySelectorAll('.chip').forEach(x=>{x.classList.remove('active');x.setAttribute('aria-pressed','false')});b.classList.add('active');b.setAttribute('aria-pressed','true');const cat=b.dataset.chip;let list=rest;
   if(cat==='Tech')list=source.filter(v=>v.category==='Technology');else if(['Travel','Food','Science','Design','Photography','Nature','Fitness'].includes(cat))list=source.filter(v=>v.category===cat);else if(cat==='Newest')list=source.slice().reverse();else if(cat==='In progress')list=source.filter(v=>state.history.some(h=>h.id===v.id&&h.progress<100));
   pc.querySelector('#gridTitle').textContent=cat==='All picks'?'Recommended today':cat;paint(list)});
 pc.querySelector('#shuffleMix').onclick=()=>{const l=rest.slice();for(let i=l.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[l[i],l[j]]=[l[j],l[i]]}paint(l);toast('Mix shuffled')};
 pc.querySelectorAll('[data-clip]').forEach(x=>{const open=()=>go(`clips.html?clip=${encodeURIComponent(x.dataset.clip)}`);x.onclick=open;x.onkeydown=e=>{if(e.key==='Enter')open()}});
}

function renderFollowing(){
 const pc=document.getElementById('pageContent');const ids=state.following.filter(id=>creators[id]);const list=allVideos().filter(v=>ids.includes(v.creator));
 pc.innerHTML=`<header class="page-head"><span class="eyebrow">YOUR CIRCLE</span><h1 class="page-title">Following</h1></header>${ids.length?`<div class="following-strip">${ids.map(id=>{const c=cr(id);return `<a class="following-chip" href="creator.html?id=${id}"><img class="avatar sm" src="${esc(c.avatar)}" alt=""><span>${esc(c.name)}</span></a>`}).join('')}</div>`:''}${list.length?`<h2 class="section-title">Latest from creators you follow</h2><div class="video-grid">${list.map(v=>videoCard(v)).join('')}</div>`:`<div class="empty-state"><div class="empty-icon">${icon('following')}</div><h2>Your following feed is quiet</h2><p>Follow creators from a video or creator page to build this feed.</p><a class="primary-btn" href="discover.html">Discover creators</a></div>`}`;
 bindVideoCards(pc);
}

function renderSearch(){
 const raw=(qp('q')||'').trim(),q=raw.toLowerCase();const list=allVideos().filter(v=>!q||[v.title,v.category,cr(v.creator).name,v.description].join(' ').toLowerCase().includes(q));
 const people=Object.values(creators).filter(c=>c.id!=='me'&&q&&(c.name+' '+c.bio).toLowerCase().includes(q));
 const pc=document.getElementById('pageContent');
 pc.innerHTML=`<header class="page-head"><span class="eyebrow">SEARCH</span><h1 class="page-title">${q?`Results for “${esc(raw)}”`:'Everything on NovaStream'}</h1><p class="muted">${list.length} video${list.length===1?'':'s'}${people.length?` · ${people.length} creator${people.length===1?'':'s'}`:''}</p></header>${people.length?`<div class="following-strip">${people.map(c=>`<a class="following-chip" href="creator.html?id=${c.id}"><img class="avatar sm" src="${esc(c.avatar)}" alt=""><span>${esc(c.name)}</span></a>`).join('')}</div>`:''}<div class="results-list">${list.map(resultCard).join('')}</div>${!list.length?`<div class="empty-state"><div class="empty-icon">${icon('search')}</div><h2>No results found</h2><p>Try different keywords or a broader topic.</p></div>`:''}`;
 bindVideoCards(pc);
}
function resultCard(v){const c=cr(v.creator);return `<article class="result-card" data-video="${esc(v.id)}" tabindex="0"><div class="thumb-wrap"><img class="thumb" src="${esc(v.thumb)}" alt=""><span class="duration">${esc(v.duration)}</span></div><div><span class="eyebrow">${esc(v.category)}</span><h2 class="result-title">${esc(v.title)}</h2><div class="stats-line">${plays(v.plays)} · ${esc(v.age)}</div><div class="result-creator"><img class="avatar sm" src="${esc(c.avatar)}" alt=""> ${esc(c.name)} ${badge(c)}</div><p class="result-desc">${esc(v.description)}</p></div></article>`}

function renderWatch(){
 const v=byId(qp('id'))||videos[0],c=cr(v.creator);recordHistory(v.id);
 const liked=state.liked.includes(v.id),isSaved=state.saved.includes(v.id),following=state.following.includes(c.id);const list=allVideos().filter(x=>x.id!==v.id).slice(0,8);
 const pc=document.getElementById('pageContent');
 pc.innerHTML=`<div class="watch-layout"><section class="watch-content"><div class="player"><video id="player" controls playsinline preload="metadata" poster="${esc(v.thumb)}" ${state.settings.autoplay?'autoplay muted':''}><source src="${esc(v.video||'assets/videos/creator.mp4')}" type="video/mp4">Your browser cannot play this preview.</video></div>
 <div class="watch-head"><span class="eyebrow">${esc(v.category)} · ${esc(v.age)}</span><h1 class="watch-title">${esc(v.title)}</h1><div class="stats-line">${plays(v.plays)} · ${fmt(v.likes+(liked?1:0))} likes · ${esc(v.duration)} full length (8-second preview in this demo)</div></div>
 <div class="watch-bar"><div class="creator-box"><a href="creator.html?id=${encodeURIComponent(c.id)}"><img class="avatar md" src="${esc(c.avatar)}" alt=""></a><div class="grow"><a class="creator-name" href="creator.html?id=${encodeURIComponent(c.id)}">${esc(c.name)} ${badge(c)}</a><div class="follower-count"><span id="followerCount">${fmt(followerCount(c))}</span> followers</div></div>${c.id!=='me'?`<button id="followBtn" class="follow-btn ${following?'is-following':''}" aria-pressed="${following}">${following?'Following':'Follow'}</button>`:''}</div>
 <div class="watch-actions"><button class="pill-btn ${liked?'active':''}" id="likeBtn" aria-pressed="${liked}">${icon('spark')} <span>${liked?'Liked':'Like'}</span></button><button class="pill-btn ${isSaved?'active':''}" id="saveBtn" aria-pressed="${isSaved}">${icon('save')} ${isSaved?'Saved':'Save'}</button><button class="pill-btn" id="shareBtn">${icon('share')} Copy link</button></div></div>
 <div class="description-box"><strong>About this video</strong><p>${esc(v.description)}</p></div>${commentsHTML(v)}</section>
 <aside class="watch-side"><h2 class="side-title">Up next</h2><div class="side-list">${list.map(sideVideo).join('')}</div></aside></div>`;
 bindVideoCards(pc);
 const player=document.getElementById('player');player.addEventListener('timeupdate',()=>{if(player.duration&&isFinite(player.duration))updateProgress(v.id,Math.round(player.currentTime/player.duration*100))});player.addEventListener('ended',()=>{updateProgress(v.id,100,true);if(state.settings.autoplay&&list[0])go(`watch.html?id=${encodeURIComponent(list[0].id)}`)});
 document.getElementById('likeBtn').onclick=()=>{toggleArray('liked',v.id);renderWatch()};
 document.getElementById('saveBtn').onclick=()=>{toggleArray('saved',v.id);toast(state.saved.includes(v.id)?'Saved to your collection':'Removed from your collection');renderWatch()};
 document.getElementById('shareBtn').onclick=async()=>{try{await navigator.clipboard.writeText(location.href);toast('Link copied')}catch(e){toast('Copy this link from the address bar')}};
 const fb=document.getElementById('followBtn');if(fb)fb.onclick=()=>{toggleArray('following',c.id);toast(state.following.includes(c.id)?`Following ${c.name}`:`Unfollowed ${c.name}`);renderWatch()};
 bindComments(v);
}
function sideVideo(v){return `<article class="side-video" data-video="${esc(v.id)}" tabindex="0"><div class="thumb-wrap"><img class="thumb" loading="lazy" src="${esc(v.thumb)}" alt=""><span class="duration">${esc(v.duration)}</span></div><div><h3 class="video-title">${esc(v.title)}</h3><div class="creator-line">${esc(cr(v.creator).name)}</div><div class="stats-line">${plays(v.plays)}</div></div></article>`}
function commentsHTML(v){
 const samples=[{author:'Tamsin O.',avatar:'assets/avatars/avatar_2.jpg',text:'The pacing and visuals in this one are excellent. Watched all the way through.',time:'1 day ago',likes:184},{author:'Idris K.',avatar:'assets/avatars/avatar_6.jpg',text:'That middle section was the part I needed. Great breakdown.',time:'2 days ago',likes:61}];
 const all=[...(state.comments[v.id]||[]),...samples];
 return `<section class="comments" aria-labelledby="discussionTitle"><div class="comment-head"><h2 id="discussionTitle">Discussion</h2><span class="count-pill">${all.length}</span></div><form class="comment-form" id="commentForm"><img class="avatar md" src="${esc(cr('me').avatar)}" alt=""><div><label class="sr-only" for="commentText">Your comment</label><textarea id="commentText" placeholder="Share a thought about this video" maxlength="500"></textarea><div class="comment-buttons"><button type="button" class="secondary-btn" id="cancelComment">Clear</button><button type="submit" class="primary-btn">Post</button></div></div></form><div id="commentList">${all.map(x=>`<div class="comment"><img class="avatar md" src="${esc(x.avatar)}" alt=""><div><div class="comment-author">${esc(x.author)}<span class="comment-time">${esc(x.time)}</span></div><div class="comment-text">${esc(x.text)}</div><div class="comment-actions">${x.likes||0} found this helpful</div></div></div>`).join('')}</div></section>`}
function bindComments(v){document.getElementById('cancelComment').onclick=()=>document.getElementById('commentText').value='';document.getElementById('commentForm').onsubmit=e=>{e.preventDefault();const t=document.getElementById('commentText').value.trim();if(!t)return;state.comments[v.id]=state.comments[v.id]||[];state.comments[v.id].unshift({author:cr('me').name,avatar:cr('me').avatar,text:t,time:'Just now',likes:0});save();toast('Comment posted');renderWatch()}}
function toggleArray(key,id){const a=state[key];const i=a.indexOf(id);if(i>=0)a.splice(i,1);else a.push(id);save()}
function recordHistory(id){if(state.settings.historyPaused)return;const i=state.history.findIndex(h=>h.id===id);if(i>=0){const old=state.history.splice(i,1)[0];state.history.unshift({...old,watchedAt:Date.now()})}else state.history.unshift({id,progress:4,watchedAt:Date.now()});state.history=state.history.slice(0,80);save()}
function updateProgress(id,p,force){if(state.settings.historyPaused)return;const h=state.history.find(x=>x.id===id);if(h&&(force||Math.abs((h.progress||0)-p)>5)){h.progress=p;save()}}
function recordClipHistory(id){if(state.settings.historyPaused)return;const i=state.clipHistory.findIndex(h=>h.id===id);if(i>=0)state.clipHistory.splice(i,1);state.clipHistory.unshift({id,watchedAt:Date.now()});state.clipHistory=state.clipHistory.slice(0,40);save()}

function renderClips(){
 const requested=qp('clip');
 const ordered=requested&&clipItems.some(x=>x.id===requested)?[clipItems.find(x=>x.id===requested),...clipItems.filter(x=>x.id!==requested)]:clipItems;
 const pc=document.getElementById('pageContent');
 pc.innerHTML=`<header class="page-head"><span class="eyebrow">QUICK WATCH</span><h1 class="page-title">Clips</h1><p class="muted">Short moments from creators on NovaStream. Select a clip to mark it as watched.</p></header><div class="clips-feed">${ordered.map(s=>{const c=cr(s.creator),liked=state.clipLikes.includes(s.id),fol=state.following.includes(c.id);return `<article class="clip-card ${s.id===requested?'highlight':''}" data-clip-view="${esc(s.id)}"><div class="clip-media" role="button" tabindex="0" aria-label="Watch clip: ${esc(s.title)}"><img src="${esc(s.thumb)}" alt=""><span class="clip-plays">${plays(s.plays)}</span></div><div class="clip-body"><h2>${esc(s.title)}</h2><div class="clip-author"><a href="creator.html?id=${encodeURIComponent(c.id)}"><img class="avatar sm" src="${esc(c.avatar)}" alt=""></a><a class="grow ellipsis" href="creator.html?id=${encodeURIComponent(c.id)}">${esc(c.name)}</a><button class="follow-btn small ${fol?'is-following':''}" data-clip-follow="${c.id}">${fol?'Following':'Follow'}</button></div><div class="clip-actions"><button data-clip-like="${esc(s.id)}" class="${liked?'active':''}" aria-pressed="${liked}" aria-label="Like">${icon('spark')}<span>${fmt(s.likes+(liked?1:0))}</span></button><button data-clip-comment="${esc(s.id)}" aria-label="Discussion">${icon('comment')}<span>${fmt(Math.round(s.likes/24))}</span></button><button data-clip-share="${esc(s.id)}" aria-label="Copy clip link">${icon('share')}<span>Link</span></button></div></div></article>`}).join('')}</div>`;
 pc.querySelectorAll('[data-clip-like]').forEach(b=>b.onclick=()=>{recordClipHistory(b.dataset.clipLike);toggleArray('clipLikes',b.dataset.clipLike);renderClips()});
 pc.querySelectorAll('[data-clip-follow]').forEach(b=>b.onclick=()=>{toggleArray('following',b.dataset.clipFollow);renderClips()});
 pc.querySelectorAll('[data-clip-comment]').forEach(b=>b.onclick=()=>{recordClipHistory(b.dataset.clipComment);toast('Discussion is open on full videos in this demo.')});
 pc.querySelectorAll('[data-clip-share]').forEach(b=>b.onclick=async()=>{recordClipHistory(b.dataset.clipShare);const link=`${location.href.split('?')[0]}?clip=${encodeURIComponent(b.dataset.clipShare)}`;try{await navigator.clipboard.writeText(link);toast('Clip link copied')}catch(e){toast('Clip link ready')}});
 pc.querySelectorAll('.clip-media').forEach(m=>{const id=m.closest('[data-clip-view]').dataset.clipView;const mark=()=>{recordClipHistory(id);m.classList.add('seen');toast('Added to your Clips history')};m.onclick=mark;m.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();mark()}}});
 if(requested)recordClipHistory(requested);
}

function dayBucket(ts){
 const d=new Date(ts||0),today=new Date();
 const startToday=new Date(today.getFullYear(),today.getMonth(),today.getDate()).getTime();
 if(d.getTime()>=startToday)return 'Today';
 if(d.getTime()>=startToday-86400000)return 'Yesterday';
 return 'Earlier';
}
function watchedLabel(ts){
 const diff=Math.max(0,Date.now()-(ts||Date.now()));
 if(diff<60*60*1000){const m=Math.max(1,Math.floor(diff/60000));return `${m} min ago`}
 if(diff<24*60*60*1000){const h=Math.max(1,Math.floor(diff/3600000));return `${h} hr${h===1?'':'s'} ago`}
 const days=Math.max(1,Math.floor(diff/86400000));if(days<7)return `${days} day${days===1?'':'s'} ago`;
 return new Date(ts).toLocaleDateString(undefined,{month:'short',day:'numeric'});
}
function historyVideoRow(entry){
 const v=byId(entry.id);if(!v)return '';const c=cr(v.creator),p=Math.max(0,Math.min(100,entry.progress||0)),isSaved=state.saved.includes(v.id);
 return `<article class="history-video-row" data-history-video="${esc(v.id)}"><div class="history-thumb"><img src="${esc(v.thumb)}" alt=""><span class="duration">${esc(v.duration)}</span>${p?`<span class="watch-progress"><span style="width:${p}%"></span></span>`:''}</div><div class="history-copy"><span class="history-kicker">${esc(v.category)} · ${watchedLabel(entry.watchedAt)}</span><h3>${esc(v.title)}</h3><p>${esc(c.name)} ${badge(c)} · ${p}% watched</p><p class="history-desc">${esc(v.description)}</p></div><div class="history-row-actions"><button class="icon-btn history-remove" data-remove-history="${esc(v.id)}" title="Remove from history" aria-label="Remove from history">${icon('close')}</button><button class="icon-btn" data-history-more="${esc(v.id)}" aria-label="More options" aria-expanded="false">${icon('more')}</button><div class="history-inline-menu" data-history-menu="${esc(v.id)}" hidden><button data-history-action="save" data-id="${esc(v.id)}">${icon('save')}<span>${isSaved?'Remove from collection':'Save for later'}</span></button><button data-history-action="creator" data-id="${esc(v.id)}">${icon('user')}<span>Open creator</span></button><button data-history-action="copy" data-id="${esc(v.id)}">${icon('share')}<span>Copy video link</span></button><button data-history-action="remove" data-id="${esc(v.id)}">${icon('trash')}<span>Remove from history</span></button></div></div></article>`;
}
function historyClipCard(entry){
 const s=clipItems.find(x=>x.id===entry.id);if(!s)return '';const c=cr(s.creator);
 return `<article class="history-clip-card" data-history-clip="${esc(s.id)}" tabindex="0"><div class="history-clip-cover"><img src="${esc(s.thumb)}" alt=""><span class="clip-open-badge">Open clip</span><button class="history-clip-remove" data-remove-clip="${esc(s.id)}" aria-label="Remove clip from history">${icon('close')}</button></div><h3>${esc(s.title)}</h3><p>${esc(c.name)} · ${plays(s.plays)}</p><span>${watchedLabel(entry.watchedAt)}</span></article>`;
}
function renderHistory(){
 const pc=document.getElementById('pageContent');
 let filter='all',query='';
 const paused=state.settings.historyPaused;
 pc.innerHTML=`<div class="history-layout nova-history-layout"><section class="history-main"><header class="history-head"><span class="eyebrow">YOUR ACTIVITY</span><div class="history-title-row"><div><h1>Watch history</h1><p>Continue videos, revisit recent Clips, or manage what NovaStream remembers in this browser.</p></div><div class="history-counts" id="historyCounts"></div></div><div class="history-filters" role="tablist" aria-label="History type"><button class="history-filter active" data-history-filter="all" role="tab" aria-selected="true">Everything</button><button class="history-filter" data-history-filter="videos" role="tab" aria-selected="false">Videos</button><button class="history-filter" data-history-filter="clips" role="tab" aria-selected="false">Clips</button></div></header><div id="historyTimeline"></div></section><aside class="history-tools nova-history-tools"><div class="history-search-box">${icon('search')}<input id="historySearch" aria-label="Search your history" placeholder="Search your history"><button class="history-search-clear" id="historySearchClear" aria-label="Clear history search" hidden>${icon('close')}</button></div><div class="history-tool-group"><button class="history-tool" id="clearHistory">${icon('trash')}<span><strong>Clear history</strong><small>Remove videos and Clips from this browser</small></span></button><button class="history-tool" id="pauseHistory">${icon('history')}<span><strong>${paused?'Resume':'Pause'} history</strong><small>${paused?'New views are not being saved':'Stop saving new views for a while'}</small></span></button><button class="history-tool" id="manageHistory">${icon('settings')}<span><strong>Playback preferences</strong><small>Theme, autoplay and demo data</small></span></button></div><div class="history-activity"><span class="eyebrow">MORE ACTIVITY</span><button data-activity="comments">My comments <span>${Object.values(state.comments||{}).reduce((n,a)=>n+(Array.isArray(a)?a.length:0),0)}</span></button><button data-activity="likes">Likes <span>${state.liked.length+state.clipLikes.length}</span></button><button data-activity="updates">Creator updates <span>${state.notifications.length}</span></button></div><div id="historyActivityPanel"></div><div class="history-status ${paused?'paused':''}"><span class="status-pulse"></span><div><strong>${paused?'History paused':'History is on'}</strong><small>${paused?'Watching will not add new items until resumed.':'Views and playback progress are saved locally.'}</small></div></div></aside></div>`;
 const counts=document.getElementById('historyCounts');
 const entries=()=>({videos:state.history.filter(h=>byId(h.id)).slice().sort((a,b)=>(b.watchedAt||0)-(a.watchedAt||0)),clips:state.clipHistory.filter(h=>clipItems.some(s=>s.id===h.id)).slice().sort((a,b)=>(b.watchedAt||0)-(a.watchedAt||0))});
 const matchesVideo=h=>{const v=byId(h.id);return !query||(v&&`${v.title} ${cr(v.creator).name} ${v.category} ${v.description}`.toLowerCase().includes(query))};
 const matchesClip=h=>{const s=clipItems.find(x=>x.id===h.id);return !query||(s&&`${s.title} ${cr(s.creator).name}`.toLowerCase().includes(query))};
 function removeVideo(id){state.history=state.history.filter(h=>h.id!==id);save();paint();toast('Removed from history')}
 function bindRows(){
  pc.querySelectorAll('[data-history-video]').forEach(row=>row.onclick=e=>{if(!e.target.closest('button,.history-inline-menu'))go(`watch.html?id=${encodeURIComponent(row.dataset.historyVideo)}`)});
  pc.querySelectorAll('[data-history-clip]').forEach(card=>{const open=()=>go(`clips.html?clip=${encodeURIComponent(card.dataset.historyClip)}`);card.onclick=e=>{if(!e.target.closest('button'))open()};card.onkeydown=e=>{if(e.key==='Enter')open()}});
  pc.querySelectorAll('[data-remove-history]').forEach(b=>b.onclick=e=>{e.stopPropagation();removeVideo(b.dataset.removeHistory)});
  pc.querySelectorAll('[data-remove-clip]').forEach(b=>b.onclick=e=>{e.stopPropagation();state.clipHistory=state.clipHistory.filter(h=>h.id!==b.dataset.removeClip);save();paint();toast('Clip removed from history')});
  pc.querySelectorAll('[data-history-more]').forEach(b=>b.onclick=e=>{e.stopPropagation();const menu=pc.querySelector(`[data-history-menu="${b.dataset.historyMore}"]`),opening=menu.hidden;pc.querySelectorAll('.history-inline-menu').forEach(x=>x.hidden=true);pc.querySelectorAll('[data-history-more]').forEach(x=>x.setAttribute('aria-expanded','false'));menu.hidden=!opening;b.setAttribute('aria-expanded',opening?'true':'false')});
  pc.querySelectorAll('[data-history-action]').forEach(b=>b.onclick=async e=>{e.stopPropagation();const id=b.dataset.id,action=b.dataset.historyAction,v=byId(id);if(!v)return;if(action==='remove'){removeVideo(id);return}if(action==='save'){toggleArray('saved',id);paint();toast(state.saved.includes(id)?'Saved to your collection':'Removed from your collection');return}if(action==='creator'){go(`creator.html?id=${encodeURIComponent(v.creator)}`);return}if(action==='copy'){const link=`${location.href.split('history.html')[0]}watch.html?id=${encodeURIComponent(id)}`;try{await navigator.clipboard.writeText(link);toast('Video link copied')}catch(err){toast('Video link ready to share')}}});
 }
 function paint(){
  const data=entries();
  counts.innerHTML=`<span><strong>${data.videos.length}</strong> videos</span><span><strong>${data.clips.length}</strong> clips</span>`;
  const blocks=[];
  ['Today','Yesterday','Earlier'].forEach(label=>{
   const vids=filter==='clips'?[]:data.videos.filter(h=>dayBucket(h.watchedAt)===label).filter(matchesVideo);
   const clips=filter==='videos'?[]:data.clips.filter(h=>dayBucket(h.watchedAt)===label).filter(matchesClip);
   if(!vids.length&&!clips.length)return;
   blocks.push(`<section class="history-day"><h2>${label}</h2>${vids.length?`<div class="history-video-list">${vids.map(historyVideoRow).join('')}</div>`:''}${clips.length?`<div class="history-clips-head"><div><span class="clips-spark">${icon('clips')}</span><strong>Clips</strong></div><span>${clips.length} viewed</span></div><div class="history-clip-grid">${clips.map(historyClipCard).join('')}</div>`:''}</section>`);
  });
  document.getElementById('historyTimeline').innerHTML=blocks.join('')||`<div class="empty-state history-empty"><div class="empty-icon">${icon('history')}</div><h2>${query?'No matching history':'Your history is empty'}</h2><p>${query?'Try another title, creator or topic.':'Videos and Clips you watch will appear here.'}</p><a class="primary-btn" href="discover.html">Discover videos</a></div>`;
  bindRows();
 }
 function showActivity(kind){
  const panel=document.getElementById('historyActivityPanel');let html='';
  if(kind==='comments'){
   const rows=[];Object.entries(state.comments||{}).forEach(([id,list])=>(list||[]).forEach(x=>{const v=byId(id);if(v)rows.push(`<button class="activity-row" data-open-video="${esc(id)}"><strong>${esc(x.text)}</strong><span>on ${esc(v.title)}</span></button>`)}));
   html=rows.join('')||'<p class="activity-empty">No comments yet.</p>';
  }else if(kind==='likes'){
   html=[...state.liked.filter(id=>byId(id)).map(id=>`<button class="activity-row" data-open-video="${esc(id)}"><strong>Liked video</strong><span>${esc(byId(id).title)}</span></button>`),...state.clipLikes.filter(id=>clipItems.some(s=>s.id===id)).map(id=>`<button class="activity-row" data-open-clip="${esc(id)}"><strong>Liked clip</strong><span>${esc(clipItems.find(s=>s.id===id).title)}</span></button>`)].join('')||'<p class="activity-empty">No likes yet.</p>';
  }else{
   html=state.notifications.map(n=>`<div class="activity-row static"><strong>${esc(cr(n.creator).name)}</strong><span>${esc(n.text)} · ${esc(n.time)}</span></div>`).join('')||'<p class="activity-empty">No updates yet.</p>';
  }
  const title={comments:'My comments',likes:'Likes',updates:'Creator updates'}[kind];
  panel.innerHTML=`<div class="history-activity-panel"><div class="activity-panel-head"><strong>${title}</strong><button id="closeActivity" aria-label="Close">${icon('close')}</button></div>${html}</div>`;
  panel.querySelector('#closeActivity').onclick=()=>panel.innerHTML='';panel.querySelectorAll('[data-open-video]').forEach(b=>b.onclick=()=>go(`watch.html?id=${encodeURIComponent(b.dataset.openVideo)}`));panel.querySelectorAll('[data-open-clip]').forEach(b=>b.onclick=()=>go(`clips.html?clip=${encodeURIComponent(b.dataset.openClip)}`));
 }
 paint();
 pc.querySelectorAll('[data-history-filter]').forEach(b=>b.onclick=()=>{filter=b.dataset.historyFilter;pc.querySelectorAll('[data-history-filter]').forEach(x=>{const active=x===b;x.classList.toggle('active',active);x.setAttribute('aria-selected',active?'true':'false')});paint()});
 const search=document.getElementById('historySearch'),clear=document.getElementById('historySearchClear');search.oninput=e=>{query=e.target.value.trim().toLowerCase();clear.hidden=!query;paint()};clear.onclick=()=>{search.value='';query='';clear.hidden=true;search.focus();paint()};
 document.getElementById('clearHistory').onclick=()=>{if(confirm('Clear all local video and Clips history?')){state.history=[];state.clipHistory=[];save();paint();toast('History cleared')}};
 document.getElementById('pauseHistory').onclick=()=>{state.settings.historyPaused=!state.settings.historyPaused;save();renderHistory();toast(state.settings.historyPaused?'History paused':'History resumed')};
 document.getElementById('manageHistory').onclick=()=>go('preferences.html');
 pc.querySelectorAll('[data-activity]').forEach(b=>b.onclick=()=>showActivity(b.dataset.activity));
}

function miniGrid(list,empty){return list.length?`<div class="horizontal-grid">${list.map(v=>videoCard(v)).join('')}</div>`:`<p class="muted collection-empty">${empty}</p>`}
function renderCollection(){
 const liked=state.liked.map(byId).filter(Boolean),savedList=state.saved.map(byId).filter(Boolean),uploads=state.uploads;
 const pc=document.getElementById('pageContent');
 pc.innerHTML=`<header class="page-head"><span class="eyebrow">YOUR SHELF</span><h1 class="page-title">Collection</h1></header><nav class="collection-jump" aria-label="Collection sections"><a href="#saved">Saved <span>${savedList.length}</span></a><a href="#liked">Liked <span>${liked.length}</span></a><a href="#uploads">My uploads <span>${uploads.length}</span></a></nav><section class="collection-block" id="saved"><h2>Saved for later</h2>${miniGrid(savedList,'Nothing saved yet. Use the bookmark on any video.')}</section><section class="collection-block" id="liked"><h2>Liked videos</h2>${miniGrid(liked,'Like a video and it will appear here.')}</section><section class="collection-block" id="uploads"><h2>My uploads</h2>${miniGrid(uploads,'Use Publish to add your first local demo upload.')}</section>`;
 bindVideoCards(pc);
 if(location.hash){const el=document.getElementById(location.hash.slice(1));if(el)setTimeout(()=>el.scrollIntoView({behavior:'smooth'}),60)}
}

function renderCreator(){
 const id=qp('id')||'me',c=cr(id),list=allVideos().filter(v=>v.creator===c.id),clips=clipItems.filter(s=>s.creator===c.id),fol=state.following.includes(c.id),mine=c.id==='me';
 const pc=document.getElementById('pageContent');
 pc.innerHTML=`<img class="creator-banner" src="assets/channel_banner.jpg" alt=""><div class="creator-header"><img class="avatar xl" src="${esc(c.avatar)}" alt=""><div class="grow"><span class="eyebrow">${mine?'MY PAGE':'CREATOR'}</span><h1>${esc(c.name)} ${badge(c)}</h1><div class="creator-details"><span class="creator-tag">${esc(c.tag)}</span> · ${fmt(followerCount(c))} followers · ${list.length} video${list.length===1?'':'s'}</div></div><div class="creator-actions">${!mine?`<button id="creatorFollow" class="follow-btn ${fol?'is-following':''}" aria-pressed="${fol}">${fol?'Following':'Follow'}</button>`:`<button class="pill-btn" id="customizeCreator">Edit my page</button><button class="primary-btn" id="creatorPublish">Publish</button>`}</div></div><div class="creator-tabs" role="tablist" aria-label="Creator sections"><button class="creator-tab active" role="tab" aria-selected="true" data-tab="videos">Videos</button><button class="creator-tab" role="tab" aria-selected="false" data-tab="clips">Clips</button><button class="creator-tab" role="tab" aria-selected="false" data-tab="about">About</button></div><div id="creatorPanel"></div>`;
 const panel=pc.querySelector('#creatorPanel');
 const tabs={
  videos:()=>list.length?`<div class="video-grid">${list.map(v=>videoCard(v,false)).join('')}</div>`:`<div class="empty-state"><h2>No videos yet</h2><p>${mine?'Publish a local demo upload to fill your page.':'This creator has no demo videos yet.'}</p></div>`,
  clips:()=>clips.length?`<div class="clip-strip">${clips.map(clipTile).join('')}</div>`:'<div class="empty-state"><h2>No clips yet</h2></div>',
  about:()=>`<div class="about-card"><p>${esc(c.bio)}</p><dl><dt>Creator tag</dt><dd>${esc(c.tag)}</dd><dt>Followers</dt><dd>${fmt(followerCount(c))}</dd><dt>Videos</dt><dd>${list.length}</dd></dl><p class="muted">Every creator on NovaStream is a fictional demo profile.</p></div>`
 };
 const show=t=>{pc.querySelectorAll('.creator-tab').forEach(b=>{const on=b.dataset.tab===t;b.classList.toggle('active',on);b.setAttribute('aria-selected',on)});panel.innerHTML=tabs[t]();bindVideoCards(panel);panel.querySelectorAll('[data-clip]').forEach(x=>{const open=()=>go(`clips.html?clip=${encodeURIComponent(x.dataset.clip)}`);x.onclick=open;x.onkeydown=e=>{if(e.key==='Enter')open()}})};
 pc.querySelectorAll('.creator-tab').forEach(b=>b.onclick=()=>show(b.dataset.tab));show('videos');
 const custom=document.getElementById('customizeCreator');if(custom)custom.onclick=openProfileEdit;
 const pub=document.getElementById('creatorPublish');if(pub)pub.onclick=openUpload;
 const b=document.getElementById('creatorFollow');if(b)b.onclick=()=>{toggleArray('following',c.id);toast(state.following.includes(c.id)?`Following ${c.name}`:`Unfollowed ${c.name}`);renderCreator()};
}

function toggleSetting(key,title,desc,on){return `<div class="setting-row"><div class="setting-copy"><strong>${title}</strong><span class="muted">${desc}</span></div><button class="toggle ${on?'on':''}" data-setting="${key}" aria-label="${title}" aria-pressed="${on}"></button></div>`}
function renderPreferences(){
 const s=state.settings,me=cr('me');const pc=document.getElementById('pageContent');
 pc.innerHTML=`<header class="page-head"><span class="eyebrow">YOUR SETUP</span><h1 class="page-title">Preferences</h1></header><div class="settings-layout"><nav class="settings-menu" aria-label="Preference sections"><a href="#identity">Identity</a><a href="#playback">Playback & look</a><a href="#data">Demo data</a><a href="#about">About</a></nav><section><div class="settings-card" id="identity"><h2>Identity</h2><div class="setting-row"><img class="avatar lg" src="${esc(me.avatar)}" alt=""><div class="setting-copy"><strong>${esc(me.name)}</strong><span class="muted">${esc(state.session?.username||DEMO_EMAIL)} · local demo profile</span></div><button class="pill-btn" id="editProfileBtn">Edit my page</button></div></div><div class="settings-card" id="playback"><h2>Playback & look</h2>${toggleSetting('dark','Midnight theme','Use the dark NovaStream palette everywhere.',s.dark)}${toggleSetting('autoplay','Autoplay next','Play the next suggested preview when one ends.',s.autoplay)}${toggleSetting('historyPaused','Pause history','Stop adding videos and Clips to your local history.',s.historyPaused)}${toggleSetting('focusFilter','Focus mode','Demo setting only; nothing is filtered.',s.focusFilter)}</div><div class="settings-card" id="data"><h2>Demo data</h2><p class="muted">Likes, comments, follows, history, saved items, local uploads and preferences are stored only in this browser.</p><button class="danger-btn" id="resetDemo">Reset demo data</button></div><div class="settings-card" id="about"><h2>About</h2><p class="muted">NovaStream is a portfolio demo by Sabahat Atta. It is not a real video platform: every creator, video and number is made up, and nothing is sent to a server.</p></div></section></div>`;
 pc.querySelectorAll('[data-setting]').forEach(b=>b.onclick=()=>{const k=b.dataset.setting;state.settings[k]=!state.settings[k];save();if(k==='dark')document.body.classList.toggle('dark',state.settings.dark);renderPreferences()});
 document.getElementById('editProfileBtn').onclick=openProfileEdit;
 document.getElementById('resetDemo').onclick=()=>{if(confirm('Reset all NovaStream demo data in this browser?')){const keepSession=state.session,keepAccount=state.localAccount;state=copyState(defaultState);state.session=keepSession;state.localAccount=keepAccount;save();location.reload()}};
}

function openProfileEdit(){
 const me=cr('me'),wrap=document.createElement('div');wrap.className='modal-backdrop';wrap.innerHTML=`<section class="modal" role="dialog" aria-modal="true" aria-labelledby="profileTitle"><div class="modal-head"><h2 id="profileTitle">Edit my page</h2><button class="icon-btn close-modal" aria-label="Close">${icon('close')}</button></div><form id="profileForm"><div class="modal-body"><div class="setting-row"><img id="profilePreview" class="avatar lg" src="${esc(me.avatar)}" alt=""><div class="field" style="margin:0;flex:1"><label for="profileAvatar">Profile picture</label><input id="profileAvatar" type="file" accept="image/*"></div></div><div class="field"><label for="profileName">Display name</label><input id="profileName" maxlength="40" required value="${esc(me.name)}"></div><div class="field"><label for="profileTag">Creator tag</label><input id="profileTag" maxlength="30" required value="${esc(me.tag)}"></div><div class="field"><label for="profileBio">Bio</label><textarea id="profileBio" maxlength="180">${esc(me.bio)}</textarea></div><p class="form-error" id="profileError"></p></div><div class="modal-footer"><button type="button" class="secondary-btn close-modal">Cancel</button><button class="primary-btn" type="submit">Save changes</button></div></form></section>`;
 document.body.appendChild(wrap);wrap.querySelectorAll('.close-modal').forEach(b=>b.onclick=()=>wrap.remove());wrap.onclick=e=>{if(e.target===wrap)wrap.remove()};
 let avatar=me.avatar;const af=wrap.querySelector('#profileAvatar');
 af.onchange=async()=>{if(af.files[0]){try{avatar=await compressImage(af.files[0],320,320,.82);wrap.querySelector('#profilePreview').src=avatar}catch(e){wrap.querySelector('#profileError').textContent='Could not read that image.'}}};
 wrap.querySelector('#profileForm').onsubmit=e=>{e.preventDefault();const tag=wrap.querySelector('#profileTag').value.trim().toLowerCase().replace(/[^a-z0-9._-]/g,'')||me.tag;state.profile={name:wrap.querySelector('#profileName').value.trim()||me.name,tag,bio:wrap.querySelector('#profileBio').value.trim(),avatar};save();wrap.remove();toast('Your page was updated');const page=document.body.dataset.page;renderShell(page);renderPage(page);bindShell()};
}

function openUpload(){
 document.querySelectorAll('.dropdown').forEach(x=>x.remove());const wrap=document.createElement('div');wrap.className='modal-backdrop';wrap.innerHTML=`<section class="modal" role="dialog" aria-modal="true" aria-labelledby="uploadTitle"><div class="modal-head"><h2 id="uploadTitle">Publish a video</h2><button class="icon-btn close-modal" aria-label="Close">${icon('close')}</button></div><form id="uploadForm"><div class="modal-body"><div class="upload-drop">${icon('upload')}<p><strong>Choose a video file</strong></p><p class="muted">Only the file name is used. The video itself is not stored or sent anywhere; the demo plays a sample preview instead.</p><input id="videoFile" type="file" accept="video/*" required aria-label="Video file"></div><div class="field"><label for="upTitle">Title</label><input id="upTitle" maxlength="100" required placeholder="What is your video about?"></div><div class="field"><label for="upDesc">Description</label><textarea id="upDesc" maxlength="1000" placeholder="A few lines for viewers"></textarea></div><div class="field"><label for="upCategory">Topic</label><select id="upCategory"><option>Technology</option><option>Design</option><option>Travel</option><option>Food</option><option>Science</option><option>Nature</option><option>Fitness</option><option>Photography</option></select></div><div class="field"><label for="thumbFile">Cover image (optional)</label><input id="thumbFile" type="file" accept="image/*"><img id="thumbPreview" class="thumb-preview hidden" alt="Cover preview"></div><p class="form-error" id="uploadError"></p></div><div class="modal-footer"><button class="secondary-btn close-modal" type="button">Cancel</button><button class="primary-btn" type="submit">Publish</button></div></form></section>`;
 document.body.appendChild(wrap);wrap.querySelectorAll('.close-modal').forEach(b=>b.onclick=()=>wrap.remove());wrap.onclick=e=>{if(e.target===wrap)wrap.remove()};
 let thumbData='';const tf=wrap.querySelector('#thumbFile');
 tf.onchange=async()=>{if(tf.files[0]){try{thumbData=await compressImage(tf.files[0],960,540,.78);const p=wrap.querySelector('#thumbPreview');p.src=thumbData;p.classList.remove('hidden')}catch(e){wrap.querySelector('#uploadError').textContent='Could not read that image.'}}};
 wrap.querySelector('#uploadForm').onsubmit=e=>{e.preventDefault();const vf=wrap.querySelector('#videoFile').files[0],title=wrap.querySelector('#upTitle').value.trim();if(!vf||!title){wrap.querySelector('#uploadError').textContent='Choose a file and add a title.';return}
  const upload={id:'u'+Date.now(),title,creator:'me',thumb:thumbData||'assets/thumbnails/thumb_creator.jpg',duration:'0:08',plays:0,age:'Just now',category:wrap.querySelector('#upCategory').value,video:'assets/videos/creator.mp4',description:wrap.querySelector('#upDesc').value.trim()||'Local demo upload.',likes:0,localFileName:vf.name};
  state.uploads.unshift(upload);save();wrap.remove();toast('Published to your local NovaStream page');const page=document.body.dataset.page;if(page==='creator'&&(qp('id')||'me')==='me')renderCreator();else if(page==='discover')renderDiscover();else if(page==='collection')renderCollection()};
}
function compressImage(file,maxW,maxH,quality){return new Promise((resolve,reject)=>{const fr=new FileReader();fr.onerror=reject;fr.onload=()=>{const im=new Image();im.onerror=reject;im.onload=()=>{let w=im.width,h=im.height,s=Math.min(1,maxW/w,maxH/h);w=Math.round(w*s);h=Math.round(h*s);const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(im,0,0,w,h);resolve(c.toDataURL('image/jpeg',quality))};im.src=fr.result};fr.readAsDataURL(file)})}

init();
})();
