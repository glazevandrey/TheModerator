"use strict";
/* THE MODERATOR — Wednesday's escape on the flat plan (24.11, evening redesign).
   The mod sees her flat the way the smart-home app shows it: five zones, a lamp in each, motion sensors in the corridor
   and the hallway, a speaker in the kitchen. Mia is the dot of her phone. He is drawn ONLY where the light is on;
   in the dark you get a sensor flash and his steps.
     · light in a zone: he will not step into it, and leaves it if he is there; the lamp heats up and goes out for a while
     · the kitchen speaker: he goes to the sound and stays there for a few seconds (cooldown)
     · «Yes» (the closet-lamp flash from the stream game): she makes one step - room → corridor → hallway → the lock → out
   He walks toward her zone one zone at a time; what he learned from the leaks (PROG.ch1.k) makes him quicker,
   and with her keys known the lock takes longer. Caught = the call drops, she is back where she was a step ago. */

Object.assign(STR.ru,{
  fl_R:'комната', fl_C:'коридор', fl_B:'ванная', fl_H:'прихожая', fl_K:'кухня', fl_mv:'движение',
  fl_speaker:'Колонка на кухне', fl_yes:'«Да» — Мие', fl_legend:'Клик по комнате — свет: держит его, но греется · Колонка — уводит на кухню · «Да» — Мия делает шаг',
  fl_hi1:'я в комнате. он где-то в квартире', fl_hi2Yes:'как на стриме: мигнёшь «да» — я иду. нет — жду', fl_hi2:'я жду твой знак. «да» — иду, нет — стою',
  fl_hiC:'он в коридоре… прямо за дверью. модер, свет!',
  fl_atC:'я в коридоре…', fl_atH:'прихожая. замок… мигни, когда открывать', fl_lock:'открываю…', fl_lockKeys:'ключей нет на крючке… открываю запасным, долго…',
  fl_near:'шаги… совсем рядом', fl_held:'он стоит. свет его держит', fl_lure:'он пошёл на звук…',
  fl_lost:'связь прервалась', fl_again:'я снова тут… давай ещё раз', fl_out:'вышла!', fl_hot:'лампа перегрелась',
  fl_task:'Выведи Мию из квартиры', fl_taskS:'свет держит его · колонка уводит · «Да» — шаг'
});
Object.assign(STR.en,{
  fl_R:'room', fl_C:'corridor', fl_B:'bathroom', fl_H:'hallway', fl_K:'kitchen', fl_mv:'motion',
  fl_speaker:'Kitchen speaker', fl_yes:'"Yes" to Mia', fl_legend:'Click a room — light: holds him, but heats up · Speaker — lures him to the kitchen · "Yes" — Mia takes a step',
  fl_hi1:'i\'m in my room. he\'s somewhere in the flat', fl_hi2Yes:'like on the stream: flash "yes" — i go. no flash — i wait', fl_hi2:'i\'ll wait for your sign. "yes" — i go, nothing — i stay',
  fl_hiC:'he\'s in the corridor… right outside my door. mod, the light!',
  fl_atC:'i\'m in the corridor…', fl_atH:'the hallway. the lock… flash when to open it', fl_lock:'opening…', fl_lockKeys:'my keys aren\'t on the hook… using the spare, it takes long…',
  fl_near:'steps… really close', fl_held:'he\'s standing still. the light holds him', fl_lure:'he went to the sound…',
  fl_lost:'the call dropped', fl_again:'i\'m back… let\'s try again', fl_out:'i\'m out!', fl_hot:'lamp overheated',
  fl_task:'Get Mia out of the flat', fl_taskS:'light holds him · speaker lures him · "Yes" — one step'
});

/* the plan, in 400×225 units */
const FL_Z={ R:{r:[18,18,118,170], c:[77,103]}, C:{r:[136,64,190,46], c:[231,87]}, B:{r:[136,110,72,78], c:[172,149]},
             H:{r:[208,110,118,78], c:[267,149]}, K:{r:[326,18,62,170], c:[357,103]} };
const FL_E={ R:['C'], C:['R','B','H','K'], B:['C'], H:['C'], K:['C'] };
const FL_ROUTE=['R','C','H'];
const FL_SENSOR={C:1,H:1};
let FLP=null;

function flatReset(){ FLP=null; const o=$('flat'); if(o) o.hidden=true; $('stage').classList.remove('flat-on'); }
function flatStart(start){ const n=(typeof ch1K==='function')?ch1K():0, k=(PROG.ch1&&PROG.ch1.k)||[];
  FLP={ man:start==='C'?'C':'H', mia:'R', from:'R', go:null, goT:0, lock:0, out:false, outAt:0, fails:0,
       dwell:Math.max(2.3,4.2-.3*n), moveT:start==='C'?4.2:3.2, lure:0, lureCd:0, lit:{R:0,C:0,B:0,H:0,K:0}, heat:{R:0,C:0,B:0,H:0,K:0}, outT:{R:0,C:0,B:0,H:0,K:0},
       ping:{}, keys:k.includes('keys'), lost:0, nearCd:0, heldCd:0, said:{}, t0:S.t };
  S.stalkerOn=false; S.st.stage='hidden'; $('stage').classList.add('flat-on');
  let o=$('flat'); if(!o){ o=document.createElement('div'); o.id='flat';
    o.innerHTML=`<canvas id="flatCv" width="800" height="450"></canvas><div class="fl-bar"><button type="button" class="pbtn" id="flSpk"></button><small id="flLeg"></small><button type="button" class="pbtn cta" id="flYes"></button></div>`;
    $('feed').after(o);
    $('flatCv').addEventListener('click',e=>{ if(!FLP||!S||!S.running||paused) return; const r=e.target.getBoundingClientRect(), x=(e.clientX-r.left)/r.width*400, y=(e.clientY-r.top)/r.height*225;
      for(const z in FL_Z){ const [a,b,w,h]=FL_Z[z].r; if(x>=a&&x<=a+w&&y>=b&&y<=b+h){ flatLight(z); return; } } });
    $('flSpk').onclick=()=>flatSpeaker(); $('flYes').onclick=()=>flatYes(); }
  $('flSpk').textContent=T('fl_speaker'); $('flYes').textContent=T('fl_yes'); $('flLeg').textContent=T('fl_legend'); o.hidden=false;
  wedSave('flat',start); flatSay('Hi1',T('fl_hi1'));
  later(()=>{ if(FLP) flatSay('Hi2',T(start==='C'?'fl_hiC':(PROG.ch1&&PROG.ch1.yes?'fl_hi2Yes':'fl_hi2'))); },1800); }
function flatSay(k,t){ mod2Say('privFl'+k,t); if(typeof wedCallLog==='function') wedCallLog('mia',t); }
function flatTask(){ return FLP&&!FLP.out?{t:T('fl_task'), s:T('fl_taskS')}:null; }

/* the mod's three controls */
function flatLight(z){ if(FLP.outT[z]>0) return; FLP.lit[z]=FLP.lit[z]?0:1; SFX.click&&SFX.click(); }
function flatSpeaker(){ if(!FLP||!S.running||paused||FLP.lureCd>0||FLP.out) return; FLP.lure=7.5-(FLP.keys?1:0); FLP.lureCd=15; SFX.dog&&SFX.dog(); FLP.moveT=Math.min(FLP.moveT,.6); }
function flatYes(){ if(!FLP||!S.running||paused||FLP.go||FLP.lost>0||FLP.out) return;
  S.sigFlash=.7; S.sigPrev=S.lamps.closet.mode; S.lamps.closet.mode='BOOST';
  if(FLP.mia==='H'){ if(!FLP.lock){ FLP.lock=FLP.keys?5.5:2.6; flatSay('Lock',T(FLP.keys?'fl_lockKeys':'fl_lock')); } return; }
  const i=FL_ROUTE.indexOf(FLP.mia); FLP.from=FLP.mia; FLP.go=FL_ROUTE[i+1]; FLP.goT=1.6; wedSoftSteps&&wedSoftSteps(); }

/* his next zone toward a target, never into the light */
function flatPath(from,to){ if(from===to) return null; const prev={[from]:null}, q=[from];
  while(q.length){ const z=q.shift(); for(const n of FL_E[z]){ if(n in prev) continue; if(FLP.lit[n]) continue; prev[n]=z; q.push(n); } }
  if(!(to in prev)) return null; let z=to; while(prev[z]!==from) z=prev[z]; return z; }
function flatMove(to){ FLP.man=to; if(FL_SENSOR[to]) FLP.ping[to]=1.4; if(typeof wedSoftSteps==='function') wedSoftSteps(!FL_E[to].includes(FLP.mia)&&to!==FLP.mia); }

function flatTick(dt){ if(!FLP||!S.running) return;
  if(FLP.lost>0){ FLP.lost-=dt; if(FLP.lost<=0) flatRetry(); flatDraw(); return; }
  /* lamps: heat, overheat */
  for(const z in FLP.lit){ if(FLP.outT[z]>0){ FLP.outT[z]-=dt; continue; }
    if(FLP.lit[z]){ FLP.heat[z]=Math.min(100,FLP.heat[z]+9*dt); if(FLP.heat[z]>=100){ FLP.lit[z]=0; FLP.outT[z]=4; FLP.heat[z]=60; SFX.burn&&SFX.burn(); floaty(T('fl_hot')); } }
    else FLP.heat[z]=Math.max(0,FLP.heat[z]-12*dt); }
  for(const z in FLP.ping) FLP.ping[z]=Math.max(0,FLP.ping[z]-dt);
  FLP.lureCd=Math.max(0,FLP.lureCd-dt); FLP.nearCd=Math.max(0,FLP.nearCd-dt); FLP.heldCd=Math.max(0,FLP.heldCd-dt);
  if(FLP.lure>0){ FLP.lure-=dt; if(!FLP.said.lure&&FLP.man!=='K'){ FLP.said.lure=1; later(()=>{ if(FLP) flatSay('Lure',T('fl_lure')); },900); } }
  /* her */
  if(FLP.out){ if(S.t-FLP.outAt>3.2&&!FLP.safe){ FLP.safe=true; flatSafe(); } flatDraw(); return; }
  if(FLP.go){ FLP.goT-=dt; if(FLP.goT<=0){ FLP.mia=FLP.go; FLP.go=null; if(FLP.mia===FLP.man) return flatLose();
      flatSay('At'+FLP.mia,T(FLP.mia==='C'?'fl_atC':'fl_atH')); } }
  if(FLP.lock>0){ FLP.lock-=dt; if(FLP.lock<=0){ FLP.out=true; FLP.outAt=S.t; FLP.mia='out'; SFX.door&&SFX.door(); flatSay('Out',T('fl_out')); wedSave('out',true); } }
  /* him */
  if(FLP.lit[FLP.man]){ const away=FL_E[FLP.man].filter(n=>!FLP.lit[n]&&n!==FLP.mia&&n!==FLP.go); FLP.moveT-=dt;
    if(FLP.moveT<=0){ FLP.moveT=1.4; if(away.length) flatMove(away.sort((a,b)=>(b==='K')-(a==='K'))[0]); else if(!FLP.heldCd){ FLP.heldCd=10; flatSay('Held',T('fl_held')); } } }
  else { FLP.moveT-=dt; if(FLP.moveT<=0){ const target=FLP.lure>0?'K':(FLP.go||FLP.mia), nx=flatPath(FLP.man,target);
      if(nx){ flatMove(nx); FLP.moveT=FLP.dwell; } else FLP.moveT=1.2; } }
  if(FLP.man===FLP.mia && !FLP.go) return flatLose();
  if(FL_E[FLP.man].includes(FLP.mia) && !FLP.nearCd && FLP.mia!=='out'){ FLP.nearCd=9; flatSay('Near',T('fl_near')); }
  flatDraw(); }
function flatLose(){ FLP.fails++; wedSave('flatFails',FLP.fails); FLP.lost=2.2; FLP.go=null; FLP.lock=0; SFX.scare&&SFX.scare(); S.glitch=1.2; S.shake=.6;
  $('monitor').classList.add('nosignal'); flatSay('Lost',T('fl_lost')); }
function flatRetry(){ $('monitor').classList.remove('nosignal'); FLP.mia=FLP.from==='out'?'H':FLP.from; FLP.man=FLP.mia==='R'?'H':'K'; FLP.moveT=3.5; FLP.lure=0;
  for(const z in FLP.lit) FLP.lit[z]=0; flatSay('Again',T('fl_again')); }
function flatSafe(){ const W=S.wed||{}; wedSave('out',true); W.out=true; S.running=false; S.over=true; const g=S;
  const thanks=FLP.fails>0?'wed_safeFail':PROG.ch1&&PROG.ch1.yes?'wed_safeSig':'wed_safe2';
  dmShow([{mia:T('wed_safe1')},{mia:T(thanks)}],()=>{ if(S!==g) return; wedEndCallBtn(true,()=>{ if(S!==g) return; wedEndCallBtn(false); wedPrivMode(false); flatReset();
      tueFadeOut(showStoryEnd,true); }); },{who:T('wed_phoneWho'),sub:T('tue_dmSub'),keep:true}); }

/* drawing: the smart-home app plan */
function flatDraw(){ const cv=$('flatCv'); if(!cv) return; const x=cv.getContext('2d'), k=cv.width/400; x.setTransform(k,0,0,k,0,0);
  x.fillStyle='#0d0a14'; x.fillRect(0,0,400,225);
  x.strokeStyle='rgba(255,255,255,.04)'; x.lineWidth=.5; for(let i=0;i<400;i+=10){ x.beginPath(); x.moveTo(i,0); x.lineTo(i,225); x.stroke(); } for(let j=0;j<225;j+=10){ x.beginPath(); x.moveTo(0,j); x.lineTo(400,j); x.stroke(); }
  const t=S.t;
  for(const z in FL_Z){ const [a,b,w,h]=FL_Z[z].r, lit=FLP.lit[z], hot=FLP.outT[z]>0;
    x.fillStyle=lit?'rgba(255,214,140,.30)':hot?'rgba(120,40,40,.25)':'rgba(255,255,255,.035)'; x.fillRect(a,b,w,h);
    const pg=FLP.ping[z]>0; x.strokeStyle=pg?`rgba(255,80,90,${.5+.5*Math.sin(t*20)})`:'rgba(214,190,255,.35)'; x.lineWidth=pg?2:1; x.strokeRect(a+.5,b+.5,w-1,h-1);
    x.fillStyle='rgba(220,205,255,.75)'; x.font='600 9px Nunito,system-ui'; x.fillText(T('fl_'+z).toUpperCase(),a+5,b+12);
    if(pg){ x.fillStyle='#ff6470'; x.font='700 8px Nunito,system-ui'; x.fillText(T('fl_mv').toUpperCase(),a+5,b+h-6); }
    /* lamp + heat */
    const lx=a+w-14, ly=b+10; x.fillStyle=lit?'#ffd27a':hot?'#7a3030':'#4a4060'; x.beginPath(); x.arc(lx,ly,4,0,7); x.fill();
    if(FLP.heat[z]>1){ x.fillStyle='rgba(255,255,255,.12)'; x.fillRect(a+w-30,b+18,24,2.5); x.fillStyle=FLP.heat[z]>80?'#ff6470':'#ffb36b'; x.fillRect(a+w-30,b+18,24*FLP.heat[z]/100,2.5); } }
  /* doors */
  x.fillStyle='#0d0a14'; x.fillRect(134,76,4,20); x.fillRect(150,108,24,4); x.fillRect(240,108,30,4); x.fillRect(324,76,4,20);
  x.fillStyle='#ffd27a'; x.fillRect(250,186,30,3); x.fillStyle='rgba(255,210,122,.8)'; x.font='700 7px Nunito,system-ui'; x.fillText('EXIT',257,198);
  if(!FLP.out){ x.fillStyle='rgba(255,255,255,.5)'; x.font='14px system-ui'; x.fillText('🔊',360,175); if(FLP.lureCd>0){ x.fillStyle='rgba(255,255,255,.4)'; x.font='8px Nunito'; x.fillText(Math.ceil(FLP.lureCd)+'s',378,175); } }
  /* him: only in the light */
  if(FLP.lit[FLP.man]||FLP.lost>0){ const [cx,cy]=FL_Z[FLP.man].c; x.fillStyle='#000'; x.beginPath(); x.ellipse(cx+14,cy,7,9,0,0,7); x.fill();
    x.fillStyle='#ff3b4a'; x.fillRect(cx+11,cy-3,2,1.5); x.fillRect(cx+15.5,cy-3,2,1.5); }
  /* her phone */
  let mx,my; if(FLP.out){ mx=265; my=212; } else if(FLP.go){ const [ax,ay]=FL_Z[FLP.from].c, [bx,by]=FL_Z[FLP.go].c, p=1-FLP.goT/1.6; mx=ax+(bx-ax)*p; my=ay+(by-ay)*p; } else [mx,my]=FL_Z[FLP.mia].c;
  x.fillStyle=`rgba(255,120,190,${.25+.2*Math.sin(t*4)})`; x.beginPath(); x.arc(mx-12,my,9,0,7); x.fill(); x.fillStyle='#ff78be'; x.beginPath(); x.arc(mx-12,my,4.5,0,7); x.fill();
  x.fillStyle='#fff'; x.font='700 8px Nunito'; x.fillText(LANG==='ru'?'Мия':'Mia',mx-22,my-11);
  if(FLP.lock>0){ x.fillStyle='rgba(255,255,255,.8)'; x.fillRect(mx-24,my+9,24*(1-FLP.lock/(FLP.keys?5.5:2.6)),2); }
  { const b=$('flSpk'); if(b){ const d=FLP.lureCd>0||FLP.out||FLP.lost>0; if(b.disabled!==d) b.disabled=d; } const y=$('flYes'); if(y){ const d=!!FLP.go||FLP.lost>0||FLP.out||FLP.lock>0; if(y.disabled!==d) y.disabled=d; } } }
