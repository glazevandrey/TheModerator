"use strict";
/* THE MODERATOR — Chapter 1, version 3 (24.11, night). Loaded after ch1.js / flat.js and REDEFINES the night scripts:
   monTick, monTask, chapHold, tueTick, tueTask, wedTick, wedTask. ch1.js keeps the helpers (pressure, leaks, box, DMs);
   flat.js (the flat map) is kept but no longer used by the demo.
   One game over three nights, on one screen:
     · every active phase runs the stalker system (stalker.js) with per-phase settings, plus the chat with its trolls / spam / leaks;
     · a failed defense is a real scare (panic), several failed defenses lose the night (panic 100); the trust loss stays;
     · «Retry» after a loss restarts the active phase that was lost (S.ch1Cp), not the whole intro.
   Monday: sensors, BRIGHT, heat, blinds, bans, the door lamp (the flowers).  Tuesday: red eyes - the light does not hold him,
   the bark and the blinds do; the chat gives her away.  Wednesday: he walks in - the attacks move to her room's door,
   then Mia calls the police and you hold the door until the sirens. */

Object.assign(STR.ru,{
  v3_hi:'привет, чат! модер, ты тут? я дала тебе доступ к свету — лампы под эфиром',
  v3_firstSaw:'…там кто-то стоял у окна? модер, спасибо, что посветил',
  v3_firstKnock:'ай! кто-то постучал в окно?! модер, свети раньше, пожалуйста',
  v3_taskLight:'Движение у окна — включи «Яркий» на лампе окна', v3_taskLightS:'свет отгоняет его, но лампа греется',
  v3_taskBan:'Тролль в чате — забань его', v3_taskBanS:'выбери сообщение → «Бан»',
  v3_taskMon:'Держи окно и чат', v3_taskMonS:'датчик → «Яркий» · нагрев → жалюзи · тролли → бан',
  v3_tueRed:'модер… у него глаза светятся. свет на него не действует!',
  v3_tueP3:'он не уходит… модер, я вижу тень прямо под окном',
  v3_taskTue:'Красные глаза: свет не держит', v3_taskTueS:'«Лай собаки» (Z) или жалюзи (B)',
  v3_wedOpen:'привет, чат. сегодня коротко — завтра коробки собирать',
  v3_wedNotice:'дверь… кто-то в коридоре!! модер!',
  v3_wedTold:'что?.. тихо… так. эфир не выключаю — пусть все видят. модер, свет у двери!',
  v3_wedIn:'он в квартире… модер, свет у двери!',
  v3_wedCall1:'алло, полиция? в квартиру кто-то зашёл… Шелковичная, четырнадцать…',
  v3_wedCall2:'едут. сказали — пара минут. модер, держи дверь',
  v3_wedRaid:'чат… это всё он? столько новых аккаунтов…',
  v3_taskDoor:'Он в квартире — держи дверь её комнаты', v3_taskDoorS:'«Яркий» на двери · следи за нагревом',
  v3_taskHold:'Полиция через {s} с', v3_taskHoldS:'держи дверь и чат',
  v3_sirens:'сирены… они здесь. модер… ты меня вытащил',
  v3_runF:'ОН УБЕГАЕТ',
  v3_lossPanic:'Мия не выдержала: он дошёл до {z} {n}. Отгоняй, пока он не подошёл вплотную, — пока его нет, паника спадает. «Переиграть» — с начала этой части ночи.',
  v3_lossFired:'Тебя сняли с модерации: доверие кончилось. Неубранные тролли и спам копят токсичность, ошибочный бан снимает доверие.',
  v3_zWindow:'стекла', v3_zDoor:'двери',
  v3_winMon:'Он отступал каждый раз, когда загорался свет.', v3_winMonHit:'Он дошёл до стекла {n}. Мия довела эфир, но испугалась.', v3_banSkip:'ладно, на грубиянов не отвечаем. модер, если что — «Бан» справа от сообщения', v3_winTue:'Что он узнал за два дня: {k}.', v3_winTue0:'Из эфира он ничего не узнал.',
  v3_winWed:'Полиция приехала. Он ушёл до того, как его увидели.'
});
Object.assign(STR.en,{
  v3_hi:'hi chat! mod, are you here? i gave you access to the lights — the lamps under the stream',
  v3_firstSaw:'…was someone standing at the window? mod, thanks for the light',
  v3_firstKnock:'ah! someone knocked on the window?! mod, light it sooner, please',
  v3_taskLight:'Motion at the window — set the window lamp to BRIGHT', v3_taskLightS:'light drives him off, but the lamp heats up',
  v3_taskBan:'A troll in chat — ban him', v3_taskBanS:'pick the message → "Ban"',
  v3_taskMon:'Hold the window and the chat', v3_taskMonS:'sensor → BRIGHT · heat → blinds · trolls → ban',
  v3_tueRed:'mod… his eyes are glowing. the light doesn\'t work on him!',
  v3_tueP3:'he isn\'t leaving… mod, i can see a shadow right under the window',
  v3_taskTue:'Red eyes: the light does not hold him', v3_taskTueS:'"Dog bark" (Z) or the blinds (B)',
  v3_wedOpen:'hi chat. short one today — boxes to pack tomorrow',
  v3_wedNotice:'the door… someone is in the hallway!! mod!',
  v3_wedTold:'what?.. quiet… okay. i\'m not ending the stream — let everyone see. mod, the door light!',
  v3_wedIn:'he\'s in the flat… mod, the door light!',
  v3_wedCall1:'hello, police? someone came into my flat… Mulberry street, fourteen…',
  v3_wedCall2:'they\'re coming. a couple of minutes. mod, hold the door',
  v3_wedRaid:'chat… is that all him? so many new accounts…',
  v3_taskDoor:'He is in the flat — hold the door of her room', v3_taskDoorS:'BRIGHT on the door · watch the heat',
  v3_taskHold:'Police in {s} s', v3_taskHoldS:'hold the door and the chat',
  v3_sirens:'sirens… they\'re here. mod… you got me through',
  v3_runF:'HE RUNS',
  v3_lossPanic:'Mia broke down: he reached the {z} {n}. Drive him off before he is close — her panic fades while he is gone. "Retry" restarts this part of the night.',
  v3_lossFired:'You were removed as moderator: no trust left. Trolls and spam left in chat raise toxicity, a wrong ban costs trust.',
  v3_zWindow:'glass', v3_zDoor:'door',
  v3_winMon:'He backed off every time the light came on.', v3_winMonHit:'He reached the glass {n}. Mia finished the stream, scared.', v3_banSkip:'okay, we don\'t answer rude people. mod, if anything — "Ban" is right of the message', v3_winTue:'What he learned in two days: {k}.', v3_winTue0:'He learned nothing from the stream.',
  v3_winWed:'The police came. He was gone before anyone saw him.'
});

/* ---------- per-phase settings for the stalker system (stalker.js reads S.night / DY()) */
const V3={
  monLearn:{routes:{A:1}, max:'window', red:0, decoy:0, aggr:.5,  wait0:2,  waitMul:1.3, pmul:.35, calm:1.4, heat:.7, adapt:false},
  monPlay: {routes:{A:1}, max:'window', red:0, decoy:0, aggr:.85, wait0:4,  waitMul:.85, pmul:1.2, calm:.5,  heat:1,  adapt:false, troll:1.3},
  tueP1:   {routes:{A:1}, max:'window', red:0, decoy:0, aggr:.9,  wait0:3,  waitMul:.85, pmul:1.0, calm:.5,  heat:1,  adapt:true, troll:1.2},
  tueP2:   {routes:{A:1}, max:'window', red:1, decoy:0, aggr:.9,  wait0:3,  waitMul:.85, pmul:1.0, calm:.5,  heat:1,  adapt:true, troll:1.2},
  tueP3:   {routes:{A:1}, max:'window', red:.45,decoy:0,aggr:1.05,wait0:2,  waitMul:.6,  pmul:1.05,calm:.45, heat:1,  adapt:true, troll:1.3},
  wedOut:  {routes:{A:1}, max:'window', red:.35,decoy:0,aggr:.95, wait0:3,  waitMul:.8,  pmul:1.05,calm:.5,  heat:1,  adapt:true, troll:1.2},
  wedIn:   {routes:{B:1}, max:'door',   red:0,  decoy:0, aggr:.85, wait0:3,  waitMul:.8,  pmul:1.1, calm:.45, heat:1,  adapt:true, troll:1.4},
  wedHold: {routes:{B:1}, max:'door',   red:0,  decoy:0, aggr:1.0, wait0:2,  waitMul:.55, pmul:1.1, calm:.45, heat:1,  adapt:true, troll:2.2, chat:.75}
};
function v3Press(k,extra){ const o=Object.assign({},V3[k],extra||{}); const n=ch1K(); o.aggr=(o.aggr||.9)+.03*n;   /* what he learned from the leaks makes him bolder */
  ch1Press(o); S.ch1Quiet=k==='monLearn'; }
/* checkpoints: «Retry» after a loss restarts the active phase that was lost */
let CH1RETRY=null;
function ch1RetryArm(){ CH1RETRY=(S&&S.night&&S.night.mod2&&lastEnd!=='win'&&S.ch1Cp)?{key:S.night.key, cp:S.ch1Cp}:null; }
function v3Retry(key){ const r=CH1RETRY&&CH1RETRY.key===key?CH1RETRY.cp:null; CH1RETRY=null; return r; }
function v3Phase(P,name,cp){ P.phase=name; P.at=S.t; if(cp) S.ch1Cp=name; }
/* a leak only when no other urgent line is waiting (one urgent message at a time under pressure) */
function v3Urgent(){ for(let i=S.chat.length-1;i>=0;i--){ const m=S.chat[i]; if(S.t-m.t>20) break; if(!m.banned&&(m.type==='troll'||m.type==='spam'||(m.leak&&!(ch1S().leaks.find(l=>l.m===m)||{}).done))) return true; } return false; }
function v3Leak(id,wait){ const go=()=>{ if(!S||!S.running) return; if(v3Urgent()) return ch1At(3,go); ch1Leak(id,wait||10); }; go(); }
/* strikes: he reached the end of his route this approach */
function v3StrikeTick(){ const st=S.st, C=ch1S(); if(st.stage==='hidden'){ C.strikeOn=false; return; }
  if(st.stage===S.night.max && st.p>.96 && !C.strikeOn){ C.strikeOn=true; C.strikes=(C.strikes||0)+1; C.strikeZ=st.stage; } }
/* a lost night explains itself */
function v3Times(n){ return LANG==='ru'?n+' '+(n%10===1&&n%100!==11?'раз':[2,3,4].includes(n%10)&&![12,13,14].includes(n%100)?'раза':'раз'):(n===1?'once':n+' times'); }
function v3LossText(){ const C=ch1S();
  if(S.distrust||S.trust<=0) S.endStory=T('v3_lossFired');
  else if(S.panic>=92) S.endStory=T('v3_lossPanic').replace('{n}',v3Times(Math.max(1,C.strikes||1))).replace('{z}',T(C.strikeZ==='door'?'v3_zDoor':C.strikeZ==='closet'?'v3_zCloset':'v3_zWindow')); }
function v3Common(dt){ v3StrikeTick(); if(S.running&&S.panic>=99.5){ v3LossText(); endGame('panic'); return; }   /* panic.js checks before its own decay - a strike that tops it up must still end the night */
  /* no red eyes at the door: it has no blinds, and the bark only freezes him - a red door approach could not be won */
  { const st=S.st, C=ch1S(); if(st.stage!==C.lastSt){ if(st.stage==='door'&&st.red) st.red=false; C.lastSt=st.stage; } } if(S.running&&!S.over) v3LossText(); }

/* ================= MONDAY ================= */
function monTick(dt){
  const M=S.mon||(S.mon={}), P=M.v3||(M.v3={phase:'boot', at:0});
  if(!M.cold){ $('video').classList.remove('mon-dark'); monPeonies(false); M.cold=true; const cs=PROG.mon&&PROG.mon.coldSeen; M.cp=v3Retry('mon');
    if(!M.cp){ PROG.mon={}; if(cs) PROG.mon.coldSeen=true; PROG.ch1={k:[]}; if(!cs){ monSave('coldSeen',true); monCold(); } } }
  v3Common(dt);
  if(P.phase==='boot'){ if(M.cp){ v3Phase(P,'play','play'); P.playAt=S.t; v3Press('monPlay',{wait0:5}); v3MonPlan(M,P); return; }
    if(S.t>2){ mod2Say('monV3Hi',T('v3_hi')); v3Phase(P,'ban'); } return; }
  if(P.phase==='ban'){ if(!M.ban && S.t-P.at>2.5) M.ban=monBan(); monBanTick(M.ban);
    if(M.ban&&!M.ban.done&&S.t-M.ban.at>16){ M.ban.done=true; hintClear(); mod2Say('monV3Skip',T('v3_banSkip')); }   /* never wait forever for the first ban */
    if(M.ban&&M.ban.done&&S.t-P.at>4){ v3Phase(P,'learn'); v3Press('monLearn'); } return; }
  if(P.phase==='learn'){ const st=S.st; if(st.stage==='window') P.seen=true;
    if(P.seen && st.stage==='hidden'){ mod2Say('monV3First',T(ch1S().strikes?'v3_firstKnock':'v3_firstSaw')); v3Phase(P,'play','play'); P.playAt=S.t; v3Press('monPlay'); v3MonPlan(M,P); }
    return; }
  if(P.phase==='play'||P.phase==='bell'||P.phase==='play2'){ askChatTick(M.cat); monBellTick(M.bell);
    if(P.phase==='bell' && M.bell && M.bell.phase==='done'){ v3Phase(P,'play2','play'); v3Press('monPlay',{aggr:.9,wait0:4}); ch1At(8,()=>v3Leak('alone',10)); ch1At(48,()=>{ ch1Calm(); P.teaReady=S.t; }); }
    if(P.teaReady!=null && !M.tea && ch1Gone() && !ch1LeakOpen() && S.t-P.teaReady>2){ v3Phase(P,'tea'); M.tea=monTea(); } }
  monTeaTick(M.tea,dt);
  if(M.tea && M.tea.phase==='done' && !M.calm){ if(M.teaDoneAt==null) M.teaDoneAt=S.t; if(S.t-M.teaDoneAt>5){ M.calm=true; M.calmAt=S.t; S.endStory=ch1S().strikes?T('v3_winMonHit').replace('{n}',v3Times(ch1S().strikes)):T('v3_winMon'); mod2Say('monCalm',T('mon_calm').replace('{cat}',monCat())); } }
  monEnd(M); }
function v3MonPlan(M,P){
  ch1At(7,()=>v3Leak('pharm',12));
  ch1At(18,()=>{ if(!M.cat) M.cat=askChat({ask:'mon_catAsk', self:'mon_catSelf', how:'mon_howCat', opts:MON_CAT, wait:10, onPick:i=>monSave('cat',i>=0?MON_CAT[i].name:null)}); });   /* optional: she picks herself */
  ch1At(42,()=>{ ch1Calm(); P.bellWait=true; });
  const bellGo=()=>{ if(!S||!S.running) return; if(!ch1Gone()||ch1LeakOpen()) return ch1At(1,bellGo); v3Phase(P,'bell'); M.bell=monBell(); };
  ch1At(44,bellGo); }
function monTask(){ const M=S&&S.mon, P=M&&M.v3; if(!P) return null;
  if(P.phase==='ban'&&M.ban&&!M.ban.done) return {t:T('v3_taskBan'), s:T('v3_taskBanS')};
  if(P.phase==='learn') return {t:T('v3_taskLight'), s:T('v3_taskLightS')};
  if(M.bell&&M.bell.phase==='ask') return {t:T('mon_taskBell')!=='mon_taskBell'?T('mon_taskBell'):T('mon_howBell'), s:''};
  if(P.phase==='play'||P.phase==='play2') return ch1Task()||{t:T('v3_taskMon'), s:T('v3_taskMonS')};
  return null; }
function chapHold(){ if(!S||!S.running) return false; if(S.privOnly) return true; const M=S.mon;
  return !!(M&&M.ban&&!M.ban.done&&S.t-M.ban.at<16); }

/* ================= TUESDAY ================= */
function tueTick(dt){
  const T2=S.tue||(S.tue={}), P=T2.v3||(T2.v3={phase:'boot', at:0});
  if(!T2.boot){ T2.boot=true; SIG.close(); S.miaMove=false; T2.q=[]; for(const id of ['tueAsk','tueBlockedBtn','tueNoteBtn','tueView']){ const e=$(id); if(e) e.hidden=true; }
    S.privOnly=false; S.noDeath=false; S.winScript=false; monPeonies(true); T2.cp=v3Retry('tue'); if(!T2.cp) PROG.tue={}; }
  v3Common(dt);
  if(P.phase==='boot'){ if(T2.cp){ v3Tue(P,T2.cp); return; } if(!T2.open&&S.t>3){ T2.open=true; tueOpen(); } if(S.t>8) v3Tue(P,'p1'); return; }
  /* Tuesday p2: red and plain approaches take turns, so the player has to read the eyes and choose the tool */
  if(P.phase==='p2'){ const hid=S.st.stage==='hidden'; if(hid&&P.wasOut){ P.n=(P.n||0)+1; S.night=Object.assign({},S.night,{red:P.n%2?0:1}); } P.wasOut=!hid; }
  if(P.phase==='p2' && !P.redSeen && S.st.red && S.st.stage==='window'){ P.redSeen=true; later(()=>{ if(S&&S.running) mod2Say('tueV3Red',T('v3_tueRed')); },1200); }
  if(P.phase==='end'){ if(!P.bye && ch1Gone() && S.t-P.at>2 && !ch1LeakOpen() && !(ch1S().box&&!ch1S().box.done)){ P.bye=true; P.byeAt=S.t; mod2Say('tueBye',T('ch1_tueBye')); }
    if(P.bye && !P.ended && S.t-P.byeAt>6 && !(S.rec.active>0)){ P.ended=true; ch1Box(false); tueSave('signal',false); tueSave('saw',!!ch1P().recog);
      const k=(ch1P().k||[]).map(id=>ch1L(id).k); S.endStory=k.length?T('v3_winTue').replace('{k}',k.join(', ')):T('v3_winTue0'); endGame('win'); } } }
function v3Tue(P,ph){
  if(ph==='p1'){ v3Phase(P,'p1','p1'); v3Press('tueP1'); ch1At(10,()=>v3Leak('floor',10)); ch1At(28,()=>ch1BoxStart()); ch1At(48,()=>v3Tue(P,'p2')); }
  else if(ph==='p2'){ v3Phase(P,'p2','p2'); v3Press('tueP2'); ch1At(25,()=>v3Leak('shop',10)); ch1At(58,()=>v3Leak('door',10)); ch1At(80,()=>v3Tue(P,'p3')); }
  else if(ph==='p3'){ v3Phase(P,'p3','p3'); v3Press('tueP3'); mod2Say('tueV3P3',T('v3_tueP3')); ch1At(38,()=>{ ch1Calm(); v3Phase(P,'end'); }); } }
function tueTask(){ const P=S&&S.tue&&S.tue.v3; if(!P) return ch1Task();
  if((P.phase==='p2'||P.phase==='p3')&&S.st.red&&S.st.stage==='window') return {t:T('v3_taskTue'), s:T('v3_taskTueS')};
  return ch1Task(); }

/* ================= WEDNESDAY ================= */
function wedTick(dt){
  const W=S.wed||(S.wed={}), P=W.v3||(W.v3={phase:'boot', at:0});
  if(!W.boot){ W.boot=true; wedPrivReset(); S.privOnly=false; S.noDeath=false; monPeonies(true); SIG.close(); S.ch1Mv=null; if(typeof flatReset==='function') flatReset();
    W.cp=v3Retry('wed'); if(!W.cp) PROG.wed={}; }
  v3Common(dt);
  if(P.phase==='boot'){ if(W.cp){ v3Wed(P,W.cp); return; } if(!W.open&&S.t>3){ W.open=true; mod2Say('wedOpen',T('v3_wedOpen')); } if(S.t>6) v3Wed(P,'out'); return; }
  /* her phone, once, in the quiet between two approaches: unknown number, only breathing (scare.js plays it) */
  if(P.phase==='out' && !P.phoned && S.t-P.at>18 && S.st.stage==='hidden' && typeof SCR!=='undefined' && !SCR.phoneOn){ P.phoned=true; SCR.budget=Math.max(SCR.budget,1); SCR.cool=0; SCR.phoneAt=Math.max(.001,S.t/S.len-.001); }
  if(P.phase==='click'){
    if(!P.inAt && ch1Gone() && S.t-P.at>3){ P.inAt=S.t; S.ch1Mv='door'; SFX.door&&SFX.door(); floaty(T('ch1_wedClick')); wedSave('in',true); v3WedAsk(true); }
    if(P.inAt && !W.told && S.t-P.inAt>8){ v3WedAsk(false); wedSave('told',false); v3Wed(P,'in'); }
    return; }
  if(P.phase==='in' && !W.told && !P.noticed && S.st.stage==='door'){ P.noticed=true; S.ch1Mv=null; addPanic(12,{force:true}); S.mia.forceFace='scared'; S.mia.forceFaceUntil=S.t+3; mod2Say('wedV3Notice',T('v3_wedNotice')); }
  if(P.phase==='hold'){ P.left=Math.max(0,P.holdEnd-S.t); if(P.left<=0&&!P.sir){ P.sir=true; v3WedEnd(P); } }
  if(P.phase==='end' && P.endAt && S.t>P.endAt && !P.ended){ P.ended=true; try{ SFX.sirenOff&&SFX.sirenOff(); }catch(e){} S.endStory=T('v3_winWed'); endGame('win'); } }
function v3Wed(P,ph){ const W=S.wed;
  if(ph==='out'){ v3Phase(P,'out','out'); v3Press('wedOut'); ch1At(10,()=>v3Leak('keys',10)); ch1At(26,()=>mod2Say('wedUneasy',T(ch1P().k.includes('door')?'ch1_wedUneasyK':'ch1_wedUneasy')));
    ch1At(Math.max(48,62-4*ch1K()),()=>{ ch1Calm(); v3Phase(P,'click'); if(typeof SCR!=='undefined'&&!SCR.phoneOn) SCR.phoneAt=-1; }); }
  else if(ph==='in'){ v3Phase(P,'in','in'); S.ch1Mv=null; if(W.cp==='in'||W.cp==='hold') mod2Say('wedV3In',T('v3_wedIn'));
    v3Press('wedIn',{wait0:W.told?4:1.5, aggr:ch1P().k.includes('keys')?.95:.85});
    const call=()=>{ if(!S||!S.running) return; if(!W.told&&!P.noticed) return ch1At(1,call); S.mia.phone='open'; mod2Say('wedV3Call1',T('v3_wedCall1')); later(()=>{ if(S) S.mia.phone='closed'; },4200); later(()=>{ if(S&&S.running){ S.mia.phone=null; mod2Say('wedV3Call2',T('v3_wedCall2')); } },6500); later(()=>{ if(S&&S.running&&P.phase==='in') v3Wed(P,'hold'); },10000); };   /* she calls only once she knows - from the mod or by seeing him */
    ch1At(W.told?8:3,call); }
  else if(ph==='hold'){ v3Phase(P,'hold','hold'); P.holdEnd=S.t+70; v3Press('wedHold'); later(()=>{ if(S&&S.running&&S.wed.v3.phase==='hold') mod2Say('wedV3Raid',T('v3_wedRaid')); },9000); } }
function v3WedEnd(P){ v3Phase(P,'end'); P.endAt=S.t+9; try{ SFX.sirenOn&&SFX.sirenOn(); }catch(e){} S.stalkerOn=false; const st=S.st;
  if(st.stage!=='hidden'){ st.stage='hidden'; st.p=0; floaty(T('v3_runF')); SFX.creak&&SFX.creak(); }
  S.night=Object.assign({},S.night,{troll:.3,chat:1.6}); later(()=>{ if(S&&S.running) mod2Say('wedV3Sirens',T('v3_sirens')); },1800); }
function v3WedAsk(on){ let bar=$('tueAsk'); const chat=$('chat'), foot=$('lcChatFoot');
  if(on&&!bar){ bar=document.createElement('div'); bar.id='tueAsk'; if(foot) chat.insertBefore(bar,foot); else chat.appendChild(bar); }
  if(!bar) return; bar.hidden=!on; if(!on) return; bar.classList.add('ask');
  bar.innerHTML=`<span>${esc(T('ch1_wedTell'))}</span><button type="button" class="pbtn" data-a="in">${esc(T('ch1_wedTellBtn'))}</button>`;
  bar.querySelector('button').onclick=()=>{ const W=S&&S.wed, P=W&&W.v3; if(!P||!S.running||W.told||P.phase!=='click') return; W.told=true; wedSave('told',true); v3WedAsk(false); S.ch1Mv=null;
    S.mia.forceFace='scared'; S.mia.forceFaceUntil=S.t+4; mod2Say('wedV3Told',T('v3_wedTold')); v3Wed(P,'in'); }; }
function wedTask(){ const W=S&&S.wed, P=W&&W.v3; if(!P) return null;
  if(P.phase==='click'&&P.inAt&&!W.told) return {t:T('ch1_wedTask'), s:T('ch1_wedTaskS')};
  if(P.phase==='in') return {t:T('v3_taskDoor'), s:T('v3_taskDoorS')};
  if(P.phase==='hold') return {t:T('v3_taskHold').replace('{s}',Math.ceil(P.left||0)), s:T('v3_taskHoldS')};
  return ch1Task(); }
