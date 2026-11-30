"use strict";
/* THE MODERATOR — Tuesday (demo). 24.11.2026: the demo is three nights (Monday · Tuesday · Wednesday).
     Tuesday = the man outside watches the same stream and tries to become part of it:
     opening (depends on the Monday DM) · a music question (show) · the torch · the note on the glass · the photo in the chat · the peak.
   The 23.11 Tuesday (the episode «a man under the window», the warnings, the door, the private scene) is in
   archives/backup_2026-11-24_before_3days; the private scene itself moved to Wednesday (wednesday.js).
   Kept in PROG.tue (reset when Tuesday starts): torch, note, photo, post, kn_*, exit, exitWhy, clip, found, rule. */

Object.assign(STR.ru,{
  sig_btn:'Сигнал Мие', sig_how:'Мия ждёт сигнал: нажми «Сигнал Мие» на лампе шкафа — короткая вспышка.', sig_task:'Мия ждёт сигнал светом', sig_taskS:'«Сигнал Мие» на лампе шкафа',
  tue_modNick:'модер', tue_tellLbl:'Сказать Мие:',
  tue_tell_man:'Во дворе кто-то стоит', tue_tell_note:'На стекле записка', tue_tell_flash:'Он фотографирует окно', tue_tell_quiet:'Закончить вечер, не рассказывая', tue_tell_photo:'Показать ей снимок окна', tue_tellAsk:'Рассказать Мие об увиденном?',
  tue_say_man:'мия, во дворе кто-то стоит. смотрит на твоё окно', tue_say_note:'мия, на твоём окне снаружи записка: «не закрывай жалюзи. я не закончил смотреть»',
  tue_say_flash:'мия, кто-то во дворе фотографирует твоё окно', tue_say_photo:'мия, он прислал снимок твоей комнаты. снято со двора',
  tue_heard_man:'что?.. во дворе? …спасибо, что сказал', tue_heard_note:'«не закрывай жалюзи»?.. серьёзно? он ещё и указывает мне. нет уж',
  tue_heard_flash:'фотографирует?.. моё окно?', tue_heard_photo:'это… моя комната. снаружи',
  tue_exitTold:'ты говоришь, он там стоит и смотрит на меня',
  tue_tapSaw:'там кто-то у окна… стучит по стеклу?', tue_tapHeard:'…что-то стукнуло в окно? нет, не буду смотреть',
  tue_noteFound:'НА СТЕКЛЕ — ЛИСТ', tue_howRead:'Свет показал лист на стекле. Нажми «Записка на стекле».',
  tue_blockedBtn:'Заблокировано', tue_howBlocked:'Stranger_99 в бане — в чат он не пишет. Его сообщение с фото сохранено в «Заблокировано» (вверху чата). Видишь только ты.',
  tue_blockedSub:'Сообщение от забаненного Stranger_99: «с этой стороны лучше». В чат оно не попало — Мия его не видит, пока ты сам не покажешь.',
  tue_keep:'Сохранить', tue_kept:'Сохранено', tue_keptF:'СНИМОК СОХРАНЁН В КЛИПЫ', tue_keptLabel:'фото от Stranger_99',
  tue_talk:'чат, давайте ещё немного посидим. мне что-то не хочется сейчас выключаться',
  tue_taskTalk:'Рассказать Мие, что ты видел?', tue_taskTalkS:'вопрос над чатом: рассказать или закончить вечер',
  tue_sumMan:'Ты видел человека во дворе с телефоном.', tue_sumNoteFound:'Свет показал записку на стекле — ты её не читал.', tue_sumNoteRead:'На стекле была записка: «Не закрывай жалюзи. Я не закончил смотреть».',
  tue_sumBlockedSeen:'Забаненный Stranger_99 прислал снимок её окна со двора — он пришёл в «Заблокировано».', tue_sumBlockedUnseen:'В «Заблокировано» осталось непрочитанное сообщение.',
  tue_sumKept:'Снимок ты сохранил.', tue_sumToldHead:'Мие ты:', tue_sumToldNone:'Ты ничего ей не сказал.', tue_sumRecog:'Мия узнала его сама — по твоему клипу с понедельника.',
  tue_sumTold_man:'сказал, что во дворе кто-то стоит', tue_sumTold_note:'рассказал про записку', tue_sumTold_flash:'сказал, что её окно фотографируют', tue_sumTold_photo:'показал снимок', tue_sumTold_torchMsg:'показал сообщение зрителя про фонарик', tue_sumTold_flashMsg:'показал сообщение зрителя про вспышку',
  tue_openTruth:'модер, я всё думаю про вчерашнее… кто там мог стоять? гостевой доступ оставила — вдруг пригодится',
  tue_openClip:'я пересмотрела твой клип. теперь я его узнаю. если что — сразу скажу',
  tue_recog:'модер… это он? как на твоём клипе. я отодвинусь от окна',
  tue_sig0:'а, подожди. проверим одну штуку, пока не забыла', tue_sigBadge:'Мия у двери комнаты',
  tue_sig1:'когда я отхожу от стола, я твои сообщения не вижу', tue_sig2:'давай так: одна короткая вспышка лампы у шкафа — можно идти. нет света — жду. попробуй',
  tue_sigOk:'вижу. так понятно', tue_sigNone:'свет не вижу… ладно, завтра проверим',
  tue_openLie:'вчера модер сказал, что мне показалось. ну и хорошо. пионы, кстати, ещё стоят',
  tue_openQuiet:'вчера что-то было у окна… модер так и не ответил. ладно, работаем',
  tue_musicAsk:'чат, что поставить фоном? модер, покажи мне, что выбрали', tue_musicSelf:'ладно, поставлю дождик', tue_taskMusic:'Покажи Мие, что выбрал чат',
  tue_taskMan:'Кто-то за окном', tue_taskManS:'ЯРКИЙ у окна (1) или жалюзи (B)', tue_taskShutS:'жалюзи закрыты — он не видит комнату',
  tue_howMan:'Во дворе кто-то стоит и смотрит на окно. ЯРКИЙ у окна (1) или жалюзи (B).', tue_howNote:'ЯРКИЙ у окна (1) или жалюзи (B).',
  tue_torchSaw:'это он нам сейчас посветил?',
  tue_torchChat:'там во дворе кто-то фонариком в окно светит??',
  tue_strLine:'уютно у тебя. светло', tue_strRead:'«уютно у тебя»… кто это? ладно, не важно',
  tue_noteBtn:'Записка на стекле',
  tue_noteL1:'НЕ ЗАКРЫВАЙ ЖАЛЮЗИ.', tue_noteL2:'Я НЕ ЗАКОНЧИЛ СМОТРЕТЬ.', tue_noteSub:'Лист с той стороны стекла. Написано для неё.',
  tue_showMia:'Показать Мие', tue_close:'Закрыть', tue_hide:'Скрыть', tue_ban:'Бан',
  tue_flashSaw:'ой… что это сверкнуло? за окном?',
  tue_flashChat:'это что, вспышка была? кто-то фоткает твоё окно?', tue_flashChatShut:'вспышка за жалюзи… кто-то снимает твоё окно?', tue_flashShown:'вспышка?.. кто-то фотографирует моё окно?',
  tue_exitPhotoShut:'это моё окно. снаружи. жалюзи закрыты — а он стоял прямо там и снимал',
  tue_photoText:'с этой стороны лучше', tue_photoSub:'Снято со двора, через её окно. Только что.', tue_taskPhoto:'Stranger_99 прислал фото',
  tue_hidden:'сообщение скрыто модератором',
  tue_exitPhoto:'это… моя комната. снаружи. он сейчас снимал меня через окно',
  tue_exitNote:'он стоит там и требует, чтобы я сидела у окна',
  tue_exitSaw:'он опять там. стоит и смотрит', tue_exitFlash:'он снимает меня. прямо сейчас, через окно',
  tue_exitStay:'всё. я не буду перед ним сидеть',
  tue_exitAsk:'модер, помоги мне отойти. закрой жалюзи — или держи на нём свет, пока я встаю',
  tue_exitAskShut:'жалюзи закрыты… хорошо. модер, я встаю. не уходи',
  tue_taskExit:'Помоги Мие отойти от камеры', tue_taskExitS:'жалюзи (B) или ЯРКИЙ у окна (1)',
  tue_howExit:'Мия встанет, когда ты подготовишь: закрой жалюзи (B) или держи на нём ЯРКИЙ (1).',
  tue_exitGoShut:'так. встаю', tue_exitGoLight:'свет есть. встаю…', tue_exitAlone:'ладно… сама', tue_awayBadge:'Мия отошла от камеры',
  tue_stepsAway:'ШАГИ ЗА ОКНОМ СТИХЛИ',
  tue_outOk:'я в коридоре. к столу сегодня не вернусь. чат, простите, на сегодня всё',
  tue_outAlone:'он видел, куда я ушла… чат, простите. на сегодня всё',
  tue_calmEnd:'что-то я устала сегодня. чат, давайте на этом закончим', tue_calmBye:'спокойной ночи, чат. модер, спасибо, что был',
  tue_sumTorch:'Он ответил на твой свет фонариком.',
  tue_sumPhoto:'Stranger_99 прислал в чат снимок её окна со двора.',
  tue_sumBlinds:'Мия ушла от камеры — ты закрыл жалюзи.', tue_sumLight:'Мия ушла от камеры — ты держал его светом.', tue_sumAlone:'Мия ушла от камеры сама — он смотрел ей вслед.',
  tue_clipSaved:'Снимок двора сохранён — открой клипы внизу справа на видео',
  tue_clipHint:'Что у него в руке? Нажми на снимок, чтобы приблизить.', tue_clipFound:'У него в руке телефон. На экране — её эфир. Он смотрит NyanBun прямо сейчас.',
  tue_clipFarF:'Слишком далеко — не разобрать', tue_clipFar:'Слишком далеко — не разобрать. Он просто стоит под фонарём.',
  tue_whisper:'она тебя слушается. мне это пригодится', tue_dmNew:'новое личное сообщение', tue_dmOpen:'Открыть', tue_dmSub:'личное сообщение'
});
Object.assign(STR.en,{
  sig_btn:'Signal Mia', sig_how:'Mia is waiting for the signal: press "Signal Mia" on the closet lamp — a short flash.', sig_task:'Mia is waiting for a light signal', sig_taskS:'"Signal Mia" on the closet lamp',
  tue_modNick:'mod', tue_tellLbl:'Tell Mia:',
  tue_tell_man:'Someone is in the yard', tue_tell_note:'A note on the glass', tue_tell_flash:'He is photographing the window', tue_tell_quiet:'End the evening without telling her', tue_tell_photo:'Show her the photo of the window', tue_tellAsk:'Tell Mia what you saw?',
  tue_say_man:'mia, someone is standing in the yard. looking at your window', tue_say_note:'mia, there is a note on your window outside: "don\'t close the blinds. i\'m not done watching"',
  tue_say_flash:'mia, someone in the yard is taking pictures of your window', tue_say_photo:'mia, he sent a picture of your room. taken from the yard',
  tue_heard_man:'what?.. in the yard? …thanks for telling me', tue_heard_note:'"don\'t close the blinds"?.. seriously? now he\'s giving me orders. no way',
  tue_heard_flash:'taking pictures?.. of my window?', tue_heard_photo:'that\'s… my room. from outside',
  tue_exitTold:'you\'re saying he\'s standing out there watching me',
  tue_tapSaw:'someone\'s at the window… is he tapping on the glass?', tue_tapHeard:'…did something just tap the window? no, i\'m not looking',
  tue_noteFound:'A SHEET ON THE GLASS', tue_howRead:'The light showed a sheet on the glass. Press "Note on the glass".',
  tue_blockedBtn:'Blocked', tue_howBlocked:'Stranger_99 is banned — he can\'t post in the chat. His message with a photo was kept in "Blocked" (top of the chat). Only you can see it.',
  tue_blockedSub:'A message from banned Stranger_99: "it looks better from this side". It never reached the chat — Mia doesn\'t see it unless you show her.',
  tue_keep:'Save', tue_kept:'Saved', tue_keptF:'PHOTO SAVED TO CLIPS', tue_keptLabel:'photo from Stranger_99',
  tue_talk:'chat, let\'s hang out a little longer. i don\'t feel like logging off yet',
  tue_taskTalk:'Tell Mia what you saw?', tue_taskTalkS:'the question above the chat: tell her, or end the evening',
  tue_sumMan:'You saw a man in the yard with a phone.', tue_sumNoteFound:'The light showed a note on the glass — you didn\'t read it.', tue_sumNoteRead:'There was a note on the glass: "Don\'t close the blinds. I\'m not done watching."',
  tue_sumBlockedSeen:'Banned Stranger_99 sent a picture of her window from the yard — it landed in "Blocked".', tue_sumBlockedUnseen:'An unread message stayed in "Blocked".',
  tue_sumKept:'You saved the picture.', tue_sumToldHead:'With Mia, you:', tue_sumToldNone:'You told her nothing.', tue_sumRecog:'Mia recognized him herself — from your Monday clip.',
  tue_sumTold_man:'said someone was in the yard', tue_sumTold_note:'told her about the note', tue_sumTold_flash:'said her window was being photographed', tue_sumTold_photo:'showed her the picture', tue_sumTold_torchMsg:'showed her the viewer\'s message about the flashlight', tue_sumTold_flashMsg:'showed her the viewer\'s message about the flash',
  tue_openTruth:'mod, i keep thinking about last night… who could have been standing there? i left your guest access on — just in case',
  tue_openClip:'i watched your clip again. i\'d recognize him now. i\'ll tell you right away',
  tue_recog:'mod… is that him? like on your clip. i\'m moving away from the window',
  tue_sig0:'oh, wait. let\'s test one thing before i forget', tue_sigBadge:'Mia at her room door',
  tue_sig1:'when i step away from the desk, i can\'t see your messages', tue_sig2:'so: one short flash of the lamp by the closet — i can go. no light — i wait. try it',
  tue_sigOk:'i see it. that works', tue_sigNone:'i don\'t see any light… okay, we\'ll test it tomorrow',
  tue_openLie:'mod said i imagined it last night. good. the peonies are still here, btw',
  tue_openQuiet:'something happened at the window last night… mod never answered. okay, let\'s go',
  tue_musicAsk:'chat, what should i put on in the background? mod, show me what they picked', tue_musicSelf:'okay, rain sounds it is', tue_taskMusic:'Show Mia what chat picked',
  tue_taskMan:'Someone outside the window', tue_taskManS:'window lamp BRIGHT (1) or blinds (B)', tue_taskShutS:'blinds closed — he can\'t see in',
  tue_howMan:'Someone is standing in the yard, looking at the window. Window lamp BRIGHT (1) or blinds (B).', tue_howNote:'Window lamp BRIGHT (1) or blinds (B).',
  tue_torchSaw:'did he just shine a light at us?',
  tue_torchChat:'someone in the yard is shining a flashlight at the window??',
  tue_strLine:'cozy in there. so bright', tue_strRead:'"cozy in there"… who is that? whatever',
  tue_noteBtn:'Note on the glass',
  tue_noteL1:'DON\'T CLOSE THE BLINDS.', tue_noteL2:'I\'M NOT DONE WATCHING.', tue_noteSub:'A sheet on the outside of the glass. Written for her.',
  tue_showMia:'Show Mia', tue_close:'Close', tue_hide:'Hide', tue_ban:'Ban',
  tue_flashSaw:'huh… what was that flash? outside?',
  tue_flashChat:'wait, was that a flash? is someone taking pictures of your window?', tue_flashChatShut:'a flash behind the blinds… is someone photographing your window?', tue_flashShown:'a flash?.. someone\'s taking pictures of my window?',
  tue_exitPhotoShut:'that\'s my window. from outside. the blinds were closed — and he stood right there taking pictures',
  tue_photoText:'it looks better from this side', tue_photoSub:'Taken from the yard, through her window. Just now.', tue_taskPhoto:'Stranger_99 sent a photo',
  tue_hidden:'message hidden by a moderator',
  tue_exitPhoto:'that\'s… my room. from outside. he just took a picture of me through the window',
  tue_exitNote:'he\'s standing out there telling me to sit by the window',
  tue_exitSaw:'he\'s out there again. just standing and watching', tue_exitFlash:'he\'s taking pictures of me. right now, through the window',
  tue_exitStay:'that\'s it. i\'m not sitting in front of him',
  tue_exitAsk:'mod, help me get away. close the blinds — or keep the light on him while i get up',
  tue_exitAskShut:'the blinds are closed… okay. mod, i\'m getting up. stay with me',
  tue_taskExit:'Help Mia get away from the camera', tue_taskExitS:'blinds (B) or window lamp BRIGHT (1)',
  tue_howExit:'Mia gets up once you are ready: close the blinds (B) or keep BRIGHT on him (1).',
  tue_exitGoShut:'okay. getting up', tue_exitGoLight:'the light\'s on. getting up…', tue_exitAlone:'fine… i\'ll do it myself', tue_awayBadge:'Mia left the camera',
  tue_stepsAway:'THE STEPS OUTSIDE FADED',
  tue_outOk:'i\'m in the hallway. not going back to the desk tonight. sorry chat, that\'s it for today',
  tue_outAlone:'he saw where i went… sorry chat. that\'s it for today',
  tue_calmEnd:'i\'m kind of tired tonight. chat, let\'s wrap it up here', tue_calmBye:'good night, chat. mod, thanks for being here',
  tue_sumTorch:'He answered your light with his flashlight.',
  tue_sumPhoto:'Stranger_99 posted a picture of her window, taken from the yard.',
  tue_sumBlinds:'Mia left the camera — you closed the blinds.', tue_sumLight:'Mia left the camera — you held him with the light.', tue_sumAlone:'Mia left the camera on her own — he watched her go.',
  tue_clipSaved:'Yard shot saved. Open your clips in the bottom right of the video',
  tue_clipHint:'What is in his hand? Click the picture to zoom in.', tue_clipFound:'A phone in his hand. On the screen — her stream. He is watching NyanBun right now.',
  tue_clipFarF:'Too far to make anything out', tue_clipFar:'Too far to make anything out. He is just standing under the streetlight.',
  tue_whisper:'she listens to you. that will be useful to me', tue_dmNew:'new private message', tue_dmOpen:'Open', tue_dmSub:'private message'
});
const TUE_MUSIC=[
  {u:'sleepy_otter', ru:'лоу-фай!', en:'lo-fi!', rr:'лоу-фай, классика. ставлю', re:'lo-fi, a classic. putting it on'},
  {u:'noodle_owl', ru:'звуки дождя', en:'rain sounds', rr:'дождь… за окном и так дождь, ну ладно', re:'rain… it\'s raining outside anyway, but okay'},
  {u:'vhs_witch', ru:'саундтрек из старых игр', en:'old game soundtracks', rr:'о, ностальгия. хороший выбор', re:'oh, nostalgia. good pick'} ];

function tueSave(k,v){ PROG.tue=PROG.tue||{}; PROG.tue[k]=v; try{ saveProg(); }catch(e){} }
/* ---------------- 24.11 (night): Tuesday - «the man outside watches the same stream and wants to be part of it».
   One evening, three linked visits at the window, then the peak. The stalker system stays off; he is driven here (T2.man).
   1 TORCH  (right column, far): BRIGHT drives him back and he stays far, raises his phone; when the light goes off he answers
            once with the phone torch (a lit point in his hand, not a screen flash). Light again - he flinches and may answer
            once more. No code, no count to hit. Without any light he stops halfway and shines it anyway.
   2 NOTE   (left column, at the glass): he brings a sheet to the glass. Light before it sticks - the try is broken off.
            Placed - a tap on the glass, the sheet stays («НЕ ЗАКРЫВАЙ ЖАЛЮЗИ. Я НЕ ЗАКОНЧИЛ СМОТРЕТЬ.»), a «note on the glass»
            button opens it big with «Show Mia». Shut blinds do not stop him: he tapes it behind them.
   3 PHOTO  (right column, mid): he aims the phone, a short flash + shutter; ~3.5 s later Stranger_99 posts the picture
            («с этой стороны лучше»): from the yard, with open blinds or with shut ones - as at the moment of the shot.
            Open it → Show Mia / Hide / Ban. Banned earlier (his line after the torch) → the post is blocked, the flash still happened.
   PEAK     only if Mia knows something (KN: she saw him / the torch / the flash herself, or the mod showed her the warning,
            the note or the photo): «Всё. Я не буду перед ним сидеть», she asks for help and gets up only after the mod has
            prepared: blinds shut (a knock, steps going away) or BRIGHT on him (he walks along the window looking for her - keep
            the light on). No help in 18 s - she goes on her own and he watches. She knows nothing → a calm end.
   Defense always works (lamp / blinds); the note, the photo and the messages never gate it. Mia only knows what she saw or was shown.
   Steps run on the night clock (T2.q); a pause or a restart cannot fire stale steps. */
function tueAt(T2,sec,fn){ T2.q.push({at:S.t+sec,fn}); }
/* 24.11 (day): a new visit never starts on top of something to take in - her reaction to what she saw or was told (T2.calmUntil) */
function tueVisit(T2,fn){ const go=()=>{ if(S.t<(T2.calmUntil||0)) return tueAt(T2,1,go); fn(); }; go(); }
function tueHold(T2,sec){ T2.calmUntil=Math.max(T2.calmUntil||0,S.t+sec); }
function tueQueue(T2){ for(let i=0;i<T2.q.length;i++){ const e=T2.q[i]; if(S.t>=e.at){ T2.q.splice(i--,1); e.fn(); if(!S.running) return; } } }
function tueCur(){ const T2=S&&S.tue; return T2&&T2.man; }
function tueLit(){ return !S.blinds.closed && lampMode('window')==='BOOST'; }
function tueMiaLooks(){ return !S.blinds.closed && S.mia.awayT<=0 && (S.mia.look<-.35 || S.st.stage==='window'&&S.st.p>.45); }   /* she looks at the window right now */
function tueKnow(T2,k){ if(!T2.kn[k]){ T2.kn[k]=true; tueSave('kn_'+k,true); addPanic({torch:8,flash:10,saw:14,note:12,photo:26}[k]||0); } }   /* what she learns shows in her mood */
function tueKnows(T2){ return Object.keys(T2.kn).length>0; }
function tueTask(){ const T2=S&&S.tue; if(!T2) return null;
  if(T2.music&&!T2.music.done) return {t:T('tue_taskMusic'), s:''};
  if(S.sig) return {t:T('sig_task'), s:T('sig_taskS')};
  if(T2.exit&&T2.exit.phase==='ask') return {t:T('tue_taskExit'), s:T('tue_taskExitS')};
  if(T2.talk&&!T2.exit&&!T2.calm) return {t:T('tue_taskTalk'), s:T('tue_taskTalkS')};
  const M=T2.man; if(M&&M.phase!=='leave'&&M.phase!=='done') return {t:T('tue_taskMan'), s:T(S.blinds.closed?'tue_taskShutS':'tue_taskManS')};
  if(T2.photoMsg&&!T2.photoDone) return {t:T('tue_taskPhoto'), s:''};
  return null; }

/* ---- 24.11: the light signal between the mod and Mia. When she is away from the desk she cannot read the screen:
   one short flash of the CLOSET lamp = «go», no light = «wait». The closet lamp: it lights the middle of the room, so she sees it
   from her room door; it is not the door lamp that holds him in the hallway (Wednesday). Only the «Сигнал Мие» button on the
   closet card sends it, and only while she is waiting for it - ordinary lamp use, heat or a lamp coming back on never counts.
   SIG.wait(onSignal) opens it; SIG.close() shuts it; sigTick(dt) runs the flash (S.lamps.closet really goes BRIGHT for .7 s). */
const SIG={ wait(fn){ S.sig={fn, at:S.t}; sigBtn(); hintAt(T('sig_how'),()=>$('sigBtn')||$('lamp-closet'),{ttl:9,now:true}); },
  close(){ if(S) S.sig=null; sigBtn(); } };
function sigBtn(){ const card=$('lamp-closet'); if(!card) return; let b=$('sigBtn');
  if(!b){ b=document.createElement('button'); b.id='sigBtn'; b.type='button'; b.className='pbtn'; card.appendChild(b);
    b.onclick=e=>{ e.stopPropagation(); if(!S||!S.running||!S.sig||S.sigFlash>0) return; const L=S.lamps.closet; S.sigFlash=.7; S.sigPrev=L.mode; L.mode='BOOST'; relayClick&&relayClick('BOOST','closet');
      const fn=S.sig.fn; S.sig=null; sigBtn(); later(()=>{ if(S) fn(); },700); }; }
  b.textContent=T(S&&S.sigLbl||'sig_btn'); b.hidden=!(S&&S.sig); }   /* 24.11: Monday's game says «Flash yes» */
function sigTick(dt){ if(!(S.sigFlash>0)) return; S.sigFlash-=dt; if(S.sigFlash<=0){ S.sigFlash=0; const L=S.lamps.closet; if(L.mode==='BOOST') L.mode=S.sigPrev||'STABLE'; } }

/* ---- him at the window: position, flinch, fade-out */
function tueMan(T2,kind,o){ const st=S.st, M=Object.assign({kind, phase:'in', p:.06, x:235, at:S.t, litT:0, dark:0, hit:false, peak:0}, o||{});
  st.stage='window'; st.red=false; st.leaving=false; st.fade=null; st.wx=M.x; st.p=M.p; S.winScript=true; T2.man=M; T2.fx.phone=0; return M; }
function tueManSync(M){ const st=S.st; M.peak=Math.max(M.peak,M.p); st.stage='window'; st.p=M.p; st.wx=M.x; }
function tueFlare(){ const st=$('stage'); st.classList.remove('flare'); void st.offsetWidth; st.classList.add('flare'); }
function tueFlinch(T2,M){ M.p=Math.max(.04,M.p-.07); tueFlare(); S.glitch=Math.max(S.glitch,.12); if(!M.saidBack){ M.saidBack=true; floaty(T('f_back')); } hintClear(); }
function tueLeave(T2,M,why){ if(M.phase==='leave'||M.phase==='done') return; M.phase='leave'; M.leaveAt=S.t; M.why=why; T2.fx.torch=0; }
function tueLeaveTick(T2,M,dt){ const st=S.st, k=Math.max(0,1-(S.t-M.leaveAt)/1.6); st.fade=k; st.leaving=true; M.p=Math.max(0,M.p-dt*.1); tueManSync(M);
  T2.fx.phone=Math.max(0,T2.fx.phone-dt*2);
  if(k<=0){ st.stage='hidden'; st.p=0; st.fade=null; st.leaving=false; st.wx=null; M.phase='done'; S.winScript=false; T2.man=null; T2.fx.phone=0; if(T2.fx.sheet==='hand') T2.fx.sheet=null; M.doneAt=S.t; if(M.onDone) M.onDone(); } }
/* sounds made here (no new files): a tap on the glass, a soft knock, the torch click, the camera shutter */
function tueTap(n,vol){ if(!A.ctx) return; for(let i=0;i<(n||1);i++){ tone(170,.06,'sine',vol||.35,120,i*.26); noiseBurst(.05,(vol||.35)*.6,'bandpass',1600,2,i*.26); } }
function tueClick(){ if(!A.ctx) return; tone(1700,.015,'square',.05); tone(900,.02,'square',.04,null,.03); }
function tueShutter(){ if(!A.ctx) return; noiseBurst(.03,.4,'highpass',3500,1); noiseBurst(.05,.3,'highpass',2500,1,.09); tone(2600,.01,'square',.06,null,.09); }

/* ---- what is drawn on him and on the glass (called by v2/window/window-v2.js; game units, P = his pose) */
function tueFigFx(c,P,p){ const T2=S&&S.tue; if(!T2||!T2.fx||S.night.key!=='tue') return; const fx=T2.fx, k=fx.phone;
  const hx=P.x0+.70*P.w, hy=P.y0+.55*P.h, ux=P.ex+.16*P.w, uy=P.ey+.12*P.h, px=hx+(ux-hx)*k, py=hy+(uy-hy)*k, s=Math.max(1,P.w/11);
  if(fx.sheet==='hand'&&false){ const a=Math.max(0,Math.min(1,(p-.45)/.45)), sx=hx+(P.ex+P.w*.02-hx)*a, sy=hy+(P.ey+P.w*.62-hy)*a, w=P.w*.42, h=P.w*.52;
    c.save(); c.translate(sx,sy); c.rotate(-.06); c.fillStyle='rgba(196,190,178,.92)'; c.fillRect(-w/2,-h/2,w,h); tueScribble(c,w,h,.5); c.restore(); }
  if(k>.05){ c.fillStyle='#0d0f15'; c.fillRect(px-.6*s,py-1*s,1.2*s,2*s); c.fillStyle=`rgba(140,170,235,${.55*k})`; c.fillRect(px-.4*s,py-.8*s,.8*s,1.4*s); }   /* the phone, its screen lit */
  const tor=fx.torch>0?Math.min(1,fx.torch/.15,(1.7-fx.torch)/.12+.0001)*(.85+.15*Math.sin(S.t*40)):0, fl=fx.flash>0?fx.flash/.28:0, I=Math.max(tor,fl);
  if(fl>0){ c.fillStyle=`rgba(225,232,255,${.32*fl})`; c.fillRect(0,0,W,H); }   /* the camera flash lights the whole yard for a moment (clipped to the window) */
  if(I>0){ const R=(fl>0?60:16)*I+4;   /* a directed light in his hand, pointing at the camera: a hot core, a glow, a lens streak */
    const g=c.createRadialGradient(px,py,0,px,py,R); g.addColorStop(0,`rgba(255,255,250,${.95*I})`); g.addColorStop(.12,`rgba(240,245,255,${.75*I})`); g.addColorStop(.4,`rgba(190,210,255,${.22*I})`); g.addColorStop(1,'rgba(190,210,255,0)');
    c.save(); c.globalCompositeOperation='lighter'; c.fillStyle=g; c.beginPath(); c.arc(px,py,R,0,7); c.fill();
    c.fillStyle=`rgba(220,230,255,${.35*I})`; c.fillRect(px-R*2.2,py-.35,R*4.4,.7); c.fillRect(px-.3,py-R*.9,.6,R*1.8); c.restore(); } }
function tueOverFx(c){ const T2=S&&S.tue; if(!T2||!T2.fx||S.night.key!=='tue'||!S.blinds.closed) return; const fl=T2.fx.flash>0?T2.fx.flash/.28:0, tor=T2.fx.torch>0?.35:0, I=Math.max(fl,tor);
  if(I>0){ c.fillStyle=`rgba(230,236,255,${.28*I})`; c.fillRect(0,0,W,H); } }
function tueScribble(c,w,h,a){ c.strokeStyle=`rgba(40,30,34,${a})`; c.lineWidth=Math.max(.25,h*.045);
  for(let i=0;i<4;i++){ const y=-h*.3+i*h*.18, L=w*[.7,.55,.75,.45][i]; c.beginPath(); c.moveTo(-w*.38,y); for(let j=1;j<=6;j++) c.lineTo(-w*.38+L*j/6,y+(j%2?-.5:.5)*h*.03); c.stroke(); } }
function tueGlassFx(c){ const T2=S&&S.tue; if(!T2||!T2.note||S.night.key!=='tue') return; if(!T2.note.x) Object.assign(T2.note,tueNotePos()); const N=T2.note;
  const L=({BOOST:1,STABLE:.2,DIM:.16,DEAD:.1})[lampMode('window')]||.3; c.save(); c.globalAlpha=L;   /* lit by the window lamp; in the dark only a pale patch */
  c.save(); c.translate(N.x,N.y); c.rotate(N.r); c.fillStyle='rgba(188,182,172,.9)'; c.fillRect(-N.w/2,-N.h/2,N.w,N.h);
  c.fillStyle='rgba(230,225,205,.5)'; c.fillRect(-N.w*.15,-N.h/2-N.h*.06,N.w*.3,N.h*.12); tueScribble(c,N.w,N.h,.55); c.restore(); c.restore(); }

/* ---- 1. the torch: «did he just answer me?» */
function tueTorchTick(T2,M,dt){ const lit=tueLit(), fx=T2.fx;
  if(lit&&!M.hit){ M.hit=true; tueFlinch(T2,M); fx.torch=0; if(M.phase==='stand'&&M.answers<2) M.canAnswer=true; }
  if(!lit) M.hit=false;
  if(!T2.recog&&PROG.mon&&PROG.mon.sent&&!S.blinds.closed&&S.mia.awayT<=0&&S.t-M.at>1.2){ T2.recog=true; tueKnow(T2,'saw'); tueSave('recog',true);   /* the clip he got on Monday: she knows the figure */
    S.miaMove=true; miaMo().bx=4.5; S.mia.forceFace='scared'; S.mia.forceFaceUntil=S.t+3; S.mia.gaze='win'; S.mia.gazeUntil=S.t+3; S.panic=Math.max(S.panic||0,40);   /* 24.11: 1.6 px was invisible; no 'worried' frame exists */ tueHold(T2,5); mod2Say('tueRecog',T('tue_recog')); }
  if(M.phase==='in'){
    if(lit){ M.litT+=dt; M.p=Math.max(.05,M.p-.2*dt); if(M.litT>.45){ M.phase='stand'; M.standP=.06; M.canAnswer=true; } }
    else if(!S.blinds.closed){ M.p=Math.min(.5,M.p+(T2.recog?.02:.03)*dt);   /* warned: a little more time */ if(M.p>=.5){ M.phase='stand'; M.standP=.5; M.canAnswer=true; M.unlit=true; } }
    else { M.shutT=(M.shutT||0)+dt; if(M.shutT>4) tueLeave(T2,M,'blinds'); }   /* shut: he cannot see in and goes */
    if(S.t-M.at>6&&!M.hinted&&!M.litT&&!S.blinds.closed){ M.hinted=true; hintAt(T('tue_howMan'),()=>$('lamp-window').querySelector('[data-m="BOOST"]')||$('lamp-window'),{ttl:8,now:true}); }
    return; }
  /* standing far (or halfway, if nobody lit him): the phone goes up */
  M.p+=(M.standP-M.p)*Math.min(1,dt*2); fx.phone=Math.min(1,fx.phone+dt*1.6);
  if(S.blinds.closed){ M.shutT=(M.shutT||0)+dt; fx.torch=0; if(M.shutT>3.5) return tueLeave(T2,M,'blinds'); return; }
  if(lit){ M.dark=0; M.litStand=(M.litStand||0)+dt; if(M.litStand>14) tueLeave(T2,M,'light'); return; }   /* the answer comes when the light goes off (or overheats) */
  M.dark+=dt; if(fx.torch>0) fx.torch=Math.max(0,fx.torch-dt);
  if(M.canAnswer && fx.phone>=1 && M.dark>=(M.unlit?2:.9)){ M.canAnswer=false; M.answers=(M.answers||0)+1; fx.torch=1.7; tueClick(); tueSave('torch',M.answers);
    const saw=tueMiaLooks();
    if(saw&&!T2.kn.torch){ tueKnow(T2,'torch'); tueHold(T2,5); tueAt(T2,1.6,()=>mod2Say('tueTorchSaw',T('tue_torchSaw'))); }
    if(M.answers===1&&!T2.torchMsg) tueAt(T2,2.2,()=>tueTorchMsg(T2)); }
  if(fx.torch<=0 && M.answers>0 && M.dark>(M.answers>=2?2.5:4.5)) tueLeave(T2,M,'done'); }
/* a viewer saw the torch: the mod can show it to her (that is the warning) */
function tueTorchMsg(T2){ const w=pushMsg('normal','night_owl_77',T('tue_torchChat')); T2.torchMsg=w;
  w.waitPin=1; w.st='waitpin'; mod2Sync(w);
  w.onRead=(x,aloud)=>{ if(!aloud) return; T2.torchShown=true; const had=T2.kn.torch; tueKnow(T2,'torch'); tueKnow(T2,'warned'); if(!had) later(()=>{ if(S) mod2Say('tueTorchShown',T('tue_torchSaw')); },1000); }; }
/* Stranger_99's ambiguous line after the torch - the chance to ban him before the photo */
function tueStrLine(T2){ const m=pushMsg('stalker','Stranger_99',T('tue_strLine')); T2.strMsg=m; m.waitPin=1; m.st='waitpin'; mod2Sync(m);
  m.onRead=(x,aloud)=>{ if(aloud) later(()=>{ if(S) mod2Say('tueStrRead',T('tue_strRead')); },1100); }; }

/* ---- 2. the note: it has been taped outside the glass since before the stream (T2.note, from boot). In the dark it is
   a pale smudge; BRIGHT at the window shows it (and drives him off at the same time) - then the «note on the glass»
   button opens it. Shut blinds hide it; reading it is the player's choice, nothing makes him open the blinds.
   This visit: he comes back to the left pane, to the note, and taps on the glass next to it. Light drives him off as usual. */
function tueNoteTick(T2,M,dt){ const lit=tueLit();
  if(lit&&!M.hit){ M.hit=true; tueFlinch(T2,M); } if(!lit) M.hit=false;
  if(M.phase==='in'){
    if(lit){ M.litT+=dt; M.p=Math.max(.05,M.p-.16*dt); if(M.litT>=1.1) return tueLeave(T2,M,'light'); }
    else M.p=Math.min(.92,M.p+.075*dt);
    if(M.p>=.92){ M.phase='tap'; M.tapAt=S.t; tueTap(2,.4);
      if(!S.blinds.closed&&S.mia.awayT<=0){ tueKnow(T2,'saw'); tueHold(T2,5); tueAt(T2,1.2,()=>mod2Say('tueTapSaw',T('tue_tapSaw'))); }
      else tueAt(T2,1.2,()=>mod2Say('tueTapHeard',T('tue_tapHeard'))); }
    if(S.t-M.at>5&&!M.hinted&&!M.litT&&!S.blinds.closed){ M.hinted=true; hintAt(T('tue_howNote'),()=>$('lamp-window').querySelector('[data-m="BOOST"]')||$('lamp-window'),{ttl:7,now:true}); }
    return; }
  if(M.phase==='tap'){ if(lit){ M.litT+=dt; if(M.litT>=.6) return tueLeave(T2,M,'light'); } if(S.t-M.tapAt>2.4) tueLeave(T2,M,'tapped'); } }
/* where the note hangs: the middle pane of the left column, at chest height of a man at the glass */
function tueNotePos(){ const sv=S.st.wx; S.st.wx=130; const P=wv2Pose(1,0); S.st.wx=sv; return {x:P.ex+P.w*.02, y:P.ey+P.w*.62, w:P.w*.42, h:P.w*.52, r:-.06}; }
/* found = BRIGHT on the window with the blinds open, for a moment */
function tueNoteFind(T2,dt){ if(!T2.note||T2.noteFound) return;
  if(!S.blinds.closed&&lampMode('window')==='BOOST'){ T2.noteLitT=(T2.noteLitT||0)+dt; if(T2.noteLitT>.5){ T2.noteFound=true; tueSave('noteFound',true); floaty(T('tue_noteFound'));
    tueAt(T2,2.2,()=>{ if(!S.blinds.closed&&!T2.noteSeen) hintAt(T('tue_howRead'),()=>$('tueNoteBtn')||$('video'),{ttl:7,now:true}); }); } } }

/* ---- 3. the photo */
function tuePhotoTick(T2,M,dt){ const lit=tueLit(), fx=T2.fx;
  if(lit&&!M.hit){ M.hit=true; tueFlinch(T2,M); M.p=Math.max(.06,M.p-.08); if(M.phase==='in') M.phase='aim', M.aimAt=S.t-.5; } if(!lit) M.hit=false;
  if(M.phase==='in'){ M.p=Math.min(.36,M.p+.012*dt); if(S.t-M.at>1.4){ M.phase='aim'; M.aimAt=S.t; } return; }
  if(M.phase==='aim'){ fx.phone=Math.min(1,fx.phone+dt*1.8); if(lit) M.p=Math.max(.06,M.p-.1*dt);
    if(S.t-M.aimAt>1.1&&fx.phone>=1){ M.phase='shot'; M.shotAt=S.t; fx.flash=.28; S.fxFlash=Math.max(S.fxFlash||0,.06); tueShutter();
      const shut=S.blinds.closed; T2.photoKind=shut?'blinds':'open'; tueSave('photo',T2.photoKind);
      if(!shut) T2.flashSeen=true;
      if(!shut&&tueMiaLooks()){ tueKnow(T2,'flash'); tueAt(T2,1.3,()=>mod2Say('tuePhotoSaw',T('tue_flashSaw'))); }
      tueAt(T2,2.2,()=>tueFlashMsg(T2,shut)); tueAt(T2,3.6,()=>tuePhotoPost(T2)); }
    return; }
  if(M.phase==='shot'){ if(S.t-M.shotAt>1.3) tueLeave(T2,M,'shot'); } }
/* a viewer saw the flash too - a second way to tell her, whatever happened to Stranger_99 (an early ban costs nothing here) */
function tueFlashMsg(T2,shut){ const w=pushMsg('normal','vhs_witch',T(shut?'tue_flashChatShut':'tue_flashChat')); T2.flashMsg=w; w.waitPin=1; w.st='waitpin'; mod2Sync(w);
  w.onRead=(x,aloud)=>{ if(!aloud) return; T2.flashShown=true; tueKnow(T2,'flash'); tueKnow(T2,'warned'); later(()=>{ if(S) mod2Say('tueFlashShown',T('tue_flashShown')); },1000); later(()=>{ if(S) tueAfterTold(T2,'flash'); },4200); }; }
/* the picture: the yard photo; with shut blinds - TEMPORARY slats laid over it in CSS (layout.css .tue-ph.blinds) until the matching art */
function tuePhotoHtml(kind,cls){ return `<span class="tue-ph ${kind==='blinds'?'blinds':'open'} ${cls||''}"><img alt="" src="${(window.DEMO_ART||'v2/demo/')}photo_out_open.jpg"></span>`; }
function tueStrBanned(T2){ return !!(T2.strMsg&&T2.strMsg.banned) || S.chat.some(m=>m.user==='Stranger_99'&&m.banned&&!m.hidden); }
function tuePhotoPost(T2){ if(tueStrBanned(T2)){ T2.blocked={kind:T2.photoKind, at:S.t, seen:false}; T2.photoAt=S.t; tueSave('post','blocked');
    hintAt(T('tue_howBlocked'),()=>$('tueBlockedBtn')||$('chat'),{ttl:8,now:true}); SFX.softKnock&&SFX.softKnock(); return; }   /* one quiet notice; nothing reaches Mia */
  const m=pushMsg('stalker','Stranger_99',T('tue_photoText')); T2.photoMsg=m; T2.photoAt=S.t; m.waitPin=1; m.st='waitpin'; mod2Sync(m); tueSave('post','sent');
  m.onRead=(x,aloud)=>{ if(!aloud||T2.photoDone) return; T2.photoDone='shown'; tueSave('post','shown'); tueKnow(T2,'photo'); tueKnow(T2,'warned');
    later(()=>{ if(S) tueAfterTold(T2,'photo'); },1300); };
  later(()=>{ const el=list.querySelector(`[data-id="${m.id}"] .body`); if(!el) return; const b=document.createElement('button'); b.type='button'; b.className='tue-thumb';
    b.innerHTML=tuePhotoHtml(T2.photoKind); b.onclick=e=>{ e.stopPropagation(); tueViewPhoto(T2); }; el.appendChild(b); if(!chatHover) list.scrollTop=list.scrollHeight; },0); }

/* ---- the viewers: the note and the photo, big, one decision; the night waits while one is open */
function tueView(html,onBtn){ let o=$('tueView'); if(!o){ o=document.createElement('div'); o.id='tueView'; $('stage').appendChild(o); }
  const was=S&&S.running; if(was){ setPause(true); $('ovPause').hidden=true; }
  o.innerHTML=`<div class="tv-box">${html}</div>`; o.hidden=false;
  const close=()=>{ o.hidden=true; if(was&&S&&!S.over&&paused) setPause(false); };
  o.onclick=e=>{ const b=e.target.closest('[data-tv]'); if(b){ close(); onBtn&&onBtn(b.dataset.tv); } else if(e.target===o) close(); }; }
function tueViewNote(T2){ tueView(`<div class="tv-note"><p>${esc(T('tue_noteL1'))}</p><p>${esc(T('tue_noteL2'))}</p></div><small>${esc(T('tue_noteSub'))}</small>
  <div class="tv-row"><button type="button" class="pbtn cta" data-tv="show">${esc(T('tue_showMia'))}</button><button type="button" class="pbtn" data-tv="close">${esc(T('tue_close'))}</button></div>`,
  a=>{ if(a!=='show'||T2.noteShown) return; T2.noteShown=true; tueSave('noteShown',true); tueTell(T2,'note'); }); }
function tueViewPhoto(T2){ const B=T2.blocked; if(B){ B.seen=true; tueSave('blockedSeen',true); }
  const m=T2.photoMsg; if(!m&&!B) return; const open=B?!T2.photoDone:(!T2.photoDone&&!m.banned);
  const btns=B?`<button type="button" class="pbtn cta" data-tv="show">${esc(T('tue_showMia'))}</button><button type="button" class="pbtn" data-tv="keep"${T2.photoKept?' disabled':''}>${esc(T(T2.photoKept?'tue_kept':'tue_keep'))}</button><button type="button" class="pbtn" data-tv="close">${esc(T('tue_close'))}</button>`
    :`<button type="button" class="pbtn cta" data-tv="show">${esc(T('tue_showMia'))}</button><button type="button" class="pbtn" data-tv="hide">${esc(T('tue_hide'))}</button><button type="button" class="pbtn ban" data-tv="ban">${esc(T('tue_ban'))}</button>`;
  tueView(`${tuePhotoHtml(T2.photoKind,'tv-photo')}<small>${esc(T(B?'tue_blockedSub':'tue_photoSub'))}</small>`+(open?`<div class="tv-row">${btns}</div>`
    :`<div class="tv-row"><button type="button" class="pbtn" data-tv="close">${esc(T('tue_close'))}</button></div>`),
  a=>{ if(!S||T2.photoDone) return;
    if(B){ if(a==='keep'){ tuePhotoKeep(T2); tueViewPhoto(T2); }
      else if(a==='show'){ T2.photoDone='shown'; tueSave('post','shown'); tueTell(T2,'photo'); } return; }   /* she sees it only because the mod shows it */
    if(m.banned) return;
    if(a==='show'){ S.selected=null; selectMsg(m.id); mod2Act('pin'); }
    else if(a==='hide'){ T2.photoDone='hidden'; tueSave('post','hidden'); m.banned=true; m.hidden=true; const el=list.querySelector(`[data-id="${m.id}"]`); if(el){ el.classList.add('deleted'); el.innerHTML=`<span class="t">${esc(T('tue_hidden'))}</span>`; } }
    else if(a==='ban'){ ban(m.id); T2.photoDone='banned'; tueSave('post','banned'); } }); }
/* «save»: the picture goes into the night's clips (the mod's own evidence) */
function tuePhotoKeep(T2){ if(T2.photoKept) return; T2.photoKept=true; tueSave('kept',true);
  const c={img:(window.DEMO_ART||'v2/demo/')+'photo_out_open.jpg', val:0, label:T('tue_keptLabel'), kind:'photo', clock:clockStr(), night:'tue'}; S.clips.push(c); ARCHIVE.push(c); floaty(T('tue_keptF')); }
/* «Заблокировано»: the moderator's own box for what banned accounts tried to post. Only the mod sees it. */
function tueBlockedBtn(T2){ let b=$('tueBlockedBtn'); const want=!!T2.blocked;
  if(want&&!b){ const h=document.querySelector('#chat .chathead'); if(!h) return; b=document.createElement('button'); b.id='tueBlockedBtn'; b.type='button'; h.appendChild(b); b.onclick=()=>{ const T3=S&&S.tue; if(T3&&T3.blocked) tueViewPhoto(T3); }; }
  if(b){ const t=T('tue_blockedBtn')+(T2.blocked&&!T2.blocked.seen?' · 1':''); if(b.textContent!==t) b.textContent=t; b.classList.toggle('new',!!(T2.blocked&&!T2.blocked.seen)); b.hidden=!want; } }

/* the «note on the glass» button on the video: only while the note can be seen (blinds open) */
function tueNoteBtn(T2){ let b=$('tueNoteBtn'); const want=!!T2.noteFound&&!S.blinds.closed;
  if(want&&!b){ b=document.createElement('button'); b.id='tueNoteBtn'; b.type='button'; b.className='pbtn'; $('video').appendChild(b); b.onclick=()=>{ const T3=S&&S.tue; if(T3&&T3.note){ T3.noteSeen=true; tueSave('noteSeen',true); tueViewNote(T3); } }; }
  if(b){ b.textContent=T('tue_noteBtn'); b.hidden=!want; } }

/* ---- telling Mia: «Сказать Мие» above the chat. Each item appears only once the mod has seen that thing himself.
   The mod's line goes into the chat as «модер: …» (the moderator reply line) and Mia reacts to exactly that - nothing else. */
const TUE_TELL={ man:{k:'saw'}, note:{k:'note'}, photo:{k:'photo'}, flash:{k:'flash'} };
function tueTellOpts(T2){ const o=[];
  if(T2.seenMan&&!T2.told.man&&!T2.kn.saw) o.push('man');   /* 24.11: not 'someone is outside' when she saw him herself */
  if(T2.noteFound&&!T2.told.note) o.push('note');
  if(T2.flashSeen&&!T2.told.flash&&!T2.told.photo) o.push('flash');
  if(!T2.told.photo&&(T2.blocked&&T2.blocked.seen||T2.photoDone==='hidden')) o.push('photo');   /* 24.11: a picture the mod has seen (Blocked / hidden) can be shown from the same panel */
  if(T2.talk&&!T2.exit&&!T2.calm) o.push('quiet');
  return o; }
function tueTellBar(T2){ const chat=$('chat'), foot=$('lcChatFoot'); if(!chat) return; let bar=$('tueAsk');
  const o=(T2.exit&&T2.exit.phase!=='say'&&T2.exit.phase!=='ask'||T2.calm||T2.finished)?[]:tueTellOpts(T2), key=o.join(',')+(T2.talk?'|t':'');   /* open until she actually gets up */
  if(!bar){ if(!o.length) return; bar=document.createElement('div'); bar.id='tueAsk'; if(foot) chat.insertBefore(bar,foot); else chat.appendChild(bar); }
  if(bar.dataset.k===key) return; bar.dataset.k=key; bar.hidden=!o.length; if(!o.length) return;
  const ask=T2.talk&&!T2.exit; bar.classList.toggle('ask',ask);   /* 24.11 (day): the evening waits for the mod - say so plainly */
  bar.innerHTML=`<span>${esc(T(ask?'tue_tellAsk':'tue_tellLbl'))}</span>`+o.map(k=>`<button type="button" class="pbtn${k==='quiet'?' plain':''}" data-a="${k}">${esc(T('tue_tell_'+k))}</button>`).join('');
  bar.querySelectorAll('button').forEach(b=>b.onclick=()=>{ const T3=S&&S.tue; if(!T3||!S.running) return; const a=b.dataset.a;
    if(a==='quiet'){ tueSave('told','none'); tueCalm(T3); } else if(a==='photo'){ T3.photoDone='shown'; tueSave('post','shown'); tueTell(T3,'photo'); } else tueTell(T3,a); }); }
/* the mod tells her one thing (the bar, or «Show Mia» on the note / a blocked photo) */
function tueTell(T2,what){ if(T2.told[what]) return; T2.told[what]=true; tueSave('told_'+what,true);
  if(what==='note') T2.noteShown=true;
  const m=pushMsg('normal',T('tue_modNick'),T('tue_say_'+what)); m.read=true; m.st='read'; m.isMod=true;
  later(()=>{ const el=document.querySelector(`#chatlist [data-id="${m.id}"]`); if(el) el.classList.add('modmsg'); },0);
  tueKnow(T2,TUE_TELL[what].k); tueKnow(T2,'warned');
  /* before the photo visit is over: a short reaction now, the peak later; after it: the peak's first line is her reaction */
  tueHold(T2,5); if(T2.talk&&!T2.exit) later(()=>{ if(S) tueAfterTold(T2,what); },1200); else { later(()=>{ if(S) mod2Say('tueHeard_'+what,T('tue_heard_'+what)); },1200); tueAfterTold(T2,what); } }
/* after she learned something: the peak only once the photo visit is over (nothing else happens on top of a running visit) */
function tueAfterTold(T2,why){ if(T2.talk) tueExitStart(T2,why==='man'?'told':why); else T2.pendingWhy=T2.pendingWhy||why; }

/* ---- the peak: she gets away from the camera with the mod's help */
function tueExitStart(T2,why){ if(T2.exit||T2.calm) return; T2.exit={phase:'say', why, at:S.t}; tueSave('exitWhy',why); hintClear();
  const L=why==='photo'?(T2.photoKind==='blinds'?'tue_exitPhotoShut':'tue_exitPhoto'):why==='note'?'tue_exitNote':why==='flash'?'tue_exitFlash':why==='told'?'tue_exitTold':'tue_exitSaw';
  mod2Say('tueExit0',T(L)); tueAt(T2,3.6,()=>mod2Say('tueExit1',T('tue_exitStay')));
  tueAt(T2,7.2,()=>{ T2.exit.phase='ask'; T2.exit.askAt=S.t; mod2Say('tueExitAsk',T(S.blinds.closed?'tue_exitAskShut':'tue_exitAsk'));
    if(!S.blinds.closed){ tueMan(T2,'watch',{p:.08,x:235}); T2.man.phase='wait'; }
    hintAt(T('tue_howExit'),()=>$('actBlinds')||$('lamp-window'),{ttl:9,now:true}); }); }
function tueExitTick(T2,dt){ const E=T2.exit; if(!E) return; const M=T2.man;
  if(E.phase==='ask'){ if(M&&M.kind==='watch'&&M.phase==='wait'){ M.p=Math.min(.34,M.p+.06*dt); tueManSync(M); }
    const how=S.blinds.closed?'blinds':tueLit()?'light':S.t-E.askAt>18?'alone':null;
    if(how) tueExitGo(T2,how); return; }
  if(E.phase==='go'&&M&&M.kind==='watch'&&M.phase!=='leave'&&M.phase!=='done'){
    if(S.blinds.closed){ if(!M.knocked){ M.knocked=true; M.knockAt=S.t; } if(S.t-M.knockAt>.8&&!M.tapped){ M.tapped=true; tueTap(3,.45); S.shake=.2; } if(S.t-M.knockAt>2.6){ SFX.steps&&SFX.steps(); floaty(T('tue_stepsAway')); tueLeave(T2,M,'blinds'); } tueManSync(M); return; }
    const k=Math.min(1,(S.t-E.goAt)/5); M.x=235-105*k;   /* he walks along the window, looking where she went */
    if(tueLit()){ if(!M.hit){ M.hit=true; tueFlinch(T2,M); } M.p+=(.3-M.p)*Math.min(1,dt*1.5); }   /* held at mid distance: you see him walk along the glass */
    else { M.hit=false; M.p=Math.min(.9,M.p+.16*dt); if(M.p>.75&&!E.seen&&S.mia.awayT>0&&S.t<E.outAt){ E.seen=true; addPanic(18); S.mia.forceFace='scared'; S.mia.forceFaceUntil=S.t+3; } }
    tueManSync(M); if(k>=1&&S.t>E.outAt) tueLeave(T2,M,'searched'); } }
function tueExitGo(T2,how){ const E=T2.exit; E.phase='go'; E.how=how; E.goAt=S.t; E.outAt=S.t+3.2; tueSave('exit',how); hintClear();
  mod2Say('tueExitGo',T(how==='alone'?'tue_exitAlone':how==='blinds'?'tue_exitGoShut':'tue_exitGoLight'));
  tueAt(T2,1.2,()=>{ monAway(999,T('tue_awayBadge')); });   /* she gets up only now - after the mod's preparation */
  if(how==='blinds'&&T2.man&&T2.man.kind==='watch') { T2.man.knockAt=S.t; T2.man.knocked=true; }
  tueAt(T2,8.5,()=>{ T2.exit.phase='done'; });
  tueAt(T2,9.5,()=>mod2Say('tueExitOut',T(how==='alone'?'tue_outAlone':'tue_outOk')));
  tueAt(T2,14,()=>tueSigCheck(T2,'out')); }
function tueCalm(T2){ if(T2.calm||T2.exit) return; T2.calm=true; tueSave('exit','calm');
  mod2Say('tueCalm',T('tue_calmEnd')); tueAt(T2,5,()=>tueSigCheck(T2,'calm')); }
/* 24.11: «when I am away from the desk I don't see your messages» - one short flash of the closet lamp = go, no light = wait.
   'out': she already left the camera and talks from the door; 'calm': a plain link check, she knows nothing about him. */
function tueSigCheck(T2,mode){ if(T2.sigCheck) return; T2.sigCheck=mode;
  const L1=()=>mod2Say('tueSig1',T('tue_sig1')), L2=()=>{ mod2Say('tueSig2',T('tue_sig2')); SIG.wait(()=>tueSigSeen(T2)); T2.sigAt=S.t; };
  if(mode==='calm'){ mod2Say('tueSig0',T('tue_sig0')); tueAt(T2,3.5,()=>{ monAway(999,T('tue_sigBadge')); }); tueAt(T2,5,L1); tueAt(T2,9.5,L2); }
  else { L1(); tueAt(T2,4.5,L2); } }
function tueSigSeen(T2){ if(T2.sigOk) return; T2.sigOk=true; tueSave('signal',true); mod2Say('tueSigOk',T('tue_sigOk'));
  if(T2.sigCheck==='calm'){ tueAt(T2,3.5,()=>{ S.mia.awayT=0; S.mia.awayScripted=false; }); tueAt(T2,5,()=>mod2Say('tueBye',T('tue_calmBye'))); tueAt(T2,11,()=>tueFinish(T2)); }
  else tueAt(T2,5,()=>tueFinish(T2)); }
function tueFinish(T2){ if(T2.finished) return; T2.finished=true; tueSave('saw',!!T2.exit);   /* Wednesday: did she know someone was out there */ S.endStory=tueEndStory(T2); S.noDeath=false; endGame('win'); }

/* endGame() from panic during Tuesday: a bad scare, never a death - the night goes on */
function tueSpared(reason){ if(S) S.panic=Math.min(S.panic,90); }
function tueEndStory(T2){ const P=PROG.tue||{}, L=[], tl=[];
  if(P.torch&&T2.seenMan) L.push(T('tue_sumTorch')); else if(T2.seenMan) L.push(T('tue_sumMan'));
  if(T2.noteFound) L.push(T(T2.noteSeen?'tue_sumNoteRead':'tue_sumNoteFound'));
  if(T2.photoMsg) L.push(T('tue_sumPhoto')); else if(T2.blocked) L.push(T(T2.blocked.seen?'tue_sumBlockedSeen':'tue_sumBlockedUnseen'));
  if(T2.photoKept) L.push(T('tue_sumKept'));
  if(T2.recog) L.push(T('tue_sumRecog'));
  for(const k of ['man','note','flash','photo']) if(T2.told[k]) tl.push(T('tue_sumTold_'+k));
  if(P.post==='shown'&&!T2.told.photo) tl.push(T('tue_sumTold_photo'));
  if(T2.torchShown) tl.push(T('tue_sumTold_torchMsg')); if(T2.flashShown) tl.push(T('tue_sumTold_flashMsg'));
  L.push(tl.length?T('tue_sumToldHead')+' '+tl.join(', ')+'.':T('tue_sumToldNone'));
  if(P.exit&&P.exit!=='calm') L.push(T(P.exit==='blinds'?'tue_sumBlinds':P.exit==='light'?'tue_sumLight':'tue_sumAlone'));
  return L.join(' '); }

function tueTick(dt){
  const T2=S.tue||(S.tue={});
  if(!T2.boot){ T2.boot=true; SIG.close(); S.miaMove=false; T2.q=[]; T2.kn={}; T2.told={}; T2.note={}; for(const id of ['tueAsk','tueBlockedBtn']){ const e=$(id); if(e){ e.hidden=true; e.dataset.k=''; } } T2.fx={phone:0,torch:0,flash:0,sheet:null}; PROG.tue={}; if(typeof DV2!=='undefined'){ DV2.manual=null; DV2.figA=null; DV2.figS=1; }
    S.privOnly=false; S.noDeath=true; S.winScript=false; monPeonies(true); const v=$('tueView'); if(v) v.hidden=true; }   /* a replayed Tuesday starts clean (the DM reads PROG.tue) */
  { const v=$('tueView'); if(v&&!v.hidden&&!paused) v.hidden=true; }   /* the viewer was left open by Esc - the night runs again, close it */
  tueQueue(T2); if(!S.running) return;
  T2.fx.flash=Math.max(0,T2.fx.flash-dt);
  if(!T2.open && S.t>6){ T2.open=true; tueOpen(); }
  if(!T2.music && S.t>13) T2.music=askChat({ask:'tue_musicAsk', self:'tue_musicSelf', how:'mon_how1', opts:TUE_MUSIC, wait:16});
  askChatTick(T2.music); if(T2.music&&T2.music.done&&T2.musicAt==null) T2.musicAt=S.t;
  /* 1 → 2 → 3, each starts a few seconds after the last one is gone (never two at once) */
  if(!T2.s1 && T2.musicAt!=null && S.t-T2.musicAt>6){ T2.s1=tueMan(T2,'torch',{p:.06,x:235,answers:0});
    T2.s1.onDone=()=>{ tueAt(T2,3,()=>tueStrLine(T2)); tueAt(T2,13,()=>tueVisit(T2,()=>{ T2.s2=tueMan(T2,'note',{p:.2,x:130});
      T2.s2.onDone=()=>tueAt(T2,11,()=>tueVisit(T2,()=>{ T2.s3=tueMan(T2,'photo',{p:.24,x:235}); T2.s3.onDone=()=>{}; })); })); }; }
  const M=T2.man;
  if(M){ if(M.phase==='leave') tueLeaveTick(T2,M,dt);
    else if(M.kind==='torch') tueTorchTick(T2,M,dt); else if(M.kind==='note') tueNoteTick(T2,M,dt); else if(M.kind==='photo') tuePhotoTick(T2,M,dt);
    if(T2.man===M&&M.phase!=='leave'&&M.phase!=='done') tueManSync(M); }
  tueExitTick(T2,dt); tueNoteFind(T2,dt); sigTick(dt);
  if(T2.sigCheck&&!T2.sigOk&&T2.sigAt!=null&&!T2.sigLate&&S.t-T2.sigAt>30){ T2.sigLate=true; SIG.close(); mod2Say('tueSigNone',T('tue_sigNone')); tueAt(T2,5,()=>tueFinish(T2)); }   /* never stuck: she lets it go */
  tueNoteBtn(T2); tueBlockedBtn(T2); tueTellBar(T2);
  if(M&&M.kind==='torch'&&!S.blinds.closed&&M.phase!=='leave'&&S.t-M.at>1.5) T2.seenMan=true;   /* the mod has seen him himself */
  /* after the photo visit: she knows → the peak; she knows nothing → she just goes on streaming, and the mod decides:
     tell her (the bar / Show Mia) or «Промолчать». No timer: good defense and an early ban never end the night by themselves. */
  if(T2.photoAt!=null && !T2.talk && !(T2.man&&T2.man.kind==='photo') && S.t-T2.photoAt>2.5){ T2.talk=true; T2.talkAt=S.t;
    if(tueKnows(T2)) tueExitStart(T2,(T2.pendingWhy==='man'?'told':T2.pendingWhy)||(T2.kn.photo?'photo':T2.kn.note?'note':T2.kn.flash?'flash':T2.kn.saw||!T2.kn.warned?'saw':'told'));
    else mod2Say('tueTalk',T('tue_talk')); }
}

/* the yard frame: what the recording shows depends on how close he came during this visit */
function tueClip(c){ const C=tueCur(), T2=S&&S.tue; if(!C||C.phase==='done'||C.phase==='leave'||S.night.key!=='tue'||S.st.stage!=='window') return;
  c.label=T('zl_window'); const near=Math.max(S.st.p,C.peak||0);
  if(near<.38){ c.kind='yardFar'; if(!T2.clip) T2.clipFar=true; later(()=>{ if(S&&S.running) floaty(T('tue_clipFarF')); },300); return; }
  c.img=(window.DEMO_ART||'v2/demo/')+'clip_tue.jpg'; c.kind='yard'; T2.clip=true; T2.clipFar=false; tueSave('clip',true);
  later(()=>{ if(S&&S.running) floaty(T('tue_clipSaved')); },300); }

const TUE_PHONE=[.585,.46,.67,.57];   /* the phone in his hands, in fractions of the picture */
function tueClipClick(img,ev){ const r=img.getBoundingClientRect(), x=(ev.clientX-r.left)/r.width, y=(ev.clientY-r.top)/r.height;
  const zoomed=img.classList.contains('zoom');
  if(!zoomed){ img.style.transformOrigin=`${(x*100).toFixed(1)}% ${(y*100).toFixed(1)}%`; img.classList.add('zoom'); }
  else { const ox=parseFloat(img.style.transformOrigin)/100, oy=parseFloat(img.style.transformOrigin.split(' ')[1])/100;
    const rx=ox+(x-ox)/2.6, ry=oy+(y-oy)/2.6;   /* the click inside the zoomed picture, back in picture fractions */
    const [a,b,c,d]=TUE_PHONE; if(rx>=a&&rx<=c&&ry>=b&&ry<=d){ S.tue.found=true; tueSave('found',true); const p=img.closest('.cv-big').querySelector('.cv-find'); if(p){ p.textContent=T('tue_clipFound'); p.classList.add('ok'); } SFX.click&&SFX.click(); }
    else img.classList.remove('zoom'); } }

function tueOpen(){ const P=PROG.mon||{}, c=P.dm; mod2Say('tueOpen',T(c==='truth'?(P.sent?'tue_openClip':'tue_openTruth'):c==='lie'?'tue_openLie':'tue_openQuiet')); }

/* ---------------- the DM after Tuesday: one agreement for the next nights */
const DM_TUE={ru:{
  hi:'модер… спасибо, что был сегодня', photo:'я всё смотрю на это фото. он стоял у меня под окном и снимал',
  knew:'он был там весь вечер, да? я больше не сяду спиной к окну', calm:'спокойный вечер был. ну, мне так показалось',
  sig:'и про свет запомнила: короткая вспышка у шкафа — иду. нет света — жду', bye:'спокойной ночи, модер' },
en:{
  hi:'mod… thank you for being here tonight', photo:'i keep looking at that photo. he stood under my window and took it',
  knew:'he was out there all evening, wasn\'t he? i\'m not sitting with my back to the window again', calm:'it was a quiet evening. or it seemed like one',
  sig:'and i remember the light: one short flash by the closet — i go. no light — i wait', bye:'good night, mod' }};
function dmTuesday(done){ const L=DM_TUE[LANG]||DM_TUE.en, P=PROG.tue||{};
  const line=P.post==='shown'?L.photo:P.exit&&P.exit!=='calm'?L.knew:L.calm;   /* 24.11: only what Mia herself knows */
  dmShow([{mia:L.hi},{mia:line},...(P.signal?[{mia:L.sig}]:[]),{mia:L.bye}],done); }   /* 24.11: the agreement pick is gone - the light signal replaced it */

/* the last message and the countdown card, then the demo end (or the next night in the full game) */
function tueFinale(done){   /* 23.11: «I trust you» - a pause - a new private message from Stranger_99 in its own dialog - dark - (demo) the end card */
  const w=$('dmWin'); if(!w){ done&&done(); return; }
  setTimeout(()=>{ let n=w.querySelector('.dm-note'); if(!n){ n=document.createElement('div'); n.className='dm-note'; w.querySelector('.dm-box').appendChild(n); }
    n.innerHTML=`<span class="dm-note-av"></span><span class="dm-note-t"><b>Stranger_99</b><small>${esc(T('tue_dmNew'))}</small></span><button type="button" class="pbtn">${esc(T('tue_dmOpen'))}</button>`;
    n.hidden=false; SFX.softKnock&&SFX.softKnock();
    n.querySelector('button').onclick=()=>{ n.hidden=true;
      dmShow([{mia:T('tue_whisper')}],()=>{ setTimeout(()=>tueFadeOut(done),3200); },{who:'Stranger_99',sub:T('tue_dmSub'),cls:'stranger',keep:true}); }; },1600); }
function tueFadeOut(done,ending=false){ const w=$('dmWin'), st=$('stage'); let el=$('monCold'); if(!el){ el=document.createElement('div'); el.id='monCold'; st.appendChild(el); }
  el.hidden=false; el.classList.add('fin'); el.innerHTML=ending?`<p>${esc(T('storyEndTitle'))}</p>`:''; el.classList.remove('go'); void el.offsetWidth; el.classList.add('go');
  setTimeout(()=>{ if(w) w.hidden=true; },600);
  setTimeout(()=>{ el.hidden=true; el.classList.remove('fin'); done&&done(); },ending?3600:1600); }
{
  Object.assign(STR.en,{
    rulesShort:`<li><b>Moderate the chat.</b> Ban trolls and spam bots. Leave regular viewers alone: a wrong ban costs Mia's <b>trust</b>.</li>
<li>When Mia asks, pick a message and press <b>Show Mia</b> — she reads it and answers.</li>
<li><b>Watch the room.</b> The window, the closet and the door each have a lamp. <b>BRIGHT</b> pushes back whatever is there, but the lamp heats up — switch back to <b>NORMAL</b> once it's clear.</li>
<li><b>Blinds</b> close the window for a while.</li>
<li><b>Record</b> what the camera sees. Clips are proof.</li>
<li>Mia's mood is under the video. <b>Trust</b> and <b>toxicity</b> are under the chat.</li>`,
    rl_modList:`<li>Judge by what a person <b>writes</b>: ban spam and harassment of Mia, leave regular viewers alone.</li><li><b>Ban</b> (X) removes the author. A wrong ban costs trust and scares Mia.</li><li>Trolls and spam you leave in the chat raise <b>toxicity</b>.</li>`,
    keys:'1 window · 2 closet · 3 door — BRIGHT/NORMAL · B blinds · R record · Q show Mia · X ban · Esc pause'
  });
  Object.assign(STR.ru,{
    rulesShort:`<li><b>Модерируй чат.</b> Бань троллей и спам-ботов. Обычных зрителей не трогай: ошибочный бан стоит <b>доверия</b> Мии.</li>
<li>Когда Мия просит, выбери сообщение и нажми <b>Показать Мие</b> — она прочитает и ответит.</li>
<li><b>Следи за комнатой.</b> У окна, шкафа и двери своя лампа. <b>Яркий</b> свет отгоняет того, кто там, но лампа греется — когда всё чисто, верни <b>Обычный</b>.</li>
<li><b>Жалюзи</b> закрывают окно на время.</li>
<li><b>Записывай</b> то, что видит камера. Клипы — это доказательства.</li>
<li>Настроение Мии — под видео. <b>Доверие</b> и <b>токсичность</b> — под чатом.</li>`,
    rl_modList:`<li>Решай по тому, что человек <b>пишет</b>: спам и травлю Мии — бан, обычных зрителей — не трогай.</li><li><b>Бан</b> (X) убирает автора. Ошибочный бан стоит доверия и пугает Мию.</li><li>Тролли и спам, оставленные в чате, поднимают <b>токсичность</b>.</li>`,
    keys:'1 окно · 2 шкаф · 3 дверь — Яркий/Обычный · B жалюзи · R запись · Q показать Мие · X бан · Esc пауза'
  });
}
