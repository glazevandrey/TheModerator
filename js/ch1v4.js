"use strict";
/* THE MODERATOR — Chapter 1, version 4 (24.11, late night): the script of THE_MODERATOR_Claude_Prompt_2.md.
   Loaded after ch1v3.js and REDEFINES monTick / monTask / tueTick / tueTask / dmMonday and parts of the private call
   (wednesday.js: wedCallAccept, wedPrivCmd, wedPrivLose, wedPrivSafe, wedCallSync). v3 keeps: strikes, loss texts, checkpoints.
     Episode 1 «Первый контакт»   (mon, 4 Aug)  - flowers already on the desk; troll; one protected first approach; a shift;
                                                  a chance to record; two more approaches; she ends the stream herself.
     DM 1 «Что ты видел?»                        - clip / truth / minimized (+ deferred on skip); «5 августа. До эфира».
     Episode 2 «Последний эфир»   (tue, 5 Aug)  - bark from the start; spam account; one light-proof approach; a mix
                                                  with one window power cut; he leaves the window, the front door, the doorway.
     Episode 3 «Останься на связи» (same night) - the private call: hold, the kitchen speaker, «К двери» / «Жди», the closet
                                                  signal, out. No Wednesday, no new date. The old leak counter is gone.
   Wednesday closes the story. */

Object.assign(STR.ru,{
  v4_peony:'пионы кто-то прислал. без записки. чат, это от вас?',
  v4_hi:'модер, ты тут? я дала тебе доступ к свету. и присмотри за чатом — сегодня опять набежали',
  v4_banOk:'о, спасибо', v4_banMiss:'ладно, грубиянов не читаем. модер, «Бан» — справа от сообщения',
  v4_howLight:'Движение у окна. «Яркий» свет оттесняет его.', v4_learnKnock:'Он постучал в стекло. Свети «Яркий», как только загорится «Движение» у окна.',
  v4_what:'что там было?', v4_close:'он… он прямо у окна!', v4_spamThx:'спасибо, что так быстро',
  v4_recAsk:'если он снова появится — сохрани запись. я с этого места окно почти не вижу',
  v4_recYes:'ФИГУРА ПОПАЛА В ЗАПИСЬ', v4_recNo:'НА ЗАПИСИ НИКОГО НЕ ВИДНО',
  v4_bye1:'на сегодня хватит. я тебе напишу',
  v4_taskShift:'Держи окно и чат', v4_taskShiftS:'«Движение» → «Яркий» · нагрев → жалюзи · тролли → «Бан»',
  v4_taskRec:'Можно записать его («Записать»)', v4_taskRecS:'необязательно',
  v4_e1Story:'Он отступал от света. Мия довела эфир.', v4_e1StoryHit:'Он дошёл до стекла {n}. Мия довела эфир, но испугалась.',
  /* episode 2 */
  v4_e2Clip:'если появится тот с записи — сразу говори', v4_e2Truth:'я сегодня тоже буду смотреть в окно',
  v4_e2Min:'я вчера всё-таки не смогла успокоиться. сегодня без «показалось», ладно?', v4_e2Def:'после вчерашнего я сегодня осторожнее. ты на связи?',
  v4_howBark:'«Лай собаки» (Z): он замирает на 6 секунд. Свет от этого не меняется.',
  v4_redHow:'Свет его не останавливает. Жалюзи (B) срывают подход, лай (Z) даёт 6 секунд.',
  v4_powerF:'ПИТАНИЕ ЛАМПЫ ОКНА МИГАЕТ', v4_powerOut:'ЛАМПА ОКНА БЕЗ ПИТАНИЯ',
  v4_again:'сегодня недолго. заканчиваю, как только подруга подъедет',
  v4_taskRed:'Свет его не останавливает', v4_taskRedS:'жалюзи (B) или лай (Z)',
  wed_inSaw:'это не у окна. он в квартире', wed_inQuiet:'это не у окна. он в квартире', wed_askClose:'я выключаю эфир. останься на связи',
  wed_selfEnd:'всё, выключаю', wed_howClose:'Завершить эфир — кнопка вверху.',
  /* episode 3 */
  v4_c1:'ты видишь комнату?', v4_c2:'да', v4_c3:'я вызываю помощь. он за дверью моей комнаты', v4_c4:'пока держи его светом. не отключайся',
  v4_h1:'алло… да, кто-то в квартире. Шелковичная…', v4_h2:'колонка на кухне. включи её — пусть отойдёт от моей двери', v4_h3:'соседке написала. она откроет',
  v4_ready1:'соседка открыла. до входной несколько шагов. я готова', v4_ready2:'у двери я экран не вижу. мигни лампой у шкафа — я выхожу. пока не мигнёшь, жду',
  v4_notYet:'подожди… я ещё говорю с соседкой',
  wed_cmdGo:'К двери', wed_cmdWait:'Жди', wed_cmdGoSay:'к двери. жди свет', wed_cmdWaitSay:'жди. вернись к столу', wed_stillThere:'он ещё там. жду',
  v4_spk:'Колонка на кухне', v4_spkHow:'Отвлечь его от двери',
  v4_taskHold:'Держи его светом, пока Мия звонит', v4_taskHoldS:'«Яркий» на двери · колонка на кухне уводит его',
  v4_taskOut:'Выведи Мию', v4_taskOutS:'«К двери» → колонка → дверь пуста → «Сигнал Мие»',
  v4_lostF:'Он дошёл до двери её комнаты. Свет у двери держит его, колонка уводит на кухню — выход только когда проём пуст.',
  v4_e3a:'я у соседки. дверь закрыли', v4_e3b:'спасибо, что остался',
  v4_e3Clip:'запись тоже сохранила. удалять ничего не буду', v4_e3Truth:'ты был прав насчёт окна', v4_e3Min:'про вчера потом поговорим. сейчас я просто хочу выдохнуть',
  v4_shop:'Ответ магазина «Пион» · 5 авг, 16:40\n«Комментарий к доставке: после подключения модератора к эфиру»',
  v4_shopQ:'я только сейчас дочитала их ответ. что это значит?',
  v4_retryCp:'Повторить с контрольной точки', v4_restartEp:'Начать эпизод заново', v4_skip:'Пропустить', v4_deferred:'(обсуждение отложено)'
});
Object.assign(STR.en,{
  v4_peony:'someone sent me peonies. no note. chat, is that you?',
  v4_hi:'mod, are you here? i gave you access to the lights. and keep an eye on chat — they\'re back today',
  v4_banOk:'oh, thanks', v4_banMiss:'okay, we don\'t read rude people. mod, "Ban" is right of the message',
  v4_howLight:'Motion at the window. BRIGHT light pushes him back.', v4_learnKnock:'He knocked on the glass. Set BRIGHT as soon as the window shows "Motion".',
  v4_what:'what was that?', v4_close:'he… he\'s right at the window!', v4_spamThx:'thanks, that was quick',
  v4_recAsk:'if he shows up again — save a recording. from here i can barely see the window',
  v4_recYes:'THE FIGURE IS ON THE RECORDING', v4_recNo:'NOBODY IS ON THE RECORDING',
  v4_bye1:'that\'s enough for today. i\'ll text you',
  v4_taskShift:'Hold the window and the chat', v4_taskShiftS:'"Motion" → BRIGHT · heat → blinds · trolls → "Ban"',
  v4_taskRec:'You can record him ("Record")', v4_taskRecS:'optional',
  v4_e1Story:'He backed off from the light. Mia finished the stream.', v4_e1StoryHit:'He reached the glass {n}. Mia finished the stream, scared.',
  v4_e2Clip:'if the one from the recording shows up — tell me at once', v4_e2Truth:'i\'ll be watching the window too today',
  v4_e2Min:'i couldn\'t calm down yesterday after all. no "probably nothing" today, okay?', v4_e2Def:'after yesterday i\'m more careful today. are you here?',
  v4_howBark:'"Dog bark" (Z): he freezes for 6 seconds. The light does not change.',
  v4_redHow:'The light does not stop him. The blinds (B) break the approach, the bark (Z) buys 6 seconds.',
  v4_powerF:'WINDOW LAMP POWER FLICKERS', v4_powerOut:'WINDOW LAMP HAS NO POWER',
  v4_again:'short stream tonight. i\'m done as soon as my friend gets here',
  v4_taskRed:'The light does not stop him', v4_taskRedS:'blinds (B) or bark (Z)',
  wed_inSaw:'it\'s not the window. he\'s in the flat', wed_inQuiet:'it\'s not the window. he\'s in the flat', wed_askClose:'i\'m ending the stream. stay on the line',
  wed_selfEnd:'okay, i\'m ending it', wed_howClose:'End the stream — the button is at the top.',
  v4_c1:'can you see the room?', v4_c2:'yes', v4_c3:'i\'m calling for help. he\'s outside my room door', v4_c4:'hold him with the light. don\'t hang up',
  v4_h1:'hello… yes, someone is in my flat. Mulberry street…', v4_h2:'the speaker in the kitchen. turn it on — make him leave my door', v4_h3:'i texted my neighbour. she\'ll open',
  v4_ready1:'my neighbour opened. a few steps to the front door. i\'m ready', v4_ready2:'at the door i can\'t see the screen. flash the closet lamp — i go. no flash — i wait',
  v4_notYet:'wait… i\'m still talking to my neighbour',
  wed_cmdGo:'To the door', wed_cmdWait:'Wait', wed_cmdGoSay:'to the door. wait for the light', wed_cmdWaitSay:'wait. come back to the desk', wed_stillThere:'he\'s still there. waiting',
  v4_spk:'Kitchen speaker', v4_spkHow:'Lure him away from the door',
  v4_taskHold:'Hold him with the light while Mia calls', v4_taskHoldS:'BRIGHT on the door · the kitchen speaker lures him away',
  v4_taskOut:'Get Mia out', v4_taskOutS:'"To the door" → speaker → doorway empty → "Signal Mia"',
  v4_lostF:'He reached her room door. The door light holds him, the speaker lures him to the kitchen — she can only go when the doorway is empty.',
  v4_e3a:'i\'m at my neighbour\'s. we locked the door', v4_e3b:'thank you for staying',
  v4_e3Clip:'i kept the recording too. i\'m not deleting anything', v4_e3Truth:'you were right about the window', v4_e3Min:'we\'ll talk about yesterday later. right now i just want to breathe',
  v4_shop:'Reply from the "Peony" shop · Aug 5, 16:40\n"Delivery note: after the moderator joins the stream"',
  v4_shopQ:'i only just read their whole reply. what does that mean?',
  v4_retryCp:'Retry from checkpoint', v4_restartEp:'Restart episode', v4_skip:'Skip', v4_deferred:'(talk postponed)'
});

const V4DEV=/[?&]dev\b/.test(location.search);
function v4Log(m){ if(V4DEV) console.log('[ch1v4]',(S?S.night.key+' '+S.t.toFixed(1):''),m); }
function v4Phase(P,name,cp){ P.phase=name; P.at=S.t; P.n=0; if(cp) S.ch1Cp=cp; v4Log('phase '+name); }
function v4Press(k,extra){ ch1Press(Object.assign({},V3[k],extra||{})); S.ch1Quiet=k==='monLearn'; }
/* every resolved approach: counted, and a 4-8 s breather before the next one */
function v4Resolve(P){ const st=S.st, C=ch1S(); const out=st.stage!=='hidden';
  if(C.wasOut&&!out){ P.n=(P.n||0)+1; if(S.stalkerOn) st.wait=rnd(4,8); C.resolvedAt=S.t; v4Log('approach resolved ('+P.n+')'); } C.wasOut=out; return !out; }
function v4Troll(){ pushMsg('troll',genName(),pickTroll()); }
function v4Disc(){ return (PROG.ch1&&PROG.ch1.disc)||'deferred'; }

/* ================= EPISODE 1 ================= */
function monTick(dt){
  const M=S.mon||(S.mon={}), P=M.v4||(M.v4={phase:'boot', at:0, n:0});
  if(!M.cold){ M.cold=true; $('video').classList.remove('mon-dark'); monPeonies(true); const cs=PROG.mon&&PROG.mon.coldSeen; M.cp=v3Retry('mon');
    if(!M.cp){ PROG.mon={}; if(cs) PROG.mon.coldSeen=true; PROG.ch1={k:[]}; window.CH1CLIP=null; if(!cs){ monSave('coldSeen',true); monCold(); } } }
  v3Common(dt); if(!S.running) return; v4Resolve(P);
  const st=S.st;
  if(P.phase==='boot'){ if(M.cp){ v4Phase(P,'shift','E1'); v4Press('monPlay',{wait0:4}); return; }
    if(S.t>2.5){ mod2Say('monPeony',T('v4_peony')); v4Phase(P,'hello'); } return; }
  if(P.phase==='hello'){ if(!P.said&&S.t-P.at>4){ P.said=true; mod2Say('monV4Hi',T('v4_hi')); }
    if(!M.ban&&S.t-P.at>7) M.ban=monBan(); if(M.ban&&!M.ban.done){ const m=S.chat.find(x=>x.id===M.ban.id); if(m&&m.banned){ M.ban.done=true; hintClear(); later(()=>{ if(S&&S.running) mod2Say('monV4Thx',T('v4_banOk')); },700); } }
    if(M.ban&&!M.ban.done&&S.t-M.ban.at>12){ M.ban.done=true; hintClear(); mod2Say('monV4Miss',T('v4_banMiss')); }
    if(M.ban&&M.ban.done&&S.t-P.at>9){ v4Phase(P,'learn'); v4Press('monLearn'); } return; }
  if(P.phase==='learn'){ if(st.stage==='window'&&!P.hinted){ P.hinted=true; hintAt(T('v4_howLight'),()=>$('lamp-window').querySelector('[data-m="BOOST"]')||$('lamp-window'),{ttl:10,now:true}); }
    if(P.n>=1){ hintClear(); const hit=(ch1S().strikes||0)>0;
      if(hit&&!P.relearn){ P.relearn=true; P.n=0; P.hinted=false; ch1S().strikes=0; hintAt(T('v4_learnKnock'),()=>$('lamp-window'),{ttl:10,now:true}); v4Press('monPlay',{wait0:5}); return; }   /* the one saved mistake */
      mod2Say('monV4What',T('v4_what')); v4Phase(P,'shift','E1'); v4Press('monPlay',{wait0:5}); } return; }
  if(P.phase==='shift'){   /* 3 approaches; a troll a few seconds before the 1st, another during the 2nd */
    if(P.n===0&&st.stage==='hidden'&&st.wait<3&&!P.t1){ P.t1=true; v4Troll(); }
    if(P.n===1&&st.stage==='window'&&st.p>.2&&!P.t2){ P.t2=true; v4Troll(); }
    if(st.stage==='window'&&st.p>.6&&!P.close){ P.close=true; mod2Say('monV4Close',T('v4_close')); }
    if(P.n>=3){ v4Phase(P,'rec','E1'); mod2Say('monV4Rec',T('v4_recAsk')); } return; }
  if(P.phase==='rec'){ if(P.n>=1){ v4Phase(P,'final','E1'); } return; }
  if(P.phase==='final'){ if(P.n===0&&st.stage==='window'&&st.p>.15&&!P.t3){ P.t3=true; v4Troll(); }
    if(P.n===1&&st.stage==='hidden'&&st.wait<4&&!P.t4){ P.t4=true; v4Troll(); later(()=>{ if(S&&S.running) v4Troll(); },2500); }
    if(P.n>=2){ ch1Calm(); v4Phase(P,'bye'); } return; }
  if(P.phase==='bye'){ if(!P.said2&&ch1Gone()&&!(S.rec.active>0)){ P.said2=true; P.byeAt=S.t; mod2Say('monV4Bye',T('v4_bye1')); }
    if(P.said2&&S.t-P.byeAt>4&&!P.ended){ P.ended=true; const n=ch1S().strikes||0; S.endStory=n?T('v4_e1StoryHit').replace('{n}',v3Times(n)):T('v4_e1Story'); endGame('win'); } } }
function monTask(){ const M=S&&S.mon, P=M&&M.v4; if(!P) return null;
  if(P.phase==='hello'&&M.ban&&!M.ban.done) return {t:T('v3_taskBan'), s:T('v3_taskBanS')};
  if(P.phase==='learn') return {t:T('v3_taskLight'), s:T('v3_taskLightS')};
  if(P.phase==='rec'&&!(PROG.mon&&PROG.mon.clip)) return {t:T('v4_taskRec'), s:T('v4_taskRecS')};
  if(P.phase==='shift'||P.phase==='final'||P.phase==='rec') return {t:T('v4_taskShift'), s:T('v4_taskShiftS')};
  return null; }
/* the clip: decided by the frames inside the recording (economy.js keeps the best one in S.rec.best) */
function monClip(c){ if(!S||!S.night.mod2) return; if(c.ch1Man){ if(S.night.key==='mon'){ monSave('clip',true); window.CH1CLIP=c.img||'noimg'; } } }

/* ================= DM 1 ================= */
function dmMonday(done){ const ru=LANG==='ru', clip=!!(PROG.mon&&PROG.mon.clip)&&!!window.CH1CLIP, P=PROG.ch1||(PROG.ch1={k:[]});
  const L=ru?{hi1:'ты ещё тут?',hi2:'я на стриме не стала спрашивать. что было у окна?',a:'Я записал. Посмотри',b:clip?'Там был человек':'Там был человек. Записи у меня нет',c:'Я проверял свет. Ничего определённого не видел',
      a1:'посмотрела',a2:'он прямо в окно смотрит',a3:'сохраню. это уже можно показать, а не объяснять на словах',b1:'ладно. верю, что ты кого-то видел',b2:'если снова будет — запиши, пожалуйста',
      c1:'а я слышала стук',c2:'ладно. но я всё равно сегодня одна не останусь',k1:'соседка сейчас зайдёт. я ей уже написала',k2:'если ещё что-то увидишь, говори прямо. я могу не заметить то, что видно на камере',
      sep:'5 августа. До эфира',s1:'магазин ответил насчёт цветов. это не ошибка адресом',s2:'заказ был на моё имя. не на NyanBun',s3:'я сегодня переезжаю к подруге. она заберёт меня после работы',
      s4:'пока жду её и собираю остатки вещей, сделаю короткий последний эфир отсюда. не хочу сидеть одна в тишине',sc:'запись уже приложила к обращению',
      t1:'Если он вернётся, сразу скажу',t2:'Я буду на связи. Если станет опасно — заканчиваем эфир',ok:'договорились'}
    :{hi1:'are you still here?',hi2:'i didn\'t want to ask on stream. what was at the window?',a:'I recorded it. Look',b:clip?'There was a person':'There was a person. I have no recording',c:'I was checking the lights. I didn\'t see anything certain',
      a1:'i watched it',a2:'he\'s looking straight into the window',a3:'i\'ll keep it. now i can show it instead of explaining',b1:'okay. i believe you saw someone',b2:'if it happens again — record it, please',
      c1:'but i heard a knock',c2:'okay. i\'m not staying alone tonight anyway',k1:'my neighbour is coming over. i already texted her',k2:'if you see anything else, say it straight. i might miss what the camera shows',
      sep:'August 5. Before the stream',s1:'the shop answered about the flowers. it wasn\'t a wrong address',s2:'the order was in my real name. not NyanBun',s3:'i\'m moving to a friend\'s today. she\'ll pick me up after work',
      s4:'while i wait and pack the last things, i\'ll do a short last stream from here. i don\'t want to sit alone in the silence',sc:'i already attached the recording to my report',
      t1:'If he comes back, I\'ll tell you at once',t2:'I\'ll be on the line. If it gets dangerous — we end the stream',ok:'deal'};
  const disc=id=>{ P.disc=id; if(id==='clip'){ PROG.mon.sent=true; PROG.mon.dm='truth'; } else PROG.mon.dm=id==='minimized'?'lie':'truth'; try{ saveProg(); }catch(e){} };
  const tail=[{mia:L.k1},{mia:L.k2},{sep:L.sep},{mia:L.s1},{mia:L.s2},{mia:L.s3},{mia:L.s4}];
  const tone=[{pick:[{id:'immediate',text:L.t1,then:[{mia:L.ok}]},{id:'endIfUnsafe',text:L.t2,then:[{mia:L.ok}]}], save:id=>{ P.tone=id; try{ saveProg(); }catch(e){} }}];
  const picks=[]; if(clip) picks.push({id:'clip',text:L.a,then:[String(window.CH1CLIP).startsWith('data:')?{img:window.CH1CLIP}:{me:ru?'📎 запись_окно.mp4':'📎 window_clip.mp4'},{mia:L.a1},{mia:L.a2},{mia:L.a3},...tail,{mia:L.sc},...tone]});
  picks.push({id:'truth',text:L.b,then:[{mia:L.b1},{mia:L.b2},...tail,...tone]});
  picks.push({id:'minimized',text:L.c,then:[{mia:L.c1},{mia:L.c2},...tail,...tone]});
  P.disc=null; P.tone=null;
  dmShow([{mia:L.hi1},{mia:L.hi2},{pick:picks,save:disc}],done,{skip:()=>{ if(!P.disc) P.disc='deferred'; if(!P.tone) P.tone='deferred'; try{ saveProg(); }catch(e){} return [L.s1,L.s2,L.s3,L.s4]; }}); }

/* ================= EPISODE 2 + 3 ================= */
function tueTick(dt){
  const T2=S.tue||(S.tue={}), P=T2.v4||(T2.v4={phase:'boot', at:0, n:0}), W=S.wed||(S.wed={});
  if(!T2.boot){ T2.boot=true; SIG.close(); S.miaMove=false; for(const id of ['tueAsk','tueBlockedBtn','tueNoteBtn','tueView']){ const e=$(id); if(e) e.hidden=true; }
    wedPrivReset(); S.privOnly=false; S.noDeath=false; S.winScript=false; monPeonies(true); T2.cp=v3Retry('tue'); if(!T2.cp) PROG.tue={}; PROG.wed=PROG.wed||{}; }
  v3Common(dt); if(!S.running) return;
  if(P.phase==='boot'){ if(T2.cp==='E2'){ v4Phase(P,'b','E2'); v4Press('tueP1',{wait0:4}); v4BarkHint(); return; }
    if(T2.cp&&T2.cp[0]==='F'){ v4FStart(P,W,T2.cp); return; }
    if(S.t>2){ const d=v4Disc(); mod2Say('tueV4Open',T(d==='clip'?'v4_e2Clip':d==='truth'?'v4_e2Truth':d==='minimized'?'v4_e2Min':'v4_e2Def')); v4Phase(P,'b','E2'); v4Press('tueP1',{wait0:5}); v4BarkHint(); } return; }
  if(['b','c','d'].includes(P.phase)) v4Resolve(P);
  const st=S.st;
  if(P.phase==='b'){ if(!T2.bot&&P.n===1&&st.stage==='hidden') T2.bot=monBot(); monBotTick(T2.bot);
    if(T2.bot&&T2.bot.done&&!T2.botThx){ T2.botThx=true; later(()=>{ if(S&&S.running) mod2Say('tueV4Thx',T('v4_spamThx')); },600); }
    if(P.n>=2){ v4Phase(P,'c','E2'); S.sh.dog=0; S.blinds.cd=0; S.night=Object.assign({},S.night,{red:1}); } return; }   /* the tools are ready for the first light-proof approach */
  if(P.phase==='c'){ if(st.stage==='window'&&st.red&&!P.redOn){ P.redOn=true; S.night=Object.assign({},S.night,{red:0}); }
    if(P.redOn&&st.stage==='window'&&lampMode('window')==='BOOST'&&!P.redHint){ P.redHint=true; later(()=>{ if(S&&S.running&&S.st.red) hintAt(T('v4_redHow'),()=>$('actBlinds')||$('lamp-window'),{ttl:9,now:true}); },800); }
    if(P.n>=1){ hintClear(); v4Phase(P,'d','E2'); mod2Say('tueV4Again',T('v4_again')); } return; }
  if(P.phase==='d'){   /* 4 approaches: the 2nd loses window power for a few seconds, the 3rd is light-proof */
    if(P.n===1&&st.stage==='window'&&!st.red&&st.p>.25&&!P.power){ P.power=S.t; floaty(T('v4_powerF')); S.lamps.window.flick=.4; }
    if(P.power&&!P.powerOut&&S.t-P.power>1.3){ P.powerOut=true; const L=S.lamps.window; L.outT=5.5; L.mode='STABLE'; SFX.burn&&SFX.burn(); floaty(T('v4_powerOut')); }
    if(P.n===2&&st.stage==='hidden'&&!P.red2){ P.red2=true; S.night=Object.assign({},S.night,{red:1}); }
    if(P.red2&&st.stage==='window'&&st.red&&!P.red2on){ P.red2on=true; S.night=Object.assign({},S.night,{red:0}); }
    if(P.n>=4){ ch1Calm(); v4Phase(P,'leave'); } return; }
  if(P.phase==='leave'){   /* he leaves the window - a success; steps fade; then the front door and the doorway */
    if(!P.st1&&S.t-P.at>1.5){ P.st1=true; wedSoftSteps(true); } if(!P.st2&&S.t-P.at>4){ P.st2=true; wedSoftSteps(true); }
    if(S.t-P.at>7&&ch1Gone()&&!W.priv){ S.stalkerOn=false; W.priv=wedPrivStart(W); TP.sig=6; v4Phase(P,'priv'); } return; }
  if(P.phase==='priv'){ const Q=W.priv; if(Q){ wedPrivTick(Q,W,dt); v4FTick(Q,W); if(Q.phase==='ring'&&Q.ringAt!=null&&S.t-Q.ringAt>6) wedCallAccept(); } } }   /* an unanswered call connects by itself */
function v4BarkHint(){ later(()=>{ if(S&&S.running) hintAt(T('v4_howBark'),()=>$('actDog'),{ttl:8,now:false}); },3500); }
function tueTask(){ const P=S&&S.tue&&S.tue.v4; if(!P) return null; const Q=S.wed&&S.wed.priv;
  if(Q&&Q.phase==='ask') return {t:T('wed_taskClose'), s:''};
  if(Q&&Q.phase==='play') return Q.ready?{t:T('v4_taskOut'), s:T('v4_taskOutS')}:{t:T('v4_taskHold'), s:T('v4_taskHoldS')};
  if((P.phase==='c'||P.phase==='d')&&S.st.red&&S.st.stage==='window') return {t:T('v4_taskRed'), s:T('v4_taskRedS')};
  if(['b','c','d'].includes(P.phase)) return {t:T('v4_taskShift'), s:T('v4_taskShiftS')};
  return null; }
/* the auto-end leaves him a little closer */
{ const o=wedPrivEnd; wedPrivEnd=function(P){ const was=P.phase; o(P); if(was==='ask'&&!P.byMod&&S&&S.st) S.st.p=Math.max(S.st.p,.32); }; }

/* ----- episode 3: the private call ----- */
TP.creep=.03;   /* in the dark he reaches her room door in ~25 s (was 60) */
function wedCallAccept(){ const P=S&&S.wed&&S.wed.priv; if(!P||P.phase!=='ring') return; hintClear(); P.phase='brief'; wedSave('call',true);
  $('stage').classList.add('wed-call'); const lv=document.querySelector('.streamhead .live'); if(lv) lv.textContent=T('wed_callTag'); S.tox=0;
  wedCallPanel('call'); v4Spk(true);
  const L=[['mia','v4_c1'],['mod','v4_c2'],['mia','v4_c3'],['mia','v4_c4']];   /* ~6 s; he does not move while she explains (P.phase is not 'play') */
  L.forEach(([w,k],i)=>later(()=>{ const Q=S&&S.wed&&S.wed.priv; if(!Q||!S.running) return; if(w==='mia') wedMia('C'+i,T(k)); else wedCallLog('mod',T(k));
    if(i===L.length-1){ Q.phase='play'; Q.holdAt=S.t; S.ch1Cp='F'; wedCallSync(); } },300+i*1500)); }
function v4FStart(P,W,cp){ v4Phase(P,'priv'); S.stalkerOn=false; wedPrivMode(true);
  const Q=W.priv={phase:'play', at:S.t, man:'there', mia:'chair', manT:0, fails:0, ready:cp==='F_READY', holdAt:S.t-(cp==='F_READY'?99:0), byMod:true};
  const st=S.st; st.stage='door'; st.p=.22; DV2.manual=.5; DV2.figA=1; DV2.figS=1; S.ch1Cp=cp;
  $('stage').classList.add('wed-call'); const lv=document.querySelector('.streamhead .live'); if(lv) lv.textContent=T('wed_callTag');
  wedCallPanel('call'); v4Spk(true); wedCallSync(); if(Q.ready){ Q.saidReady=true; wedMia('R2',T('v4_ready2')); } else wedMia('C3',T('v4_c4')); }
function v4FTick(Q,W){ if(Q.phase!=='play') return; const t=S.t-(Q.holdAt||S.t);
  if(!Q.ready){ if(!Q.h1&&t>3){ Q.h1=true; wedMia('H2',T('v4_h2')); hintAt(T('v4_spkHow'),()=>$('actDog'),{ttl:7,now:false}); }
    if(!Q.h0&&t>8){ Q.h0=true; wedMia('H1',T('v4_h1')); } if(!Q.h3&&t>14){ Q.h3=true; wedMia('H3',T('v4_h3')); }
    if(t>21){ Q.ready=true; S.ch1Cp='F_READY'; wedMia('R1',T('v4_ready1')); later(()=>{ const R=S&&S.wed&&S.wed.priv; if(R&&R.phase==='play'){ R.saidReady=true; wedMia('R2',T('v4_ready2')); wedCallSync(); } },2400); wedCallSync(); } } }
function v4Spk(on){ const b=$('actDog'); if(!b) return; const n=b.querySelector('[data-i18n="sh_dog"]'); if(!n) return; if(on){ if(!b.dataset.lbl0) b.dataset.lbl0=n.textContent; n.textContent=T('v4_spk'); } else if(b.dataset.lbl0){ n.textContent=b.dataset.lbl0; } }
function wedPrivCmd(c){ const P=S&&S.wed&&S.wed.priv; if(!P||P.phase!=='play'||!S.running||paused) return;
  if(c==='go'&&P.mia==='chair'){ if(!P.ready||!P.saidReady){ wedMia('NotYet',T('v4_notYet')); return; } wedCallLog('mod',T('wed_cmdGoSay'));
    P.mia='toDoor'; P.miaT=TP.toDoor; S.mia.awayT=999; S.mia.awayScripted=true; wedSoftSteps(); later(()=>{ if(S) wedSoftSteps(); },1200); later(()=>{ if(S&&S.running) wedMia('Go',T('wed_goSay')); },500); }
  else if(c==='wait'&&(P.mia==='toDoor'||P.mia==='atDoor')){ SIG.close(); wedCallLog('mod',T('wed_cmdWaitSay')); P.mia='back'; P.miaT=1.2; later(()=>{ if(S&&S.running) wedMia('Wait',T('wed_waitSay')); },400); }
  wedCallSync(); }
{ const o=wedCallSync; wedCallSync=function(){ o(); const P=S&&S.wed&&S.wed.priv; if(!P) return;
    const nx=document.querySelector('#privChat [data-c="next"]'), go=document.querySelector('#privChat [data-c="go"]'), wt=document.querySelector('#privChat [data-c="wait"]');
    if(nx) nx.hidden=true; const pl=P.phase==='play'; if(go){ go.hidden=false; go.disabled=!(pl&&P.mia==='chair'&&P.ready&&P.saidReady); } if(wt){ wt.hidden=false; wt.disabled=!(pl&&(P.mia==='toDoor'||P.mia==='atDoor')); } }; }
/* a real loss: the call drops, the end screen explains, «Retry from checkpoint» starts the call again */
function wedPrivLose(P,W){ SIG.close(); P.phase='lost'; W.privFails=(W.privFails||0)+1; S.ch1Cp=P.ready?'F_READY':'F';
  SFX.scare&&SFX.scare(); S.glitch=1.5; S.shake=.7; $('monitor').classList.add('nosignal'); wedCallLog('sys',T('wed_callDropped'));
  S.endStory=T('v4_lostF'); later(()=>{ if(S&&S.running){ $('monitor').classList.remove('nosignal'); v4Spk(false); endGame('panic'); } },1600); }
/* she is out: the room is empty, a message from her phone, the shop's note, the end of the chapter */
function wedPrivSafe(P,W){ if(!S||P.phase==='done') return; if(typeof DV2!=='undefined'){ DV2.manual=null; DV2.figA=null; DV2.figS=1; }
  wedSave('out',true); W.out=true; P.phase='done'; S.running=false; S.over=true; S.st.stage='hidden'; SIG.close(); v4Spk(false); const g=S, d=v4Disc();
  const lines=[{mia:T('v4_e3a')},{mia:T('v4_e3b')}]; if(d==='clip') lines.push({mia:T('v4_e3Clip')}); else if(d==='truth') lines.push({mia:T('v4_e3Truth')}); else if(d==='minimized') lines.push({mia:T('v4_e3Min')});
  lines.push({note:T('v4_shop')},{mia:T('v4_shopQ')});
  dmShow(lines,()=>{ if(S!==g) return; wedEndCallBtn(true,()=>{ if(S!==g) return; wedEndCallBtn(false); wedPrivMode(false); tueFadeOut(showStoryEnd,true); }); },{who:T('wed_phoneWho'),sub:T('tue_dmSub'),keep:true}); }

/* end screen buttons after a lost Chapter 1 episode (game.js calls this) */
function ch1EndBtns(win){ if(!S||!S.night.mod2||win) return; if(S.ch1Cp) $('nextLbl').textContent=T('v4_retryCp'); $('againBtn').hidden=false; $('againLbl').textContent=T('v4_restartEp'); }
