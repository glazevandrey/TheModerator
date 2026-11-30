"use strict";
// ======================= MAIN MENU: play, nights, shop, endless shift, daily bonus =======================
let menuView='main';
function todayKey(){ const d=new Date(); return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate(); }
function dailyValue(){ return 50+25*Math.min(PROG.daily.streak,6); }
function dailyAvailable(){ return PROG.daily.last!==todayKey(); }
function claimDaily(){
  if(!dailyAvailable()) return;
  const y=new Date(Date.now()-864e5), yk=y.getFullYear()+'-'+(y.getMonth()+1)+'-'+y.getDate();
  PROG.daily.streak = PROG.daily.last===yk ? PROG.daily.streak+1 : 0;
  PROG.bank+=dailyValue(); PROG.daily.last=todayKey(); saveProg(); SFX.donate(); renderMenu();
}
function nextNightIdx(){ return Math.min(PROG.unlocked,NIGHTS.length-1); }
function nightTag(N){ return N.story?T('story'):N.mod?T('mod_'+N.mod):T('tag_first'); }
function openMenu(view){ menuView=['nights','howto'].includes(view)?view:'main'; ['ovEnd','ovTut','ovPhoto','ovPause'].forEach(id=>$(id).hidden=true); paused=false;
  if(!S||!S.running){ S=newState(0); S.menuScene=true; S.st.stage='window'; S.st.p=.82; MS.stT=rnd(16,24); }   /* the menu shows a calm night with him at the window */
  $('ovMenu').hidden=false; renderMenu(); pfGameplay(false); }
/* ======================= LIVE MENU (11.11): the main screen is her stream =======================
   #menuCv shows the room (#feed, drawn by render.js) full-screen; on top: LIVE bar, logo, a fake cozy chat,
   the shift button and tiles. Other views (nights, shop, ...) are the paper card over the dimmed room. */
const LOGO_HTML='THE M<svg class="logoO" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" stroke-width="12"/><circle cx="50" cy="50" r="33" fill="none" stroke="#d9443c" stroke-width="2.5" opacity=".55"/><circle cx="50" cy="50" r="24" fill="#d9443c"/></svg>DERATOR';
const MS={stT:20,muT:6,chT:1,viewers:1247,vT:2,msgs:[],shown:false};
const MENU_CHAT={
  ru:['мия привет!!','уютно сегодня','а где модер?','💜💜💜','чай с мятой, стрим, кайф','мия ты сегодня без кота?','первый раз тут, привет','какая лампа милая','давай про тот сон','ночной стрим лучший стрим','опять засиделась?','всем доброй ночи','у меня тоже дождь был','мия, лайк за наушники','кто-нибудь, модерните чат','спам опять будет, чую','ня','я из клипа пришёл','шарф связала?','мия улыбнись 🙂','спать пора, но ещё 5 минут','модер есть? тут бот','какая тихая ночь','сверчки слышно? у меня окно открыто'],
  en:['hi mia!!','so cozy tonight','where is the mod?','💜💜💜','mint tea, stream, perfect','mia no cat tonight?','first time here, hi','that lamp is so cute','tell us about that dream','late streams are the best streams','up late again?','good night everyone','it rained here too','love the headphones','can someone mod the chat','spam incoming, i can feel it','nya','came here from a clip','did you finish the scarf?','smile mia 🙂','should sleep, 5 more minutes','any mods? there is a bot','such a quiet night','can you hear the crickets? my window is open']};
function menuLiveOn(){ return S&&S.menuScene&&!$('ovMenu').hidden&&menuView==='main'; }
function menuChatPush(){
  const box=$('mlChat'); if(!box) return; const pool=MENU_CHAT[LANG]||MENU_CHAT.en;
  let t=pick(pool), g=0; while(g++<20 && MS.msgs.slice(-6).some(x=>x.t===t)) t=pick(pool);   /* no repeats on screen */
  const u=genName(); MS.msgs.push({u,t}); if(MS.msgs.length>9) MS.msgs.shift();
  const el=document.createElement('p'); el.className='in'; el.innerHTML=`<b style="color:${nameColor(u)}">${esc(u)}</b>${esc(t)}`;
  box.appendChild(el); while(box.children.length>9) box.removeChild(box.firstChild);
}
function menuSceneTick(dt){
  if(!S||!S.menuScene) return;
  const m=S.mia; S.t+=dt;
  m.blinkT-=dt; if(m.blinkT<=0){ m.blinkT=rnd(2,5); m.blink=.15; } m.blink=Math.max(0,m.blink-dt);
  m.lookT-=dt; if(m.lookT<=0){ m.lookT=rnd(2,5); m.look=Math.random()<.7?0:rnd(-.6,.6); }
  /* he stands at the window most of the time, now and then steps away */
  MS.stT-=dt; if(MS.stT<=0){ if(S.st.stage==='window'){ S.st.stage='hidden'; MS.stT=rnd(5,8); } else { S.st.stage='window'; S.st.p=rnd(.75,.9); MS.stT=rnd(16,26); } }
  if(!menuLiveOn()) return;
  MS.vT-=dt; if(MS.vT<=0){ MS.vT=rnd(2,4); MS.viewers=clamp(MS.viewers+Math.round(rnd(-9,11)),1100,1420); const v=$('mlViewers'); if(v) v.textContent=T('mlViewers',{n:MS.viewers.toLocaleString(LANG==='ru'?'ru-RU':'en-US')}); }
  MS.muT-=dt; if(MS.muT<=0){ MS.muT=rnd(9,16); if(A.ctx&&A.ctx.state==='running') mumble(3+((Math.random()*4)|0),true); }
}
/* draw the room (render.js #feed) into the full-screen menu canvas: fit the complete feed at its original aspect ratio */
function menuDraw(){
  const cv=$('menuCv'); if(!cv||$('ovMenu').hidden) return;
  const W=Math.max(1,Math.round(cv.clientWidth/2)), H=Math.max(1,Math.round(cv.clientHeight/2));
  if(cv.width!==W||cv.height!==H){ cv.width=W; cv.height=H; }
  else if(!menuLiveOn() && cv._drawn) return;
  const scale=Math.min(W/feed.width,H/feed.height);
  const width=feed.width*scale, height=feed.height*scale;
  const c=cv.getContext('2d');
  c.fillStyle='#100d12'; c.fillRect(0,0,W,H);
  c.drawImage(feed,(W-width)/2,(H-height)/2,width,height);
  c.fillStyle=menuLiveOn()?'rgba(0,0,0,.22)':'rgba(0,0,0,.68)'; c.fillRect(0,0,W,H);   /* dim baked in - no CSS filter on a live canvas */
  cv._drawn=true;
}
function renderMenuLive(){
  const ni=nextNightIdx(), N=NIGHTS[ni], first=PROG.onboardMon!==2&&PROG.unlocked===0;
  const tiles=[
    `<button class="mltile" data-go="nights" type="button"><b>🌙 ${esc(T('nights'))}</b><span>${Math.min(PROG.unlocked+(PROG.done||PROG.ch1Fin?1:0),NIGHTS.length)}/${NIGHTS.length}</span></button>`,
    `<button class="mltile" data-go="howto" type="button"><b>? ${esc(T('tutTile'))}</b><span>${esc(T('howto'))}</span></button>`
  ].join('');
  return `<div class="ml-top"><span class="ml-live">● LIVE</span><span class="ml-chip" id="mlViewers">${esc(T('mlViewers',{n:MS.viewers.toLocaleString(LANG==='ru'?'ru-RU':'en-US')}))}</span><span class="ml-chip ml-clock">23:58</span></div>
    <div class="ml-title"><h1 class="logo">${LOGO_HTML}</h1><p>${esc(T('sub'))}</p></div>
    <div class="ml-chat"><div class="ml-msgs" id="mlChat"></div><p class="ml-role">⚑ ${esc(T('mlRole'))}</p></div>
    <div class="ml-act"><button class="pbtn ban ml-play" id="playBtn" type="button"><b>▶ ${esc(T('mlShift'))}</b><small>${esc(first?T('g_first'):T('playNight',{n:ni+1,day:T('dayName_'+N.key)}))}</small></button>
      <div class="ml-grid">${tiles}</div></div>
    <div class="ml-foot"><span class="ml-note">${esc(T('note'))}</span><div class="ml-btns"><div class="langsw" role="group" aria-label="Language"><button type="button" data-lang="en">EN</button><button type="button" data-lang="ru">RU</button></div>
      <button class="ml-ic" id="menuSound" type="button" title="${esc(T('sound'))}">${A.muted?'✕':'♪'}</button><button class="ml-ic fsbtn" type="button" title="${esc(T('fullscreen'))}">⛶</button></div></div>`;
}
function renderMenu(){
  const box=$('menuBody'); if(!box||$('ovMenu').hidden) return;
  const back=`<button class="pbtn plain sm" data-go="main" type="button"><b>← ${esc(T('back'))}</b></button>`;
  let h='';
  const live=menuView==='main', lv=$('menuLive');
  $('ovMenu').classList.toggle('live',live); box.hidden=live; lv.hidden=!live;
  /* 11.11 fix: only one screen may hold #playBtn etc. - a stale hidden copy stole the clicks (shop "Night N" did nothing) */
  if(live) box.innerHTML=''; else lv.innerHTML='';
  $('menuCv')._drawn=false; menuDraw();
  if(live){ lv.innerHTML=renderMenuLive(); MS.msgs=[]; for(let i=0;i<8;i++) menuChatPush(); bindMenu(lv); return; }   /* chat: filled once on open, does not scroll (perf, author 11.11) */
  if(menuView==='nights'){
    h=`<div class="mtop"><h2>${esc(T('nights'))}</h2></div><div class="nightgrid">`+NIGHTS.map((N,i)=>{
      const open=i<=PROG.unlocked, stars=PROG.stars&&PROG.stars[N.key];
      return `<button class="nightbtn" type="button" data-night="${i}" ${open?'':'disabled'}><b>${i+1}</b><span>${esc(T('dayName_'+N.key))}</span><em>${open?esc(nightTag(N)):esc(T('locked'))}</em>${open&&stars?`<i class="nstars">${'★'.repeat(stars)}</i>`:''}</button>`;
    }).join('')+`</div>${back}`;
  } else if(menuView==='howto'){
    h=`<div class="mtop"><h2>${esc(T('howto'))}</h2></div><ul>${T('rulesShort')}</ul>${MOBILE?'':`<div class="keys">${esc(T('keys'))}</div>`}<div class="row"><button class="pbtn ban cta" id="guideGoBtn" type="button"><b>▶ ${esc(T('g_replay'))}</b></button>${back}</div>`;
  }
  box.innerHTML=h; bindMenu(box);
}
function bindMenu(box){
  try{ fsLabels(); }catch(e){}
  box.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{ menuView=b.dataset.go; SFX.click(); renderMenu(); });
  box.querySelectorAll('[data-night]').forEach(b=>b.onclick=()=>startNight(+b.dataset.night));
  box.querySelectorAll('[data-lang]').forEach(b=>{ b.classList.toggle('on',b.dataset.lang===LANG); b.onclick=()=>setLang(b.dataset.lang); });
  const pb=box.querySelector('#playBtn'); if(pb) pb.onclick=()=>startNight(nextNightIdx());
  const gg=box.querySelector('#guideGoBtn');if(gg)gg.onclick=()=>startNight(0,{guide:true});
  const ms=box.querySelector('#menuSound'); if(ms) ms.onclick=()=>{ setMuted(!A.muted); $('muteLbl').textContent=T(A.muted?'soundOff':'soundOn'); renderMenu(); };
}
function buyUpgrade(id){
  const u=UPGRADES.find(x=>x.id===id), lv=upOwned(id); if(!u||lv>=u.lv.length||PROG.bank<u.lv[lv]) return;
  stat('shop/'+id+'/'+(lv+1));
  PROG.bank-=u.lv[lv]; PROG.up[id]=lv+1; saveProg(); SFX.donate(); renderMenu();
}
function pickLook(cat,id){
  const o=LOOKS[cat].find(x=>x.id===id); if(!o) return;
  if(!PROG.owned[cat].includes(id)){ if(PROG.bank<o.p) return; PROG.bank-=o.p; PROG.owned[cat].push(id); SFX.donate(); }
  PROG.wear[cat]=id; saveProg(); applyLooks(); renderMenu();
}
