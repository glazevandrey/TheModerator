"use strict";
/* THE MODERATOR — Chapter 1, version 5 (24.11, night), after the author's playthrough of v4. Loaded last of the chapter files;
   REDEFINES monTick / monTask / tueTick / tueTask / wedTick / wedTask / dmMonday / dmTuesday and the finale's commands.
     Night 1 (mon, 4 Aug)  «Обычный модер»: no lamps yet. A toxic chat to keep clean, and HIM - already inside the flat, showing up
                           for a moment here and there (window, her room door, behind her). Mia sees nothing. Catch him on a clip
                           and «Показать Мие» - the only use of that button now: proof.
     Night 2 (tue, 5 Aug)  «Свет»: she gives the mod the lamps. BRIGHT now HOLDS him back (a few seconds), it does not flick him away;
                           heat matters. Window and her room door. Tea: she leaves, he comes to the door of the empty room.
     Night 3 (wed, 6 Aug)  «Последний эфир»: red eyes, a power cut, both zones, scares behind her; then she SEES him in the doorway
                           → the stream ends → the private call: hold the door, the kitchen speaker (shorter every time),
                           «К двери» / «Жди» / «Выходи» - no closet light signal. Tense music, a scared face, no tea.
   Code reused: ch1.js (pressure, leaks, DMs), ch1v3.js (strikes, loss texts, checkpoints), ch1v4.js (finale pieces, DM extras). */

Object.assign(STR.ru,{
  v5_hi:'модер, ты тут? чат сегодня бешеный — держи их, пожалуйста. я пока поболтаю',
  v5_peony:'пионы кто-то прислал. без записки. чат, это от вас?',
  v5_glimpseHow:'Ты его видел. Мия — нет. Нажми «Записать» (R), пока он в кадре.',
  v5_chat:['ЭТО ЧТО БЫЛО','там кто-то стоял??','мия ОБЕРНИСЬ','в двери кто-то!!','я видел силуэт','это монтаж?','за ней кто-то был'],
  v5_proof:'Запись: он в кадре. Показать Мие', v5_refl:'чат, это отражение в стекле. не нагнетайте', v5_needIn:'Окно её не убедит. Нужен кадр в квартире', v5_inside:'Он уже не за окном. Он в квартире', v5_proofBtn:'Показать Мие',
  v5_proof1:'что это… это моя комната. сейчас?', v5_proof2:'я… я ничего не слышала. там же никого', v5_proof3:'чат, я заканчиваю. модер, напиши мне. пожалуйста',
  v5_noProof:'чат какой-то нервный сегодня. ладно, на сегодня всё', v5_behindMia:'…мурашки. как будто кто-то дышит в затылок',
  v5_taskN1:'Чисти чат и лови его на запись', v5_taskN1S:'тролли → «Бан» · он в кадре → «Записать»',
  v5_taskProof:'Покажи запись Мие', v5_taskProofS:'кнопка в сообщении с записью',
  v5_learn:'«Яркий» держит его: свети, пока не отступит совсем. Лампа греется.', v5_doorHow:'Он у двери её комнаты. У двери своя лампа.',
  v5_tea:'я за чаем. модер, ты смотришь, да?', v5_teaBack:'я вернулась… модер, дверь была открыта?',
  v5_bye2:'всё, на сегодня хватит. завтра последний эфир отсюда',
  v5_taskN2:'Держи окно, дверь и чат', v5_taskN2S:'«Яркий» держит, пока горит · нагрев → жалюзи / пауза',
  v5_saw:'…кто там? КТО ТАМ?!', v5_saw2:'он в дверях. я выключаю эфир. останься со мной',
  v5_atDoor:'я у двери. скажи, когда выходить', v5_out:'Выходи', v5_outSay:'выходи. сейчас', v5_hearYou:'🎧 Мия слышит тебя в наушнике',
  v5_ready:'я готова. скажи, когда идти к двери',
  v5_spkShort:'он возвращается всё быстрее',
  v5_lostF:'Он дошёл до двери её комнаты. Держи свет у двери, уводи его колонкой и выпускай Мию, только когда проём пуст.'
});
Object.assign(STR.en,{
  v5_hi:'mod, are you here? chat is wild today — keep them in line, please. i\'ll just talk',
  v5_peony:'someone sent me peonies. no note. chat, is that you?',
  v5_glimpseHow:'You saw him. Mia did not. Press "Record" (R) while he is on screen.',
  v5_chat:['WHAT WAS THAT','someone was standing there??','mia TURN AROUND','someone in the door!!','i saw a shape','is this edited?','someone was behind her'],
  v5_proof:'Recording: he is on it. Show Mia', v5_refl:'chat, that\'s a reflection in the glass. stop it', v5_needIn:'The window will not convince her. You need a shot inside the flat', v5_inside:'He is not outside any more. He is in the flat', v5_proofBtn:'Show Mia',
  v5_proof1:'what is this… that\'s my room. right now?', v5_proof2:'i… i didn\'t hear anything. there\'s nobody', v5_proof3:'chat, i\'m ending this. mod, text me. please',
  v5_noProof:'chat is jumpy today. okay, that\'s it for tonight', v5_behindMia:'…goosebumps. like someone is breathing on my neck',
  v5_taskN1:'Keep the chat clean and catch him on a recording', v5_taskN1S:'trolls → "Ban" · he is on screen → "Record"',
  v5_taskProof:'Show Mia the recording', v5_taskProofS:'the button in the recording message',
  v5_learn:'BRIGHT holds him: keep it on until he is gone. The lamp heats up.', v5_doorHow:'He is at her room door. The door has its own lamp.',
  v5_tea:'getting tea. mod, you\'re watching, right?', v5_teaBack:'i\'m back… mod, was the door open?',
  v5_bye2:'okay, enough for today. tomorrow is the last stream from here',
  v5_taskN2:'Hold the window, the door and the chat', v5_taskN2S:'BRIGHT holds while it is on · heat → blinds / a pause',
  v5_saw:'…who\'s there? WHO\'S THERE?!', v5_saw2:'he\'s in the doorway. i\'m ending the stream. stay with me',
  v5_atDoor:'i\'m at the door. tell me when to go', v5_out:'Go out', v5_outSay:'go. now', v5_hearYou:'🎧 Mia hears you in her earbud',
  v5_ready:'i\'m ready. tell me when to go to the door',
  v5_spkShort:'he comes back faster each time',
  v5_lostF:'He reached her room door. Keep the door lit, lure him with the speaker, and let Mia out only when the doorway is empty.'
});

/* ---------- shared ---------- */
function ch1Tools(){ if(typeof LAY_TOOLS!=='undefined'){ LAY_TOOLS.mon=[]; LAY_TOOLS.tue=[]; LAY_TOOLS.wed=['blinds','dog'];   /* 26.11 (author): no blinds before Wednesday */ } }   /* layout.js loads later: set lazily */
window.addEventListener('load',ch1Tools);   /* v3's unlock is replaced by the lists above */
const V5={
  n2Learn:{routes:{A:1}, max:'window', red:0, decoy:0, aggr:.6, wait0:2, waitMul:1.2, pmul:.35, calm:1.4, heat:1, adapt:false, push:.95, enterP:.25, troll:.6},
  n2Play: {routes:{A:1,B:1}, max:'window', red:0, decoy:0, aggr:.85, wait0:4, waitMul:.85, pmul:1.1, calm:.5, heat:1, adapt:false, push:.85, enterP:.25, troll:1.2},
  n3Play: {routes:{A:1,B:1}, max:'window', red:0, decoy:0, aggr:.95, wait0:3, waitMul:.75, pmul:1.15, calm:.45, heat:1, adapt:false, push:.85, enterP:.25, troll:1.3}
};
function v5Press(k,extra){ ch1Press(Object.assign({},V5[k],extra||{})); S.ch1Quiet=k==='n2Learn'; }
/* a door approach ends at 'door' - its own max; the window one at 'window' (route B = door, A = window) */
{ const o=stalkerTick; stalkerTick=function(dt){ if(S&&S.night.mod2&&S.st&&S.st.route){ const r0=S.st.route[0]; if(S.night.max!==r0&&(r0==='window'||r0==='door')) S.night=Object.assign({},S.night,{max:r0}); } return o.apply(this,arguments); }; }
/* the stage class: no «Показать Мие» on ordinary messages in Chapter 1; no lamps on night 1 */
function v5Stage(nolamps){ const st=$('stage'); st.classList.add('ch1'); st.classList.toggle('ch1-nolamps',!!nolamps); document.querySelectorAll('#stage [id^="lamp-"]').forEach(l=>l.dataset.noacc=LANG==='ru'?'нет доступа':'no access'); }
/* a scare: a glitch, and for a breath he stands right behind her; a whisper of her name; she feels it, she does not see it */
function v5Behind(dur){ const st=S.st; if(st.stage!=='hidden') return false; st.stage='behind'; st.p=.62; S.glitch=.9; S.shake=.25; S.ch1Behind=S.t+(dur||.7);
  try{ sp('wh_mia_'+(LANG==='ru'?'ru':'en'),1,0); }catch(e){} later(()=>{ if(!S) return; if(typeof miaGasp==='function') miaGasp(); addPanic(6); },500);
  later(()=>{ if(S&&S.running&&!S.mon&&!(S.mia.awayT>0)) mod2Say((S.night.key)+'V5Behind',T('v5_behindMia')); },1800); return true; }
function v5BehindTick(){ if(S.ch1Behind&&S.t>S.ch1Behind){ S.ch1Behind=0; if(S.st.stage==='behind'){ S.st.stage='hidden'; S.st.p=0; S.glitch=.4; } } }
/* tension: no tea, no smile while it matters; the finale gets its own music */
window.addEventListener('load',()=>{   /* drink-v1.js / audio.js may load after this file */
  if(typeof drkStart==='function'){ const o=drkStart; drkStart=function(){ if(S&&S.ch1Tense) return false; return o.apply(this,arguments); }; }
  if(typeof trackName==='function'){ const o=trackName; trackName=function(N){ if(S&&S.ch1Tense&&S.wed&&S.wed.priv) return 'sunday'; return o(N); }; } });
function v5Tense(){ if(!S.ch1Tense) return; S.mia.forceFace=S.panic>55?'scared':'anxious'; S.mia.forceFaceUntil=S.t+.5; }

/* ================= NIGHT 1: an ordinary moderator ================= */
function monTick(dt){
  const M=S.mon||(S.mon={}), P=M.v5||(M.v5={phase:'boot', at:0});
  if(!M.cold){ M.cold=true; $('video').classList.remove('mon-dark'); monPeonies(true); v5Stage(true); const cs=PROG.mon&&PROG.mon.coldSeen; M.cp=v3Retry('mon');
    PROG.mon={}; if(cs) PROG.mon.coldSeen=true; PROG.ch1={k:[]}; window.CH1CLIP=null; if(!cs){ monSave('coldSeen',true); monCold(); }
    S.night=Object.assign({},S.night,{troll:2.2, chat:1.1, pmul:.6}); S.stalkerOn=false; }
  v3Common(dt); if(!S.running) return; v5BehindTick();
  const st=S.st;
  if(P.phase==='boot'){ if(S.t>2.5){ mod2Say('monV5Peony',T('v5_peony')); v4Phase(P,'hello'); } return; }
  if(P.phase==='hello'){ if(S.t-P.at>4&&!P.said){ P.said=true; mod2Say('monV5Hi',T('v5_hi')); } if(S.t-P.at>9){ v4Phase(P,'watch','N1'); P.next=S.t+3; P.k=0; } return; }
  if(P.phase==='watch'){
    if(P.vis&&S.t>P.visEnd){ P.vis=null; if(st.stage!=='hidden'){ st.stage='hidden'; st.p=0; } DV2.manual=null; DV2.figA=null; }
    if(!P.vis&&S.t>P.next&&!M.proof){ const k=P.k++, spots=['window','window','window','door','window','behind','door','window','door','behind','door','behind'], z=spots[Math.min(k,spots.length-1)];
      P.vis=z; P.visEnd=S.t+(z==='behind'?1:z==='door'?1.6:2.4); P.next=S.t+rnd(9,13);
      if(z==='behind') v5Behind(1); else { st.stage=z; st.p=z==='window'?.5:.6; st.red=false; st.walk=false; st.wx=null; if(z==='door'){ DV2.manual=null; DV2.figA=1; } SFX.creak&&SFX.creak(); }
      later(()=>{ if(S&&S.running) pushMsg('normal',genName(),pick(T('v5_chat'))); },700+rnd(0,500));
      if(k===0) later(()=>{ if(S&&S.running) hintAt(T('v5_glimpseHow'),()=>$('actRec'),{ttl:9,now:true}); },400);
      if(k===3) later(()=>{ if(S&&S.running) floaty(T('v5_inside')); },300);
      if(k>=12&&!M.proof){ v4Phase(P,'bye'); P.noProof=true; } }
    if(M.proof&&M.proof.shown){ v4Phase(P,'shown'); }
    return; }
  if(P.phase==='shown'){ if(!P.s1&&S.t-P.at>.5){ P.s1=true; S.mia.forceFace='scared'; S.mia.forceFaceUntil=S.t+8; mod2Say('monV5P1',T('v5_proof1')); }
    if(!P.s2&&S.t-P.at>4.5){ P.s2=true; mod2Say('monV5P2',T('v5_proof2')); }
    if(!P.s3&&S.t-P.at>9){ P.s3=true; mod2Say('monV5P3',T('v5_proof3')); P.endAt=S.t+4; }
    if(P.endAt&&S.t>P.endAt&&!P.ended){ P.ended=true; S.endStory=T('v4_e1Story'); endGame('win'); } return; }
  if(P.phase==='bye'){ if(!P.s1&&st.stage==='hidden'){ P.s1=true; mod2Say('monV5NoProof',T('v5_noProof')); P.endAt=S.t+4; }
    if(P.endAt&&S.t>P.endAt&&!P.ended){ P.ended=true; endGame('win'); } } }
function monTask(){ const M=S&&S.mon, P=M&&M.v5; if(!P) return null; if(M.proof&&!M.proof.shown) return {t:T('v5_taskProof'), s:T('v5_taskProofS')};
  if(P.phase==='watch') return {t:T('v5_taskN1'), s:T('v5_taskN1S')}; return null; }
/* night 1: any clip with him on it becomes a chat message with «Показать Мие» */
function monClip(c){ if(!S||!S.night.mod2||!c.ch1Man) return; monSave('clip',true); window.CH1CLIP=c.img||'noimg';
  if(S.night.key!=='mon'||!S.mon||S.mon.proof) return; const M=S.mon, z=(S.rec.best&&S.rec.best.z)||'window';
  if(z==='window'){ M.winClips=(M.winClips||0)+1; if(M.winClips===1) later(()=>{ if(S&&S.running) mod2Say('monV5Refl',T('v5_refl')); },900); else floaty(T('v5_needIn')); return; }
  M.proof={shown:false};
  const m=pushMsg('sys','',T('v5_proof')); if(!m) return; m.read=true; m.noAct=true; const el=list.querySelector(`[data-id="${m.id}"]`);
  if(el){ el.classList.add('modwhisper','v5proof'); const b=document.createElement('button'); b.type='button'; b.className='pbtn v5proofBtn'; b.textContent=T('v5_proofBtn');
    b.onclick=e=>{ e.stopPropagation(); if(!S||!S.running||M.proof.shown) return; M.proof.shown=true; monSave('sent',true); b.disabled=true; hintClear(); SFX.click&&SFX.click(); }; el.appendChild(b);
    hintAt(T('v5_taskProof'),()=>b,{ttl:9,now:true}); } }
/* recordings see him anywhere he stands (window, door, behind her) */
function recSample(){ const st=S.st; if(!['window','door','behind'].includes(st.stage)||st.p<.1||(st.stage==='window'&&S.blinds.closed)||$('video').classList.contains('mon-dark')) return;
  const sc=st.p; if(S.rec.best&&S.rec.best.sc>=sc) return;
  let img=''; try{ const th=document.createElement('canvas'); th.width=320; th.height=160; th.getContext('2d').drawImage(feed,0,0,320,160); img=th.toDataURL('image/jpeg',.8); }catch(e){} S.rec.best={sc,img,z:st.stage}; }

/* ================= DM 1 → night 2 ================= */
function dmMonday(done){ const ru=LANG==='ru', shown=!!(PROG.mon&&PROG.mon.sent), P=PROG.ch1||(PROG.ch1={k:[]});
  const L=ru?{a1:'я пересмотрела снимок раз двадцать',a2:'сохранила его. вдруг пригодится',a3:'не выходит из головы, что он стоял так близко',
      n1:'чат весь вечер писал, что за мной кто-то стоял. ты что-то видел?',pt:'Там кто-то был',pm:'Скорее всего, глюк камеры',rt:'…спасибо, что не стал говорить «показалось»',rm:'ладно. хочется верить',
      d1:'я дам тебе доступ к свету в квартире. лампы у окна, у шкафа и у двери',d2:'если что-то двинется — свети. ярко',d3:'завтра эфир как обычно. мне так спокойнее, когда ты смотришь',
      q1:'Я буду смотреть',q2:'Может, всё-таки уехать на ночь?',r1:'спасибо',r2:'некуда пока. подруга заберёт меня только послезавтра'}
    :{a1:'i\'ve looked at the snapshot twenty times',a2:'i saved it, just in case',a3:'i can’t stop thinking about how close he was',
      n1:'chat kept saying all night that someone stood behind me. did you see anything?',pt:'Someone was there',pm:'Probably a camera glitch',rt:'…thank you for not saying "you imagined it"',rm:'okay. i want to believe that',
      d1:'i\'ll give you access to the lights in the flat. the window, the closet and the door lamps',d2:'if anything moves — light it. bright',d3:'stream as usual tomorrow. i feel calmer when you\'re watching',
      q1:'I\'ll be watching',q2:'Maybe leave for the night?',r1:'thank you',r2:'nowhere to go yet. my friend can take me only the day after tomorrow'};
  const tail=[{mia:L.d1},{mia:L.d2},{mia:L.d3},{pick:[{id:'watch',text:L.q1,then:[{mia:L.r1}]},{id:'leave',text:L.q2,then:[{mia:L.r2}]}],save:id=>{ P.tone=id; try{ saveProg(); }catch(e){} }}];
  const disc=id=>{ P.disc=id; PROG.mon.dm=id==='minimized'?'lie':'truth'; try{ saveProg(); }catch(e){} };
  const head=shown?[String(window.CH1CLIP||'').startsWith('data:')?{img:window.CH1CLIP}:{me:ru?'📷 снимок_окно.jpg':'📷 window_shot.jpg'},{mia:L.a1},{mia:L.a2},{mia:L.a3}]
    :[{mia:L.n1},{pick:[{id:'truth',text:L.pt,then:[{mia:L.rt}]},{id:'minimized',text:L.pm,then:[{mia:L.rm}]}],save:disc}];
  if(shown) P.disc='clip';
  dmShow([...head,...tail],done,{skip:()=>{ if(!P.disc) P.disc='deferred'; if(!P.tone) P.tone='deferred'; try{ saveProg(); }catch(e){} return [L.d1,L.d3]; }}); }

/* ================= NIGHT 2: the lamps ================= */
function tueTick(dt){
  const T2=S.tue||(S.tue={}), P=T2.v5||(T2.v5={phase:'boot', at:0, n:0});
  if(!T2.boot){ T2.boot=true; SIG.close(); S.miaMove=false; wedPrivReset(); S.privOnly=false; S.noDeath=false; S.winScript=false; monPeonies(true); v5Stage(false); T2.cp=v3Retry('tue'); PROG.tue={}; }
  v3Common(dt); if(!S.running) return; v5BehindTick();
  const st=S.st; if(['learn','play','play2'].includes(P.phase)) v4Resolve(P);
  if(P.phase==='boot'){ if(T2.cp){ v4Phase(P,'play','N2'); v5Press('n2Play'); v5N2Plan(P); return; }
    if(S.t>1.2&&!P.smart){ P.smart=S.t; mod2Say('tueV6Smart',T('v6_smartOn')); }   /* 01.12: payoff of the night-1 tease, then her usual opening */
    if(P.smart&&!P.open&&((S.t-P.smart>3.2&&captionTimer<=0)||S.t-P.smart>7)){ P.open=S.t; const d=v4Disc(); mod2Say('tueV5Open',T(d==='clip'?'v4_e2Clip':d==='truth'?'v4_e2Truth':d==='minimized'?'v4_e2Min':'v4_e2Def')); }
    if(P.open&&S.t-P.open>4){ v4Phase(P,'learn'); v5Press('n2Learn'); } return; }
  if(P.phase==='learn'){ if(st.stage==='window'&&!P.h){ P.h=true; hintAt(T('v5_learn'),()=>$('lamp-window').querySelector('[data-m="BOOST"]')||$('lamp-window'),{ttl:10,now:true}); }
    if(P.n>=1){ hintClear(); v4Phase(P,'play','N2'); v5Press('n2Play',{routes:{B:1}}); P.doorFirst=true; v5N2Plan(P); } return; }
  if(P.phase==='play'){ if(P.doorFirst&&st.stage==='door'&&!P.dh){ P.dh=true; hintAt(T('v5_doorHow'),()=>$('lamp-door').querySelector('[data-m="BOOST"]')||$('lamp-door'),{ttl:8,now:true}); S.night=Object.assign({},S.night,{routes:{A:1,B:1}}); }
    if(P.n>=5&&!P.teaGo&&S.panic<40&&st.stage==='hidden'){ P.teaGo=true; ch1Calm(); } return; }   /* v6 (ch1v6.js) runs the tea scene */
  if(P.phase==='tea'){ v4Resolve(P); if(P.n>=1&&!P.back){ P.back=S.t; ch1Calm(); }
    if(P.back&&ch1Gone()&&S.t-P.back>2){ S.mia.awayT=0; S.mia.awayScripted=false; mod2Say('tueV5TeaBack',T('v5_teaBack')); v4Phase(P,'play2','N2'); v5Press('n2Play',{wait0:4}); } return; }
  if(P.phase==='play2'){ if(P.n>=3&&!P.end){ P.end=true; ch1Calm(); }
    if(P.end&&ch1Gone()&&!P.bye){ P.bye=S.t; mod2Say('tueV5Bye',T('v5_bye2')); }
    if(P.bye&&S.t-P.bye>5&&!P.ended){ P.ended=true; const n=ch1S().strikes||0; S.endStory=n?T('v3_lossPanic').split('.')[0].replace('Мия не выдержала: ','').replace('Mia broke down: ','')+'.':T('v4_e1Story'); S.endStory=n?T('v4_e1StoryHit').replace('{n}',v3Times(n)):T('v4_e1Story'); endGame('win'); } } }
function v5N2Plan(P){ ch1At(30,()=>v3Leak('pharm',9)); ch1At(55,()=>{ if(S.st.stage==='hidden') v5Behind(.7); }); }
function tueTask(){ const P=S&&S.tue&&S.tue.v5; if(!P) return null; if(P.phase==='learn') return {t:T('v3_taskLight'), s:T('v3_taskLightS')};
  if(['play','tea','play2'].includes(P.phase)) return ch1Task()||{t:T('v5_taskN2'), s:T('v5_taskN2S')}; return null; }

/* ================= DM 2 → night 3 ================= */
function dmTuesday(done){ const ru=LANG==='ru', P=PROG.ch1||(PROG.ch1={k:[]});
  const L=ru?{s1:'магазин прислал копию заказа. там моя фамилия и номер квартиры. я нигде их не выкладывала',
      s2:'в комментарии было «доставить во время эфира». он знал, что я буду дома одна',
      threat:'а потом этот звонок. на том конце просто дышали. после эфира я до утра прислушивалась к двери',
      s3:'подруга заберёт меня после работы. поживу у неё, пока не найду другую квартиру',
      s4:'последний эфир сделаю, пока собираю вещи. не хочу сидеть одна в тишине',t1:'Если он появится, сразу скажу',t2:'Если станет опасно — заканчиваем эфир',ok:'договорились'}
    :{s1:'the shop sent me a copy of the order. it had my last name and flat number. i’ve never posted either',
      s2:'the delivery note said “deliver during the stream”. he knew i’d be home alone',
      threat:'and then that call. just breathing on the other end. after the stream i spent all night listening for someone at the door',
      s3:'my friend’s picking me up after work. i’ll stay with her until i find a new place',
      s4:'i\'ll do a last stream while i pack. i don\'t want to sit alone in the silence',t1:'If he shows up, I\'ll tell you at once',t2:'If it gets dangerous — we end the stream',ok:'deal'};
  dmShow([{sep:ru?'6 августа. До эфира':'August 6. Before the stream'},{mia:L.s1},{mia:L.s2},{mia:L.threat},{mia:L.s3},{mia:L.s4},{pick:[{id:'immediate',text:L.t1,then:[{mia:L.ok}]},{id:'endIfUnsafe',text:L.t2,then:[{mia:L.ok}]}],save:id=>{ P.tone=id; try{ saveProg(); }catch(e){} }}],done,
    {skip:()=>{ if(!P.tone) P.tone='deferred'; try{ saveProg(); }catch(e){} return [L.s1,L.threat,L.s3]; }}); }

/* ================= NIGHT 3: the last stream + the call ================= */
function wedTick(dt){
  const W=S.wed||(S.wed={}), P=W.v5||(W.v5={phase:'boot', at:0, n:0});
  if(!W.boot){ W.boot=true; wedPrivReset(); S.privOnly=false; S.noDeath=false; monPeonies(true); SIG.close(); S.ch1Mv=null; S.ch1Tense=false; v5Stage(false); if(typeof flatReset==='function') flatReset();
    W.cp=v3Retry('wed'); PROG.wed={}; TP.kitchen=9; }
  v3Common(dt); if(!S.running) return; v5BehindTick(); v5Tense();
  const st=S.st; if(['a','c','d'].includes(P.phase)) v4Resolve(P);
  if(P.phase==='boot'){ if(W.cp==='N3'){ v4Phase(P,'a','N3'); v5Press('n3Play'); return; } if(W.cp&&W.cp[0]==='F'){ v5FStart(P,W,W.cp); return; }
    if(S.t>2&&!P.open){ P.open=true; mod2Say('wedV5Open',T('v4_again')); } if(S.t>4){ v4Phase(P,'a','N3'); v5Press('n3Play',{wait0:5}); ch1At(25,()=>v3Leak('keys',9)); } return; }
  if(P.phase==='a'){ if(P.n>=3){ v4Phase(P,'c','N3'); S.sh.dog=0; S.blinds.cd=0; S.night=Object.assign({},S.night,{red:1,routes:{A:1}}); later(()=>{ if(S&&S.running) hintAt(T('v4_howBark'),()=>$('actDog'),{ttl:7,now:false}); },500); } return; }
  if(P.phase==='c'){ if(st.stage==='window'&&st.red&&!P.redOn){ P.redOn=true; S.night=Object.assign({},S.night,{red:0,routes:{A:1,B:1}}); }
    if(P.redOn&&st.stage==='window'&&lampMode('window')==='BOOST'&&!P.redHint){ P.redHint=true; later(()=>{ if(S&&S.running&&S.st.red) hintAt(T('v4_redHow'),()=>$('actBlinds')||$('lamp-window'),{ttl:9,now:true}); },800); }
    if(P.n>=1){ hintClear(); v4Phase(P,'d','N3'); } return; }
  if(P.phase==='d'){ if(st.stage==='window'&&!st.red&&st.p>.2&&!P.power){ P.power=S.t; floaty(T('v4_powerF')); }
    if(P.power&&!P.powerOut&&S.t-P.power>1.3){ P.powerOut=true; const L=S.lamps.window; L.outT=5.5; L.mode='STABLE'; SFX.burn&&SFX.burn(); floaty(T('v4_powerOut')); }
    if(P.n===2&&st.stage==='hidden'&&!P.red2){ P.red2=true; S.night=Object.assign({},S.night,{red:1,routes:{A:1}}); }
    if(P.red2&&st.stage==='window'&&st.red&&!P.red2on){ P.red2on=true; S.night=Object.assign({},S.night,{red:0,routes:{A:1,B:1}}); }
    if(P.n===3&&st.stage==='hidden'&&!P.sc){ P.sc=true; later(()=>{ if(S&&S.running&&S.wed.v5.phase==='d') v5Behind(.8); },1500); }
    if(P.n>=5&&!P.smash){ P.smash=S.t; ch1Calm(); v4Phase(P,'smash'); } return; }
  if(P.phase==='seen'){   /* she SEES him: the first time he stands in her doorway in her sight */
    if(!W.priv&&ch1Gone()&&S.t-P.at>3){ S.stalkerOn=false; W.priv=wedPrivStart(W); TP.sig=6; S.ch1Tense=true; }
    const Q=W.priv; if(Q){ wedPrivTick(Q,W,dt); v5FTick(Q,W); if(Q.phase==='ring'&&Q.ringAt!=null&&S.t-Q.ringAt>6) wedCallAccept(); } } }
STR.ru.wed_inSaw=STR.ru.v5_saw; STR.ru.wed_inQuiet=STR.ru.v5_saw; STR.ru.wed_askClose=STR.ru.v5_saw2;
STR.en.wed_inSaw=STR.en.v5_saw; STR.en.wed_inQuiet=STR.en.v5_saw; STR.en.wed_askClose=STR.en.v5_saw2;
function wedTask(){ const W=S&&S.wed, P=W&&W.v5; if(!P) return null; const Q=W.priv;
  if(Q&&Q.phase==='ask') return {t:T('wed_taskClose'), s:''};
  if(Q&&Q.phase==='play') return Q.ready?{t:T('v4_taskOut'), s:LANG==='ru'?'«К двери» → колонка → проём пуст → «Выходи»':'"To the door" → speaker → doorway empty → "Go out"'}:{t:T('v4_taskHold'), s:T('v4_taskHoldS')};
  if((P.phase==='c'||P.phase==='d')&&S.st.red&&S.st.stage==='window') return {t:T('v4_taskRed'), s:T('v4_taskRedS')};
  if(['a','c','d'].includes(P.phase)) return ch1Task()||{t:T('v5_taskN2'), s:T('v5_taskN2S')}; return null; }

/* ----- the call: no light signal - she hears the mod in her earbud; «Выходи» when she is at the door ----- */
function wedCallAccept(){ const P=S&&S.wed&&S.wed.priv; if(!P||P.phase!=='ring') return; hintClear(); P.phase='brief'; wedSave('call',true);
  $('stage').classList.add('wed-call'); const lv=document.querySelector('.streamhead .live'); if(lv) lv.textContent=T('wed_callTag'); S.tox=0; S.ch1Tense=true;
  wedCallPanel('call'); v4Spk(true); v5Panel();
  const L=[['mia','v4_c1'],['mod','v4_c2'],['mia','v4_c3'],['mia','v4_c4']];
  L.forEach(([w,k],i)=>later(()=>{ const Q=S&&S.wed&&S.wed.priv; if(!Q||!S.running) return; if(w==='mia') wedMia('C'+i,T(k)); else wedCallLog('mod',T(k));
    if(i===L.length-1){ Q.phase='play'; Q.holdAt=S.t; S.ch1Cp='F'; wedCallSync(); later(()=>{ const R=S&&S.wed&&S.wed.priv; if(R&&R.phase==='play') { wedMia('H2',T('v4_h2')); hintAt(T('v4_spkHow'),()=>$('actDog'),{ttl:7,now:false}); } },1500); } },300+i*1400)); }
function v5FStart(P,W,cp){ v4Phase(P,'seen'); S.stalkerOn=false; wedPrivMode(true); S.ch1Tense=true;
  const Q=W.priv={phase:'play', at:S.t, man:'there', mia:'chair', manT:0, fails:0, ready:cp==='F_READY', saidReady:cp==='F_READY', holdAt:S.t, byMod:true};
  const st=S.st; st.stage='door'; st.p=.22; DV2.manual=.5; DV2.figA=1; DV2.figS=1; S.ch1Cp=cp;
  $('stage').classList.add('wed-call'); const lv=document.querySelector('.streamhead .live'); if(lv) lv.textContent=T('wed_callTag');
  wedCallPanel('call'); v4Spk(true); v5Panel(); wedCallSync(); wedMia('R0',T(Q.ready?'v5_ready':'v4_c4')); }
/* ready as soon as the mod has once held him back with the door light (or 10 s) - no waiting for a phone call to end */
function v5FTick(Q,W){ if(Q.phase!=='play') return;
  if(!Q.ready&&(Q.pushed||S.t-(Q.holdAt||S.t)>10)){ Q.ready=true; Q.saidReady=true; S.ch1Cp='F_READY'; wedMia('Rdy',T('v5_ready')); wedCallSync(); }
  if(!Q.ready&&lampMode('door')==='BOOST'&&S.st.p<.18&&Q.man==='there') Q.pushed=true;
  const b=W.bark||0; if(b!==Q.lastBark){ Q.lastBark=b; TP.kitchen=[9,9,6.5,4.5][Math.min(b,3)]; if(b===2) later(()=>{ if(S&&S.running) wedCallLog('sys',T('v5_spkShort')); },3000); } }
function v5Panel(){ const c=$('privChat'); if(!c) return; const box=c.querySelector('.pc-cmd'); if(box&&!box.querySelector('[data-c="out"]')){ const b=document.createElement('button'); b.type='button'; b.className='pbtn'; b.dataset.c='out'; b.textContent=T('v5_out'); b.onclick=()=>wedPrivCmd('out'); box.appendChild(b); }
  const mic=c.querySelector('.pc-mic'); if(mic) mic.textContent=T('v5_hearYou'); }
function wedAtDoor(P){ if(P.mia==='toDoor') wedMia('AtDoor',T('v5_atDoor')); P.mia='atDoor'; wedCallSync(); }
function wedPrivCmd(c){ const P=S&&S.wed&&S.wed.priv; if(!P||P.phase!=='play'||!S.running||paused) return;
  if(c==='go'&&P.mia==='chair'){ if(!P.ready){ wedMia('NotYet',T('v4_notYet')); return; } wedCallLog('mod',T('wed_cmdGoSay'));
    P.mia='toDoor'; P.miaT=TP.toDoor; S.mia.awayT=999; S.mia.awayScripted=true; wedSoftSteps(); later(()=>{ if(S) wedSoftSteps(); },1200); }
  else if(c==='wait'&&(P.mia==='toDoor'||P.mia==='atDoor')){ wedCallLog('mod',T('wed_cmdWaitSay')); P.mia='back'; P.miaT=1.2; later(()=>{ if(S&&S.running) wedMia('Wait',T('wed_waitSay')); },400); }
  else if(c==='out'&&P.mia==='atDoor'){ wedCallLog('mod',T('v5_outSay')); later(()=>{ const Q=S&&S.wed&&S.wed.priv; if(Q&&Q.phase==='play'&&Q.mia==='atDoor') wedPrivStep(Q); },500); }
  wedCallSync(); }
{ const o=wedCallSync; wedCallSync=function(){ o(); const P=S&&S.wed&&S.wed.priv; if(!P) return; const out=document.querySelector('#privChat [data-c="out"]'); if(out) out.disabled=!(P.phase==='play'&&P.mia==='atDoor');
    const go=document.querySelector('#privChat [data-c="go"]'); if(go) go.disabled=!(P.phase==='play'&&P.mia==='chair'&&P.ready); }; }
function wedPrivLose(P,W){ P.phase='lost'; W.privFails=(W.privFails||0)+1; S.ch1Cp=P.ready?'F_READY':'F'; S.ch1Tense=false;
  SFX.scare&&SFX.scare(); S.glitch=1.5; S.shake=.7; $('monitor').classList.add('nosignal'); wedCallLog('sys',T('wed_callDropped'));
  S.endStory=T('v5_lostF'); later(()=>{ if(S&&S.running){ $('monitor').classList.remove('nosignal'); v4Spk(false); endGame('panic'); } },1600); }
{ const o=wedPrivSafe; wedPrivSafe=function(P,W){ if(S) S.ch1Tense=false; return o(P,W); }; }

/* ---------- v5 extras: quiet the generic chatter, situational lines, guards ---------- */
Object.assign(STR.ru,{ v5_s:{door:'…дверь. там кто-то у двери?',hot:'лампа трещит… она сейчас сгорит?',dead:'свет погас! модер!!',red:'почему окно красное… это глаза?',gone:'ушёл? скажи, что ушёл',knock:'стук. это в окно стучат',back:'он опять. он не уходит'}});
Object.assign(STR.en,{ v5_s:{door:'…the door. is someone at the door?',hot:'the lamp is crackling… will it burn out?',dead:'the light went out! mod!!',red:'why is the window red… are those eyes?',gone:'is he gone? tell me he\'s gone',knock:'knocking. someone\'s knocking on the window',back:'him again. he won\'t leave'}});
/* nights 2-3: only scripted lines (mon/tue/wed/priv keys) - no small talk, no generic remarks */
/* 28.11 (release review): except the trust messages - why the player lost trust, «1 trust left», «you're fired» */
{ const o=say; say=function(key,text,cool){ const trustMsg=key==='wrongban'||(key==='force'&&[T('m_toxWarn'),T('m_trustLast'),T('m_fired')].includes(text));
  if(S&&S.night&&S.night.mod2&&!trustMsg&&!/^(mon|tue|wed|priv)/.test(String(key||''))){ const k=S.night.key;
    if(k==='tue'||k==='wed') return; if(k==='mon'&&!(S.mon&&S.mon.v5&&S.mon.v5.phase==='watch'&&!S.mon.proof)) return; } return o.apply(this,arguments); }; }
function v5Situ(){ const st=S.st, C=S.ch1v5s||(S.ch1v5s={n:{},at:0,was:'hidden'}); if(S.t-C.at<9||S.t-(SAYK.at||-99)<4) return;
  const k=S.night.key, s=STR[LANG==='ru'?'ru':'en'].v5_s, line=(id,max)=>{ if((C.n[id]||0)>=(max||1)) return false; C.n[id]=(C.n[id]||0)+1; C.at=S.t; mod2Say(k+'V5s'+id,s[id]); return true; };
  const hot=ZONES.some(z=>S.lamps[z].heat>80&&!S.lamps[z].burned), dead=ZONES.some(z=>S.lamps[z].outT>0||S.lamps[z].burned);
  if(st.stage==='door'&&C.was!=='door'&&line('door')); else if(st.red&&st.stage==='window'&&line('red')); else if(dead&&line('dead',2)); else if(hot&&line('hot',2));
  else if(st.stage==='window'&&st.p>.7&&line('knock')); else if(st.stage==='hidden'&&C.was!=='hidden'&&Math.random()<.35&&line('gone',2));
  else if(st.stage!=='hidden'&&C.was==='hidden'&&(C.n.door||0)&&Math.random()<.3&&line('back',2));
  C.was=st.stage; }
{ const o=tueTick; tueTick=function(dt){ o(dt); if(S&&S.running&&S.tue&&S.tue.v5&&S.tue.v5.phase!=='boot') v5Situ(); }; }
{ const o=wedTick; wedTick=function(dt){ o(dt); if(S&&S.running&&S.wed&&S.wed.v5&&['a','c','d'].includes(S.wed.v5.phase)) v5Situ(); }; }
/* the red-eyes lesson: an inline hint (wedTick), no pause card in Chapter 1 */
{ const o=redLessonStart; redLessonStart=function(){ if(S&&S.night&&S.night.mod2) return; return o.apply(this,arguments); }; }
/* a scare behind her is only a picture: the stalker system does not count it, move it or kill with it */
{ const o=stalkerTick; stalkerTick=function(dt){ if(S&&S.ch1Behind) return; return o.apply(this,arguments); }; }
{ const o=v4Resolve; v4Resolve=function(P){ if(S&&S.ch1Behind) return true; return o(P); }; }
/* night 1: no lamps, the stalker system is off - the glimpses are scripted */
{ const o=setLamp; setLamp=function(z,m){ if(S&&S.night&&S.night.mod2&&S.night.key==='mon') return; return o.apply(this,arguments); }; }
{ const o=monTick; monTick=function(dt){ if(S&&!S.night.noStalker) S.night=Object.assign({},S.night,{noStalker:true}); return o(dt); }; }
STR.ru.v4_spk='Колонка'; STR.en.v4_spk='Speaker';   /* «Колонка на кухне» did not fit the button */
