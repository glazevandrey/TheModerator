"use strict";
/* THE MODERATOR — Wednesday, the end of Chapter 1 (24.11.2026).
   The private scene that closed Tuesday until 23.11 moved here unchanged (the call, the commands, the bark, the exit):
     a short normal stream → the front door clicks → «close the stream» → «End stream» → a private video call →
     «Go into the hallway» / «Wait», the kitchen speaker bark → she leaves only through an empty doorway → her message from the phone.
   Tuesday (tuesday.js) only leaves PROG.tue.saw (did Mia see him at the window) - it picks her first line here.
   What happens is kept in PROG.wed (reset when Wednesday starts). The stalker system stays off (NIGHTS.wed.noStalker). */

Object.assign(STR.ru,{
  wed_taskClose:'Мия просит закрыть эфир', wed_taskCall:'Входящий звонок от Мии', wed_taskOut:'Помоги Мие выйти в коридор',
  wed_inSaw:'это он… входная щёлкнула. он в квартире', wed_inShown:'ты слышал? входная дверь… я же её закрывала', wed_inQuiet:'…ты слышал? входная щёлкнула. я никого не жду',
  wed_askClose:'закрой эфир. я не хочу, чтобы он видел, что я делаю', wed_endStream:'Завершить эфир', wed_howClose:'Мия просит закрыть эфир. Кнопка — вверху.',
  wed_selfEnd:'чат, простите. я заканчиваю', wed_offTag:'ЭФИР ЗАВЕРШЁН', wed_chatClosed:'Эфир завершён. Чат закрыт.',
  wed_callFrom:'Мия · личный видеозвонок', wed_callSub:'та же камера, видишь только ты', wed_callAccept:'Принять', wed_callTag:'ЛИЧНЫЙ ЗВОНОК',
  wed_b1:'я звоню тебе напрямую. ты видишь комнату? я за столом', wed_b2:'он в коридоре, за дверью моей комнаты. мне нужно выйти — и сразу налево, к входной',
  wed_b3:'свет у двери его держит. пока там ярко, он не подходит', wed_b4:'на кухне, в конце коридора, колонка. на звук он может туда уйти',
  wed_b5Sig:'у двери я экран не вижу. как вчера: вспышка у шкафа — иду, нет света — жду', wed_b5New:'у двери я экран не вижу. давай так: короткая вспышка лампы у шкафа — иду. нет света — жду',
  wed_b6:'скажи, когда мне идти к двери', wed_next:'Дальше', wed_taskBrief:'Мия объясняет, где он и куда ей идти', wed_taskBriefS:'«Дальше» в звонке', wed_atDoor:'я у двери. жду твой сигнал', wed_stepsF:'ШАГИ С КУХНИ', wed_awayF:'ШАГИ — К КУХНЕ',
  wed_call1:'я звоню тебе напрямую. ты видишь комнату?', wed_call2:'мне нужно через эту дверь в коридор. входная — сразу налево. он стоит в коридоре',
  wed_call3:'колонка на кухне, в конце коридора. если он уйдёт туда — путь свободен',
  wed_call4Sig:'сначала скажи мне идти к двери. а там — помнишь, как вчера? я буду ждать свет',
  wed_call4New:'у двери я экран не вижу. давай так: короткая вспышка лампы у шкафа — иду. нет света — жду. сначала скажи мне идти к двери',
  wed_micOn:'🎙 Мия слышит тебя через компьютер, пока она в комнате', wed_you:'Ты', wed_mia:'Мия',
  wed_cmdGo:'Иди к двери', wed_cmdWait:'Подожди', wed_cmdGoSay:'иди к двери. жди свет', wed_cmdWaitSay:'подожди. вернись к столу',
  wed_howOut:'Свет у двери (3) держит его. Колонка на кухне — лай (Z). «Иди к двери» — в звонке; у двери она ждёт «Сигнал Мие» на лампе шкафа.',
  wed_st_chair:'Мия у компьютера', wed_st_toDoor:'Мия идёт к двери комнаты', wed_st_atDoor:'Мия у двери — ждёт свет у шкафа', wed_st_corridor:'Мия в коридоре', wed_st_out:'Мия вышла из квартиры',
  wed_goSay:'иду к двери… дальше смотрю только на свет', wed_waitSay:'возвращаюсь…', wed_stillThere:'нет. он всё ещё там', wed_metBack:'он идёт обратно! назад…', wed_outSay:'выхожу…',
  wed_toKitchen:'он пошёл на кухню… на звук', wed_stepsBack:'шаги… он идёт обратно', wed_doorOpening:'он подходит к моей двери…',
  wed_awayPc:'Мия ушла от компьютера — она тебя больше не слышит.', wed_privLost:'НЕТ—', wed_callDropped:'Звонок прерван.', wed_retry:'Связь пропала… и вернулась',
  wed_again:'я снова у компьютера. он в коридоре', wed_phoneWho:'Мия · с телефона',
  wed_safe1:'я у соседки. закрыла дверь', wed_safe2:'спасибо, что был со мной', wed_safeSig:'как вчера договорились: увидела свет — и пошла. спасибо', wed_safeFail:'связь пропадала, а ты всё равно был там. спасибо',
  wed_endCall:'Завершить звонок', wed_openShut:'привет, чат. жалюзи сегодня не открываю — после вчерашнего', wed_openShutNote:'привет, чат. жалюзи не открываю. и записку со стекла сняла — выбросила'
});
Object.assign(STR.en,{
  wed_taskClose:'Mia asks to close the stream', wed_taskCall:'Incoming call from Mia', wed_taskOut:'Help Mia get into the hallway',
  wed_inSaw:'it\'s him… the front door clicked. he\'s inside', wed_inShown:'did you hear that? the front door… i locked it', wed_inQuiet:'…did you hear that? the front door clicked. i\'m not expecting anyone',
  wed_askClose:'close the stream. i don\'t want him to see what i\'m doing', wed_endStream:'End stream', wed_howClose:'Mia is asking you to close the stream. The button is at the top.',
  wed_selfEnd:'chat, sorry. i\'m ending the stream', wed_offTag:'STREAM ENDED', wed_chatClosed:'Stream ended. Chat is closed.',
  wed_callFrom:'Mia · private video call', wed_callSub:'the same camera, only you can see', wed_callAccept:'Accept', wed_callTag:'PRIVATE CALL',
  wed_b1:'i\'m calling you directly. can you see the room? i\'m at the desk', wed_b2:'he\'s in the hallway, behind my room door. i need to get out — and right to the left, to the front door',
  wed_b3:'the door light holds him. while it\'s bright there, he doesn\'t come closer', wed_b4:'there\'s a speaker in the kitchen, at the end of the hallway. a sound can draw him there',
  wed_b5Sig:'at the door i can\'t see the screen. like yesterday: a flash by the closet — i go, no light — i wait', wed_b5New:'at the door i can\'t see the screen. so: one short flash of the lamp by the closet — i go. no light — i wait',
  wed_b6:'tell me when to go to the door', wed_next:'Next', wed_taskBrief:'Mia explains where he is and where she has to go', wed_taskBriefS:'"Next" in the call', wed_atDoor:'i\'m at the door. waiting for your signal', wed_stepsF:'STEPS FROM THE KITCHEN', wed_awayF:'STEPS — TO THE KITCHEN',
  wed_call1:'i\'m calling you directly. can you see the room?', wed_call2:'i need to get through this door into the hallway. the front door is right on the left. he\'s standing in the hallway',
  wed_call3:'there\'s a speaker in the kitchen, at the end of the hallway. if he goes there — the way is clear',
  wed_call4Sig:'first tell me to go to the door. then — remember yesterday? i\'ll wait for the light',
  wed_call4New:'at the door i can\'t see the screen. so: one short flash of the lamp by the closet — i go. no light — i wait. first tell me to go to the door',
  wed_micOn:'🎙 Mia hears you through her computer while she is in the room', wed_you:'You', wed_mia:'Mia',
  wed_cmdGo:'Go to the door', wed_cmdWait:'Wait', wed_cmdGoSay:'go to the door. wait for the light', wed_cmdWaitSay:'wait. come back to the desk',
  wed_howOut:'The door light (3) holds him. The speaker is in the kitchen — bark (Z). "Go to the door" is in the call; at the door she waits for "Signal Mia" on the closet lamp.',
  wed_st_chair:'Mia at the computer', wed_st_toDoor:'Mia is going to her room door', wed_st_atDoor:'Mia at the door — waiting for the closet light', wed_st_corridor:'Mia in the hallway', wed_st_out:'Mia left the apartment',
  wed_goSay:'going to the door… from there i only watch for the light', wed_waitSay:'coming back…', wed_stillThere:'no. he\'s still there', wed_metBack:'he\'s coming back! back inside…', wed_outSay:'going out…',
  wed_toKitchen:'he went to the kitchen… to the sound', wed_stepsBack:'steps… he\'s coming back', wed_doorOpening:'he\'s coming up to my door…',
  wed_awayPc:'Mia left the computer — she can\'t hear you any more.', wed_privLost:'NO—', wed_callDropped:'Call dropped.', wed_retry:'The connection dropped… and came back',
  wed_again:'i\'m back at the computer. he\'s in the hallway', wed_phoneWho:'Mia · from her phone',
  wed_safe1:'i\'m at my neighbor\'s. locked the door', wed_safe2:'thank you for staying with me', wed_safeSig:'like we agreed yesterday: i saw the light and went. thank you', wed_safeFail:'the connection kept dropping, and you were still there. thank you',
  wed_endCall:'End call', wed_openShut:'hi chat. the blinds stay closed tonight — after yesterday', wed_openShutNote:'hi chat. the blinds stay closed. and i took that note off the glass — threw it away'
});
/* ---------------- 23.11 (night): the private scene, rebuilt after the first playtest. 24.11: moved from Tuesday to Wednesday as is.
   GEOGRAPHY (the door art): Mia's ROOM door opens into the apartment CORRIDOR; the front door is right next to it on the left
   (off-frame); the corridor runs away from us to the kitchen (the far window in the doorway art). The smart speaker is in the kitchen.
   CAUSE: after two nights at the window (Monday, Tuesday) he gets INTO the apartment - Mia herself hears the front door click and steps in the corridor.
   She asks to close the stream (direct, no secret signal) → the public stream ends → she calls the mod directly (a video call:
   the same webcam; she hears the mod's mic through her computer while she is in the room).
   WHERE: Mia at the computer → walking to the room door → at the room door (hears you) → in the corridor (out of reach) → out.
   HIM: in the corridor (visible in the doorway; light keeps him from coming closer, dark lets him creep to the room)
        → the bark from the kitchen speaker → he walks down the corridor to the kitchen (fades, steps going away)
        → in the kitchen for a while (the doorway is empty, the sensor is clear) → steps back → in the corridor again.
   She steps out only if the doorway is empty when she is at the room door. «Подожди» stops her walk at the room door.
   Fail: he reaches the room, or comes back while she is in the corridor → the call drops → the scene restarts.
   She confirms from her phone with a separate private message once she is out. */
const TP={ sig:9, creep:.012, toDoor:2.2, corridor:2.2, kitchen:9, fade:2.4, fail:.95 };
function wedPrivStart(W){ const P={phase:'enter', at:S.t, man:'there', mia:'chair', manT:0, fails:0};
  S.decoy=null; const st=S.st; st.stage='door'; st.p=.18; DV2.manual=.5; DV2.figA=0; DV2.figS=1;
  SFX.door&&SFX.door(); later(()=>{ if(S&&S.running) wedSoftSteps(true); },900);   /* the front door, then steps in the corridor */
  later(()=>{ if(!S||!S.running) return; S.mia.look=1; S.mia.lookT=2.5; S.mia.forceFace='scared'; S.mia.forceFaceUntil=S.t+4;
    mod2Say('privHear',T(W.miaSaw?'wed_inSaw':'wed_inQuiet')); },2200);
  later(()=>{ if(!S||!S.running||P.phase!=='enter') return; P.phase='ask'; P.askAt=S.t; mod2Say('privAsk',T('wed_askClose')); wedEndBtn(true); },6200);
  return P; }
function wedEndBtn(on){ let b=$('wedEndBtn'); const h=document.querySelector('.streamhead');
  if(on&&!b&&h){ b=document.createElement('button'); b.id='wedEndBtn'; b.type='button'; b.className='pbtn'; h.insertBefore(b,$('clock'));
    b.onclick=()=>{ const P=S&&S.wed&&S.wed.priv; if(!P||P.phase!=='ask') return; P.byMod=true; wedSave('endedBy','mod'); wedPrivEnd(P); }; }
  if(b){ b.textContent=T('wed_endStream'); b.hidden=!on; }
  if(on) hintAt(T('wed_howClose'),()=>$('wedEndBtn'),{ttl:8,now:true}); }
/* the public stream ends; a direct video call from Mia rings */
function wedPrivEnd(P){ if(P.phase!=='ask') return; wedEndBtn(false); hintClear(); P.phase='ring'; P.ringAt=S.t;
  if(!P.byMod){ wedSave('endedBy','mia'); mod2Say('privSelf',T('wed_selfEnd')); }
  later(()=>{ if(!S||!S.running) return; wedPrivMode(true); wedCallPanel('ring'); SFX.softKnock&&SFX.softKnock(); },P.byMod?500:2200); }
function wedPrivMode(on){ S.privOnly=on; const lv=document.querySelector('.streamhead .live'); if(lv){ if(on&&!lv.dataset.l) lv.dataset.l=lv.textContent; lv.textContent=on?T('wed_offTag'):(lv.dataset.l||'LIVE'); lv.classList.toggle('priv',on); }
  $('stage').classList.toggle('wed-priv',on); if(on) S.viewers=0;
  let c=$('privChat'); if(on&&!c){ c=document.createElement('div'); c.id='privChat'; const ch=$('chat'); if(ch) ch.appendChild(c); }
  if(c) c.hidden=!on;
  try{ if(A.ctx&&A.mus) A.mus.gain.setTargetAtTime(on?0:.7*volOf('mus'),A.ctx.currentTime,.4); }catch(e){} }
/* the right panel: first «stream ended + incoming call», then the call log with what the mod says and her answers */
function wedCallPanel(mode){ const c=$('privChat'); if(!c) return; const P=S.wed.priv;
  if(mode==='ring'){ c.className='ring'; c.innerHTML=`<b>${esc(T('wed_chatClosed'))}</b><div class="pc-call"><i></i><span><b>${esc(T('wed_callFrom'))}</b><small>${esc(T('wed_callSub'))}</small></span><button type="button" class="pbtn" id="pcAccept">${esc(T('wed_callAccept'))}</button></div>`;
    $('pcAccept').onclick=()=>wedCallAccept(); return; }
  c.className='call'; c.innerHTML=`<div class="pc-head"><b>${esc(T('wed_callTag'))}</b><small id="pcState"></small></div><div class="pc-log" id="pcLog"></div>
    <div class="pc-mic">${esc(T('wed_micOn'))}</div><div class="pc-cmd"><button type="button" class="pbtn" data-c="next">${esc(T('wed_next'))}</button><button type="button" class="pbtn" data-c="go">${esc(T('wed_cmdGo'))}</button><button type="button" class="pbtn" data-c="wait">${esc(T('wed_cmdWait'))}</button></div>`;
  c.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>wedPrivCmd(b.dataset.c)); wedCallSync(); }
function wedCallLog(who,text){ const L=$('pcLog'); if(!L) return; const d=document.createElement('div'); d.className='pc-l '+who; d.innerHTML=who==='sys'?esc(text):`<b>${esc(who==='mod'?T('wed_you'):T('wed_mia'))}:</b> ${esc(text)}`; L.appendChild(d); L.scrollTop=L.scrollHeight; }
function wedMia(key,text){ mod2Say('priv'+key,text); wedCallLog('mia',text); }
function wedCallAccept(){ const P=S&&S.wed&&S.wed.priv; if(!P||P.phase!=='ring') return; hintClear(); P.phase='call'; wedSave('call',true);
  $('stage').classList.add('wed-call'); const lv=document.querySelector('.streamhead .live'); if(lv) lv.textContent=T('wed_callTag');
  wedCallPanel('call');
  /* 24.11 (day): the situation first, one short line at a time, «Дальше» by hand - where she is, where he is, where she goes,
     what the door light does, where the speaker is, the light signal (a reminder if Tuesday set it up, else the whole thing).
     Only tools and places - never the order to use them in. He does not move while she explains. */
  const sig=!!(PROG.tue&&PROG.tue.signal); wedSave('sigFrom',sig?'tue':'call');
  P.phase='brief'; P.brief=['wed_b1','wed_b2','wed_b3','wed_b4',sig?'wed_b5Sig':'wed_b5New','wed_b6']; P.bi=0;
  later(()=>{ const Q=S&&S.wed&&S.wed.priv; if(Q&&Q.phase==='brief'){ wedMia('Brief0',T(Q.brief[0])); wedCallSync(); } },400); }
function wedBriefNext(P){ P.bi++; if(P.bi<P.brief.length){ wedMia('Brief'+P.bi,T(P.brief[P.bi])); wedCallSync(); return; }
  P.phase='play'; P.playAt=S.t; wedCallSync(); hintAt(T('wed_howOut'),()=>$('lamp-door').querySelector('[data-m="BOOST"]')||$('lamp-door'),{ttl:12,now:true}); }
function wedSoftSteps(far){ if(!A.ctx) return; for(let i=0;i<4;i++){ tone(far?50:70,.1,'sine',far?.12:.08,40,i*.45); } }
/* buttons and status always match where Mia is */
function wedCallSync(){ const P=S&&S.wed&&S.wed.priv; if(!P) return; const st=$('pcState'); if(st) st.textContent=T('wed_st_'+P.mia);
  const go=document.querySelector('#privChat [data-c="go"]'), wt=document.querySelector('#privChat [data-c="wait"]'); const play=P.phase==='play';
  if(go) go.disabled=!(play&&P.mia==='chair'); if(wt) wt.disabled=!(play&&P.mia==='toDoor');   /* at the door she cannot read the screen - only the light signal */
  const nx=document.querySelector('#privChat [data-c="next"]'), br=P.phase==='brief'; if(nx) nx.hidden=!br; if(go) go.hidden=br; if(wt) wt.hidden=br;
  const b=$('awaybadge'); if(b){ const t=T('wed_st_'+P.mia); if(b.textContent!==t) b.textContent=t; } }
function wedPrivCmd(c){ const P=S&&S.wed&&S.wed.priv; if(P&&P.phase==='brief'&&c==='next'){ if(S.running) wedBriefNext(P); return; } if(!P||P.phase!=='play') return;
  if(c==='go'&&P.mia==='chair'){ wedCallLog('mod',T('wed_cmdGoSay'));
    P.mia='toDoor'; P.miaT=TP.toDoor; P.hold=false; S.mia.awayT=999; S.mia.awayScripted=true; wedSoftSteps(); later(()=>{ if(S) wedSoftSteps(); },1200); later(()=>{ if(S&&S.running) wedMia('Go',T('wed_goSay')); },500); }
  else if(c==='wait'&&P.mia==='toDoor'){ wedCallLog('mod',T('wed_cmdWaitSay')); P.mia='back'; P.miaT=1.2; later(()=>{ if(S&&S.running) wedMia('Wait',T('wed_waitSay')); },400); }
  wedCallSync(); }
/* at the room door: she looks into the corridor herself - she steps out only if the doorway is empty */
function wedAtDoor(P){ if(P.mia==='toDoor'){ wedMia('AtDoor',T('wed_atDoor')); } P.mia='atDoor'; SIG.wait(()=>{ const Q=S&&S.wed&&S.wed.priv; if(Q&&Q.phase==='play'&&Q.mia==='atDoor') wedPrivStep(Q); }); }
function wedPrivStep(P){ if(P.man==='there'){ wedAtDoor(P); P.tries=(P.tries||0)+1; wedSave('tries',P.tries); addPanic(6); wedMia('Seen',T('wed_stillThere')); return; }
  if(P.man==='coming'){ wedAtDoor(P); P.tries=(P.tries||0)+1; addPanic(14); S.st.p=Math.min(.85,S.st.p+.12); wedMia('Met',T('wed_metBack')); return; }   /* she steps out right into his way back - and darts back into the room */
  SIG.close(); P.mia='corridor'; P.miaT=TP.corridor; wedMia('Out',T('wed_outSay')); SFX.creak&&SFX.creak(); }
function wedPrivTick(P,W,dt){ if(!P||P.phase==='done') return; const st=S.st;
  if((P.phase==='out'||P.mia==='corridor')&&S.lamps){ for(const z in S.lamps){ const L=S.lamps[z]; if(L&&L.heat>70) L.heat=70; } }   /* 24.11: no lamp drama after she has left */
  if(S.privOnly){ S.viewers=0; const v=$('viewers'); if(v&&v.textContent!=='0') v.textContent='0'; }
  /* him - appearing / leaving / in the kitchen / coming back (the picture, the sensor and the steps follow the same state) */
  DV2.manual=Math.max(.5,P.man==='there'?st.p:(DV2.manual||.5));   /* her room door stays open the whole scene: the corridor is what you watch */
  if(P.man==='there'){ if(st.stage!=='door'){ st.stage='door'; } DV2.figS=1; DV2.figA=Math.min(1,(DV2.figA==null?1:DV2.figA)+dt/1.5);
    if(P.phase==='play'&&lampMode('door')!=='BOOST'){ st.p=Math.min(1,st.p+TP.creep*dt); P.lit=false; }   /* in the dark he comes closer to her room */
    else if(P.phase==='play'){ if(!P.lit){ P.lit=true; if(st.p>.2){ floaty(T('f_back')); SFX.creak&&SFX.creak(); } } st.p=Math.max(.16,st.p-.05*dt); }   /* 24.11: in the light he steps back down the hallway - you see the figure shrink */
    if(st.p>.6&&!P.warned&&P.mia!=='corridor'){ P.warned=true; if(P.phase==='play') wedMia('Close',T('wed_doorOpening')); SFX.creak&&SFX.creak(); }
    if(st.p>=TP.fail && P.phase==='play') return wedPrivLose(P,W); }
  else if(P.man==='leaving'){ P.manT-=dt; DV2.figA=Math.max(0,P.manT/TP.fade); DV2.figS=.8+.2*(P.manT/TP.fade);
    if(P.manT<=0){ P.man='kitchen'; P.manT=TP.kitchen; st.stage='hidden'; } }
  else if(P.man==='kitchen'){ if(P.phase==='out') return wedCallSync(); P.manT-=dt;   /* 24.11: she is out - he does not come back into an empty scene */
    if(P.manT<=2.5&&!P.stepsWarn){ P.stepsWarn=true; wedSoftSteps(true); floaty(T('wed_stepsF')); if(P.mia!=='corridor'&&P.mia!=='out') wedMia('Back',T('wed_stepsBack')); }   /* 24.11: heard before he is seen */
    if(P.manT<=0){ P.man='coming'; P.manT=TP.fade; P.stepsWarn=false; wedSoftSteps(); } }
  else if(P.man==='coming'){ P.manT-=dt; if(st.stage!=='door'){ st.stage='door'; } DV2.figA=Math.min(1,1-P.manT/TP.fade); DV2.figS=.8+.2*(1-P.manT/TP.fade);
    if(P.manT<=0){ P.man='there'; P.warned=false; } }
  if(P.phase==='ask' && S.t-P.askAt>TP.sig) wedPrivEnd(P);   /* no answer: she ends it herself */
  if(P.phase!=='play') return;
  /* the bark (the kitchen speaker): the cooldown jumped up = it was used */
  const dcd=S.sh.dog||0, barked=dcd>(P.lastCd||0)+1; P.lastCd=dcd;
  if(barked){ W.bark=(W.bark||0)+1; wedSave('bark',W.bark);
    if(P.man==='there'){ later(()=>{ const Q=S&&S.wed&&S.wed.priv; if(!Q||Q.man!=='there'||Q.phase!=='play') return; Q.man='leaving'; Q.manT=TP.fade; wedSoftSteps(true); later(()=>{ if(S) wedSoftSteps(true); },1300); floaty(T('wed_awayF'));
        if(Q.mia==='chair'||Q.mia==='atDoor'||Q.mia==='toDoor') wedMia('Kitchen',T('wed_toKitchen')); },900); } }
  /* her */
  if(P.mia==='toDoor'){ P.miaT-=dt; if(P.miaT<=0){ wedAtDoor(P); wedCallSync(); } }   /* 24.11: at the door she waits for the light (no step on the mod's chat command) */
  else if(P.mia==='back'){ P.miaT-=dt; if(P.miaT<=0){ P.mia='chair'; S.mia.awayT=0; S.mia.awayScripted=false; wedCallSync(); } }
  else if(P.mia==='corridor'){ P.miaT-=dt;   /* 2.2 s to the front door: shorter than his way back (2.4 s) - if the doorway was clear when she stepped out, she makes it */
    if(P.miaT<=0){ P.mia='out'; P.phase='out'; P.outAt=S.t; SIG.close(); wedCallSync(); SFX.door&&SFX.door(); wedCallLog('sys',T('wed_awayPc'));
      later(()=>wedPrivSafe(P,W),4200); } }
  wedCallSync(); }
function wedPrivLose(P,W,where){ SIG.close(); P.phase='lost'; P.fails++; W.privFails=P.fails; wedSave('privFails',P.fails);
  SFX.scare&&SFX.scare(); S.glitch=1.5; S.shake=.7; mod2Say('privLost',T('wed_privLost')); $('monitor').classList.add('nosignal'); SFX.staticOn&&SFX.staticOn();
  wedCallLog('sys',T('wed_callDropped')); later(()=>wedPrivRetry(P),2600); }
function wedPrivRetry(P){ if(!S||!S.running) return; $('monitor').classList.remove('nosignal'); SFX.staticOff&&SFX.staticOff(); floaty(T('wed_retry'));
  const st=S.st; P.phase='play'; P.man='there'; P.mia='chair'; P.warned=false; P.hold=false; st.stage='door'; st.p=.22; DV2.figA=1; DV2.figS=1;
  S.mia.awayT=0; S.mia.awayScripted=false; wedCallSync(); later(()=>{ if(S&&S.running) wedMia('Again',T('wed_again')); },600); }
/* she is out: the room is empty, then a separate message from her phone */
function wedPrivSafe(P,W){ if(!S) return; if(typeof DV2!=='undefined'){ DV2.manual=null; DV2.figA=null; DV2.figS=1; } wedSave('out',true); W.out=true; P.phase='done'; S.running=false; S.over=true;
  const g=S, thanks=P.fails>0?'wed_safeFail':PROG.tue&&PROG.tue.signal?'wed_safeSig':'wed_safe2';
  dmShow([{mia:T('wed_safe1')},{mia:T(thanks)}],()=>{ if(S!==g) return; wedEndCallBtn(true,()=>{ if(S!==g) return; wedEndCallBtn(false); wedPrivMode(false); $('stage').classList.remove('wed-call');
      tueFadeOut(showStoryEnd,true); }); },{who:T('wed_phoneWho'),sub:T('tue_dmSub'),keep:true}); }
/* «Завершить звонок» under her phone message: the mod hangs up himself - only then the end card */
function wedEndCallBtn(on,fn){ let b=$('wedEndCall'); const box=$('dmWin')&&$('dmWin').querySelector('.dm-picks');
  if(on&&box){ if(!b){ b=document.createElement('button'); b.id='wedEndCall'; b.type='button'; b.className='pbtn dm-next'; } box.innerHTML=''; box.appendChild(b); b.textContent=T('wed_endCall'); b.hidden=false; b.onclick=()=>fn&&fn(); SFX.softKnock&&SFX.softKnock(); }
  else if(b) b.hidden=true; }
/* a new night (or a replay) starts clean: no call panel, no «End stream», the live tag back */
function wedPrivReset(){ $('stage').classList.remove('wed-priv','wed-call'); const c=$('privChat'); if(c) c.hidden=true; const b=$('wedEndBtn'); if(b) b.hidden=true;
  const lv=document.querySelector('.streamhead .live'); if(lv&&lv.dataset.l){ lv.textContent=lv.dataset.l; lv.classList.remove('priv'); }
  if(typeof DV2!=='undefined'){ DV2.manual=null; DV2.figA=null; DV2.figS=1; } $('monitor').classList.remove('nosignal'); }

/* ---------------- 24.11: the night around the scene */
Object.assign(STR.ru,{
  wed_open:'привет, чат. сегодня просто посидим, без сюрпризов',
  wed_openSaw:'привет, чат. я полночи не спала. всё кажется, что он стоит под окном'
});
Object.assign(STR.en,{
  wed_open:'hi chat. let\'s just hang out tonight, no surprises',
  wed_openSaw:'hi chat. i barely slept. i keep feeling like he\'s standing under the window'
});
/* 24.11: the old Wednesday of the full game (story beats, «who sits in the back of the room») is kept in NIGHT_WED_OLD (state.js)
   and in STORY.wed (story.js); the Chapter 1 Wednesday has its own intro card and no «what's new» tip */
Object.assign(STR.ru,{ di_wed:['СРЕДА','Мия просила сегодня без сюрпризов.'] });
Object.assign(STR.en,{ di_wed:['WEDNESDAY','Mia asked for a quiet night.'] });
delete STR.ru.nw_wed; delete STR.en.nw_wed;
/* 24.11: her small talk on the Chapter 1 Wednesday - neutral lines (the full game's Wednesday talks about DMs and dinner photos) */
if(typeof LINES!=='undefined'){ const W1=[['сегодня без музыки. хочется тишины',['тишина тоже уютно','норм']],['чай остыл, а я и не заметила',['новый налей','классика']],
    ['пионы почти не пахнут уже. жалко',['ещё постоят','красивые всё равно']],['кот сегодня сидит ко мне спиной. обиделся, что ли',['коты такие','погладь его']]];
  const W2=[['no music tonight. i want some quiet',['quiet is cozy too','fair']],['my tea went cold and i didn\'t even notice',['make a new one','classic']],
    ['the peonies barely smell anymore. shame',['they\'ll last a bit','still pretty']],['the cat is sitting with his back to me tonight. offended?',['cats be like that','pet him']]];
  LINES.ru.night.wed=W1.map(([t,c])=>({t,c})); LINES.en.night.wed=W2.map(([t,c])=>({t,c})); }

function wedSave(k,v){ PROG.wed=PROG.wed||{}; PROG.wed[k]=v; try{ saveProg(); }catch(e){} }
function wedTask(){ const W=S&&S.wed, P=W&&W.priv; if(!P) return null; if(S.sig) return {t:T('sig_task'), s:T('sig_taskS')};
  if(P.phase==='ask') return {t:T('wed_taskClose'), s:''}; if(P.phase==='brief') return {t:T('wed_taskBrief'), s:T('wed_taskBriefS')}; if(P.phase==='ring') return {t:T('wed_taskCall'), s:''}; if(P.phase==='play') return {t:T('wed_taskOut'), s:''}; return null; }
/* the full game: after Wednesday the night ends the usual way (the demo shows its end card instead) */
function wedNightOver(){ if(!S||S.night.key!=='wed') return; S.running=true; S.over=false; S.endStory=''; endGame('win'); }
/* endGame() from panic during the scene: the scene has its own lose/retry - nothing else ends the night */
function wedSpared(reason){ if(S) S.panic=Math.min(S.panic,90); }

function wedTick(dt){
  const W=S.wed||(S.wed={});
  if(!W.boot){ W.boot=true; PROG.wed={}; wedPrivReset(); S.privOnly=false; S.noDeath=true; monPeonies(true);
    W.miaSaw=!!(PROG.tue&&PROG.tue.saw); W.q=[]; SIG.close();
    if(W.miaSaw){ S.blinds.closed=true; S.blinds.timer=999; S.blinds.anim=1; } }   /* she remembers Tuesday: she closed the blinds before the stream */   /* a replayed Wednesday starts clean */
  if(!W.open && S.t>8){ W.open=true; mod2Say('wedOpen',T(W.miaSaw?(PROG.tue&&PROG.tue.kn_note?'wed_openShutNote':'wed_openShut'):'wed_open')); }
  if(!W.priv && S.t>22) W.priv=wedPrivStart(W);
  wedPrivTick(W.priv,W,dt); sigTick(dt);
}
