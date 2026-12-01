"use strict";
/* THE MODERATOR — Chapter 1, version 6 (25.11), after the author's playthrough of v5. Loaded after ch1v5.js.
   - Night 1: a CAMERA (instant snapshot, 2.5 s reload) instead of a 2.4 s recording. He flashes for ~1 s in different places
     (her door, the closet, behind her, later the window), the feed drops out while chat shouts where he is, a cat on the sill
     fools you. Shots from INSIDE the flat go to the evidence folder (Mia must not learn he is inside - only we see it);
     a shot of him at the WINDOW opens on half the screen with «Показать Мие» - she believes someone watches from outside.
     Mia turns round when chat yells «behind you» (new art) - he is already gone.
   - Teaching = freeze cards (everything stops, the thing to press is lit, two lines of text). No floating tips in Chapter 1.
   - Sound: Mia's gasps/breath, a tension drone while he is in sight (the music ducks under it), rain on night 2, darker
     music filter night by night, a phone call from an unknown number on night 2.
   - He walks out of the window frame instead of vanishing. Tea only when she is calm; while she is away he shows up in
     the closet and behind her empty chair. Mia's lines never say he is inside before the finale.
   - Night 3: red eyes taught by a card; a screamer frame; the climax: he smashes her window, then the front door, steps,
     and she SEES him in her doorway → the call. Ending: the shop's answer (the order came from the moderator's account),
     a short outro: her front door, steps, the empty room on camera - and he sits down in her chair. 1 viewer. Signal lost. */

Object.assign(STR.ru,{
  rec:'Снимок',
  v6_t_ban:'Тролли', v6_s_ban:'Чат сегодня злой. Жми «Бан» на оскорблениях — иначе растёт токсичность, и Мия заводится.',
  v6_t_photo:'Ты его видишь. Мия — нет', v6_s_photo:'Он появляется на секунду. Жми «Снимок» (R), пока он в кадре. Перезарядка 2.5 с — не трать кадры на пустоту.',
  v6_t_ev:'Улика', v6_s_ev:'Кадр из квартиры сохранился в папке «Улики». Оставь его на всякий случай. Мие можно показать кадр с улицы — у окна.',
  v6_t_proof:'Он у окна', v6_s_proof:'Это кадр, которому она поверит. Открой его и покажи Мие.',
  v6_t_light:'У всех ламп один принцип', v6_s_light:'Включи «Яркий» и дождись, пока он отступит. Верни «Обычный», чтобы лампа остыла.',
  v6_t_redBlinds:'Красные глаза', v6_s_redBlinds:'Красные глаза в окне — закрой жалюзи (B).',
  v6_t_call:'Личный звонок', v6_s_call:'Свет у двери держит его. «Колонка» (Z) уводит его на кухню — с каждым разом короче. Когда проём пуст: «К двери», потом «Выходи».',
  v6_ok:'Понятно', v6_t_leak:'Утечка',
  v6_chatWhere:{window:['ОН В ОКНЕ','окно!! окно','кто-то в окне стоит'],door:['в двери кто-то!!','ДВЕРЬ СЗАДИ','у двери стоит'],closet:['шкаф приоткрыт…','В ШКАФУ','шкаф!! там кто-то'],behind:['ЗА НЕЙ','СЗАДИ','мия обернись!!']},
  v6_chatAfter:['вы видели??','это что было','монтаж?','я видел силуэт','скрины кто-нибудь сделал?'],
  v6_turnChat:['СЗАДИ','МИЯ СЗАДИ','обернись!!!','за тобой!!'],
  v6_turnLine:'…там никого. чат, это не смешно',
  v6_catChat:['это кот лол','модер кота сфоткал 😂','кот-сталкер','ахах котик'],
  v6_catMia:'чат, это просто кот у соседей на окне. успокойтесь',
  v6_miss:'Мимо — в кадре пусто', v6_missCat:'Это кот',
  v6_evF:'Улика {n}: он в квартире', v6_evMsg:'📁 Улика {n} · {z} · Мия не видела',
  v6_proofMsg:'📷 Снимок: кто-то у окна', v6_open:'Открыть', v6_show:'Показать Мие', v6_close:'Закрыть', v6_proofCap:'{t} · окно · он смотрит в комнату',
  v6_noimg:'(кадр сохранён)',
  v6_p1:'это… это под моим окном? он смотрит прямо в комнату', v6_p2:'я ничего не слышала. совсем ничего', v6_p3:'чат, я заканчиваю. модер, напиши мне. пожалуйста',
  v6_n1Wrap:'чат, я сегодня, наверное, пораньше закончу. что-то совсем устала',
  v6_n1Bye:'спасибо, что посидели со мной. увидимся завтра',
  v6_zone:{window:'окно',door:'дверь её комнаты',closet:'шкаф',behind:'за её спиной'},
  v6_s:{door:'что-то скрипнуло… чат, вы слышали?',hot:'лампа трещит… она сейчас сгорит?',dead:'свет погас! модер!!',red:'почему окно красное… это глаза?',gone:'тихо стало. это хорошо?',knock:'стук. это в окно стучат',back:'опять этот звук'},
  v6_teaBack:'я вернулась. чай остыл, пока шла… что-то пропустила?',
  v6_ph1:'кто звонит в такое время…', v6_ph2:'алло? …алло?', v6_ph3:'там кто-то дышит. я сбросила',
  v6_smash1:'…это он. у окна. модер, он у окна', v6_smash2:'НЕТ!!',
  v6_saw:'…входная дверь. кто-то зашёл в квартиру',
  v4_shop:'Ответ магазина «Пион»\n«Заказ оплачен с аккаунта модератора канала NyanBun. Комментарий: доставить во время эфира.»',
  v4_shopQ:'модер… это ты прислал мне пионы?',
  v6_out1:'6 августа · 23:41', v6_out2:'Мия выбралась из квартиры.', v6_out3:'Камера в её комнате всё ещё работает.',
  v5_proof:'Снимок: он в кадре'
});
Object.assign(STR.en,{
  rec:'Snapshot',
  v6_t_ban:'Trolls', v6_s_ban:'Chat is vicious tonight. Hit "Ban" on insults — otherwise toxicity grows and Mia gets upset.',
  v6_t_photo:'You see him. Mia does not', v6_s_photo:'He shows up for a second. Hit "Snapshot" (R) while he is on screen. 2.5 s to reload — don\'t waste shots on nothing.',
  v6_t_ev:'Evidence', v6_s_ev:'The shot from inside the flat went into the Evidence folder. Keep it just in case. You can show Mia a shot of him outside the window.',
  v6_t_proof:'He is at the window', v6_s_proof:'This is the shot she will believe. Open it and show it to Mia.',
  v6_t_light:'All lamps work the same way', v6_s_light:'Turn on BRIGHT until he backs away. Switch back to NORMAL to let the lamp cool.',
  v6_t_redBlinds:'Red eyes', v6_s_redBlinds:'Red eyes at the window — close the blinds (B).',
  v6_t_call:'Private call', v6_s_call:'The door light holds him. The Speaker (Z) lures him to the kitchen — shorter every time. When the doorway is empty: "To the door", then "Go out".',
  v6_ok:'Got it', v6_t_leak:'A leak',
  v6_chatWhere:{window:['HE\'S AT THE WINDOW','window!! window','someone at the window'],door:['someone in the door!!','DOOR BEHIND','standing at the door'],closet:['closet is open…','IN THE CLOSET','closet!! someone there'],behind:['BEHIND HER','BEHIND','mia turn around!!']},
  v6_chatAfter:['did you see that??','what was that','edited?','i saw a shape','anyone got a screenshot?'],
  v6_turnChat:['BEHIND','MIA BEHIND YOU','turn around!!!','behind you!!'],
  v6_turnLine:'…there\'s nobody. chat, not funny',
  v6_catChat:['it\'s a cat lol','mod snapped a cat 😂','cat stalker','aww kitty'],
  v6_catMia:'chat, it\'s just the neighbours\' cat on the sill. calm down',
  v6_miss:'Missed — nothing in the shot', v6_missCat:'It\'s a cat',
  v6_evF:'Evidence {n}: he is in the flat', v6_evMsg:'📁 Evidence {n} · {z} · Mia did not see',
  v6_proofMsg:'📷 Snapshot: someone at the window', v6_open:'Open', v6_show:'Show Mia', v6_close:'Close', v6_proofCap:'{t} · window · he is looking into the room',
  v6_noimg:'(shot saved)',
  v6_p1:'what… that\'s under my window? he\'s looking right into the room', v6_p2:'i didn\'t hear anything. nothing at all', v6_p3:'chat, i\'m ending this. mod, text me. please',
  v6_n1Wrap:'chat, i think i’ll call it a little early tonight. i’m wiped',
  v6_n1Bye:'thanks for hanging out with me. see you tomorrow',
  v6_zone:{window:'window',door:'her room door',closet:'closet',behind:'behind her'},
  v6_s:{door:'something creaked… chat, did you hear that?',hot:'the lamp is crackling… will it burn out?',dead:'the light went out! mod!!',red:'why is the window red… are those eyes?',gone:'it got quiet. is that good?',knock:'knocking. someone\'s knocking on the window',back:'that sound again'},
  v6_teaBack:'i\'m back. the tea got cold on the way… did i miss anything?',
  v6_ph1:'who calls at this hour…', v6_ph2:'hello? …hello?', v6_ph3:'someone is breathing there. i hung up',
  v6_smash1:'…it\'s him. at the window. mod, he\'s at the window', v6_smash2:'NO!!',
  v6_saw:'…the front door. someone came into the flat',
  v4_shop:'Reply from the "Peony" shop\n"The order was paid from the account of the NyanBun channel moderator. Note: deliver during the stream."',
  v4_shopQ:'mod… did you send me the peonies?',
  v6_out1:'August 6 · 23:41', v6_out2:'Mia got out of the flat.', v6_out3:'The camera in her room is still on.',
  v5_proof:'Snapshot: he is on it'
});
const V6={ img:{}, loop:{}, taught:null };
for(const [k,f] of [['chair','v2/ch1/stalker_chair2.png'],['glass','v2/ch1/window_broken.png'],['cat','v2/ch1/cat.png'],['closet','v2/ch1/closet_inside_him.png'],['scare','v2/ch1/scare_behind.jpg']]){ const i=new Image(); i.onload=()=>V6.img[k]=i; i.src=f; }
function v6Ch1(){ return !!(S&&S.night&&S.night.mod2); }
function v6Sp(n,v,pan){ try{ return sp(n,v==null?1:v,pan||0); }catch(e){ return 0; } }

/* ---------- freeze cards ---------- */
function v6Taught(){ return V6.taught||(V6.taught=(PROG.ch1&&PROG.ch1.v6t)||{}); }
function v6Teach(id,target){ if(!S||!S.running||paused||v6Taught()[id]||$('v6Teach')) return false; v6Taught()[id]=1; if(PROG.ch1){ PROG.ch1.v6t=V6.taught; try{ saveProg(); }catch(e){} }
  const el=typeof target==='function'?target():target; setPause(true); $('ovPause').hidden=true;
  const sh=document.createElement('div'); sh.id='v6Teach'; sh.innerHTML=`<div class="v6spot"></div><div class="v6card"><b>${esc(T('v6_t_'+id))}</b><p>${esc(T('v6_s_'+id))}</p><button type="button" class="pbtn">${esc(T('v6_ok'))}</button></div>`;
  $('screen').appendChild(sh); const spot=sh.querySelector('.v6spot'), card=sh.querySelector('.v6card'), sr=$('screen').getBoundingClientRect();
  if(el){ const r=el.getBoundingClientRect(), z=sr.width/($('screen').offsetWidth||sr.width)||1, pad=6;
    Object.assign(spot.style,{left:(r.left-sr.left)/z-pad+'px',top:(r.top-sr.top)/z-pad+'px',width:r.width/z+2*pad+'px',height:r.height/z+2*pad+'px'});
    const below=(r.top-sr.top)/z < ($('screen').offsetHeight*.55); card.style.left=Math.max(12,Math.min($('screen').offsetWidth-392,(r.left-sr.left)/z+r.width/z/2-190))+'px';
    card.style.top=below?((r.bottom-sr.top)/z+16)+'px':'auto'; if(!below) card.style.bottom=($('screen').offsetHeight-(r.top-sr.top)/z+16)+'px'; }
  else { spot.hidden=true; card.classList.add('mid'); }
  const close=()=>{ sh.remove(); removeEventListener('keydown',kd,true); if(S&&paused) setPause(false); };
  const kd=e=>{ if(e.code==='Enter'||e.code==='Space'||e.code==='Escape'){ e.preventDefault(); e.stopPropagation(); close(); } };
  sh.querySelector('button').onclick=close; addEventListener('keydown',kd,true); SFX.click&&SFX.click(); return true; }
/* no floating tips / hint bubbles in Chapter 1 - the cards above and the task line do the teaching */
addEventListener('load',()=>{ for(const n of ['hintAt','tip']){ const o=window[n]; if(typeof o!=='function') continue; window[n]=function(text,anchor){ if(v6Ch1()){ if(n==='hintAt'&&text===T('ch1_leakHow')){ STR.ru.v6_s_leak=STR.ru.ch1_leakHow; STR.en.v6_s_leak=STR.en.ch1_leakHow; later(()=>v6Teach('leak',anchor),300); } return; } return o.apply(this,arguments); }; } });

/* ---------- sound: loops (drone, rain), the music under them ---------- */
function v6Loop(n,want,dt){ if(!A.ctx||!SCR.buf[n]) return; let L=V6.loop[n];
  if(!L&&want>0){ const s=A.ctx.createBufferSource(); s.buffer=SCR.buf[n]; s.loop=true; const g=A.ctx.createGain(); g.gain.value=0; s.connect(g).connect(A.master); s.start(); L=V6.loop[n]={s,g,v:0}; }
  if(!L) return; L.v+=(want-L.v)*Math.min(1,dt*(want>L.v?1.4:.8)); L.g.gain.setTargetAtTime(L.v*(SFX_DATA[n].gain||1),A.ctx.currentTime,.05);
  if(L.v<.002&&want<=0){ try{ L.s.stop(); }catch(e){} V6.loop[n]=null; } }
function v6Audio(dt){ HEAT.boost=v6Ch1()?5:8;   /* ch1: ~20 s of BRIGHT before it burns (was 12.5) */ const live=S&&S.running&&v6Ch1(), st=S&&S.st, k=S&&S.night.key;
  let dr=0; if(live){ if(S.ch1Tense) dr=.75; else if(st.stage!=='hidden') dr=.3+.7*Math.min(1,st.p); else if(S.v6G&&S.v6G.vis) dr=.8; }
  v6Loop('drone',dr,dt);
  const rain=live&&(k==='tue'||(k==='wed'&&S.ch1Broken))?(S.ch1Broken?.9:.6):0; v6Loop('rain',rain,dt);
  if(A.ctx&&A.mus){ const duck=live?1-.5*Math.min(1,dr):1; A.mus.gain.setTargetAtTime(.7*volOf('mus')*duck,A.ctx.currentTime,.25); }
  /* 29.11 (playtest 2: «the same melody every night»): the night lowpass (tue 2600 / wed 1700 Hz) muffled every track into one
     dull hum - gone; musicTick alone muffles the music while he is close */ }

/* ---------- the window: walk out of frame, cat, rain, broken glass ---------- */
{ const o=stalkerRetreat; stalkerRetreat=function(to){ const st=S.st, was=st.stage, p0=st.p, wx0=st.wx; o.apply(this,arguments);
    /* 28.11 (playtest): he walks off from where he stood - after backing away from the light that is the far, small pose -
       not from a jump back to p .35 (that popped him up in front of the glass before he walked) */
    if(v6Ch1()&&was==='window'&&st.stage==='hidden'&&(p0||0)>.15){ st.stage='window'; st.p=p0; st.red=false; st.wx=wx0; S.v6Leaving=true; } }; }   /* pushed back by the light he has already faded into the yard (below) - nothing to walk off */
/* 28.11 (author): he is a person, not a ghost - no fading. The light pushes him BACK; once he has backed off to p .3 he turns
   and walks out of the window sideways from exactly that spot and size (stalkerRetreat → the wrapper above → stWalkOff). */
{ const o=stalkerTick; stalkerTick=function(dt){ const st=S&&S.st, p0=st&&st.p, z=st&&st.stage; const r=o.apply(this,arguments);
    if(S&&S.running&&v6Ch1()&&st&&z==='window'&&st.stage==='window'&&!st.walk&&!S.v6Leaving&&!st.red&&st.p<p0-1e-4&&st.p<.3&&lampMode('window')==='BOOST'){ st.leaving=false; stalkerRetreat('hidden'); } return r; }; }
{ const o=stalkerTick; stalkerTick=function(dt){ if(S&&S.v6Leaving){ if(stWalkOff(S.st,dt,70)) S.v6Leaving=false; return; } return o.apply(this,arguments); }; }
addEventListener('load',()=>{
  if(typeof window.DV2_BACK==='function'){ const o=window.DV2_BACK; window.DV2_BACK=function(c){ o(c); if(!S||!v6Ch1()||typeof WV2==='undefined'||!WV2.geo) return;
    const [x0,y0,x1,y1]=WV2.geo.crop, X=wvX(x0), Y=wvY(y0), W=wvX(x1)-X, H=wvY(y1)-Y; c.save(); wv2CropRect(c);
    if(S.night.key==='tue'||S.ch1Broken){ c.strokeStyle='rgba(170,190,235,.22)'; c.lineWidth=.35; c.beginPath(); for(let i=0;i<26;i++){ const rx=X+((i*37.7+S.t*9)%W), ry=Y+((i*53.3+S.t*160)%H); c.moveTo(rx,ry); c.lineTo(rx-.8,ry+5); } c.stroke(); }
    if(S.ch1Broken) v6GlassFx(c);
    c.restore(); }; }
  if(typeof window.DV2_FRONT==='function'){ const o=window.DV2_FRONT; window.DV2_FRONT=function(c){ o(c); if(!S||!S.v6Cat||S.t>S.v6Cat.end||!V6.img.cat||typeof WV2==='undefined') return;
    const [x0,y0,x1,y1]=WV2.geo.crop, X=wvX(x0), Y=wvY(y0), W=wvX(x1)-X, H=wvY(y1)-Y, ch=H*.32, cw=ch*V6.img.cat.width/V6.img.cat.height; c.drawImage(V6.img.cat,X+W*.52,Y+H*.97-ch,cw,ch); }; }
  if(typeof MV2!=='undefined') MV2.alias.phoneclosed=['phone_listen'];   /* 28.11: the old phone frame is no longer loaded */
  if(typeof cl1Spr==='function'){ const o=cl1Spr; cl1Spr=function(n){ if(n==='stalker_closet'&&S&&S.v6Closet) return null; return o(n); }; }
  if(typeof DV2!=='undefined'){ const i=new Image(); i.onload=()=>{ DV2.sprites.peek=i; DV2.spriteEyes.peek={x:.56,y:.113,gap:(DV2.spriteEyes.silhouette||{gap:.0111}).gap}; DV2.spriteFade.peek=.16; }; i.src=DV2_BASE+'stalker_door_peek.png'; }
  /* the finale outro: he sits in her chair */
  if(typeof drawChair==='function'){ const o=drawChair; drawChair=function(c){ o(c); if(S&&S.v6Outro&&V6.img.chair&&typeof mv2Rect==='function'){ const [bx,by,bw,bh]=mv2Rect(); const al=Math.min(1,S.v6Outro), k=bw/1254; c.save(); c.globalAlpha=1; c.shadowColor='rgba(255,110,190,.7)'; c.shadowBlur=7; c.drawImage(V6.img.chair,bx,by,bw,bh); c.shadowBlur=0;
      /* his eyes: the same two pale slits as everywhere else in the game, on his face (sprite px 590/660, 205) */
      c.restore(); } }; }
  /* 26.11: his eyes go on top of the finished frame (after the darkness and the noise), like the door eyes - pale slits with a halo */
  /* 26.11 (author): the new figure has its own glowing eyes - none drawn on top. The room goes dark around him,
     a slow push-in, the light flickers; only his eyes stay bright (the sprite's eye strip is drawn again over the dark). */
  if(typeof render==='function'){ const o=render; render=function(){ o.apply(this,arguments); const stg=$('stage'); if(!S||!(S.v6Outro>0)||typeof mv2Rect!=='function'||!V6.img.chair){ if(stg&&stg.classList.contains('v6-him')) stg.classList.remove('v6-him'); return; } if(stg&&!stg.classList.contains('v6-him')) stg.classList.add('v6-him');
    const [bx,by,bw,bh]=mv2Rect(), al=Math.min(1,S.v6Outro), fl=Math.random()<.04?.25:0, cx=bx+bw*.5, cy=by+bh*.3;
    ctx.save(); const g=ctx.createRadialGradient(cx,cy,bw*.12,cx,cy,W*.75); g.addColorStop(0,`rgba(4,0,6,${(.25+fl)*al})`); g.addColorStop(.55,`rgba(4,0,6,${(.72+fl)*al})`); g.addColorStop(1,`rgba(0,0,0,${.93*al})`);
    ctx.fillStyle=g; ctx.fillRect(0,0,W,H); ctx.fillStyle=`rgba(90,0,30,${.10*al})`; ctx.fillRect(0,0,W,H);
    const iw=V6.img.chair.width, ih=V6.img.chair.height, sx=iw*.42, sy=ih*.215, sw=iw*.16, sh=ih*.055;
    ctx.globalAlpha=1; ctx.drawImage(V6.img.chair,sx,sy,sw,sh,bx+bw*.42,by+bh*.215,bw*.16,bh*.055); ctx.restore(); }; }
});
/* the closet picture with him between the hangers, only while he stands there */
function v6ClosetImg(on){ if(typeof CL1==='undefined') return; if(on&&V6.img.closet){ if(!V6.closetOrig) V6.closetOrig=CL1.img.closet_inside; CL1.img.closet_inside=V6.img.closet; } else if(V6.closetOrig) CL1.img.closet_inside=V6.closetOrig; S.v6Closet=!!on; }

/* ---------- Mia: turning round, her voice, a screamer frame, a phone call ---------- */
function v6Faces(){ if(typeof MV2==='undefined') return; for(const f of ['turn1','turn2','turn3','turnwin','turnd1','turnd2','phone','phonescared','scared_door','scared_win']) if(MV2.set[f]) IMG['mia_'+f]=MV2.set[f]; }
function v6Turn(after){ const seq=[['turn1',.12],['turn2',.14],['turn3',1.5],['turn2',.14],['turn1',.12]]; let t=0; v6Sp('v_surprise',1,0);
  seq.forEach(([f,d])=>{ later(()=>{ if(!S) return; v6Faces(); S.mia.forceFace=f; S.mia.forceFaceUntil=S.t+d+.05; S.mia.exHold=0; },t*1000); t+=d; });
  later(()=>{ if(S){ S.mia.forceFace=null; if(after) after(); } },t*1000+80); }
function v6Screamer(){ const v=$('video'); if(!v||!V6.img.scare) return; let el=$('v6Scare'); if(!el){ el=document.createElement('img'); el.id='v6Scare'; el.alt=''; v.appendChild(el); }
  el.src=V6.img.scare.src; el.classList.remove('on'); void el.offsetWidth; el.classList.add('on'); S.glitch=1.2; S.shake=.6; v6Sp('glitch_hit',1,0); }
function v6Phone(key){ const d1=v6Sp('phone_ring',1,.2)||4.5; mod2Say(key+'Ph1',T('v6_ph1'));   /* the night-2 call uses the same phone frames as the finale (S.v6Ph) */
  later(()=>{ if(S&&S.running) S.v6Ph=true; },(d1-.4)*1000);
  later(()=>{ if(!S||!S.running) return; mod2Say(key+'Ph2',T('v6_ph2')); S.v6Talk=S.t+1.6; v6Sp('phone_breath',1,.15); },(d1+.3)*1000);
  later(()=>{ if(!S||!S.running) return; v6Sp('v_breath',1,0); addPanic(10); mod2Say(key+'Ph3',T('v6_ph3')); S.v6Talk=S.t+2; },(d1+4.6)*1000);
  later(()=>{ if(S) S.v6Ph=false; },(d1+7.5)*1000); }
/* scares behind her: night 3 adds the full-frame flash */
{ const o=v5Behind; v5Behind=function(dur){ const r=o(dur); if(r&&S){ if(S.night.key==='mon') S.glitch=.35; v6Sp(S.mia.awayT>0?'creak':'v_gasp2',1,0); if(S.night.key==='wed'&&!S.v6Scared){ S.v6Scared=true; later(v6Screamer,250); } } return r; }; }

/* ---------- glimpses: he is there for a second ---------- */
function v6Glimpse(z,dur,o){ const st=S.st; o=o||{}; v6GlimpseEnd(true);
  const G=S.v6G={z, vis:false, at:S.t, dur:dur||1, cut:!!o.cut};
  if(o.cut){ $('monitor').classList.add('nosignal'); S.glitch=.8; v6Sp('glitch_hit',.6,0); const w=T('v6_chatWhere')[z];
    later(()=>{ if(S&&S.running) pushMsg('normal',genName(),w[0]); },500); later(()=>{ if(S&&S.running) pushMsg('normal',genName(),pick(w.slice(1))); },1300);
    later(()=>{ if(S&&S.v6G===G){ $('monitor').classList.remove('nosignal'); v6Reveal(G); } },2300); }
  else v6Reveal(G);
  return G; }
function v6Reveal(G){ const st=S.st, z=G.z; G.vis=true; G.end=S.t+G.dur;
  if(z==='behind'){ v5Behind(G.dur); }
  else { st.stage=z; st.red=false; st.walk=false; st.wx=null; st.leaving=false;
    if(z==='window'){ st.p=.5; } if(z==='door'){ st.p=.55; if(typeof dv2UseSprite==='function') dv2UseSprite(S.night.key==='mon'?'peek':'silhouette'); DV2.manual=null; DV2.figA=1; } if(z==='closet'){ st.p=.75; }
    v6Sp(z==='closet'?'creak':'thud',.5,z==='window'?-.6:.6); }
  if(!G.cut) later(()=>{ if(S&&S.running&&S.v6G===G) pushMsg('normal',genName(),pick(T('v6_chatWhere')[z])); },450);
  later(()=>{ if(S&&S.running) pushMsg('normal',genName(),pick(T('v6_chatAfter'))); },1800+rnd(0,600)); }
function v6GlimpseEnd(force){ const G=S.v6G; if(!G) return; const st=S.st; G.vis=false; S.v6G=null; $('monitor').classList.remove('nosignal');
  if(G.z==='window'&&st.stage==='window'&&!force){ st.wx=null; S.v6LeaveMon=true; }
  else if(st.stage===G.z&&G.z!=='behind'){ st.stage='hidden'; st.p=0; }
  if(G.z==='door'){ DV2.figA=null; if(typeof dv2UseSprite==='function') dv2UseSprite('silhouette'); } if(G.z==='closet') v6ClosetImg(false); }
function v6GlimpseTick(dt){ const G=S.v6G; if(G&&G.vis&&S.t>G.end) v6GlimpseEnd(); if(S.v6LeaveMon&&S.st.stage==='window'){ if(stWalkOff(S.st,dt,70)) S.v6LeaveMon=false; } else S.v6LeaveMon=false; }

/* ---------- the camera: an instant snapshot ---------- */
function v6Shot(hide){ let img=''; try{ if(hide){ const st=S.st, sv=[st.stage,st.p]; st.stage='hidden'; render(); st.stage=sv[0]; st.p=sv[1]; }
    const th=document.createElement('canvas'); th.width=480; th.height=240; th.getContext('2d').drawImage(feed,0,0,480,240); V6.lastCv=th; img=th.toDataURL('image/jpeg',.82); if(hide) render(); }catch(e){} return img; }
{ const o=rec; rec=function(){ if(!v6Ch1()) return o.apply(this,arguments); if(!S.running||S.rec.cd>0) return;
    CD.rec=4; S.rec.cd=4; S.rec.flash=.6; (SFX.shutter||SFX.rec)(); S.stats.recs++;
    const st=S.st, G=S.v6G, inSight=st.stage!=='hidden'&&st.p>.1&&!(st.stage==='window'&&S.blinds.closed)&&!S.v6Leaving&&!S.v6LeaveMon&&!(st.stage==='behind'&&st.p<.45);
    const z=G&&G.vis?G.z:(S.night.key!=='mon'&&inSight&&!(S.wed&&S.wed.priv))?st.stage:null, cat=!z&&S.v6Cat&&S.t<S.v6Cat.end;
    V6.lastCv=null; const img=v6Shot(false), clip={cv:V6.lastCv,img,val:0,label:z?T('v6_zone')[z]:cat?T('v6_missCat'):'',kind:z||'none',clock:clockStr(),night:S.night.key,ch1Man:!!z};
    S.clips.push(clip); ARCHIVE.push(clip); if(ARCHIVE.length>24) ARCHIVE.shift();
    if(z&&(G&&G.vis?G.ev:S.v6EvStage===z)) floaty(T('v6_dup'));   /* 26.11: the same appearance counts once */
    else if(z){ if(G&&G.vis) G.ev=true; else S.v6EvStage=z; v6Evidence(z); }
    else if(cat){ floaty(T('v6_missCat')); if(!S.hj) S.tox=Math.min(100,(S.tox||0)+6); later(()=>{ if(S&&S.running) pushMsg('normal',genName(),pick(T('v6_catChat'))); },500);
      if(!S.v6CatSaid){ S.v6CatSaid=true; later(()=>{ if(S&&S.running) mod2Say(S.night.key+'V6Cat',T('v6_catMia')); },1600); } }
    else { floaty(T('v6_miss')); if(!S.hj) S.tox=Math.min(100,(S.tox||0)+3); } }; }
function v6Evidence(z){ const P=PROG.ch1||(PROG.ch1={k:[]}); P.ev=(P.ev||0)+1; try{ saveProg(); }catch(e){}
  floaty(T('v6_evF',{n:P.ev,z:T('v6_evZ')[z]||T('v6_zone')[z]})); const m=pushMsg('sys','',T('v6_evMsg',{n:P.ev,z:T('v6_zone')[z]})); if(m){ m.read=true; m.noAct=true; }
  later(()=>{ if(S&&S.running) v6Teach('ev',$('lcClips')||$('actRec')); },700); }
function v6ProofMsg(clip){ const M=S.mon; M.proof={shown:false,clip}; monSave('clip',true); window.CH1CLIP=clip.img||'noimg';
  const m=pushMsg('sys','',T('v6_proofMsg')); if(!m) return; m.read=true; m.noAct=true; const el=list.querySelector(`[data-id="${m.id}"]`);
  if(el){ el.classList.add('modwhisper','v5proof'); const b=document.createElement('button'); b.type='button'; b.className='pbtn v5proofBtn'; b.textContent=T('v6_open');
    b.onclick=e=>{ e.stopPropagation(); v6ProofOpen(); }; el.appendChild(b); M.proof.btn=b; later(()=>{ if(S&&S.running) v6Teach('proof',b); },500); } }
function v6ProofOpen(){ const M=S&&S.mon; if(!M||!M.proof||M.proof.shown||!S.running||$('v6Proof')) return; const c=M.proof.clip;
  setPause(true); $('ovPause').hidden=true;
  const w=document.createElement('div'); w.id='v6Proof'; w.innerHTML=`<div class="v6pf"><div class="v6pimg">${c.img?`<img src="${c.img}" alt="">`:`<i>${esc(T('v6_noimg'))}</i>`}</div>
    <div class="v6pcap">${esc(T('v6_proofCap',{t:c.clock}))}</div><div class="v6pbtn"><button type="button" class="pbtn v6pshow">${esc(T('v6_show'))}</button><button type="button" class="pbtn v6pclose">${esc(T('v6_close'))}</button></div></div>`;
  if(!c.img&&c.cv){ const box=w.querySelector('.v6pimg'); box.innerHTML=''; box.appendChild(c.cv); c.cv.style.width='100%'; }   /* file://: the canvas cannot be read back, but it can be shown */
  $('screen').appendChild(w); const done=show=>{ w.remove(); if(S&&paused) setPause(false); if(show&&S){ M.proof.shown=true; monSave('sent',true); if(M.proof.btn) M.proof.btn.disabled=true; } };
  w.querySelector('.v6pshow').onclick=()=>done(true); w.querySelector('.v6pclose').onclick=()=>done(false); }

/* ================= NIGHT 1 ================= */
function monTick(dt){
  const M=S.mon||(S.mon={}), P=M.v6||(M.v6={phase:'boot', at:0, k:0});
  if(!M.cold){ M.cold=true; $('video').classList.remove('mon-dark'); monPeonies(true); v5Stage(true); const cs=PROG.mon&&PROG.mon.coldSeen; M.cp=v3Retry('mon');
    const tg=PROG.ch1&&PROG.ch1.v6t; PROG.mon={}; if(cs) PROG.mon.coldSeen=true; PROG.ch1={k:[],v6t:tg||{}}; V6.taught=null; window.CH1CLIP=null; if(!cs){ monSave('coldSeen',true); monCold(); }
    S.night=Object.assign({},S.night,{troll:2.2, chat:1.1, pmul:.6, noStalker:true}); S.stalkerOn=false; S.v6G=null; S.v6Cat=null; }
  v3Common(dt); if(!S.running) return; v5BehindTick(); v6GlimpseTick(dt); v6Faces();
  if(P.phase!=='boot'&&!P.banT){ const t=S.chat.find(m=>m.type==='troll'&&!m.banned); if(t){ P.banT=1; const el=list.querySelector(`[data-id="${t.id}"]`); later(()=>{ if(S&&S.running) v6Teach('ban',el); },600); } }
  if(P.phase==='boot'){ if(S.t>2.5){ mod2Say('monV5Peony',T('v5_peony')); v4Phase(P,'hello'); } return; }
  if(P.phase==='hello'){ if(S.t-P.at>4&&!P.said){ P.said=true; mod2Say('monV5Hi',T('v5_hi')); }
    /* 01.12: tease of night 2 - the smart home kit arrived, tomorrow the mod gets the lights */
    if(P.said&&!P.smart&&captionTimer<=0&&S.t-P.at>6.5){ P.smart=S.t; mod2Say('monV6Smart',T('v6_smartTease')); later(()=>{ if(S&&S.running) pushMsg('normal',genName(),T('v6_smartChat')); },1900); }
    if(S.t-P.at>12&&((P.smart&&S.t-P.smart>4.5&&captionTimer<=0)||S.t-P.at>18)){   /* 01.12 (QA, Codex): at low FPS the tease caption was cut by the peony reaction */ v4Phase(P,'watch','N1'); P.next=S.t+2; P.catAt=S.t+rnd(25,35); } return; }
  if(P.phase==='watch'){
    const ev=(PROG.ch1&&PROG.ch1.ev)||0;
    if(ev>=V6_N1GOAL){
      P.goalAt ??= S.t;
      if(!S.v6G&&!S.v6LeaveMon&&S.t-P.goalAt>=2.6&&captionTimer<=0&&!(S.v6TurnAt>S.t)) v4Phase(P,'bye');   /* 01.12 (QA): the goodbye waits for her turn + «там никого» */
      return;
    }
    if(!S.v6G&&!S.v6LeaveMon&&S.t>P.next){
      const plan=['closet','door','window','behind','cut:door','window','closet','cut:closet','behind','window','door','cut:window','closet','behind','window','door','cut:window'];
      if(P.k>=plan.length) P.k=1;
      let s=plan[P.k++]; if(ev>=4&&!P.fBehind){ P.fBehind=1; s='behind'; }   /* 29.11: after the 4th shot - him right behind her, she turns */
      const esc=1-.08*Math.min(ev,4), cut=s.startsWith('cut:'), z=cut?s.slice(4):s, dur=P.k===1?3:(z==='behind'?1.6:z==='window'?1.8:1.6)*esc;   /* 28.11: 1.1-1.3 → 1.6-1.8 s; 29.11: each counted shot makes him quicker (to ~1.2 s) */
      const G=v6Glimpse(z,dur,{cut}); P.next=S.t+(cut?2.3:0)+dur+rnd(6,9);   /* the gaps stay 6-9 s: a perfect run is ~75 s, a real one longer */
      if(P.k===1) later(()=>{ if(S&&S.v6G===G&&G.vis) v6Teach('photo',v6FeedBox(V6_BOX.closet)); },600);
      if(z==='behind'&&!cut) S.v6TurnAt=S.t+5, later(()=>{ if(!S||!S.running) return; for(let i=0;i<3;i++) later(()=>{ if(S&&S.running) pushMsg('normal',genName(),pick(T('v6_turnChat'))); },i*350);
        later(()=>{ if(S&&S.running&&!S.v6G) v6Turn(()=>{ if(S&&S.running) mod2Say('monV6Turn',T('v6_turnLine')); }); },1500); },700); }
    if(!S.v6Cat&&!S.v6G&&S.t>P.catAt){ S.v6Cat={end:S.t+3}; P.catAt=S.t+rnd(30,45); later(()=>{ if(S&&S.running) pushMsg('normal',genName(),LANG==='ru'?'что-то в окне??':'something in the window??'); },600); }
    if(S.v6Cat&&S.t>S.v6Cat.end) S.v6Cat=null;
    return; }
  if(P.phase==='shown'){ if(!P.s1&&S.t-P.at>.6){ P.s1=true; S.mia.forceFace='scared'; S.mia.forceFaceUntil=S.t+9; v6Sp('v_gasp2',1,0); mod2Say('monV6P1',T('v6_p1')); }
    if(!P.s2&&S.t-P.at>5){ P.s2=true; mod2Say('monV6P2',T('v6_p2')); }
    if(!P.s3&&S.t-P.at>9.5){ P.s3=true; mod2Say('monV6P3',T('v6_p3')); P.endAt=S.t+4; }
    if(P.endAt&&S.t>P.endAt&&!P.ended){ P.ended=true; S.endStory=T('v4_e1Story'); endGame('win'); } return; }
  if(P.phase==='bye'){
    if(!P.s1){ P.s1=true; mod2Say('monV6Wrap',T('v6_n1Wrap')); }
    else if(!P.s2&&captionTimer<=0){ P.s2=true; mod2Say('monV6Bye',T('v6_n1Bye')); }
    else if(P.s2&&captionTimer<=0&&!P.endAt){ $('video').classList.add('v6-night-close'); P.endAt=S.t+.85; }
    if(P.endAt&&S.t>=P.endAt&&!P.ended){ P.ended=true; endGame('win'); }
  } }
function monTask(){ const M=S&&S.mon, P=M&&M.v6; if(!P) return null; const ru=LANG==='ru', ev=(PROG.ch1&&PROG.ch1.ev)||0;
  if((P.phase==='watch'||P.phase==='bye')&&ev>=V6_N1GOAL) return {t:T('v6_n1Count',{n:V6_N1GOAL,goal:V6_N1GOAL}), s:ru?'Мия заканчивает эфир':'Mia is wrapping up the stream'};
  if(P.phase==='watch') return {t:T('v6_n1Count',{n:ev,goal:V6_N1GOAL}), s:ru?'«Снимок» (R), пока он в кадре · тролли → «Бан»':'"Snapshot" (R) while he is on screen · trolls → "Ban"'};
  return null; }

/* ================= NIGHT 2: rain, tea, a phone call ================= */
STR.ru.v5_s=STR.ru.v6_s; STR.en.v5_s=STR.en.v6_s; STR.ru.v5_teaBack=STR.ru.v6_teaBack; STR.en.v5_teaBack=STR.en.v6_teaBack;
{ const o=tueTick; tueTick=function(dt){ const P=S.tue&&S.tue.v5;
    if(P&&P.phase==='play'&&!P.teaGo&&P.n>=5&&!(S.panic<40&&S.st.stage==='hidden')){ if(P.n>=8){ P.teaGo=true; P.tea=S.t; P.noTea=true; P.n=0; P.back=S.t; v4Phase(P,'play2','N2'); } else { o(dt); v6TueExtra(dt); return; } }
    if(P&&P.phase==='play'&&P.teaGo&&!P.tea&&ch1Gone()){ P.tea=S.t; mod2Say('tueV5Tea',T('v5_tea')); later(()=>{ if(S&&S.running){ monAway(999); S.stalkerOn=false; P.teaG=S.t; } },2200); v4Phase(P,'tea6'); }
    if(P&&P.phase==='tea6'){ v3Common(dt); if(!S.running) return; v5BehindTick(); v6GlimpseTick(dt); v6Faces();
      if(P.teaG&&!P.g1&&S.t-P.teaG>2.5){ P.g1=true; v6Glimpse('closet',1.4); }
      if(P.teaG&&!P.g2&&S.t-P.teaG>7.5){ P.g2=true; v6Glimpse('behind',1.3); }
      if(P.teaG&&!P.g3&&S.t-P.teaG>11&&!S.v6G){ P.g3=true; v6NoteShow(); }
      if(P.teaG&&!P.back&&S.t-P.teaG>16&&!S.v6G&&!(S.v6Note&&S.t<S.v6Note.end)){ P.back=S.t; S.mia.awayT=0; S.mia.awayScripted=false; mod2Say('tueV6TeaBack',T('v6_teaBack')); v4Phase(P,'play2','N2'); v5Press('n2Play',{wait0:4}); P.n=0; P.end=false; }
      return; }
    o(dt); v6TueExtra(dt); }; }
function v6TueExtra(dt){ if(!S.running) return; v6GlimpseTick(dt); v6Faces(); const P=S.tue.v5, st=S.st;
  if(P.phase==='learn'&&st.stage==='window'&&st.p>.3) v6Teach('light',()=>$('lamp-window'));
  if(P.phase==='play2'&&!P.ph&&P.back!=null&&S.t-P.back>14&&st.stage==='hidden'){ P.ph=true; v6Phone('tueV6'); } }
{ const o=tueTask; tueTask=function(){ const P=S&&S.tue&&S.tue.v5; if(P&&P.phase==='tea6') return {t:LANG==='ru'?'Мия ушла за чаем':'Mia went for tea', s:LANG==='ru'?'смотри в комнату · «Снимок» (R)':'watch the room · "Snapshot" (R)'}; return o(); }; }

/* ================= NIGHT 3: red eyes card, the smash, the doorway ================= */
{ const o=wedTick; wedTick=function(dt){ const W=S.wed, P=W&&W.v5;
    if(P&&P.phase==='d'&&P.n>=5&&!P.smash){ P.smash=S.t; ch1Calm(); v4Phase(P,'smash'); }
    if(S&&S.ch1Broken&&S.lamps){ const L=S.lamps.window; L.burned=false; L.outT=0; L.mode='BOOST'; L.heat=Math.min(L.heat,35); }   /* 26.11: after the smash the window stays lit, no overheat */
    if(P&&P.phase==='smash'){ S.panic=Math.min(S.panic,88); v3Common(dt); if(!S.running) return; v5BehindTick(); v6Faces(); const st=S.st, t=S.t-P.smash;
      if(!P.w1&&t>2&&st.stage==='hidden'){ P.w1=true; S.stalkerOn=false; st.stage='window'; st.p=.6; st.red=true; st.walk=false; st.wx=null; mod2Say('wedV6S1',T('v6_smash1')); v6Sp('glass_knock',1,-.6); v6Faces(); S.mia.forceFace=IMG.mia_turnwin?'turnwin':'scared'; S.mia.forceFaceUntil=S.t+4.6; v6Sp('v_surprise',1,0); }
      if(P.w1&&!P.w2&&t>4.5){ st.p=Math.min(1,st.p+dt*.5); }
      if(P.w1&&!P.w2&&t>6.5){ P.w2=S.t; v6Sp('glass_break',1.9,-.5); SFX.glassShards&&SFX.glassShards(); v6BreakWindow(); { const L=S.lamps.window; L.burned=false; L.outT=0; L.mode='BOOST'; }
        S.panic=Math.max(S.panic,85); S.shake=.65; S.glitch=.25; st.stage='hidden'; st.p=0; st.red=false;
        later(()=>{ if(S&&S.running){ v6Sp('mia_scream',1,0); S.mia.forceFace='panic'; S.mia.forceFaceUntil=S.t+3; mod2Say('wedV6S2',T('v6_smash2')); } },250); }
      if(P.w2&&!P.door&&S.t-P.w2>4){ P.door=true; v6Look(); S.panic=Math.min(S.panic,80); W.miaSaw=true; STR.ru.wed_inSaw=STR.ru.v6_saw; STR.en.wed_inSaw=STR.en.v6_saw; v4Phase(P,'seen'); P.at=S.t-3.2; }
      return; }
    o(dt);
    if(S.running&&P){ const st=S.st;
      if(['c','d'].includes(P.phase)&&st.red&&st.stage==='window'&&v6Teach('redBlinds',()=>$('actBlinds'))){
        // The game clock is paused by the card. The approach stays in closing range for three seconds after it resumes.
        st.redLessonUntil=S.t+3;
        S.blinds.cd=0;
      }
      const Q=W.priv; if(Q&&Q.phase==='play'&&!Q.v6t){ Q.v6t=true; later(()=>{ if(S&&S.running) v6Teach('call',()=>$('privChat')); },1200); } } }; }
STR.ru.v4_redHow=''; STR.en.v4_redHow='';

/* ================= THE END: her message, the shop, the outro ================= */
function wedPrivSafe(P,W){ if(!S||P.phase==='done') return; S.ch1Tense=false; if(typeof DV2!=='undefined'){ DV2.manual=null; DV2.figA=null; DV2.figS=1; }
  wedSave('out',true); W.out=true; P.phase='done'; PROG.ch1Fin=true; try{ saveProg(); }catch(e){} S.running=false; S.over=true; S.st.stage='hidden'; SIG.close(); v4Spk(false); const g=S, d=v4Disc();
  const lines=[{mia:T('v4_e3a')},{mia:T('v4_e3b')},{pick:[{id:'ok',text:T('v6_q1a'),then:[{mia:T('v6_r1a')}]},{id:'where',text:T('v6_q1b'),then:[{mia:T('v6_r1b')},{mia:T('v6_r1b2')}]}],save:id=>{ PROG.ch1.endQ1=id; try{ saveProg(); }catch(e){} }}]; if(d==='clip') lines.push({mia:T('v4_e3Clip')}); else if(d==='truth') lines.push({mia:T('v4_e3Truth')}); else if(d==='minimized') lines.push({mia:T('v4_e3Min')});
  { const ev=(PROG.ch1&&PROG.ch1.ev)||0, nt=!!(PROG.ch1&&PROG.ch1.note); if(ev>=V6_STRONG&&nt) lines.push({mia:T('v6_evA1')},{mia:T('v6_evA2')}); else if(ev>=1) lines.push({mia:T('v6_evB')}); else lines.push({mia:T('v6_evC')}); }
  lines.push({note:T('v4_shop')},{mia:T('v4_shopQ')},
    {pick:[{id:'no',text:T('v6_q2a'),then:[{mia:T('v6_r2a')},{mia:T('v6_r2a2')}]},{id:'hack',text:T('v6_q2b'),then:[{mia:T('v6_r2b')},{mia:T('v6_r2b2')}]},{id:'silent',text:T('v6_q2c'),then:[{mia:T('v6_r2c')},{mia:T('v6_r2c2')}]}],save:id=>{ PROG.ch1.endQ2=id; try{ saveProg(); }catch(e){} }},
    {mia:T('v6_fin1')},{mia:T('v6_fin2')});
  dmShow(lines,()=>{ if(S!==g) return; wedEndCallBtn(true,()=>{ if(S!==g) return; wedEndCallBtn(false); wedPrivMode(false); v6Outro(g); }); },{who:T('wed_phoneWho'),sub:T('tue_dmSub'),keep:true}); }
function v6Outro(g){ const scr=$('screen'); let o=$('v6Outro'); if(!o){ o=document.createElement('div'); o.id='v6Outro'; scr.appendChild(o); }
  o.className='black'; o.innerHTML=''; o.hidden=false; const line=(t,cls)=>{ const p=document.createElement('p'); p.textContent=t; if(cls) p.className=cls; o.appendChild(p); requestAnimationFrame(()=>p.classList.add('on')); };
  S.finaleEmpty=true; S.mia.awayT=999; S.v6Outro=0; S.glitch=0; S.viewers=1; $('stage').classList.add('v6-outro'); S.ch1Broken=S.ch1Broken||false;
  setTimeout(()=>{ v6Sp('door_slam',.8,.4); },800); setTimeout(()=>{ v6Sp('steps_outside',.8,-.5); },1800);
  setTimeout(()=>line(T('v6_out1'),'d'),1200); setTimeout(()=>line(T('v6_out2')),2800); setTimeout(()=>line(T('v6_out3')),5200);
  setTimeout(()=>{ o.className='clear'; o.innerHTML=''; },8200);
  setTimeout(()=>{ if(typeof trackGet==='function'&&hasTrack('menu')) trackGet('menu'); },8200);   /* 26.11: decode the menu song before he appears */
  setTimeout(()=>{ if(S===g&&typeof MM!=='undefined') MM.force=true; },10500);   /* 26.11: the menu song comes in softly with him in her chair and plays on into the menu */
  let a=0; const step=()=>{ if(S!==g) return; a+=.02; S.v6Outro=Math.min(1,a); if(a<1) setTimeout(step,60); }; setTimeout(step,10500);
  setTimeout(()=>{ if(S===g){ S.glitch=1.5; v6Sp('glitch_hit',1,0); } },15000);
  setTimeout(()=>{ if(S!==g) return; $('monitor').classList.add('nosignal'); },15600);
  setTimeout(()=>{ o.hidden=true; $('monitor').classList.remove('nosignal'); if(S===g){ S.v6Outro=0; } $('stage').classList.remove('v6-outro'); tueFadeOut(showStoryEnd,true); },17500); }

/* ---------- per-frame hook ---------- */
(function loop(){ let last=performance.now(); const f=()=>{ const n=performance.now(), dt=Math.min(.1,(n-last)/1000); last=n; try{ if(S) v6Audio(dt); }catch(e){} requestAnimationFrame(f); }; requestAnimationFrame(f); })();
addEventListener('load',()=>{ const b=$('actRec'); if(b) b.onclick=()=>rec(); });   /* game.js bound the old function */
/* her voice under the situational lines */
{ const o=mod2Say; mod2Say=function(key,text){ const k=String(key||''); if(/V5sknock$/.test(k)) v6Sp('v_ai',1,0); else if(/V5sdead$/.test(k)) v6Sp('v_gasp2',1,0);  return o.apply(this,arguments); }; }

/* the call: no «stream» loss - the stream is already off; she only loses when he reaches her door (wedPrivLose) */
{ const o=v3Common; v3Common=function(dt){ if(S&&S.wed&&S.wed.priv&&S.wed.priv.phase!=='lost') S.panic=Math.min(S.panic,94); return o(dt); }; }
Object.assign(STR.ru,{v6_callLostT:'ЗВОНОК ОБОРВАЛСЯ', v6_callLostS:'Он дошёл до двери её комнаты.'});
Object.assign(STR.en,{v6_callLostT:'THE CALL WENT DEAD', v6_callLostS:'He reached her room door.'});
{ const o=showEnd; showEnd=function(reason){ o.apply(this,arguments); if(S&&S.wed&&S.wed.priv&&reason!=='win'){ $('endTitle').textContent=T('v6_callLostT'); $('endSub').textContent=T('v6_callLostS'); } }; }

/* 25.11: she glances aside more often (any fear face, earlier); she whips round to the door when she clearly hears it */
Object.assign(STR.ru,{wed_st_atDoor:'Мия у двери — ждёт «Выходи»'}); Object.assign(STR.en,{wed_st_atDoor:'Mia at the door — waiting for "Go out"'});
addEventListener('load',()=>{ if(typeof miaAutoGaze!=='function') return; const o=miaAutoGaze; miaAutoGaze=function(){ if(!v6Ch1()) return o(); const st=S.st; if(!st||S.mia.awayT>0) return null;
  if(st.stage==='door'&&st.p>.3) return 'door'; if(st.stage==='window'&&st.p>.4&&!(S.blinds&&S.blinds.closed)) return 'win'; return null; }; });
function v6Look(){ if(!S||S.mia.awayT>0||S.mia.phone||S.ch1Tense) return; v6Faces(); if(!IMG.mia_turnd2) return; S.v6LookAt=S.t; v6Sp('v_surprise',1,0); if(S.panic<60) addPanic(1);
  const seq=[['turnd1',.14],['turnd2',1.6],['turnd1',.14]]; let t=0;
  seq.forEach(([f,d])=>{ later(()=>{ if(!S) return; S.mia.forceFace=f; S.mia.forceFaceUntil=S.t+d+.05; },t*1000); t+=d; }); later(()=>{ if(S) S.mia.forceFace=null; },t*1000+60); }
function v6LookTick(){ const st=S.st, was=S.v6PrevSt; S.v6PrevSt=st.stage; const k=S.night.key; if(!(k==='tue'||k==='wed')) return;
  if(was==='door'&&st.stage==='hidden'&&S.t-(S.v6LookAt||-99)>20){ S.v6LookAt=S.t; later(()=>{ if(S&&S.running&&S.st.stage==='hidden'){ v6Sp('creak',.9,.6); later(()=>{ if(S&&S.running) v6Look(); },350); } },700); } }
{ const o=tueTick; tueTick=function(dt){ o(dt); if(S&&S.running) v6LookTick(); }; }
{ const o=wedTick; wedTick=function(dt){ o(dt); if(S&&S.running&&!(S.wed&&S.wed.priv)) v6LookTick(); }; }

/* ---------- 25.11 (night): the call reads at a human pace, she holds the phone, the outro hides the DM,
   heavy breathing at peak panic, a chat that reacts to what is happening ---------- */
function wedCallAccept(){ const P=S&&S.wed&&S.wed.priv; if(!P||P.phase!=='ring') return; hintClear(); P.phase='brief'; wedSave('call',true);
  $('stage').classList.add('wed-call'); const lv=document.querySelector('.streamhead .live'); if(lv) lv.textContent=T('wed_callTag'); S.tox=0; S.ch1Tense=true;
  wedCallPanel('call'); v4Spk(true); v5Panel();
  const L=[['mia','v4_c1'],['mod','v4_c2'],['mia','v4_c3'],['mia','v4_c4']]; let t=600;
  L.forEach(([w,k],i)=>{ const at=t; t+=1700+T(k).length*40;
    later(()=>{ const Q=S&&S.wed&&S.wed.priv; if(!Q||!S.running) return; if(w==='mia'){ wedMia('C'+i,T(k)); S.v6Talk=S.t+1.6; } else wedCallLog('mod',T(k));
      if(i===L.length-1) later(()=>{ const R=S&&S.wed&&S.wed.priv; if(!R||!S.running) return; R.phase='play'; R.holdAt=S.t; S.ch1Cp='F'; wedCallSync();
        later(()=>{ const U=S&&S.wed&&S.wed.priv; if(U&&U.phase==='play'){ wedMia('H2',T('v4_h2')); S.v6Talk=S.t+1.6; } },2600); },1800); },at); }); }
{ const o=v5FTick; v5FTick=function(Q,W){ if(Q.phase==='play'&&!Q.ready&&S.t-(Q.holdAt||S.t)<4) Q.pushed=false; return o(Q,W); }; }   /* «ready» never lands on top of her briefing */
/* the call: she listens with her lips pressed, blinks, and her mouth moves by syllables while she talks; a flinch when he is close */
function v6CallFace(){ const Q=S.wed&&S.wed.priv; const onCall=(S.v6Ph||S.mia.phone)&&!(S.mia.awayT>0)||Q&&Q.mia==='chair'&&['brief','play'].includes(Q.phase); if(!S.running||!onCall||!MV2.set.phone_listen){ S.v6PF=null; return; }
  let f='phone_listen'; const st=S.st;
  if(S.t<(S.v6Talk||0)) f=['phone_listen','phone_half','phone_open','phone_half'][Math.floor(S.t*9)%4];
  else if(MV2.set.phone_scared && (S.mia.phone==='scared'||S.panic>=65||st&&st.stage!=='hidden'&&st.p>.6)) f='phone_scared';   /* 28.11: frightened on the phone - he is close, or the breathing on the line */
  else { if(S.t>=(S.v6BlinkNext||0)){ S.v6BlinkAt=S.t; S.v6BlinkNext=S.t+rnd(2.8,4.6); } if(S.t-(S.v6BlinkAt||-9)<.13) f='phone_blink'; }
  S.v6PF=f; IMG['mia_'+f]=MV2.set[f]||IMG['mia_'+f]; }
{ const o=wedMia; wedMia=function(k,t){ if(S) S.v6Talk=S.t+1.4+String(t||'').length*.03; return o(k,t); }; }
{ const o=v6Outro; v6Outro=function(g){ const w=$('dmWin'); if(w) w.hidden=true; if(S){ S.mia.phone=null; S.v6PF=null; } return o(g); }; }
{ const o=v6Audio; v6Audio=function(dt){ o(dt); if(!S||!S.running||!v6Ch1()) return; if(S.wed&&S.wed.priv||S.v6Ph||S.mia.phone) v6CallFace(); else S.v6PF=null; if(S.mia.awayT>0) return;
    if(S.mia.exLv>=3||S.ch1Tense){ if(S.t>(S.v6BreathAt||0)){ S.v6BreathAt=S.t+rnd(5.5,8);   /* 01.12: was 3.2-4.4 s - too many breaths */ v6Sp('v_breath',S.panic>90?.85:.6,0); } } }; }
Object.assign(STR.ru,{ v6_cp:{
  seen:['ОН ТАМ','модер СВЕТ','вы видите?? вы это видите??','не моргайте','он смотрит в камеру','мия не оборачивайся','СВЕТИ','это не монтаж','у меня мурашки','он ближе чем в прошлый раз'],
  tense:['мия ты в порядке?','она реально напугана','это уже не смешно','давай закончим стрим','мия, закрой жалюзи','я боюсь за неё','у неё руки трясутся','кто-нибудь знает её город?','модер, сделай что-нибудь','я не могу это смотреть','это постановка? скажите что постановка','мия, позвони кому-нибудь'],
  climax:['ЗВОНИТЕ В ПОЛИЦИЮ','МИЯ УХОДИ ОТТУДА','что это был за звук','СТЕКЛО','он разбил окно??','я звоню 112','это не шоу. это реально','мия беги','выключи стрим и беги','кто рядом живёт??','господи','МОДЕР','у неё дверь открыта?','я плачу','пожалуйста пусть это будет фейк','не молчи мия','она его видит','в коридоре!!','всё, я звоню','мия ответь чату'] }});
Object.assign(STR.en,{ v6_cp:{
  seen:['HE\'S THERE','mod LIGHT','do you see it?? do you SEE it??','don\'t blink','he\'s looking at the camera','mia don\'t turn around','LIGHT HIM','this isn\'t edited','i have chills','closer than last time'],
  tense:['mia are you ok?','she\'s actually scared','this isn\'t funny anymore','end the stream','mia close the blinds','i\'m scared for her','her hands are shaking','anyone know her city?','mod do something','i can\'t watch this','is this staged? tell me it\'s staged','mia call someone'],
  climax:['CALL THE POLICE','MIA GET OUT','what was that sound','THE GLASS','did he break the window??','i\'m calling 911','this isn\'t a show. it\'s real','mia run','end the stream and run','who lives near her??','oh my god','MOD','is her door open?','i\'m crying','please let this be fake','mia say something','she sees him','in the hallway!!','that\'s it i\'m calling','mia answer chat'] }});
{ const o=pickNormal; pickNormal=function(){ if(!S||!v6Ch1()||!S.running) return o(); const st=S.st, P=S.wed&&S.wed.v5, C=T('v6_cp');
    const climax=P&&['smash','seen'].includes(P.phase), seen=st.stage!=='hidden'&&st.p>.3, tense=S.panic>55||(P&&P.phase==='d');
    const safe=L=>L.filter(x=>!mod2Trigger(x));   /* lines with trigger words make Mia read them and panic - keep those for the climax */
    const pool=climax?C.climax:seen&&Math.random()<.75?safe(C.seen):tense&&Math.random()<.7?safe(C.tense):null; return pool&&pool.length?freshLine(pool,'v6cp'):o(); }; }

{ const o=miaExpr; miaExpr=function(){ if(S&&S.v6PF&&MV2.set[S.v6PF]){ S.mia.ex=S.v6PF; S.mia.exT=S.t; return S.v6PF; } return o(); }; }
{ const o=v5Tense; v5Tense=function(){ if(S&&S.v6PF) return; return o(); }; }
Object.assign(STR.ru,{v4_e2Clip:'если появится тот, со снимка, — сразу говори', v4_e3Clip:'снимок тоже сохранила. удалять ничего не буду'});
Object.assign(STR.en,{v4_e2Clip:'if the one from the snapshot shows up — tell me at once', v4_e3Clip:'i kept the snapshot too. i won\'t delete anything'});
{ const o=v5Situ; v5Situ=function(){ const P=S.tue&&S.tue.v5; if(S.night.key==='tue'&&P&&(P.bye||P.end)) return; return o(); }; }   /* no «it got quiet» after her goodbye */

/* 25.11: Mia on her feet in the finale - walking to her room door, waiting by it, slipping out (art: v2/ch1/mia_door_*.png) */
for(const [k,f] of [['dgo','v2/ch1/mia_door_go.png'],['dwait','v2/ch1/mia_door_wait.png']]){ const i=new Image(); i.onload=()=>V6.img[k]=i; i.src=f; }
const V6D={ x0:.64, xd:.855, xg:.935, xo:1.02, foot:.95, h:.57 };   /* fractions of the feed: chair side → beside the door → through the doorway */
function v6DoorMia(c,layer){ const Q=S&&S.wed&&S.wed.priv; if(layer==='back'&&!(Q&&Q.mia==='corridor')) return; if(!Q||!S.running) return; let im=null, fx=0, a=1, t;
  if(Q.mia==='toDoor'){ t=1-Math.max(0,Q.miaT)/TP.toDoor; im=V6.img.dgo; fx=V6D.x0+(V6D.xd-V6D.x0)*t; a=Math.min(1,t*3); }
  else if(Q.mia==='atDoor'){ im=V6.img.dwait; fx=V6D.xd; }
  else if(Q.mia==='corridor'){ t=1-Math.max(0,Q.miaT)/TP.corridor; im=V6.img.dgo; if(typeof DV2!=='undefined') DV2.manual=1;
    if(layer!=='front') return; fx=V6D.xd+(V6D.xo-V6D.xd)*t; a=t<.45?1:Math.max(0,1-(t-.45)*2.2); }
  if(!im||a<=0) return; const h=H*V6D.h*(im===V6.img.dgo?.92:1), w=h*im.width/im.height, x=W*fx-w/2, y=H*V6D.foot-h;
  c.save(); c.globalAlpha=a; try{ c.filter='brightness(.62) saturate(.85)'; }catch(e){} c.drawImage(im,x,y,w,h); c.restore(); }
addEventListener('load',()=>{ if(typeof drawChair==='function'){ const o=drawChair; drawChair=function(c){ o(c); try{ v6DoorMia(c,'front'); }catch(e){} }; }   /* DV2_FRONT is skipped when nobody stands in the doorway */
  if(typeof window.DV2_BACK==='function'){ const b=window.DV2_BACK; window.DV2_BACK=function(c){ b(c); try{ v6DoorMia(c,'back'); }catch(e){} }; } });

/* 25.11: the note on the glass (night 2, while she is out for tea) and what the evidence is for (the last DM) */
Object.assign(STR.ru,{ v6_noteA:'ТЫ ПОКАЗАЛ ЕЙ МОЁ ФОТО', v6_noteB:'Я ВИЖУ ТЕБЯ, МОДЕР', v6_noteZ:'записка на окне', v6_noteChat:['ЧТО НА ОКНЕ','там записка!!','кто-нибудь прочитал??','это ему?? модеру??','скриньте быстрее'],
  v6_evA1:'по снимкам видно, что он был у меня в квартире все три дня', v6_evA2:'я сохранила их вместе с запиской. вдруг ещё пригодятся',
  v6_evB:'я сохранила снимки. его там плохо видно, но вдруг пригодятся', v6_evC:'жаль, что ни одного кадра не осталось. я до сих пор пытаюсь понять, когда он вошёл' });
Object.assign(STR.en,{ v6_noteA:'YOU SHOWED HER MY PHOTO', v6_noteB:'I SEE YOU, MOD', v6_noteZ:'note on the window', v6_noteChat:['WHAT\'S ON THE WINDOW','a note!!','did anyone read it??','is it for him?? the mod??','screenshot it quick'],
  v6_evA1:'the shots show he was in my flat all three days', v6_evA2:'i saved them with the note. they might come in handy later',
  v6_evB:'i saved the shots. he\'s hard to make out, but they might come in handy', v6_evC:'i wish we had a picture. i\'m still trying to work out when he got in' });
function v6NoteShow(){ const sent=!!(PROG.mon&&PROG.mon.sent); S.v6Note={end:S.t+6, at:S.t,   /* 28.11: 3.2 → 6 s - the note is needed for the strong ending */ text:T(sent?'v6_noteA':'v6_noteB')}; v6Sp('glass_knock',.35,-.6);
  later(()=>{ if(S&&S.running) pushMsg('normal',genName(),T('v6_noteChat')[0]); },500); later(()=>{ if(S&&S.running) pushMsg('normal',genName(),pick(T('v6_noteChat').slice(1))); },1400); }
function v6NoteVisible(){ return !!(S.v6Note&&S.t<S.v6Note.end&&!(S.blinds&&S.blinds.closed)); }
addEventListener('load',()=>{ if(typeof window.DV2_FRONT!=='function') return; const o=window.DV2_FRONT; window.DV2_FRONT=function(c){ o(c); if(!S||!v6NoteVisible()||typeof WV2==='undefined') return;   /* in front of the window frame: readable over the mullion */
  const N=S.v6Note, [x0,y0,x1,y1]=WV2.geo.crop, X=wvX(x0), Y=wvY(y0), Wd=wvX(x1)-X, Hd=wvY(y1)-Y, a=Math.min(1,(S.t-N.at)*4,(N.end-S.t)*3);
  const w=Wd*.6, h=w*.66, cx=X+Wd*.5, cy=Y+Hd*.4; c.save(); c.globalAlpha=a; c.translate(cx,cy); c.rotate(-.06);
  c.fillStyle='#d9d2c4'; c.fillRect(-w/2,-h/2,w,h); c.fillStyle='rgba(0,0,0,.18)'; c.fillRect(-w/2,h/2-1.2,w,1.2);
  c.fillStyle='#1a1014'; const words=N.text.split(' '), lines=[]; let ln=''; for(const wd of words){ if((ln+' '+wd).trim().length>11){ lines.push(ln.trim()); ln=wd; } else ln+=' '+wd; } lines.push(ln.trim());
  const fs=Math.min(h/(lines.length+1),w/8.6); c.font=`700 ${fs}px "Comic Sans MS","Segoe Print",cursive`; c.textAlign='center'; c.textBaseline='middle';
  lines.forEach((l,i)=>c.fillText(l,0,(i-(lines.length-1)/2)*fs*1.05)); c.restore(); }; });
/* the camera also catches the note */
{ const o=rec; rec=function(){ if(v6Ch1()&&S.running&&!(S.rec.cd>0)&&v6NoteVisible()&&!(S.v6G&&S.v6G.vis)&&!(PROG.ch1&&PROG.ch1.note)){
      CD.rec=4; S.rec.cd=4; S.rec.flash=.6; (SFX.shutter||SFX.rec)(); V6.lastCv=null; const img=v6Shot(false), clip={cv:V6.lastCv,img,val:0,label:T('v6_noteZ'),kind:'note',clock:clockStr(),night:S.night.key,ch1Man:true};
      S.clips.push(clip); ARCHIVE.push(clip); if(ARCHIVE.length>24) ARCHIVE.shift(); PROG.ch1.note=true; v6Evidence('note'); return; }
    return o.apply(this,arguments); }; }
Object.assign(STR.ru.v6_zone,{note:STR.ru.v6_noteZ}); Object.assign(STR.en.v6_zone,{note:STR.en.v6_noteZ});
/* the night summary shows how much evidence there is */
/* 25.11: «mod» lines in the call log used the class `mod`, which the panel CSS styles as a whole module (rounded box, background) -
   that is the «Ты:» pill that covered Mia's first line. They are `you` now. */
function wedCallLog(who,text){ const L=$('pcLog'); if(!L) return; const d=document.createElement('div'); d.className='pc-l '+(who==='mod'?'you':who);
  d.innerHTML=who==='sys'?esc(text):`<b>${esc(who==='mod'?T('wed_you'):T('wed_mia'))}:</b> ${esc(text)}`; L.appendChild(d); L.scrollTop=L.scrollHeight; }

Object.assign(STR.ru,{ v6_q1a:'Ты цела?', v6_r1a:'да. руки трясутся. соседка дала чай, я не могу его пить', v6_q1b:'Где он?', v6_r1b:'соседка смотрела в глазок. он вышел из моей квартиры и спустился по лестнице', v6_r1b2:'медленно. не торопясь. как будто у себя дома',
  v6_q2a:'Нет. Это не я', v6_r2a:'тогда кто-то сидел в твоём аккаунте. в моём чате. может, и в моей камере', v6_r2a2:'я сменю все пароли. и тебе советую',
  v6_q2b:'Мой аккаунт взломали', v6_r2b:'когда? ты же был онлайн все три ночи', v6_r2b2:'…ладно. я хочу тебе верить. правда хочу',
  v6_q2c:'(промолчать)', v6_r2c:'ты молчишь', v6_r2c2:'я выключаю камеру. совсем',
  v6_fin1:'спасибо, что вывел меня сегодня', v6_fin2:'мне нужно немного тишины. я сама напишу, ладно?' });
Object.assign(STR.en,{ v6_q1a:'Are you okay?', v6_r1a:'yes. my hands are shaking. the neighbour made tea, i can\'t drink it', v6_q1b:'Where is he?', v6_r1b:'the neighbour watched through the peephole. he walked out of my flat and down the stairs', v6_r1b2:'slowly. no hurry. like he lives there',
  v6_q2a:'No. It wasn\'t me', v6_r2a:'then someone was in your account. in my chat. maybe in my camera too', v6_r2a2:'i\'m changing all my passwords. you should too',
  v6_q2b:'My account was hacked', v6_r2b:'when? you were online all three nights', v6_r2b2:'…okay. i want to believe you. i really do',
  v6_q2c:'(say nothing)', v6_r2c:'you\'re not saying anything', v6_r2c2:'i\'m turning the camera off. for good',
  v6_fin1:'thank you for getting me out tonight', v6_fin2:'i need some quiet for a bit. i\'ll text you, okay?' });
/* 25.11: his own messages in the chat (⚠) - the old floating tip is off in Chapter 1, so a card teaches it once */
Object.assign(STR.ru,{v6_t_creep:'⚠ Это написал он', v6_s_creep:'Не зритель — он сам. Если Мия прочитает, запаникует, а он подойдёт ближе. Бань такие сразу.'});
Object.assign(STR.en,{v6_t_creep:'⚠ He wrote this', v6_s_creep:'Not a viewer — him. If Mia reads it she panics and he comes closer. Ban these at once.'});
{ const o=pushMsg; pushMsg=function(type){ const m=o.apply(this,arguments); if(m&&type==='stalker'&&v6Ch1()&&S.running){ later(()=>{ if(S&&S.running&&!m.banned){ const el=list.querySelector(`[data-id="${m.id}"]`); v6Teach('creep',el); } },500); } return m; }; }
/* 25.11: no «show Mia» on chat lines in Chapter 1 - Q does nothing either */
{ const o=mod2Act; mod2Act=function(kind){ if(kind==='pin'&&v6Ch1()) return; return o.apply(this,arguments); }; }
/* 25.11: «How to play» for Chapter 1 (the old text spoke of the closet lamp, the fire alarm and «Show Mia») */
STR.ru.rulesShort=`<li><b>Ты модератор стрима Мии.</b> Ты видишь её комнату. Она не видит, что в ней.</li>
<li><b>Снимок (R)</b> — лови его в кадре. Сохраняй кадры из квартиры на всякий случай. Кадр у окна можно показать Мие.</li>
<li><b>ЯРКИЙ</b> на лампе зоны держит его, пока горит. Лампа греется — дай ей остыть или закрой <b>жалюзи (B)</b>.</li>
<li><b>Красные глаза</b> свет не держит — жалюзи или <b>лай (Z)</b>.</li>
<li>Чат: бань троллей, спам и его сообщения <b>⚠</b>. Если Мия прочитает — запаникует.</li>
<li>Паника Мии дойдёт до 100% — ночь проиграна.</li>`;
STR.en.rulesShort=`<li><b>You moderate Mia's stream.</b> You see her room. She doesn't see what's in it.</li>
<li><b>Snapshot (R)</b> — catch him on camera. Save shots from inside the flat just in case. You can show Mia a shot of him outside the window.</li>
<li><b>BRIGHT</b> on a zone's lamp holds him while it is on. The lamp heats up — let it cool or close the <b>blinds (B)</b>.</li>
<li><b>Red eyes</b> are not held by light — blinds or the <b>bark (Z)</b>.</li>
<li>Chat: ban trolls, spam and his own messages <b>⚠</b>. If Mia reads them, she panics.</li>
<li>If Mia's panic reaches 100%, the night is lost.</li>`;

/* 26.11: Mia's little voice reactions - she sounds like a person between lines */
/* 26.11 (author): off - through the closed-mouth filter the sighs / «угу» read as moans */
const V6_VO=false;
function v6Vo(n,cd){ if(!V6_VO||!S||!S.running||S.mia.awayT>0) return; const k='v6vo_'+n; if(S.t<(S[k]||0)) return; S[k]=S.t+(cd||12); v6Sp(n,1,0); }
/* «угу» / «хм» now and then while she reads chat calmly (instead of some murmurs) */
addEventListener('load',()=>{ if(typeof murmurTick!=='function') return; const o=murmurTick; murmurTick=function(dt){
  if(V6_VO&&S&&S.running&&v6Ch1()&&!S.mia.awayT&&S.panic<45&&!(captionTimer>0)&&S.t>(S.v6VoNext||12)){ S.v6VoNext=S.t+rnd(14,26); v6Vo(Math.random()<.6?'m_ugu':'m_hm',8); return; }
  if(!v6Ch1()) return o(dt); }; });
/* «о» at the peonies; «мм?» when something creaks or chat suddenly gets loud; an out-breath when he is gone */
{ const o=mod2Say; mod2Say=function(key,text){ const k=String(key||'');
    if(k==='monV5Peony') v6Vo('m_o',30); else if(/V5sdoor$|V5sback$/.test(k)) v6Vo('m_questedmmm',10); else if(/V5sgone$/.test(k)) v6Vo('m_breathout',10); else if(k==='monV6Turn') v6Vo('m_hm',10);
    return o.apply(this,arguments); }; }
{ const o=stalkerRetreat; stalkerRetreat=function(){ const r=o.apply(this,arguments); if(v6Ch1()&&S.panic>30&&S.panic<85&&Math.random()<.5) later(()=>v6Vo('m_breathout',15),1200); return r; }; }
{ const o=v6Glimpse; v6Glimpse=function(z){ const G=o.apply(this,arguments); if(z!=='behind'&&Math.random()<.35) later(()=>v6Vo('m_questedmmm',12),900); return G; }; }

/* ---------- 26.11 (plan of 6): night 1 = «collect 3 shots of him» (no «show Mia»), the closet first with a card on HIM,
   evidence says where he was, one evidence per appearance, 4 s reload, strong ending from 8 shots + the note,
   the closet is a third way in on nights 2-3 (its own lamp, 2) ---------- */
const V6_N1GOAL=5, V6_STRONG=8;   /* 29.11 (playtest 2): night 1 was over too soon - 5 shots, with escalation (monTick) */
const V6_BOX={ closet:[.585,.13,.685,.86] };   /* fractions of the camera picture */
function v6FeedBox(b){ return { getBoundingClientRect(){ const f=feed.getBoundingClientRect(), l=f.left+f.width*b[0], t=f.top+f.height*b[1], w=f.width*(b[2]-b[0]), h=f.height*(b[3]-b[1]);
  return {left:l,top:t,width:w,height:h,right:l+w,bottom:t+h}; } }; }
Object.assign(STR.ru,{
  v6_t_photo:'Ты видишь его. Мия — нет', v6_s_photo:'Он мелькает на секунду, Мия его не замечает. Жми «Снимок» (R), пока он в кадре. Перезарядка 4 с — не трать кадры на пустоту.',
  v6_s_ev:'Кадр сохранился в папке «Улики». Вдруг пригодится. За каждое появление можно сохранить один кадр.',
  v6_evF:'Улика {n}: {z}', v6_evMsg:'📁 Улика {n} · {z} · снимок сохранён', v6_dup:'Этот момент уже снят',
  v6_evZ:{window:'он у её окна',door:'он у двери её комнаты',closet:'он в её шкафу',behind:'он за её спиной',note:'записка на окне'},
  v3_zCloset:'шкафа' });
Object.assign(STR.en,{
  v6_t_photo:'You see him. Mia does not', v6_s_photo:'He flashes up for a second and Mia doesn\'t notice. Hit "Snapshot" (R) while he is on screen. 4 s to reload — don\'t waste shots on nothing.',
  v6_s_ev:'The shot went into the Evidence folder. It might come in handy. You can save one shot each time he appears.',
  v6_evF:'Evidence {n}: {z}', v6_evMsg:'📁 Evidence {n} · {z} · shot saved', v6_dup:'Already got this one',
  v6_evZ:{window:'he is at her window',door:'he is at her room door',closet:'he is in her closet',behind:'he is behind her',note:'the note on the window'},
  v3_zCloset:'closet' });
STR.ru.rulesShort=STR.ru.rulesShort.replace(' Кадр у окна можно показать Мие.',' Каждое его появление — один кадр.');
STR.en.rulesShort=STR.en.rulesShort.replace(' A window shot can be shown to Mia.',' Each appearance is worth one shot.');
/* a new appearance = a new shot can count again */
{ const o=v6Audio; v6Audio=function(dt){ o(dt); if(S&&S.st&&S.v6EvStage&&S.st.stage!==S.v6EvStage) S.v6EvStage=null; }; }
/* the closet route (C: closet → behind her) on nights 2-3 whenever the door is also allowed; it ends at the closet like the door one ends at the door */
{ const o=pickRoute; pickRoute=function(){ const r=o.apply(this,arguments); if(!S||!v6Ch1()||S.wed&&S.wed.priv) return r; const k=S.night.key, R=DY().routes||{};
    if((k==='tue'||k==='wed')&&R.B&&r!=='A'&&Math.random()<.45){ const h=S.st.hist; if(h&&h.length&&h[h.length-2]!=='C'){ h[h.length-1]='C'; return 'C'; } } return r; }; }
{ const o=stalkerTick; stalkerTick=function(dt){ if(S&&v6Ch1()&&S.st&&S.st.route&&S.st.route[0]==='closet'&&S.night.max!=='closet') S.night=Object.assign({},S.night,{max:'closet'}); return o.apply(this,arguments); }; }
Object.assign(STR.ru,{v5_taskN2:'Держи окно, шкаф, дверь и чат'}); Object.assign(STR.en,{v5_taskN2:'Hold the window, closet, door and chat'});

/* ---------- 26.11 (author): a softer first night. Intro cards introduce the moderator and the anonymous messages;
   on the stream at first only the video and the chat - the lights / smart home stay hidden all
   night 1, «Snapshot» appears at his first glimpse together with the card that says why to shoot him, the Evidence folder
   button appears with the first shot. Before the glimpse he writes to her in the chat (the peonies are his) - card «this is him». ---------- */
Object.assign(STR.ru,{
  v6_in:['4 августа. 23:00.\nНочной эфир NyanBun.',
         'Ты — модератор Мии.\nОна стримит по ночам одна, в своей квартире.\nТвоя работа — держать чат.',
         'Месяц назад ей начал писать аноним.\nКаждый раз с нового аккаунта.\n«Я рядом».',
         'В эфире Мия отшучивается.\nНо сообщения на всякий случай сохраняет.'],
  v6_inTap:'клик — дальше',
  v6_n1creep:'красивые пионы. я выбирал долго',
  v6_n1react:'…чат, кто это написал? опять этот аноним. не отвечайте ему',
  v6_t_n1why:'⚠ Это он', v6_s_n1why:'Тот самый аноним. Пионы — от него. Мия делает вид, что ей всё равно. Бань его сообщения сразу — и смотри на картинку.',
  v6_t_photo:'Ты видишь его. Мия — нет',
  v6_s_photo:'Он у неё в квартире, а она не замечает. Жми «Снимок» (R), пока он в кадре. Сохрани кадр на всякий случай.',
  v6_n1chat:'Держи чат', v6_n1chatS:'тролли и он → «Бан»' });
Object.assign(STR.en,{
  v6_in:['August 4. 11 PM.\nNyanBun\'s night stream.',
         'You are Mia\'s moderator.\nShe streams at night, alone in her flat.\nYour job is to keep the chat in line.',
         'A month ago an anonymous account started writing to her.\nA new account every time.\n"I\'m close."',
         'Mia laughs it off on stream.\nShe saves the messages anyway, just in case.'],
  v6_inTap:'click — next',
  v6_n1creep:'pretty peonies. took me a long time to choose',
  v6_n1react:'…chat, who wrote that? that anon again. don\'t answer him',
  v6_t_n1why:'⚠ This is him', v6_s_n1why:'The same anon. The peonies are from him. Mia pretends she doesn\'t care. Ban his messages at once — and watch the picture.',
  v6_t_photo:'You see him. Mia does not',
  v6_s_photo:'He is in her flat and she doesn\'t notice. Hit "Snapshot" (R) while he is on screen. Save the shot just in case.',
  v6_n1chat:'Keep the chat', v6_n1chatS:'trolls and him → "Ban"' });

/* the intro cards (first run of night 1 only; a replay keeps the short date card) */
function v6Intro(){ const st=$('stage'); let el=$('v6Intro'); if(!el){ el=document.createElement('div'); el.id='v6Intro'; st.appendChild(el); }
  setPause(true); $('ovPause').hidden=true; el.hidden=false; const cards=(STR[LANG]||STR.ru).v6_in; let i=-1, timer=0;   /* T() picks one item of an array */
  const next=()=>{ clearTimeout(timer); i++; if(i>=cards.length){ el.hidden=true; el.onclick=null; removeEventListener('keydown',key,true); if(S&&!S.over&&paused) setPause(false); return; }
    el.innerHTML=`<p>${esc(cards[i]).replace(/\n/g,'<br>')}</p><i>${esc(T('v6_inTap'))}</i>`; el.classList.remove('go'); void el.offsetWidth; el.classList.add('go');
    timer=setTimeout(next,i===0?3200:6500); };
  const key=e=>{ if(el.hidden) return; if(e.key===' '||e.key==='Enter'||e.key==='Escape'){ e.preventDefault(); e.stopPropagation(); next(); } };
  el.onclick=next; addEventListener('keydown',key,true); next(); }
{ const o=monCold; monCold=function(){ if(v6Ch1()) return v6Intro(); return o.apply(this,arguments); }; }

/* night-1 UI: hide, then reveal */
function v6N1Ui(on){ const st=$('stage'); if(!st) return; st.classList.toggle('n1soft',!!on); st.classList.toggle('n1noRec',!!on); st.classList.toggle('n1noClips',!!on); }
function v6N1Reveal(what){ const st=$('stage'); if(!st||!st.classList.contains('n1'+what)) return; st.classList.remove('n1'+what);
  const el=what==='noRec'?$('actRec'):$('lcClips'); if(el){ el.classList.remove('v6pop'); void el.offsetWidth; el.classList.add('v6pop'); } }
{ const o=startNight; startNight=function(){ v6N1Ui(false); return o.apply(this,arguments); }; }
{ const o=rec; rec=function(){ const st=$('stage'); if(st&&st.classList.contains('n1noRec')) return; return o.apply(this,arguments); }; }
{ const o=v6Evidence; v6Evidence=function(){ const r=o.apply(this,arguments); v6N1Reveal('noClips'); return r; }; }
{ const o=v6Glimpse; v6Glimpse=function(z){ const G=o.apply(this,arguments); if(S&&S.night&&S.night.key==='mon') v6N1Reveal('noRec'); return G; }; }

/* night 1: hide at the start, his chat line before the first glimpse, the task waits for the snapshot */
{ const o=monTick; monTick=function(dt){ const M=S.mon, first=!M||!M.cold; if(first&&v6Ch1()) v6N1Ui(true);
    o(dt); const P=S.mon&&S.mon.v6; if(!P||!S.running) return;
    if(P.phase==='watch'&&!P.creep){ P.creep=S.t; P.next=Math.max(P.next,S.t+9);
      const m=pushMsg('stalker',genName(),T('v6_n1creep')); v6Taught().creep=1;
      later(()=>{ if(!S||!S.running) return; const el=m&&list.querySelector(`[data-id="${m.id}"]`); v6Teach('n1why',el||$('chatlist')); },700);
      later(()=>{ if(S&&S.running&&S.mon.v6.phase==='watch') mod2Say('monV6N1React',T('v6_n1react')); },3200); } }; }
{ const o=monTask; monTask=function(){ const P=S&&S.mon&&S.mon.v6, st=$('stage');
    if(P&&P.phase==='watch'&&st&&st.classList.contains('n1noRec')) return {t:T('v6_n1chat'), s:T('v6_n1chatS')}; return o.apply(this,arguments); }; }

/* 26.11 (UX audit): the night-2 lesson task follows the lamp - it does not ask for BRIGHT when BRIGHT is already on */
Object.assign(STR.ru,{v6_taskLightOn:'«Яркий» горит — держи, пока он не отступит', v6_taskLightOnS:'следи за нагревом: перегреешь — лампа погаснет'});
Object.assign(STR.en,{v6_taskLightOn:'BRIGHT is on — hold it until he backs off', v6_taskLightOnS:'watch the heat: overheat it and the lamp goes out'});
{ const o=tueTask; tueTask=function(){ const P=S&&S.tue&&S.tue.v5; if(P&&P.phase==='learn'&&lampMode('window')==='BOOST') return {t:T('v6_taskLightOn'), s:T('v6_taskLightOnS')}; return o(); }; }

/* 26.11: the forced menu song (finale) stops forcing once a night starts; in the menu it plays on by itself */
{ const o=begin; begin=function(){ if(typeof MM!=='undefined') MM.force=false; return o.apply(this,arguments); }; }

/* 26.11 (author's reference): night 1 has no lights / smart home - instead of an empty band the lower row shows one
   panel: what moderation is, the keys, the stream numbers. It lives while #stage has .n1soft (all of night 1). */
const N1P_TXT={ ru:{h:'Модерация чата', p:'Удаляй токсичные и подозрительные сообщения, чтобы Мия была в безопасности.', sel:'Наведи на сообщение', ban:'Убрать его из чата', rec:'Снимок, пока он в кадре',
    click:'мышь', banK:'Бан', st:'Статистика стрима', vw:'зрителей', air:'в эфире'},
  en:{h:'Chat moderation', p:'Remove toxic and suspicious messages to keep Mia safe.', sel:'Hover a message', ban:'Remove it from chat', rec:'Snapshot while he is on screen',
    click:'mouse', banK:'Ban', st:'Stream stats', vw:'viewers', air:'on air'} };
function n1PanelTick(){ const scr=$('screen'), st=$('stage'); if(!scr||!st) return; let el=$('n1Panel');
  const on=st.classList.contains('n1soft')&&!!S;
  if(!el){ if(!on) return; el=document.createElement('div'); el.id='n1Panel'; scr.appendChild(el); }
  const L=N1P_TXT[LANG]||N1P_TXT.en;
  if(el.dataset.lang!==LANG){ el.dataset.lang=LANG;
    el.innerHTML=`<div class="n1p-a"><svg class="i"><use href="#i-chat"/></svg><div><b>${esc(L.h)}</b><p>${esc(L.p)}</p></div></div>
      <div class="n1p-k"><div><kbd class="w">${esc(L.click)}</kbd><span>${esc(L.sel)}</span></div><div><kbd class="w b">${esc(L.banK)}</kbd><span>${esc(L.ban)}</span></div><div class="n1p-rec"><kbd>R</kbd><span>${esc(L.rec)}</span></div></div>
      <div class="n1p-s"><b><svg class="i"><use href="#i-signal"/></svg>${esc(L.st)}</b><div><span><svg class="i"><use href="#i-eye"/></svg><em class="vw"></em> ${esc(L.vw)}</span>
        <span><svg class="i" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M12 7.5V12l3 2" fill="none" stroke="currentColor" stroke-width="1.6"/></svg><em class="air"></em> ${esc(L.air)}</span></div></div>`; }
  el.classList.toggle('on',on); if(!on) return;
  el.classList.toggle('rec',!st.classList.contains('n1noRec'));
  const v=(typeof fxViewers==='function'?fxViewers():S.viewers|0).toLocaleString(LANG==='ru'?'ru-RU':'en-US'), t=Math.max(0,S.t|0), a=String(t/60|0).padStart(2,'0')+':'+String(t%60).padStart(2,'0');
  const vw=el.querySelector('.vw'), ai=el.querySelector('.air'); if(vw.textContent!==v) vw.textContent=v; if(ai.textContent!==a) ai.textContent=a; }
setInterval(()=>{ try{ n1PanelTick(); }catch(e){} },250);

/* ---------- 26.11, block 2: hint levels. Once the player has used a tool, the task line stops naming its button -
   only the goal stays («Сними его», «Держи чат»). Where he is shows only on the lamp («● Движение») and in the picture:
   the big «ОН У ДВЕРИ / ЗА СПИНОЙ» captions show once ever, then never again. ---------- */
function v6Did(){ const P=PROG.ch1||(PROG.ch1={k:[]}); return P.did||(P.did={}); }
function v6Learn(k){ const D=v6Did(); if(D[k]) return; D[k]=1; try{ saveProg(); }catch(e){} }
{ const o=v6Evidence; v6Evidence=function(){ v6Learn('rec'); return o.apply(this,arguments); }; }
{ const o=ban; ban=function(id){ const m=S&&S.chat.find(x=>x.id===id); const r=o.apply(this,arguments); if(m&&m.banned&&m.type!=='normal') v6Learn('ban'); return r; }; }
{ const o=setLamp; setLamp=function(z,mode){ const r=o.apply(this,arguments); if(S&&S.running&&mode==='BOOST') v6Learn('boost'); return r; }; }
{ const o=toggleBlinds; toggleBlinds=function(){ const was=S&&S.blinds&&S.blinds.closed; const r=o.apply(this,arguments); if(S&&!was&&S.blinds.closed) v6Learn('blinds'); return r; }; }
{ const o=smartHome; smartHome=function(k){ const c=S&&S.sh[k]; const r=o.apply(this,arguments); if(S&&k==='dog'&&S.sh.dog>0&&!(c>0)) v6Learn('dog'); return r; }; }
const V6_HINT_KEYS=[['rec',/Снимок|Snapshot|\(R\)/],['ban',/[Бб]ан|[Bb]an\b/],['boost',/Яркий|BRIGHT/],['blinds',/жалюзи|blinds/i],['dog',/лай|bark/i]];
function v6Learned(text){ const D=v6Did(); return V6_HINT_KEYS.some(([k,re])=>D[k]&&re.test(text)); }
function v6Needs(text){ return V6_HINT_KEYS.some(([k,re])=>re.test(text)); }
Object.assign(STR.ru,{v6_goalWin:'Не подпусти его к окну'}); Object.assign(STR.en,{v6_goalWin:'Keep him off the window'});
addEventListener('load',()=>{ const o=taskNow; taskNow=function(){ const k=o.apply(this,arguments); if(!k||!S||!v6Ch1()) return k;
    let t=k.t||'', s=k.s||'';
    if(s){ s=s.split(' · ').filter(c=>!v6Learned(c)&&!(typeof toolOpen==='function'&&!toolOpen('blinds')&&/жалюзи|blinds/i.test(c))).join(' · '); }   /* no blinds before Wednesday */
    if(t&&v6Learned(t)&&v6Needs(t)) t=/окн|window/i.test(t)?T('v6_goalWin'):t.split(/ — | - /)[0];
    return Object.assign({},k,{t,s}); }; });   /* layout.js (taskNow) loads after this file */
{ const o=floaty; floaty=function(t){ if(S&&v6Ch1()&&(t===T('f_door')||t===T('f_behind')||t===T('f_closet'))){ const D=v6Did(), key='loc_'+(t===T('f_door')?'door':t===T('f_closet')?'closet':'behind'); if(D[key]) return; D[key]=1; try{ saveProg(); }catch(e){} } return o.apply(this,arguments); }; }
addEventListener('load',()=>{ const b=$('actBlinds'); if(b) b.onclick=()=>toggleBlinds(); });   /* game.js bound the old function */
/* 26.11: the strip under the camera is the front of her desk (art by the author); set here so the path is relative to the page */
{ const sp=$('streamPanel'); if(sp&&!$('deskStrip')){ const d=document.createElement('div'); d.id='deskStrip'; d.setAttribute('aria-hidden','true'); d.style.backgroundImage='url("v2/ch1/desk_strip.jpg")'; sp.appendChild(d); } }

/* 26.11 (author): chat lines are not clickable - hovering shows «Бан» on the right, only that button works */
list.addEventListener('click',e=>{ if(!e.target.closest('button')){ e.stopImmediatePropagation(); } },true);
/* 26.11: evidence photos were empty when the game runs from a local file (file:// - the canvas cannot be read back into
   a picture). The clip still keeps the canvas itself (clip.cv): show that wherever the picture is missing. */
function v6CvCopy(cv){ const c=document.createElement('canvas'); c.width=cv.width; c.height=cv.height; c.getContext('2d').drawImage(cv,0,0); c.className='v6cv'; return c; }
addEventListener('load',()=>{ if(typeof clipsRender!=='function') return; const o=clipsRender; clipsRender=function(i){ o.apply(this,arguments); try{ const L=(S&&S.clips)||[], box=$('clipsView');
    box.querySelectorAll('.cv-item').forEach(b=>{ const c=L[+b.dataset.cv]; const ph=b.querySelector('i'); if(c&&!c.img&&c.cv&&ph) ph.replaceWith(v6CvCopy(c.cv)); });
    const big=box.querySelector('.cv-big'); if(big&&i!=null&&L[i]&&!L[i].img&&L[i].cv&&!big.querySelector('.cv-imgw')){ const w=document.createElement('div'); w.className='cv-imgw'; w.appendChild(v6CvCopy(L[i].cv)); big.prepend(w); } }catch(e){} }; });

/* 26.11 (author): the main screamer frame gets the camera's look (noise, scanlines, a little colour bleed), lighter than her VHS */
{ const o=v6Screamer; v6Screamer=function(){ const r=o.apply(this,arguments); const v=$('video'); if(v){ let fx=$('v6ScareFx'); if(!fx){ fx=document.createElement('div'); fx.id='v6ScareFx'; v.appendChild(fx); }
    fx.classList.remove('on'); void fx.offsetWidth; fx.classList.add('on'); } return r; }; }

/* The pane breaks once. The largest pieces fall to the bottom of the frame. */
function v6BreakWindow(){
  if(S.ch1Broken) return;
  S.ch1Broken=true;
  const shards=Array.from({length:13},()=>({
    x:rnd(.32,.68), y:rnd(.43,.61), vx:rnd(-1.45,1.45), vy:rnd(-.9,-.15),
    size:rnd(.04,.15), skew:rnd(-.45,.48), angle:rnd(-Math.PI,Math.PI), spin:rnd(-6,6)
  }));
  S.v6Glass={at:S.t,shards};
}
function v6GlassFx(c){
  const [left,right]=WV2.geo.colL, top=155, bottom=349;
  const X=wvX(left), Y=wvY(top), W=wvX(right)-X, H=wvY(bottom)-Y;
  const shot=S.v6Glass, age=shot?Math.max(0,S.t-shot.at):Infinity;
  c.save();
  /* Clip to the middle pane. The two horizontal rails slope down to the right. */
  c.beginPath();
  c.moveTo(X,Y); c.lineTo(X+W,wvY(177)); c.lineTo(X+W,Y+H); c.lineTo(X,wvY(320));
  c.closePath(); c.clip();
  if(age<.085){
    c.strokeStyle='rgba(232,243,255,.7)'; c.lineWidth=.33;
    const centerX=X+W*.49, centerY=Y+H*.52;
    c.beginPath();
    for(const [x,y] of [[.1,.31],[.84,.24],[1,.59],[.73,.81],[.23,.94],[0,.58]]){
      c.moveTo(centerX,centerY); c.lineTo(centerX+(x-.49)*W*.54,centerY+(y-.52)*H*.38); c.lineTo(X+x*W,Y+y*H);
    }
    c.stroke();
  } else {
    if(V6.img.glass){ c.globalAlpha=.8; c.drawImage(V6.img.glass,X,Y,W,H); c.globalAlpha=1; }
    if(shot){
      const t=age-.085;
      for(const s of shot.shards){
        const land=(-s.vy+Math.sqrt(s.vy*s.vy+4.8*(.89-s.y)))/2.4;
        const flight=Math.min(t,land), x=X+W*(s.x+s.vx*flight), y=Y+H*(s.y+s.vy*flight+1.2*flight*flight);
        const size=s.size*W;
        c.save(); c.translate(x,y); c.rotate(t<land?s.angle+s.spin*flight:.14*s.skew);
        c.fillStyle=t<land?'rgba(172,204,233,.48)':'rgba(157,184,212,.30)';
        c.strokeStyle='rgba(226,241,255,.52)'; c.lineWidth=.24;
        c.beginPath(); c.moveTo(-size*.55,size*.17); c.lineTo(size*.68,size*s.skew); c.lineTo(-size*.16,-size*.56); c.closePath();
        c.fill(); c.stroke(); c.restore();
      }
    }
  }
  c.restore();
}

/* 26.11 (author): Mia leaves through her doorway like a person - no fading out: she walks behind the right door jamb
   and the wall hides her (the picture is clipped at the jamb). Replaces the version above (same name, declared later). */
const V6_JAMB=1;   /* the doorway sits at the right edge of the picture: she walks out through it and the frame edge hides her */
function v6DoorMia(c,layer){ const Q=S&&S.wed&&S.wed.priv; if(layer==='back'&&!(Q&&Q.mia==='corridor')) return; if(!Q||!S.running) return; let im=null, fx=0, a=1, t;
  if(Q.mia==='toDoor'){ t=1-Math.max(0,Q.miaT)/TP.toDoor; im=V6.img.dgo; fx=V6D.x0+(V6D.xd-V6D.x0)*t; a=Math.min(1,t*3); }
  else if(Q.mia==='atDoor'){ im=V6.img.dwait; fx=V6D.xd; }
  else if(Q.mia==='corridor'){ t=1-Math.max(0,Q.miaT)/TP.corridor; im=V6.img.dgo; if(typeof DV2!=='undefined') DV2.manual=1;
    if(layer!=='front'||!im) return; const h0=H*V6D.h*.92, w0=h0*im.width/im.height, end=V6_JAMB+w0/2/W+.01;
    fx=V6D.xd+(end-V6D.xd)*Math.min(1,t*1.15); }
  if(!im||a<=0) return; const h=H*V6D.h*(im===V6.img.dgo?.92:1), w=h*im.width/im.height, x=W*fx-w/2, y=H*V6D.foot-h;
  c.save(); if(Q.mia==='corridor'){ c.beginPath(); c.rect(0,0,W*V6_JAMB,H); c.clip(); }
  c.globalAlpha=a; try{ c.filter='brightness(.62) saturate(.85)'; }catch(e){} c.drawImage(im,x,y,w,h); c.restore(); }
Object.assign(STR.ru,{wed_awayPc:'Мия вышла из комнаты. Она всё ещё на звонке — просто больше не видит экран.'});
Object.assign(STR.en,{wed_awayPc:'Mia has left the room. She is still on the call — she just can\'t see the screen any more.'});

/* 26.11 (author): the call is a real conversation where the player is looking - on the camera, not in the chat column.
   The call never picks itself up; «Принять», her questions and «К двери / Жди / Выходи» are big buttons at the bottom of
   the picture. The buttons in the call panel on the right stay as they were (mirrored), the log stays there too. */
Object.assign(STR.ru,{v6_rYes:'Да, вижу', v6_rHold:'Держу его светом', v6_rOk:'Понял', v6_accept:'Принять звонок'});
Object.assign(STR.en,{v6_rYes:'Yes, I see it', v6_rHold:'I\'m holding him with the light', v6_rOk:'Got it', v6_accept:'Answer the call'});
function v6ReplyBox(){ const v=$('video'); if(!v) return null; let b=$('v6Reply'); if(!b){ b=document.createElement('div'); b.id='v6Reply'; b.hidden=true; v.appendChild(b); } return b; }
function v6Ask(opts){ const b=v6ReplyBox(); if(!b) return; b.innerHTML=''; b.className='ask'; b.hidden=false;
  for(const o of opts){ const k=document.createElement('button'); k.type='button'; k.className='v6r'+(o.main?' main':''); k.textContent=o.label;
    k.onclick=()=>{ if(paused) return; b.hidden=true; b.innerHTML=''; b.className=''; o.fn&&o.fn(); }; b.appendChild(k); } }
function v6AskClear(){ const b=$('v6Reply'); if(b&&b.className==='ask'){ b.hidden=true; b.innerHTML=''; b.className=''; } }
{ const o=wedTick; wedTick=function(dt){ const Q=S&&S.wed&&S.wed.priv; if(Q&&Q.phase==='ring') Q.ringAt=S.t;   /* never auto-accept: «Принять» in the call panel */
    return o(dt); }; }
/* the brief: she asks, you answer by hand */
function wedCallAccept(){ const P=S&&S.wed&&S.wed.priv; if(!P||P.phase!=='ring') return; hintClear(); P.phase='brief'; wedSave('call',true);
  $('stage').classList.add('wed-call'); const lv=document.querySelector('.streamhead .live'); if(lv) lv.textContent=T('wed_callTag'); S.tox=0; S.ch1Tense=true;
  wedCallPanel('call'); v4Spk(true); v5Panel();
  const g=S, ok=()=>S===g&&S.running&&S.wed&&S.wed.priv, say=(i,k)=>{ wedMia('C'+i,T(k)); S.v6Talk=S.t+1.6; };
  later(()=>{ if(!ok()) return; say(0,'v4_c1');
    later(()=>{ if(ok()) v6Ask([{label:T('v6_rYes'),main:1,fn:()=>{ if(!ok()) return; wedCallLog('mod',T('v4_c2'));
      later(()=>{ if(!ok()) return; say(2,'v4_c3');
        later(()=>{ if(!ok()) return; say(3,'v4_c4');
          later(()=>{ if(ok()) v6Ask([{label:T('v6_rHold'),main:1,fn:()=>{ if(!ok()) return; wedCallLog('mod',T('v6_rHold').toLowerCase());
            const R=S.wed.priv; R.phase='play'; R.holdAt=S.t; S.ch1Cp='F'; wedCallSync();
            later(()=>{ const U=S&&S.wed&&S.wed.priv; if(U&&U.phase==='play'){ wedMia('H2',T('v4_h2')); S.v6Talk=S.t+1.6; } },2600); }}]); },900); },1700+T('v4_c3').length*40); },700); }}]); },900); },600); }
/* play: «К двери / Жди / Выходи» mirrored on the camera, same state as the panel buttons */
function v6CmdMirror(){ const Q=S&&S.wed&&S.wed.priv, b=$('v6Reply'); if(!b) return;
  const on=!!(Q&&Q.phase==='play'&&S.running&&$('stage').classList.contains('wed-call'));
  if(!on){ if(b.className==='cmd'){ b.hidden=true; b.innerHTML=''; b.className=''; } return; }
  if(b.className==='ask'||b.className==='ring') return;
  const src=[...document.querySelectorAll('#privChat .pc-cmd [data-c]')].filter(x=>x.dataset.c!=='next');
  if(b.className!=='cmd'){ b.className='cmd'; b.innerHTML=''; for(const x of src){ const k=document.createElement('button'); k.type='button'; k.className='v6r'; k.dataset.c=x.dataset.c; k.onclick=()=>wedPrivCmd(x.dataset.c); b.appendChild(k); } }
  for(const x of src){ const k=b.querySelector(`[data-c="${x.dataset.c}"]`); if(!k) continue; if(k.textContent!==x.textContent) k.textContent=x.textContent; k.disabled=x.disabled; k.hidden=x.hidden; k.classList.toggle('main',!x.disabled); }
  b.hidden=false; }
setInterval(()=>{ try{ v6CmdMirror(); }catch(e){} },120);
{ const o=wedPrivReset; wedPrivReset=function(){ const b=$('v6Reply'); if(b){ b.hidden=true; b.innerHTML=''; b.className=''; } return o.apply(this,arguments); }; }
/* 26.11: no blinds before Wednesday - the heat card on night 2 does not mention them */

/* 26.11 (author, later): everything of the final call lives in the right window - nothing on the camera.
   Her questions and your answers («Принять», «Да, вижу», «Держу его светом») are buttons in the call panel;
   «К двери / Жди / Выходи» stay where they were; her lines go only to the call log (no subtitles over the picture);
   the conversation after she is safe opens in the same right column, not over the whole screen. */
function v6ReplyBox(){ const c=$('privChat'); if(!c) return null; let b=c.querySelector('.pc-ask'); if(!b){ b=document.createElement('div'); b.className='pc-ask'; b.hidden=true; const cmd=c.querySelector('.pc-cmd'); if(cmd) c.insertBefore(b,cmd); else c.appendChild(b); } return b; }
function v6Ask(opts){ const b=v6ReplyBox(); if(!b) return; b.innerHTML=''; b.hidden=false; c6AskOn(true);
  for(const o of opts){ const k=document.createElement('button'); k.type='button'; k.className='pbtn v6r'+(o.main?' main':''); k.textContent=o.label;
    k.onclick=()=>{ if(paused) return; b.hidden=true; b.innerHTML=''; c6AskOn(false); o.fn&&o.fn(); }; b.appendChild(k); } }
function c6AskOn(on){ const c=$('privChat'); if(c) c.classList.toggle('asking',!!on); }
function v6CmdMirror(){ const r=$('v6Reply'); if(r) r.remove(); }   /* the on-camera copy is gone */
{ const o=wedTick; wedTick=function(dt){ const r=$('v6Reply'); if(r) r.remove(); return o(dt); }; }
/* no subtitles during the call; anything she says there lands in the log */
{ const o=say; say=function(key,text,cool){ const cap=$('caption'), was=cap?cap.innerHTML:'', r=o.apply(this,arguments);
    try{ const st=$('stage'); if(S&&st&&st.classList.contains('wed-call')&&S.wed&&S.wed.priv&&!/^priv/.test(String(key||''))&&text&&cap&&cap.innerHTML!==was&&$('pcLog')) wedCallLog('mia',text); }catch(e){}   /* only lines she really said */
    return r; }; }
/* the talk after the call: docked into the right column */
{ const o=dmShow; dmShow=function(script,done,opt){ const r=o.apply(this,arguments); try{ const w=$('dmWin'), dock=!!(S&&S.night&&S.night.key==='wed'&&opt&&opt.who===T('wed_phoneWho')), ch=$('chat');
    if(w){ if(dock&&ch&&w.parentElement!==ch) ch.appendChild(w); else if(!dock&&w.parentElement!==$('stage')) $('stage').appendChild(w); w.classList.toggle('dock',dock); } }catch(e){} return r; }; }

/* 26.11 (author): the face screamer (half a second, his face right in the middle of the picture - «as if it is our face»):
   the new figure from the finale art, waist-up, his own glowing eyes. v2/ch1/stalker_behind2.png. */
const V6_BEYE=[.505,.282];   /* where his eyes are in that picture */
{ const i=new Image(); i.onload=()=>V6.img.behind=i; i.src='v2/ch1/stalker_behind2.png'; }
/* (26.11) not behind her any more - the author meant the face screamer, see render.js S.fxFace */

/* 27.11 graphics A1: Mia moves in Chapter 1 too. render.js miaMoRect (breathing, a start when he shows up, a lean toward
   the window / door she looks at, the panic shiver) ran only on Friday or with S.miaMove - every ch1 night reset it to false,
   so she was a still picture. The chair and keyboard are separate layers (mia-v2.js), only her figure moves.
   Off for the outro (he sits there). Full frames (turn*, phone*) stay still by design (mia-v2.js). */
/* a live Chapter 1 night only: not the menu (it builds a Monday state that is not running), not Friday (also mod2) */
const V6_BREATH=1;
function v6Live(){ return !!(S&&S.running&&v6Ch1()&&!(typeof friOn==='function'&&friOn())); }
{ const o=miaMoOn; miaMoOn=function(){ return o() || (v6Live()&&!(S.v6Outro>0)); }; }
/* plus a slow sway while she is calm (two slow sines, under a quarter of a feed pixel) - she sits, she does not stand frozen */
{ const o=miaMoRect; miaMoRect=function(r){ const q=o(r); if(!v6Live()||!miaMoOn()) return q;
    /* 28.11 (author: «the ear breaks when she breathes»): the still chair layer keeps a thin old outline of her; breathing
       lifted her head 3-4 device px and that outline showed as a second edge. Fixed by the clean chair layer
       (tools/chair-build.cjs); V6_BREATH scales the breath stretch (1 = render.js as is), the height grows from the desk line */
    const desk=163.4, h=r[3]+(q[3]-r[3])*V6_BREATH, y=desk-(desk-q[1])*h/q[3];
    /* 28.11 (author: «random shifts of Mia left and right - remove»): no horizontal motion at all in Chapter 1 - no lean
       toward him, no sway, no Tuesday «moved away from the window». She breathes and starts (vertical) only. */
    return [r[0], y, q[2], h]; }; }

/* 27.11 graphics A2: the lamps light HER, not only the room. A warm side light from the window lamp (screen-left) and the
   door lamp (screen-right), a soft top light from the closet lamp behind her; BRIGHT is stronger, a dead lamp gives nothing,
   the flicker carries over. When he is close with red eyes, a red edge on the side he is at.
   Drawn into mia-v2's composite (her figure + the still chair) and clipped to its alpha, blended with «screen» -
   so nothing glows outside her outline. Called from mia-v2.js right before the composite goes onto the feed. */
const V6_LIT={ win:[255,146,64,.5], door:[255,158,78,.42], top:[255,170,205,.2], red:[255,30,50,.9], op:'screen' };   /* strong: the room's darkness pass comes after and takes most of it */
/* full frames (turn*, phone*) get no light - see mia-v2.js */
/* the light levels now, or null when nothing would show */
function v6LitLv(){ if(!v6Live()||!S.lamps||typeof lampMode!=='function') return null;
  const lv=z=>{ const L=S.lamps[z]; if(!L) return 0; return ({DEAD:0,DIM:.05,STABLE:.22,BOOST:1}[lampMode(z)]||0)*(L.flick==null?1:L.flick); };   /* NORMAL barely shows (a haze otherwise), BRIGHT clearly does */
  const st=S.st, o={ wl:lv('window'), dl:lv('door'), cl:lv('closet'), red: st&&st.red&&st.stage!=='hidden'&&st.p>.5 ? Math.min(1,(st.p-.5)*2.2) : 0 };
  return (o.wl+o.dl+o.cl<.05 && !o.red) ? null : o; }
function v6MiaLight(q,bx,by,bw,bh){ const lit=v6LitLv(); if(!lit) return;
  const {wl,dl,cl,red}=lit, st=S.st;
  const cv=q.canvas, M=V6.lcm||(V6.lcm=new WeakMap()), L=M.get(cv)||(M.set(cv,document.createElement('canvas')),M.get(cv)); if(   /* one light buffer per target canvas: no reallocation every frame */L.width!==cv.width||L.height!==cv.height){ L.width=cv.width; L.height=cv.height; }
  const g=L.getContext('2d'), rgba=(c,a)=>`rgba(${c[0]},${c[1]},${c[2]},${Math.max(0,a)})`;
  g.setTransform(1,0,0,1,0,0); g.globalCompositeOperation='source-over'; g.clearRect(0,0,L.width,L.height); g.setTransform(q.getTransform());
  /* strongest on the outer edge of her figure (x0), quickly weaker, gone by x1: reads as light from that side, not a haze */
  const side=(x0,x1,c,a)=>{ if(a<=.003) return; const gr=g.createLinearGradient(x0,0,x1,0); gr.addColorStop(0,rgba(c,a)); gr.addColorStop(.35,rgba(c,a*.45)); gr.addColorStop(1,rgba(c,0)); g.fillStyle=gr; g.fillRect(bx,by,bw,bh); };
  side(bx+bw*.2,bx+bw*.58,V6_LIT.win,V6_LIT.win[3]*wl);   /* her figure spans ~.2-.8 of the frame */
  side(bx+bw*.8,bx+bw*.42,V6_LIT.door,V6_LIT.door[3]*dl);
  if(cl>.003){ const gr=g.createLinearGradient(0,by,0,by+bh*.42); gr.addColorStop(0,rgba(V6_LIT.top,V6_LIT.top[3]*cl)); gr.addColorStop(1,rgba(V6_LIT.top,0)); g.fillStyle=gr; g.fillRect(bx,by,bw,bh); }
  if(red){ const z=st.stage, a=V6_LIT.red[3]*red;
    if(z==='window') side(bx+bw*.2,bx+bw*.45,V6_LIT.red,a); else if(z==='door') side(bx+bw*.8,bx+bw*.55,V6_LIT.red,a);
    else { const gr=g.createLinearGradient(0,by,0,by+bh*.4); gr.addColorStop(0,rgba(V6_LIT.red,a*.8)); gr.addColorStop(1,rgba(V6_LIT.red,0)); g.fillStyle=gr; g.fillRect(bx,by,bw,bh); } }
  g.setTransform(1,0,0,1,0,0); g.globalCompositeOperation='destination-in'; g.drawImage(cv,0,0); g.globalCompositeOperation='source-over';
  q.save(); q.setTransform(1,0,0,1,0,0); q.globalCompositeOperation=V6_LIT.op; q.drawImage(L,0,0); q.restore(); }
/* the typing fingers (typing-v1.js) are patches of the unlit picture drawn over her lit hands: while a lamp lights her,
   they are drawn into a feed-size buffer first and lit the same way, then copied onto the feed */
addEventListener('load',()=>{ if(typeof typDraw!=='function') return; const o=typDraw;
  typDraw=function(c){ if(!v6LitLv()||!TYP.strokes.length||typeof DSK1==='undefined') return o(c);
    const F=V6.typF||(V6.typF=document.createElement('canvas')); if(F.width!==c.canvas.width||F.height!==c.canvas.height){ F.width=c.canvas.width; F.height=c.canvas.height; }
    const f=F.getContext('2d'); f.setTransform(1,0,0,1,0,0); f.clearRect(0,0,F.width,F.height); f.setTransform(c.getTransform()); f.filter='none';
    o(f); const R=DSK1.last||mv2Rect(); v6MiaLight(f,R[0],R[1],R[2],R[3]);
    c.save(); c.setTransform(1,0,0,1,0,0); c.drawImage(F,0,0); c.restore(); }; });

/* ================= 28.11 release review (docs/RELEASE_REVIEW_2026-11-28.md): texts A1-A9, logic A4/B1/B3/B8, PC-only screen ================= */
Object.assign(STR.ru,{ wed_cmdGoSay:'к двери. жди моей команды',
  keys:'1 окно · 2 шкаф · 3 дверь — Яркий/Обычный · R снимок · X бан · B жалюзи · Z лай/колонка · Esc пауза',
  v6_n1Count:'Снимки за ночь: {n}/{goal}', v6_evTotal:'Всего улик: {n}/{goal}',
  v6_s_photo:'Он у неё в квартире, а она не замечает. Жми «Снимок» (R), пока он в кадре. Цель этой ночи — пять снимков. Сохраняй кадры и дальше, а если найдёшь записку — сними и её. Вдруг пригодится. Перезарядка — 4 с.',
  v4_taskRedS:'Закрой жалюзи (B). Лай (Z) даст время.',
  v6_s_light:STR.ru.v6_s_light+' Одновременно ярко горит только одна лампа.' });
Object.assign(STR.en,{ wed_cmdGoSay:'to the door. wait for my command',
  keys:'1 window · 2 closet · 3 door — BRIGHT/NORMAL · R snapshot · X ban · B blinds · Z bark/speaker · Esc pause',
  v6_n1Count:'Tonight’s snapshots: {n}/{goal}', v6_evTotal:'Total evidence: {n}/{goal}',
  v6_s_photo:'He is in her flat and she doesn\'t notice. Hit "Snapshot" (R) while he is on screen. Aim for five shots tonight. Keep saving shots on later nights, and if you find a note, photograph it too. It could come in handy. Snapshot cooldown: 4 s.',
  v4_taskRedS:'Close the blinds (B). Bark (Z) buys time.',
  v6_s_light:STR.en.v6_s_light+' Only one lamp can be BRIGHT at a time.',
  v5_taskN2:'Watch the window, closet and door; keep chat under control', v6_goalWin:'Keep him away from the window',
  v4_shop:'Reply from the "Peony" shop\n"The order was paid for through the NyanBun channel moderator\'s account. Note: deliver during the stream."' });
/* A4: the climax pool shouts about the glass / the hallway before it happens - those lines wait for S.ch1Broken / the 'seen' phase */
Object.assign(STR.ru,{v6_cpPre:['он у окна','мия, отойди от окна','модер, сделай что-нибудь','ЗВОНИТЕ В ПОЛИЦИЮ','мия беги','господи']});
Object.assign(STR.en,{v6_cpPre:['he\'s at the window','mia, get away from the window','mod, do something','CALL THE POLICE','mia run','oh my god']});
{ const o=pickNormal; pickNormal=function(){ const r=o.apply(this,arguments); if(!S||!v6Ch1()) return r; const P=S.wed&&S.wed.v5;
    const glass=['СТЕКЛО','он разбил окно??','THE GLASS','did he break the window??'], hall=['она его видит','в коридоре!!','she sees him','in the hallway!!'];
    if((glass.includes(r)&&!S.ch1Broken)||(hall.includes(r)&&!(P&&P.phase==='seen'))) return freshLine((STR[LANG]||STR.ru).v6_cpPre,'v6pre');
    return r; }; }
/* B1: with high panic night 2 skips the tea branch - the note (needed for the strong ending) shows in play2 instead */
{ const o=tueTick; tueTick=function(dt){ o(dt); const P=S&&S.running&&S.tue&&S.tue.v5; if(!P||!P.noTea||P.noteShown||P.phase!=='play2') return;
    if(PROG.ch1&&PROG.ch1.note){ P.noteShown=true; return; }
    if(P.back!=null&&S.t-P.back>6&&!S.v6G&&!S.v6Note){ P.noteShown=true; v6NoteShow(); } }; }
/* B3: evidence progress n/8 and the note in the task line of nights 2-3 and in the night summary */
function v6EvTag(){ const n=Math.min((PROG.ch1&&PROG.ch1.ev)||0,V6_STRONG), nt=!!(PROG.ch1&&PROG.ch1.note);
  return T('v6_evTotal',{n,goal:V6_STRONG})+(nt?' · '+(LANG==='ru'?'записка ':'note ')+'✓':''); }   /* 01.12 (playtest 3): «записка —» read as a bug; the note shows only once found */
{ const o=tueTask; tueTask=function(){ const r=o.apply(this,arguments); if(!r||!S||!v6Ch1()) return r; return {t:r.t, s:(r.s?r.s+' · ':'')+v6EvTag()}; }; }
{ const o=wedTask; wedTask=function(){ const r=o.apply(this,arguments); if(!r||!S||!v6Ch1()||(S.wed&&S.wed.priv)) return r; return {t:r.t, s:(r.s?r.s+' · ':'')+v6EvTag()}; }; }
{ const o=showEnd; showEnd=function(reason){ o.apply(this,arguments); if(!S||!v6Ch1()) return; const el=$('endWhisper'); if(!el) return;
    const n=Math.min((PROG.ch1&&PROG.ch1.ev)||0,V6_N1GOAL);
    const count=S.night.key==='mon'?T('v6_n1Count',{n,goal:V6_N1GOAL}):v6EvTag();
    el.textContent=[el.textContent,count].filter(Boolean).join(' · '); }; }
/* B8: a teach card never leaves the screen (short laptop screens) */
{ const o=v6Teach; v6Teach=function(){ const r=o.apply(this,arguments); if(!r) return r; const card=document.querySelector('#v6Teach .v6card'), sc=$('screen'); if(!card||!sc) return r;
    const W2=sc.offsetWidth, H2=sc.offsetHeight, cw=card.offsetWidth, ch=card.offsetHeight, L=parseFloat(card.style.left), Tp=parseFloat(card.style.top);
    if(!isNaN(L)) card.style.left=Math.max(12,Math.min(W2-cw-12,L))+'px'; if(!isNaN(Tp)) card.style.top=Math.max(12,Math.min(H2-ch-12,Tp))+'px';
    const B=parseFloat(card.style.bottom); if(isNaN(Tp)&&!isNaN(B)) card.style.bottom=Math.max(12,Math.min(H2-ch-12,B))+'px'; return r; }; }
/* C: phones/tablets are not supported in the jam build - a full-screen notice (narrow laptop windows are NOT blocked) */
addEventListener('load',()=>{ const mm=q=>!!(window.matchMedia&&matchMedia(q).matches);   /* phone/tablet = a coarse pointer and no mouse/touchpad at all; touch-screen laptops keep a fine pointer */
  if(!(mm('(pointer:coarse)')&&!mm('(any-pointer:fine)'))) return; const d=document.createElement('div'); d.id='pcOnly';
  d.style.cssText='position:fixed;inset:0;z-index:99999;background:#0b0710;color:#eee;display:flex;align-items:center;justify-content:center;text-align:center;padding:24px;font:600 18px/1.5 system-ui,sans-serif';
  const ru=typeof LANG!=='undefined'&&LANG==='ru';
  d.innerHTML=(ru?'<div><p><b>THE MODERATOR</b> — игра для компьютера и ноутбука.<br>Откройте её на ПК.</p><p style="font-size:14px;opacity:.7">Управление рассчитано на мышь и клавиатуру.</p>':'<div><p><b>THE MODERATOR</b> is made for PC and laptop.<br>Please open it on a computer.</p><p style="font-size:14px;opacity:.7">The controls need a mouse and keyboard.</p>')
    +`<button type="button" style="margin-top:14px;background:none;border:1px solid #666;color:#bbb;border-radius:8px;padding:8px 14px;font:14px system-ui,sans-serif">${ru?'Всё равно играть':'Play anyway'}</button></div>`;
  d.querySelector('button').onclick=()=>d.remove(); document.body.appendChild(d); });
/* Let the scripted Monday sign-off finish even if the clock reaches midnight. */
addEventListener('load',()=>{ const o=endGame; endGame=function(reason){ const P=S&&S.mon&&S.mon.v6; if(reason==='win'&&P&&S.night.key==='mon'&&!P.ended) return; return o.apply(this,arguments); }; });
/* review 28.11: the returned snapshot never survives into the next night */
{ const o=resetScreens; resetScreens=function(){ const e=$('v6Ret'); if(e) e.remove(); $('video').classList.remove('v6-night-close'); $('stage').classList.remove('v6-mod-locked'); return o.apply(this,arguments); }; }

/* ================= 28.11 jam hooks: he knows YOU (the moderator) =================
   1 night 3: banning him hands HIM the mod rights for 8 s (SHIFT); 2 night 2: he sends your own snapshot back;
   3 lines about the player's own actions / local time; 4 the menu after the finale: he sits in her chair;
   5 night 2: a banned line of his flickers «i'm still here»; 6 the motif «took me a long time to choose» (peonies → flat → you) */
Object.assign(STR.ru,{ v6_hjSys:'⚠ Права модератора переданы: Stranger_99', v6_hjHim:'спасибо. дальше я сам. тебя я тоже выбирал долго, модер',
  v6_hjBack:'Права модератора восстановлены', v6_hjDel:'удалено модератором Stranger_99',
  v6_still:'я всё равно здесь', v6_retH:'ЛС · {u} → тебе', v6_retT:'хороший кадр. оставь себе — у меня таких много',
  v6_kBans:'{n} бана. ты думаешь обо мне чаще, чем она', v6_kCol:'ещё снимок. уже {n}. ты собираешь меня, модер?', v6_kTime:'у тебя тоже уже {t}. не спится?',
  v6_motif:'эту квартиру я тоже выбирал долго', v6_menuHim:'мия вышла. ты ещё здесь', v6_menuView:'NyanBun · 1 зритель' });
Object.assign(STR.en,{ v6_hjSys:'⚠ Moderator rights transferred to: Stranger_99', v6_hjHim:'thanks. i\'ll take it from here. took me a long time to choose you too, mod',
  v6_hjBack:'Moderator rights restored', v6_hjDel:'removed by moderator Stranger_99',
  v6_still:'i\'m still here', v6_retH:'DM · {u} → you', v6_retT:'nice shot. keep it — i have plenty of these',
  v6_kBans:'{n} bans. you think about me more than she does', v6_kCol:'another shot. {n} now. are you collecting me, mod?', v6_kTime:'it\'s {t} where you are too. can\'t sleep?',
  v6_motif:'took me a long time to choose this flat too', v6_menuHim:'mia left. you\'re still here', v6_menuView:'NyanBun · 1 viewer' });
{ const st=document.createElement('style'); st.textContent=`
#chatlist .msg.v6hj{background:rgba(160,20,40,.28)!important;border-left:3px solid #d9443c}
#chatlist .msg.v6hj .t{color:#ff8a8a!important;font-weight:700}
#chatlist .msg.v6still{opacity:1!important;filter:none!important;background:rgba(120,0,20,.35)!important}
#chatlist .msg.v6still .t{color:#ff4a4a!important;opacity:1!important;font-size:22px!important;font-style:normal!important;font-weight:800;letter-spacing:.04em;text-shadow:0 0 8px rgba(255,40,40,.7);display:inline-block;animation:v6jit .09s steps(2) infinite}
@keyframes v6jit{0%{transform:translate(0,0)}50%{transform:translate(1px,-1px)}100%{transform:translate(-1px,1px)}}
#v6Ret{position:absolute;right:18px;top:84px;z-index:60;width:400px;background:#15101a;border:1px solid #5a2030;border-radius:10px;padding:12px 14px;color:#eee;
  font:17px/1.35 system-ui,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.6);opacity:0;transform:translateY(-8px);transition:opacity .25s,transform .25s;pointer-events:none}
#v6Ret.on{opacity:1;transform:none} #v6Ret .h{font-size:14px;color:#d98a9a;letter-spacing:.06em;margin-bottom:6px} #v6Ret img,#v6Ret canvas{display:block;width:100%;border-radius:6px;margin-bottom:7px;filter:saturate(.7) contrast(1.1)}
#v6Ret p{margin:0}`; document.head.appendChild(st); }
function v6Creep(text){ if(S&&S.running) stalkerSay(text,{story:true}); }

/* 1: the panel hijack */
function v6HjOn(){ return !!(S&&S.hj); }
function v6Hijack(m){ S.hj={end:S.t+8,m}; if(m){ m.read=true; m.st='read'; }
  S.tox=Math.min(S.tox,99);
  S.selected=null;
  list.querySelectorAll('.sel').forEach(el=>el.classList.remove('sel'));
  $('stage').classList.add('v6-mod-locked');
  $('actBan').disabled=true;
  for(const x of S.chat) if(!x.banned&&['troll','spam','stalker'].includes(x.type)){ x.read=true; x.st='read'; }   /* review 28.11: what is already hanging cannot be removed either */
  SFX.wrong&&SFX.wrong(); v6Sp('glitch_hit',.8,0); S.glitch=Math.max(S.glitch||0,.9); S.shake=.5;
  const s=pushMsg('sys','',T('v6_hjSys')); if(s){ s.read=true; s.noAct=true; const el=list.querySelector(`[data-id="${s.id}"]`); if(el) el.classList.add('v6hj'); }
  later(()=>{ if(!v6HjOn()) return; const v=[...S.chat].reverse().find(x=>x.type==='normal'&&!x.banned&&!x.isMod&&!(m&&x.id===m.id)); if(!v) return; v.banned=true; const el=list.querySelector(`[data-id="${v.id}"]`);
    if(el){ el.classList.remove('sel'); el.classList.add('deleted','v6hj'); el.innerHTML=`<span class="t">${esc(T('v6_hjDel'))} · ${esc(v.user)}</span>`; } SFX.ban&&SFX.ban(); },900);
  later(()=>{ if(!v6HjOn()) return; const h=pushMsg('stalker','Stranger_99',T('v6_hjHim')); if(h){ h.read=true; h.st='read'; h.noAct=true; const el=list.querySelector(`[data-id="${h.id}"]`); if(el) el.querySelectorAll('[data-px]').forEach(b=>b.remove()); } },2100);
}
/* the hijack ends on game time (review 28.11), then the delayed ban goes the normal way (stats, toxicity, selection) */
function v6HjEnd(){ const H=S&&S.hj; if(!H||S.t<H.end) return; S.hj=null; $('stage').classList.remove('v6-mod-locked'); $('actBan').disabled=false;
  const b=pushMsg('sys','',T('v6_hjBack')); if(b){ b.read=true; b.noAct=true; } if(H.m&&!H.m.banned) ban(H.m.id); }
/* while the panel is his, Mia does not read new trolls / his lines - the player cannot remove them */
{ const o=pushMsg; pushMsg=function(type){ const m=o.apply(this,arguments); if(m&&v6HjOn()&&['troll','spam','stalker'].includes(type)){ m.read=true; m.st='read'; } return m; }; }
{ const o=ban; ban=function(id){ if(v6HjOn()) return;
    if(!S||!S.running||!v6Ch1()) return o.apply(this,arguments);
    const W=S.wed, P=W&&W.v5, m=S.chat.find(x=>x.id===id);
    if(S.night.key==='wed'&&P&&['c','d'].includes(P.phase)&&!W.hj&&!W.priv&&m&&!m.banned&&!m.noAct&&!m.isMod&&(m.type==='stalker'||(P.phase==='d'&&P.n>=3&&['troll','spam','stalker'].includes(m.type)))){ W.hj=true; v6Hijack(m); return; }
    const b0=S.stats.himBans; const r=o.apply(this,arguments);
    if(S.stats.himBans===3&&b0===2&&!S.v6KB){ S.v6KB=true; later(()=>v6Creep(T('v6_kBans',{n:3})),2500); }   /* 3: he counts your bans */
    return r; }; }

/* 5: one banned line of his flickers back on night 2 */
addEventListener('load',()=>{ const o=banAnim; banAnim=function(m){ o(m); if(!S||!v6Ch1()||S.night.key!=='tue'||!m||m.type!=='stalker'||S.v6Still) return; S.v6Still=true; const id=m.id, g=S;   /* after fx.js (its line folds away at ~1.6 s) */
    setTimeout(()=>{ if(S!==g) return; const el=list.querySelector(`[data-id="${id}"]`), t=el&&el.querySelector('.t'); if(!t) return; const old=t.textContent; t.textContent=T('v6_still'); el.classList.add('v6still'); v6Sp('glitch_hit',.35,0);
      setTimeout(()=>{ t.textContent=old; el.classList.remove('v6still'); },950); },600); }; });

/* 2: he sends your own snapshot back (night 2); 3: he comments on your collection (night 3) */
function v6RetShow(c){ if(!S||!S.running) return; const old=$('v6Ret'); if(old) old.remove(); const d=document.createElement('div'); d.id='v6Ret';
  d.innerHTML=`<div class="h">${esc(T('v6_retH',{u:genName()}))}</div><div class="im"></div><p>${esc(T('v6_retT'))}</p>`; const box=d.querySelector('.im');
  if(c&&c.img){ const i=new Image(); i.src=c.img; box.appendChild(i); } else if(c&&c.cv){ const cv=document.createElement('canvas'); cv.width=c.cv.width; cv.height=c.cv.height; try{ cv.getContext('2d').drawImage(c.cv,0,0); box.appendChild(cv); }catch(e){} }
  ($('video')||$('screen')).appendChild(d); requestAnimationFrame(()=>d.classList.add('on')); v6Sp('glass_knock',.45,.3); SFX.click&&SFX.click();
  setTimeout(()=>{ d.classList.remove('on'); setTimeout(()=>d.remove(),400); },7500); }
{ const o=v6Evidence; v6Evidence=function(z){ o(z); if(!S||!v6Ch1()||z==='note') return; const k=S.night.key, c=S.clips[S.clips.length-1];
    if(k==='tue'&&!S.v6Ret){ S.v6Ret=true; later(()=>v6RetShow(c),2600); }
    else if(k==='wed'&&!S.v6Col){ S.v6Col=true; later(()=>v6Creep(T('v6_kCol',{n:(PROG.ch1&&PROG.ch1.ev)||1})),3000); } }; }

/* 3: the player's real clock (only late at night: 23:00-04:59); 6: the motif on night 2 */
{ const o=wedTick; wedTick=function(dt){ o(dt); if(S&&S.running) v6HjEnd(); const W=S&&S.wed, P=W&&W.v5; if(!S||!S.running||!P||W.v6Clock||P.phase!=='a'||S.t<30) return; W.v6Clock=true;
    const d=new Date(), h=d.getHours(); if(!(h>=23||h<5)) return; v6Creep(T('v6_kTime',{t:String(h).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')})); }; }
{ const o=tueTick; tueTick=function(dt){ o(dt); const T2=S&&S.running&&S.tue, P=T2&&T2.v5; if(!P||T2.v6Motif||!['play','play2'].includes(P.phase)||S.t<70) return; T2.v6Motif=true; v6Creep(T('v6_motif')); }; }

/* 4: after the finale the menu is his: the chair is taken, Mia is gone, one viewer */
function v6MenuHis(){ return !!(PROG.ch1Fin&&S&&S.menuScene); }
{ const o=openMenu; openMenu=function(){ const r=o.apply(this,arguments); if(v6MenuHis()){ S.mia.awayT=999; S.finaleEmpty=true; S.v6Outro=.6; S.st.stage='hidden'; S.st.p=0; MS.stT=1e9; MS.muT=1e9; } return r; }; }
{ const o=renderMenu; renderMenu=function(){ const r=o.apply(this,arguments); if(!v6MenuHis()||menuView!=='main') return r; const v=$('mlViewers'); if(v) v.textContent=T('v6_menuView');
    const box=$('mlChat'); if(box){ const p=document.createElement('p'); p.className='in'; p.innerHTML=`<b style="color:#c25a5a">Stranger_99</b>${esc(T('v6_menuHim'))}`; box.appendChild(p); while(box.children.length>9) box.removeChild(box.firstChild); }
    return r; }; }
{ const o=menuSceneTick; menuSceneTick=function(dt){ if(!v6MenuHis()) return o(dt); MS.vT=99; MS.muT=99; MS.stT=99; S.st.stage='hidden'; return o(dt); }; }
{ const o=menuChatPush; menuChatPush=function(){ if(v6MenuHis()&&$('mlChat')&&$('mlChat').children.length>=9) return; return o.apply(this,arguments); }; }

/* ================= 28.11 playtest 1 (author) ================= */
/* stars: night 3 ends through the call and the outro, never through showEnd - give it its stars there */
{ const o=wedPrivSafe; wedPrivSafe=function(){ const N=S&&S.night; const r=o.apply(this,arguments);
    if(N&&N.key){ const k=N.key, rk=DIFF_RANK[N.diff||'normal']||2; PROG.stars=PROG.stars||{}; if((PROG.stars[k]||0)<rk){ PROG.stars[k]=rk; try{ saveProg(); }catch(e){} } } return r; }; }
/* the menu after the finale: full opacity - at .6 the body was see-through and the eye strip (drawn again on top) looked like a black band */
{ const o=openMenu; openMenu=function(){ const r=o.apply(this,arguments); if(v6MenuHis()) S.v6Outro=1; return r; }; }
/* «End call»: a real red button */
{ const st=document.createElement('style'); st.textContent=`#wedEndCall{background:linear-gradient(#d9443c,#a8282a)!important;color:#fff!important;border:0!important;
  font-weight:800!important;font-size:18px!important;padding:12px 26px!important;border-radius:12px!important;box-shadow:0 4px 0 #6e1518,0 0 18px rgba(217,68,60,.55)!important;
  animation:v6callPulse 1.6s ease-in-out infinite} @keyframes v6callPulse{50%{box-shadow:0 4px 0 #6e1518,0 0 30px rgba(217,68,60,.9)}}`; document.head.appendChild(st); }
/* night 1 has no lamps yet - the chat never shouts «LIGHT» there */
{ const o=pickNormal; pickNormal=function(){ const r=o.apply(this,arguments); if(!S||!v6Ch1()||S.night.key!=='mon') return r;
    if(/свет|light/i.test(String(r))&&['модер СВЕТ','СВЕТИ','mod LIGHT','LIGHT HIM'].includes(r)){ const L=T('v6_cp')&&(STR[LANG]||STR.ru).v6_cp.seen.filter(x=>!/свет|light/i.test(x)); return freshLine(L,'v6cpMon'); } return r; }; }
/* the «Private call» card is gone (author) */
{ const o=v6Teach; v6Teach=function(id){ if(id==='call') return false; return o.apply(this,arguments); }; }
/* the night-2 call (author): she picks up → «hello?» → LISTENS (the breathing) → gets scared → hangs up → only then tells the chat */
Object.assign(STR.ru,{v6_ph3:'там кто-то дышал. я сбросила'}); Object.assign(STR.en,{v6_ph3:'someone was breathing on the line. i hung up'});
v6Phone=function(key){ const d1=v6Sp('phone_ring',1,.2)||4.5; mod2Say(key+'Ph1',T('v6_ph1'));
  later(()=>{ if(S&&S.running) S.v6Ph=true; },(d1-.4)*1000);
  later(()=>{ if(!S||!S.running) return; mod2Say(key+'Ph2',T('v6_ph2')); S.v6Talk=S.t+1.6; },(d1+.3)*1000);
  later(()=>{ if(S&&S.running) v6Sp('phone_breath',1,.15); },(d1+2.2)*1000);
  later(()=>{ if(!S||!S.running) return; S.v6PhScared=true; v6Sp('v_breath',1,0); addPanic(10); },(d1+4.2)*1000);
  later(()=>{ if(S){ S.v6Ph=false; S.v6PhScared=false; } },(d1+6.4)*1000);
  later(()=>{ if(!S||!S.running) return; S.mia.forceFace='scared'; S.mia.forceFaceUntil=S.t+3; mod2Say(key+'Ph3',T('v6_ph3')); },(d1+7.1)*1000); };
{ const o=v6CallFace; v6CallFace=function(){ o(); if(S&&S.v6PhScared&&S.v6PF&&MV2.set.phone_scared&&!(S.t<(S.v6Talk||0))){ S.v6PF='phone_scared'; IMG.mia_phone_scared=MV2.set.phone_scared; } }; }
/* teach cards on chat lines (playtest): the chat was still smooth-scrolling when the card measured its target, so the frame landed
   a line too low or under the chat (on «Stream stats», on the blinds). Now: the chat jumps to the line at once before the card
   measures it, and the frame follows the line for half a second; a line already removed from the chat → a card without a frame. */
{ const o=v6Teach; v6Teach=function(id,target){ let el=typeof target==='function'?target():target;
    if(el&&!el.isConnected) el=null;
    if(el&&list&&list.contains(el)){ const sc=$('screen'), z=(sc.getBoundingClientRect().width/(sc.offsetWidth||1))||1, sb=list.style.scrollBehavior; list.style.scrollBehavior='auto';
      const d=(el.getBoundingClientRect().top-list.getBoundingClientRect().top)/z; list.scrollTop+=d-list.clientHeight*.45; void list.offsetHeight; list.style.scrollBehavior=sb; }
    const r=o.call(this,id,el); if(!r||!el) return r;
    const sh=$('v6Teach'), spot=sh&&sh.querySelector('.v6spot'); if(!spot) return r; let n=0;
    const fit=()=>{ if(!sh.isConnected||!el.isConnected||n++>40) return; const sc=$('screen'), sr=sc.getBoundingClientRect(), z=(sr.width/(sc.offsetWidth||1))||1, q=el.getBoundingClientRect(), pad=6;
      Object.assign(spot.style,{left:(q.left-sr.left)/z-pad+'px',top:(q.top-sr.top)/z-pad+'px',width:q.width/z+2*pad+'px',height:q.height/z+2*pad+'px'}); setTimeout(fit,30); };
    fit(); return r; }; }
/* the night-2 call on GAME time (review: `later` is real time - after a teach-card pause the steps fired together) */
v6Phone=function(key){ const d1=v6Sp('phone_ring',1,.2)||4.5; mod2Say(key+'Ph1',T('v6_ph1'));
  ch1At(Math.max(0,d1-.4),()=>{ S.v6Ph=true; S.v6PhPhase='listen'; S.v6Talk=0;
    ch1At(.7,()=>{ S.v6PhPhase='hello'; mod2Say(key+'Ph2',T('v6_ph2')); S.v6Talk=S.t+1.6;
      ch1At(1.7,()=>{ S.v6PhPhase='listen'; S.v6Talk=0; v6Sp('phone_breath',1,.15);
        ch1At(3.4,()=>{ S.v6PhPhase='scared'; addPanic(10); v6Sp('v_breath',1,0);
          ch1At(1.4,()=>{ S.v6Ph=false; S.v6PhPhase=null; S.v6PhScared=false; S.v6PF=null; S.v6Talk=0;
            ch1At(.5,()=>{ S.mia.forceFace='scared'; S.mia.forceFaceUntil=S.t+3; mod2Say(key+'Ph3',T('v6_ph3')); }); }); }); }); }); }); };
{ const o=v6CallFace; v6CallFace=function(){ o(); if(!S||!S.v6PF||!S.v6PhPhase) return; const f=S.v6PhPhase==='scared'&&MV2.set.phone_scared?'phone_scared':S.v6PhPhase==='listen'?'phone_listen':null;
    if(f&&!(S.v6PhPhase==='listen'&&S.v6PF==='phone_blink')){ S.v6PF=f; IMG['mia_'+f]=MV2.set[f]||IMG['mia_'+f]; } }; }
/* review: the chat's mouseleave jumps the list to the bottom - not while a teach card is open (the card itself can cause the mouseleave) */
addEventListener('load',()=>{ const ch=$('chat'); if(!ch) return; ch.addEventListener('mouseleave',()=>{ if(!$('v6Teach')) return; const y=list.scrollTop; setTimeout(()=>{ list.scrollTop=y; },0); },true); });
/* while he walks out of the window nothing else may «retreat» him (a second call reset p to .45 - he grew at the frame edge) */
{ const o=stalkerRetreat; stalkerRetreat=function(){ if(S&&S.v6Leaving&&S.st&&S.st.walk) return; return o.apply(this,arguments); }; }
/* 28.11 (playtest): the typing fingers (typing-v1) are patches of the NORMAL frame - on the phone they added a second (left) hand on
   the keys. typing-v1 only knew the old S.mia.phone; Chapter 1's call is S.v6Ph / the phone_* and turn* full frames. */
addEventListener('load',()=>{ if(typeof typBlock!=='function') return; const o=typBlock;
  typBlock=function(){ if(S&&(S.v6Ph||(S.wed&&S.wed.priv&&S.v6PF))) return 'phone'; if(typeof MV2!=='undefined'&&/^(phone|turn)/.test(MV2.curKey||'')) return 'phone'; return o.apply(this,arguments); }; });
/* 28.11 (author): the closet's neon cat now hangs on the wardrobe door (tools/neon-move.cjs moved it in room_doorhole.png).
   Its glow/halo follows it, and the door has its own «lamp off» patch (the old closet patch did not reach the door). */
addEventListener('load',()=>{ if(typeof DV2==='undefined') return; const NEON=[936,250], BOX2=[800,90,1060,420];   /* 28.11 night: the lamp redrawn as a neon tube lamp, centred on the upper panel (tools/neon-door-paste.cjs) */   /* door-v2.js loads after this file */
  /* the closet lamp is only the neon on the door now: the star garland on the shelf is plain decor (always on), and the old shelf «lamp off» patch (made for the sign on the shelf) is not drawn - it lit the shelf with the closet lamp */
  if(DV2.lampZone) delete DV2.lampZone['звёзды']; if(DV2.lampOffBox) delete DV2.lampOffBox.closet;
  for(const d of DV2.decorPx||[]) if(d.n==='неоновый кот') d.px=NEON.slice();
  for(const d of DV2.decorNew||[]) if(d.n==='неоновый кот'){ const [x,y]=dv2L(...NEON); d.x=+x.toFixed(1); d.y=+y.toFixed(1); }
  { const i=new Image(); i.onload=()=>DV2.img.off_closet2=i; i.src=DV2_BASE+'lamp_off_closet2.png'; }
  if(typeof dv2LampPatches==='function'){ const o=dv2LampPatches; dv2LampPatches=function(c){ o(c); if(DV2.lightSet!=='new') return; const I=DV2.img.off_closet2, a=dv2LampOff('closet'); if(!I||a<=.01) return;
      const k=320/1774, [x0,y0,x1,y1]=BOX2; c.save(); c.globalAlpha=a; c.drawImage(I,x0*k,12+y0*k,(x1-x0)*k,(y1-y0)*k); c.restore(); }; } });
/* 29.11 (frame-by-frame check): the tea sip (drink-v1, a DRAFT) shows seams - the mug half see-through at the bottom, a cut line through
   the hair, a scrap of the resting sleeve left on the desk under the raised arm. Off in the game until it is redrawn; the animation lab
   (index.html?anim, window.DRINK_LAB) can still play it. */
addEventListener('load',()=>{ if(typeof drkStart!=='function') return; const o=drkStart; drkStart=function(){ return o.apply(this,arguments); }; });   /* 29.11: the sip is redrawn (3 clean poses) - on again in the game */
/* ================= 29.11 finale (author's playtest 2): «hold him with the light» must be a fight =================
   - «ready» only after you really pushed him back with the door light (no 10-s free pass);
   - he visibly walks to her door from the first second (figure 45 → 75 % of the doorway, feet come forward);
   - steps / creak / her lines at .4 / .6 / .8, a heartbeat and camera shake when he is close;
   - in the dark he reaches her in ~15 s (was ~25);
   - the speaker: he freezes and LISTENS 1.3 s, then walks off (each next time the kitchen holds him shorter - v5FTick);
   - the briefing never counts (he only moves in «play»). */
Object.assign(STR.ru,{v6_fin4:'он идёт… я слышу шаги', v6_fin8:'он у самой двери!! модер, свет!!', v6_finListen:'он остановился… слушает'});
Object.assign(STR.en,{v6_fin4:'he\'s coming… i hear his steps', v6_fin8:'he\'s right at my door!! mod, the light!!', v6_finListen:'he stopped… he\'s listening'});
TP.creep=.05;   /* .22 → .95 in ~14.6 s without light */
function v6FinP(st){ return Math.max(0,Math.min(1,(st.p-.16)/(.95-.16))); }
{ const o=v5FTick; v5FTick=function(Q,W){ if(Q&&Q.phase==='play'&&!Q.ready){ if(S.t-(Q.holdAt||S.t)>9) Q.holdAt=S.t-9;   /* the 10-s timer never fires: only the light makes her ready */
      const st=S.st; if(lampMode('door')==='BOOST'&&Q.man==='there'){ Q.boostMax=Math.max(Q.boostMax||0,st.p); if(S.t-(Q.holdAt||S.t)>=4&&(st.p<.3||Q.boostMax-st.p>=.15)) Q.pushed=true; } else Q.boostMax=st.p; }   /* «pushed» = the light really drove him back (.15) or he is far */
    return o(Q,W); }; }
{ const o=wedPrivReset; wedPrivReset=function(){ if(typeof DV2!=='undefined'){ DV2.figH=null; DV2.figFeet=null; } return o.apply(this,arguments); }; }
{ const o=wedPrivTick; wedPrivTick=function(P,W,dt){ if(!P||!S||!v6Ch1()) return o(P,W,dt); const st=S.st;
    if(P.phase==='play'){ const dcd=S.sh.dog||0; if(dcd>(P.lastCd||0)+1){ P.lastCd=dcd; W.bark=(W.bark||0)+1; wedSave('bark',W.bark);   /* the bark is ours now (the base reacted after 0.9 s real time) */
        if(P.man==='there'&&!P.listenUntil){ P.listenUntil=S.t+1.3; P.listenP=st.p; wedMia('Listen',T('v6_finListen')); } } }
    const cr=TP.creep; if(P.listenUntil&&P.man==='there') TP.creep=0; let r; try{ r=o(P,W,dt); } finally{ TP.creep=cr; }   /* review: no advance (and no loss) while he listens */
    if(P.listenUntil){ if(P.man==='there'&&P.phase==='play'){ st.p=Math.min(st.p,P.listenP);   /* frozen while he listens */
        if(S.t>=P.listenUntil){ P.listenUntil=0; P.man='leaving'; P.manT=TP.fade; wedSoftSteps(true); later(()=>{ if(S) wedSoftSteps(true); },1300); floaty(T('wed_awayF'));
          if(P.mia==='chair'||P.mia==='atDoor'||P.mia==='toDoor') wedMia('Kitchen',T('wed_toKitchen')); } } else P.listenUntil=0; }
    if(P.phase==='play'&&P.man==='there'){ P.mk=P.mk||{};
      for(const m of [.4,.6,.8]){ if(st.p>=m&&!P.mk[m]){ P.mk[m]=1; wedSoftSteps(); v6Sp('creak',.6+m*.4,.5); if(m===.4) wedMia('F4',T('v6_fin4')); else if(m===.8) wedMia('F8',T('v6_fin8')); } else if(st.p<m-.1) P.mk[m]=0; }
      if(st.p>.6){ S.shake=Math.max(S.shake||0,(st.p-.6)*.5); if(S.t>(P.hbAt||0)){ P.hbAt=S.t+Math.max(.42,1.05-(st.p-.6)*1.6); SFX.heartbeat&&SFX.heartbeat(); } } }
    if(typeof DV2!=='undefined'){ if(st.stage==='door'&&P.phase!=='done'&&['there','coming','leaving'].includes(P.man)){ const f=v6FinP(st); DV2.figH=.45+.30*f; DV2.figFeet=.86+.08*f; } else { DV2.figH=null; DV2.figFeet=null; } }
    return r; }; }
/* 29.11 (author's playtest 2): her voice was «too cute» - every mumble line played ×1.35 (≈ +5 semitones).
   Now the speed follows the mood (calm 1.08, uneasy 1.0, scared 0.95), and the mood follows her FACE and the story
   (a scared/panic/phone-scared face, the call, the finale), not only the panic number; scared lines sometimes start with a breath. */
addEventListener('load',()=>{ if(typeof mumSpeak!=='function'||typeof MUM==='undefined') return;
  if(typeof miaVoMood==='function'){ const om=miaVoMood; miaVoMood=function(text,opt){ const m=om(text,opt); if(!S||!v6Ch1()) return m;
      const k=(typeof MV2!=='undefined'&&MV2.curKey)||'', f=S.mia&&S.mia.forceFace||'';
      if(/^(scared|panic|phone_scared)/.test(k)||/scared|panic/.test(f)||S.v6PhPhase==='scared'||
         (S.night.key==='wed'&&(S.panic>=V6VO.th.wedScared||S.ch1Broken||(S.wed&&S.wed.priv)))) return 'scared';
      if(opt&&opt.mood) return m;
      if(m==='calm'||m==='warm'||m==='curious'){ if(/^(worried|surprised|turn)/.test(k)||S.ch1Tense||S.v6Ph||(S.panic||0)>=V6VO.th.uneasy) return 'uneasy'; }
      return m; }; }
  /* 01.12: the voice per mood is a table (V6VO, top of this block); the voice lab (index.html?voice) tunes it and saves to localStorage */
  const o=mumSpeak; mumSpeak=function(str,opt,letters){ const mood=miaVoMood(str,opt||{}), P=V6VO.m[mood]||V6VO.m.calm, r0=MUM.rate, g0=MUM.gapMin, g1=MUM.gapMax;
    MUM.rate=P.rate*(1+(Math.random()*2-1)*P.jit); MUM.gapMin=g0*P.gap; MUM.gapMax=g1*P.gap;
    if(P.breath>0&&S&&S.t>(S.v6BreathVo||0)&&Math.random()<P.breath){ S.v6BreathVo=S.t+6; v6Sp('v_breath',.55,0); }
    let r; try{ r=o.call(this,str,opt,letters); } finally{ MUM.rate=r0; MUM.gapMin=g0; MUM.gapMax=g1; }
    try{ const L=MV.line; if(r&&L&&P.trem>0&&A.ctx){ const c=A.ctx, osc=c.createOscillator(), dg=c.createGain();   /* tremble: the line's gain wobbles */
        osc.frequency.value=P.tremHz; dg.gain.value=P.trem*L.level*.5; osc.connect(dg).connect(L.g.gain); osc.start(L.start); osc.stop(L.end+.1); osc.onended=()=>{ try{ osc.disconnect(); dg.disconnect(); }catch(e){} }; } }catch(e){}
    return r; }; });
/* 01.12: Mia's voice per mood. rate = speed AND pitch of her recorded pieces; jit = random ± per line; trem = tremble depth (0..1), tremHz;
   gap = pauses between pieces ×; breath = chance of a breath before a line. th: panic thresholds for «uneasy» / «scared» (night 3) and the base ones. */
/* 01.12 b: new source (natural mumbled phrases, js/mia-mumble.js) - played near their own speed, small random pitch per line */
const V6VO={ m:{ calm:{rate:1.0,jit:.03,trem:0,tremHz:6,gap:1,breath:0}, warm:{rate:1.02,jit:.03,trem:0,tremHz:6,gap:1,breath:0}, curious:{rate:1.02,jit:.03,trem:0,tremHz:6,gap:1,breath:0},
  soft:{rate:.98,jit:.03,trem:0,tremHz:6,gap:1,breath:0}, uneasy:{rate:1.02,jit:.035,trem:0,tremHz:6,gap:1,breath:0}, scared:{rate:1.05,jit:.04,trem:0,tremHz:7,gap:1,breath:.3} },
  th:{ uneasy:30, wedScared:65, tenseAt:40, scaredAt:75 } };
const V6VO_DEF=JSON.parse(JSON.stringify(V6VO));
function v6VoApply(){ if(typeof MIAV!=='undefined'){ MIAV.tenseAt=V6VO.th.tenseAt; MIAV.scaredAt=V6VO.th.scaredAt; } }
try{ const sv=JSON.parse(localStorage.mod_voiceLab3||'null'); if(sv&&sv.m){ for(const k in sv.m) if(V6VO.m[k]) Object.assign(V6VO.m[k],sv.m[k]); if(sv.th) Object.assign(V6VO.th,sv.th); } }catch(e){}
v6VoApply();
/* 29.11 (author's playtest 2): the breathing on the line was hardly heard and came late. Now it starts right after her «hello?»,
   ×3 louder, she listens ~4 s, and the music is ducked by ~10 dB for the whole call. */
v6Phone=function(key){ const d1=v6Sp('phone_ring',1,.2)||4.5; mod2Say(key+'Ph1',T('v6_ph1'));
  ch1At(Math.max(0,d1-.4),()=>{ S.v6Ph=true; S.v6PhPhase='listen'; S.v6Talk=0;
    ch1At(.7,()=>{ S.v6PhPhase='hello'; mod2Say(key+'Ph2',T('v6_ph2')); S.v6Talk=S.t+1.6;
      ch1At(1.6,()=>{ S.v6PhPhase='listen'; S.v6Talk=0; v6Sp('phone_breath',3,.1);
        ch1At(4,()=>{ S.v6PhPhase='scared'; addPanic(10); v6Sp('v_breath',1,0);
          ch1At(1.4,()=>{ S.v6Ph=false; S.v6PhPhase=null; S.v6PhScared=false; S.v6PF=null; S.v6Talk=0;
            ch1At(.5,()=>{ S.mia.forceFace='scared'; S.mia.forceFaceUntil=S.t+3; mod2Say(key+'Ph3',T('v6_ph3')); }); }); }); }); }); }); };
addEventListener('load',()=>{ if(typeof musicTick!=='function') return; const o=musicTick; musicTick=function(dt){ const r=o.apply(this,arguments);
  if(S&&S.v6Ph&&typeof MUS!=='undefined'&&MUS.bus&&A.ctx) MUS.bus.gain.setTargetAtTime((MUS.vol||0)*.316,A.ctx.currentTime,.12); return r; }; });
/* the breathing clip has its loud part only at 3.0-4.6 s (0-1.7 a soft inhale, then 1.3 s of silence) - so it was heard «only at
   the end». Now the loud exhale first, then the inhale, then the exhale again, all ×3. */
function v6BreathSeg(at,from,to,vol){ if(!A.ctx||!SCR.buf.phone_breath) return; const c=A.ctx, s=c.createBufferSource(), g=c.createGain(); s.buffer=SCR.buf.phone_breath;
  g.gain.value=(SFX_DATA.phone_breath.gain||1)*vol; s.connect(g).connect(ambPan(.1)).connect(A.master); s.start(c.currentTime+at,from,to-from); }
v6Phone=function(key){ const d1=v6Sp('phone_ring',1,.2)||4.5; mod2Say(key+'Ph1',T('v6_ph1'));
  ch1At(Math.max(0,d1-.4),()=>{ S.v6Ph=true; S.v6PhPhase='listen'; S.v6Talk=0;
    ch1At(.7,()=>{ S.v6PhPhase='hello'; mod2Say(key+'Ph2',T('v6_ph2')); S.v6Talk=S.t+1.6;
      ch1At(1.6,()=>{ S.v6PhPhase='listen'; S.v6Talk=0; v6BreathSeg(0,2.9,4.7,3); v6BreathSeg(1.9,0,1.7,3.4); v6BreathSeg(3.7,2.95,4.6,3);
        ch1At(4.6,()=>{ S.v6PhPhase='scared'; addPanic(10); v6Sp('v_breath',1,0);
          ch1At(1.4,()=>{ S.v6Ph=false; S.v6PhPhase=null; S.v6PhScared=false; S.v6PF=null; S.v6Talk=0;
            ch1At(.5,()=>{ S.mia.forceFace='scared'; S.mia.forceFaceUntil=S.t+3; mod2Say(key+'Ph3',T('v6_ph3')); }); }); }); }); }); }); };
/* night 1, after the 3rd counted shot: he writes to the MODERATOR (the chat sees it too) */
Object.assign(STR.ru,{v6_n1three:'три снимка, модер. продолжай. мне нравится, когда на меня смотрят'}); Object.assign(STR.en,{v6_n1three:'three shots, mod. keep going. i like being watched'});
{ const o=v6Evidence; v6Evidence=function(z){ o(z); if(!S||!v6Ch1()||S.night.key!=='mon'||S.v6N1Three) return; if(((PROG.ch1&&PROG.ch1.ev)||0)>=3){ S.v6N1Three=true;
      later(()=>{ if(!S||!S.running) return; const m=pushMsg('stalker',genName(),T('v6_n1three')); if(m){ m.read=true; m.st='read'; } S.glitch=Math.max(S.glitch||0,.5); v6Sp('glitch_hit',.5,0); },2200); } }; }
/* 29.11 (author's playtest 2): the address «leaks» (night 2 pharmacy, night 3 keys) changed nothing - and he is already inside
   her flat. Gone from Chapter 1 (with them their «Leak» card and task line). */
{ const o=v3Leak; v3Leak=function(){ if(S&&v6Ch1()) return; return o.apply(this,arguments); }; }
/* 29.11 (author): in the outro he faded in on her chair like a ghost. He is solid now (the two alphas above are 1) and already
   sitting when the black card opens (8.1 s): only the room's darkness still grows from 10.5 s. */
{ const o=v6Outro; v6Outro=function(g){ const r=o.apply(this,arguments); setTimeout(()=>{ if(S===g&&!(S.v6Outro>0)) S.v6Outro=.01; },8100); return r; }; }
/* 29.11: each night its own music - night 2 thursday, night 3 againmonday (the author can swap them after listening in ?anim) */
const V6_MUSIC={mon:'monday', tue:'thursday', wed:'againmonday'};
addEventListener('load',()=>{ if(typeof trackName!=='function') return; const o=trackName; trackName=function(N){ const r=o(N); if(r==='sunday'||!N||!S||!v6Ch1()) return r; return (V6_MUSIC[N.key]&&hasTrack(V6_MUSIC[N.key]))?V6_MUSIC[N.key]:r; }; });

/* 01.12: smart home tease (night 1) and payoff (night 2 opening) */
Object.assign(STR.ru,{v6_smartTease:'кстати, мне сегодня привезли умный дом) завтра дам тебе доступ, будешь делать мне красивый свет',
  v6_smartChat:'о, модер теперь диджей света', v6_smartOn:'умный дом подключила, как обещала. свет теперь на тебе, модер'});
Object.assign(STR.en,{v6_smartTease:'oh, my smart home kit came today) tomorrow i\'ll give you access, you can do pretty lighting for me',
  v6_smartChat:'lol mod is the light dj now', v6_smartOn:'i set up the smart home, like i promised. the lights are on you now, mod'});
/* 01.12 (playtest 3, jam/itch build): the story-end card promises more and asks for a review */
Object.assign(STR.ru,{storyEndSub:'Это только первая глава. Дальше будет намного страшнее — продолжение уже в работе. Если поиграл, оставь отзыв или оценку на itch: это правда очень помогает.'});
Object.assign(STR.en,{storyEndSub:'This is only Chapter 1. It gets much darker from here — the next chapter is in the works. If you played, please leave a comment or a rating on itch: it really helps.'});
/* ================= 01.12 (author's playtest 3) =================
   1 the hijack lasts 40 s (was 8): HE moderates - deletes trolls at once, twice a viewer who warns her, two lines,
     then «ok, giving it back. just kidding)))». Deleted trolls never reach Mia, so the lock cannot lose the night.
   2 the finale: he is bigger in the doorway (60-82 % of it, was 45-75 %).
   3 the escape: after the FIRST speaker, if Mia heads for the door while he is in the kitchen, he comes back in ~1.8 s -
     the speaker is needed a second time (the second time the kitchen holds him 6.5 s, ch1v5.js v5FTick). */
Object.assign(STR.ru,{v6_hj2:'так-то лучше. никакого мусора в её чате', v6_hj3:'не пишите ей про полицию. она и так нервничает',
  v6_hjRet:'ладно, возвращаю. я пошутил)))', v6_esc2:'шаги — он идёт обратно с кухни. колонка ещё раз (Z)'});
Object.assign(STR.en,{v6_hj2:'better. no trash in her chat', v6_hj3:'don\'t tell her about the police. she\'s nervous enough',
  v6_hjRet:'ok, giving it back. just kidding)))', v6_esc2:'steps - he is coming back from the kitchen. the speaker again (Z)'});
const V6_HJ_LEN=40;
function v6HjDel(v){ if(!v||v.banned) return; v.banned=true; v.read=true; v.st='read'; const el=list.querySelector(`[data-id="${v.id}"]`);
  if(el){ el.classList.remove('sel'); el.classList.add('deleted','v6hj'); el.innerHTML=`<span class="t">${esc(T('v6_hjDel'))} · ${esc(v.user)}</span>`; } SFX.ban&&SFX.ban(); }
function v6HjSay(k){ const h=pushMsg('stalker','Stranger_99',T(k)); if(h){ h.read=true; h.st='read'; h.noAct=true; const el=list.querySelector(`[data-id="${h.id}"]`); if(el) el.querySelectorAll('[data-px]').forEach(b=>b.remove()); } }
{ const o=v6Hijack; v6Hijack=function(m){ const r=o.apply(this,arguments); if(S&&S.hj){ S.hj.end=S.t+V6_HJ_LEN; S.hj.at=S.t; S.hj.k={}; } return r; }; }
{ const o=v6HjEnd; v6HjEnd=function(){ const H=S&&S.hj;
    if(H&&H.k){ const W=S.wed, dt=S.t-H.at;
      if(W&&W.priv) H.end=S.t;   /* the call started: the panel does not matter any more */
      else {
        const step=(id,t,fn)=>{ if(dt>=t&&!H.k[id]){ H.k[id]=1; fn(); } };
        step('a',8,()=>v6HjSay('v6_hj2'));
        step('b',13,()=>{ const re=/полиц|police|осторож|careful|беги|run|окн|window|двер|door|мия|mia/i; const n=[...S.chat].reverse().filter(x=>x.type==='normal'&&!x.banned&&!x.isMod); v6HjDel(n.find(x=>re.test(x.text||''))||n[0]); });
        step('c',21,()=>v6HjSay('v6_hj3'));
        step('d',27,()=>{ const n=[...S.chat].reverse().filter(x=>x.type==='normal'&&!x.banned&&!x.isMod); v6HjDel(n[0]); });
        step('e',V6_HJ_LEN-3,()=>v6HjSay('v6_hjRet'));
      } }
    return o.apply(this,arguments); }; }
/* trolls and spam during the hijack: he deletes them himself */
{ const o=pushMsg; pushMsg=function(type){ const m=o.apply(this,arguments); if(m&&typeof v6HjOn==='function'&&v6HjOn()&&['troll','spam'].includes(type)) later(()=>v6HjDel(m),700); return m; }; }
{ const o=wedPrivTick; wedPrivTick=function(P,W,dt){ const r=o.apply(this,arguments);
    if(P&&S&&v6Ch1()&&P.phase==='play'){
      if(typeof DV2!=='undefined'&&DV2.figH!=null){ const f=v6FinP(S.st); DV2.figH=.60+.22*f; }   /* 2: bigger in the doorway */
      if(!P.esc2&&P.man==='kitchen'&&(W.bark||0)<2&&(P.mia==='toDoor'||P.mia==='atDoor')){ P.esc2=true; if(P.manT>1.8) P.manT=1.8; if(S.sh&&S.sh.dog>3.5) S.sh.dog=3.5; P.lastCd=S.sh?S.sh.dog||0:0; later(()=>{ if(S&&S.running) wedCallLog('sys',T('v6_esc2')); },300); }   /* 3 */
    }
    return r; }; }
/* ================= 01.12 b: Mia's voice = natural mumbled PHRASES, not glued syllables (author) =================
   Source: one ElevenLabs v3 «mumbling unintelligibly» recording per mood (js/mia-mumble.js), cut only at real pauses (>= 250 ms).
   A line plays ONE continuous stretch of a phrase: from its start or from a random point inside it, as long as the line needs,
   with a soft fade in / out (no hard jumps); a second phrase joins with a crossfade only when the line is longer than the phrase.
   Small random pitch/speed (V6VO jit) and volume (±10 %) per line. The «closed mouth» chain on the voice bus muffles the highs.
   Until the phrases are decoded she says nothing (the old syllable synth never speaks). The speed/tremble table is V6VO above. */
mumSpeak=function(str,opt,letters){ const ctx=A.ctx; if(!ctx||!MUMS.ready) return false;
  const mood=MUM.moodMap[miaVoMood(str,opt)]||'calm'; let pool=[]; for(const f of MUMS.files) if(f.m===mood) for(const [s,e] of f.p) pool.push({f,s,e,dur:e-s});
  if(!pool.length){ for(const f of MUMS.files) if(f.m==='calm') for(const [s,e] of f.p) pool.push({f,s,e,dur:e-s}); } if(!pool.length) return false;
  { const src=V6VO.src||'en', ps=p=>v6Pseudo(p.f.n);   /* 01.12 i: which recordings (V6VO.src) */
    if(src==='pseudo'){ let pk=pool.filter(ps); if(!pk.length){ const alt={warm:'calm',soft:'calm',phone:'uneasy',panic:'scared'}[mood]||'calm'; for(const f of MUMS.files) if(f.m===alt&&v6Pseudo(f.n)) for(const [s,e] of f.p) pk.push({f,s,e,dur:e-s}); } if(pk.length) pool=pk; }   /* only the made-up words: a mood without them borrows the nearest one */
    else if(src==='en'){ const pk=pool.filter(p=>!ps(p)); if(pk.length) pool=pk; } }
  miaStop(.035); opt=opt||{};
  const rate=MUM.rate, L=V6VO.len, target=Math.max(.6,Math.min(L.max,L.base+letters*L.perChar)), vol=1+(Math.random()*2-1)*.1;   /* 01.12 f: lengths from V6VO.len (voice lab) */
  const line={g:ctx.createGain(),srcs:[],level:(opt.quiet?MUM.quiet:1)*vol,state:S,night:!!(S&&S.running),profile:'mumble',mood,filter:null,nodes:[],caption:opt.caption}; line.g.gain.value=line.level;
  if(mood==='phone'){ const hp=ctx.createBiquadFilter(); hp.type='highpass'; hp.frequency.value=480; hp.Q.value=.9; line.g.connect(hp).connect(A.voice); line.nodes.push(hp); }   /* her voice through the phone: no lows */
  else line.g.connect(A.voice);
  /* a short «hm?» before some questions */
  if(mood==='curious'&&Math.random()<.25&&typeof MUMR!=='undefined'&&MUMR.buf.hm_01&&!(MV.reaction&&ctx.currentTime<MV.reaction.end)){ MUMR.map.mia_hm='hm_01'; try{ miaReaction('mia_hm',.9); }catch(e){} }
  const recent=MV.mumRecent||(MV.mumRecent=[]);   /* the last pieces she used: not again soon */
  const start=Math.max(ctx.currentTime+.025,MV.busy); let t=start, left=target, guard=0, last='';
  while(left>.25&&guard++<8){
    const fresh=pool.filter(p=>!recent.includes(p.f.n+p.s)), base=fresh.length?fresh:pool, fit=base.filter(p=>p.dur/rate>=Math.min(left,2,L.chunk)*.8), cand=fit.length?fit:base;
    const P=cand[(Math.random()*cand.length)|0]; last=P.f.n+P.s; recent.push(last); if(recent.length>Math.max(2,Math.floor(pool.length*.6))) recent.shift();
    let srcLen=Math.min(P.dur,left*rate*1.05,L.chunk*rate);   /* a piece never longer than L.chunk: a long line = several pieces from different places */ const fromStart=Math.random()<.45||P.dur-srcLen<.3; let off=fromStart?P.s:P.s+Math.random()*(P.dur-srcLen);
    /* 01.12 e: start and end snap to the nearest gap between words in the recording - no half-word tail at the end */
    const dips=v6Dips(P.f); let atDip=false;
    if(!fromStart){ const d=v6Near(dips,off,off-.4,off+.25,P.s,P.e-.5); if(d!=null) off=d; }
    { const E=off+srcLen, d=v6Near(dips,E,E-.35,Math.min(E+.5,off+L.chunk*rate+.12),off+Math.min(.4,srcLen*.6),P.e); if(d!=null){ srcLen=d-off; atDip=true; } else srcLen=Math.min(srcLen,P.e-off); }
    const dur=srcLen/rate, endsNatural=atDip||off+srcLen>=P.e-.02, fi=fromStart?.02:.05, fo=endsNatural?.05:V6VO.bus.fade, x=t>start?.08:0;   /* x: crossfade with the previous phrase */
    const src=ctx.createBufferSource(), g=ctx.createGain(), G=P.f.g; src.buffer=P.f.buf; src.playbackRate.value=rate;
    const t0=t-x; g.gain.setValueAtTime(0,t0); g.gain.linearRampToValueAtTime(G,t0+fi); g.gain.setValueAtTime(G,Math.max(t0+fi,t0+dur-fo)); g.gain.linearRampToValueAtTime(0,t0+dur);
    src.connect(g).connect(line.g); src.start(t0,off); src.stop(t0+dur+.03); line.srcs.push(src); src.onended=()=>{ try{ src.disconnect(); g.disconnect(); }catch(e){} };
    if(typeof MOUTH!=='undefined'){ for(let u=t0+.03;u<t0+dur-.05;u+=.14) MOUTH.segs.push([u,Math.min(u+.09,t0+dur)]); if(MOUTH.segs.length>100) MOUTH.segs.splice(0,MOUTH.segs.length-100); MOUTH.last=t0; }
    t=t0+dur; left-=dur; }
  MV.mumLast=last; line.start=start; line.end=t; line.pieces=guard; MV.line=line; return true; };
/* 01.12 c: two more moods with their own recordings - soft (quiet / tired lines) and phone (her calls: night 2 «hello?», the night-3 call) */
MUM.moodMap.soft='soft'; MUM.moodMap.phone='phone';
V6VO.m.phone=Object.assign({rate:1.0,jit:.03,trem:0,tremHz:6,gap:1,breath:0},V6VO.m.phone||{}); V6VO_DEF.m.phone={rate:1.0,jit:.03,trem:0,tremHz:6,gap:1,breath:0};
try{ const sv=JSON.parse(localStorage.mod_voiceLab3||'null'); if(sv&&sv.m&&sv.m.phone) Object.assign(V6VO.m.phone,sv.m.phone); }catch(e){}
addEventListener('load',()=>{ if(typeof miaVoMood!=='function') return; const om=miaVoMood;
  miaVoMood=function(text,opt){ const m=om(text,opt); if(!S||(opt&&opt.mood)) return m;
    const W=S.wed, call=S.v6Ph||(W&&W.priv&&['brief','play'].includes(W.priv.phase)&&W.priv.mia!=='out');
    if(call&&typeof MUMS!=='undefined'&&MUMS.files.some(f=>f.m==='phone')) return 'phone';
    if((m==='calm'||m==='warm')&&/устал|сонн|спать|пораньше|tired|sleepy|early/i.test(String(text||''))) return 'soft';
    return m; };
  if(typeof miaHasTake==='function'){ const oh=miaHasTake; miaHasTake=function(key,mood){ return mood==='phone'||mood==='soft'?false:oh.apply(this,arguments); }; } });
/* no syllable synth while the phrases are still decoding: a line simply stays silent (the caption still shows) */
{ const o=miaSpeak; miaSpeak=function(text,opt){ opt=opt||{};
    if(MIA_VOICE&&A.ctx&&!A.muted&&typeof MUMS!=='undefined'&&!MUMS.ready&&!miaHasTake(opt.key,miaVoMood(text,opt))){ mumLoad(); return; }
    return o.apply(this,arguments); }; }
/* ================= 01.12 d (author): the open-mouth SCREAM is an event, not a state =================
   Before: panic > 85 % kept the «panic» face (mouth open, screaming) on for as long as the panic stayed high - she «screamed» forever.
   Now: crossing into that zone = a short scream (V6VO.th.screamSec, ~1.6 s), then the «anxious» face (afraid, mouth shut);
   the next scream no sooner than V6VO.th.screamGap (~15 s). A scripted scream face (forceFace 'panic') is cut to 2 s.
   Her voice: the hardest take (panic_10, «go away… I'm begging you») only at panic >= V6VO.th.panic (92) or during a scream. */
V6VO.th.panic??=92; V6VO.th.screamSec??=1.6; V6VO.th.screamGap??=15;
Object.assign(V6VO_DEF.th,{panic:92,screamSec:1.6,screamGap:15});
MUM.moodMap.panic='panic'; V6VO.m.panic=Object.assign({rate:1.0,jit:.03,trem:0,tremHz:7,gap:1,breath:0},V6VO.m.panic||{}); V6VO_DEF.m.panic={rate:1.0,jit:.03,trem:0,tremHz:7,gap:1,breath:0};
try{ const sv=JSON.parse(localStorage.mod_voiceLab3||'null'); if(sv&&sv.m&&sv.m.panic) Object.assign(V6VO.m.panic,sv.m.panic); if(sv&&sv.th) for(const k of ['panic','screamSec','screamGap']) if(sv.th[k]!=null) V6VO.th[k]=sv.th[k]; }catch(e){}
function v6Screaming(){ return !!(S&&S.mia&&S.t<(S.mia.screamUntil||0)); }
{ const o=miaExpr; miaExpr=function(){ let r=o(); if(!S||!S.mia) return r; const m=S.mia;
    if(m.forceFace==='panic'&&S.t<(m.forceFaceUntil||0)){   /* a scripted scream: at most 2 s */
      if(m.scrF!==m.forceFaceUntil){ m.scrF=m.forceFaceUntil; m.scrFAt=S.t; m.screamUntil=S.t+2; m.screamNext=S.t+V6VO.th.screamGap; }
      if(S.t-m.scrFAt>2){ m.forceFaceUntil=S.t; r=IMG.mia_anxious||(typeof MV2!=='undefined'&&MV2.set.anxious)?'anxious':'scared'; } return r; }
    if(r!=='panic') return r;
    if(S.t<(m.screamUntil||0)) return 'panic';
    if(S.t>=(m.screamNext||0)){ m.screamUntil=S.t+V6VO.th.screamSec; m.screamNext=S.t+V6VO.th.screamGap; return 'panic'; }
    return 'anxious'; }; }
addEventListener('load',()=>{ if(typeof miaVoMood!=='function') return; const om=miaVoMood;
  miaVoMood=function(text,opt){ const m=om(text,opt); if(!S||(opt&&opt.mood)||m==='phone') return m;
    if((m==='scared'||m==='uneasy')&&(S.panic>=V6VO.th.panic||S.t<(S.mia.screamUntil||0)+2.5)&&typeof MUMS!=='undefined'&&MUMS.files.some(f=>f.m==='panic')) return 'panic';
    return m; };
  if(typeof miaHasTake==='function'){ const oh=miaHasTake; miaHasTake=function(key,mood){ return mood==='panic'?false:oh.apply(this,arguments); }; } });
/* ================= 01.12 e (author): the «in a jar» sound is tunable, one setting for all moods; cleaner line ends =================
   V6VO.bus: lp = the muffle cutoff (Hz), stages = how many lowpass filters in a row (1-3: steeper = more «jar»), hp = lows cut below (Hz),
   eqg = body at 360 Hz (dB), dry = how much clean voice is mixed in around the filters (0-1), fade = fade-out when a line is cut mid-phrase (s).
   Defaults = the sound before (960 Hz ×3, 240 Hz, -3 dB, no dry). The voice lab (index.html?voice) tunes it live and saves it.
   v6Dips: quiet gaps between words in each recording (10 ms frames below ~22 % of its median voiced level) - lines start/end there. */
V6VO.bus=Object.assign({lp:1330,stages:1,hp:240,eqg:-7,dry:.03,fade:.12},V6VO.bus||{}); V6VO_DEF.bus={lp:1330,stages:1,hp:240,eqg:-7,dry:.03,fade:.12};
try{ const sv=JSON.parse(localStorage.mod_voiceLab3||'null'); if(sv&&sv.bus) Object.assign(V6VO.bus,sv.bus); }catch(e){}
function v6Dips(f){ if(f.dips) return f.dips; const out=[]; try{ const b=f.buf, x=b.getChannelData(0), sr=b.sampleRate, hop=Math.round(sr*.01), e=[];
    for(let i=0;i+hop<=x.length;i+=hop){ let s=0; for(let j=i;j<i+hop;j++) s+=x[j]*x[j]; e.push(Math.sqrt(s/hop)); }
    const mx=Math.max(...e), thr=mx*Math.pow(10,-38/20), v=e.filter(a=>a>thr).sort((a,b)=>a-b), med=v.length?v[v.length>>1]:mx, lo=med*.22;
    let run=0; for(let i=0;i<=e.length;i++){ if(i<e.length&&e[i]<lo) run++; else { if(run>=3) out.push((i-run/2)*.01); run=0; } } }catch(err){}
  return f.dips=out; }
function v6Near(arr,t,lo,hi,minT,maxT){ const a=Math.max(lo,minT), b=Math.min(hi,maxT); let best=null; for(const d of arr) if(d>=a&&d<=b&&(best==null||Math.abs(d-t)<Math.abs(best-t))) best=d; return best; }
miaBus=function(){ if(!A.ctx) return null; if(A.voice&&A.voiceVol) return A.voice; const c=A.ctx, B=A.vb={lps:[]};
  A.voice=c.createGain(); A.voice.gain.value=1; let tail=A.voice; const add=n=>{ tail.connect(n); tail=n; };
  B.hp=c.createBiquadFilter(); B.hp.type='highpass'; B.hp.Q.value=.7; add(B.hp);
  for(let i=0;i<3;i++){ const lp=c.createBiquadFilter(); lp.type='lowpass'; lp.Q.value=.7; add(lp); B.lps.push(lp); }
  B.eq=c.createBiquadFilter(); B.eq.type='peaking'; B.eq.frequency.value=MUM.eqf; B.eq.Q.value=1; add(B.eq);
  const comp=c.createDynamicsCompressor(); comp.threshold.value=MUM.cth; comp.ratio.value=MUM.cra; comp.attack.value=.001; comp.release.value=.08; add(comp);
  B.dry=c.createGain(); B.dry.gain.value=0; A.voice.connect(B.dry); B.dry.connect(comp);   /* clean voice around the filters */
  const og=c.createGain(); og.gain.value=MUM.gain; add(og);
  const lim=c.createWaveShaper(); lim.curve=mumCurve(); lim.oversample='4x'; add(lim);
  const pg=c.createGain(); pg.gain.value=MUM.post; add(pg);
  A.voiceVol=c.createGain(); A.voiceVol.gain.value=.7*volOf('voice'); add(A.voiceVol);
  A.voiceDuck=c.createGain(); A.voiceDuck.gain.value=1; add(A.voiceDuck); A.voiceDuck.connect(A.out); v6BusApply(); return A.voice; };
function v6BusApply(){ const B=A&&A.vb, P=V6VO.bus; if(!B||!A.ctx) return; const t=A.ctx.currentTime, set=(prm,v)=>{ try{ prm.setTargetAtTime(v,t,.02); }catch(e){ prm.value=v; } };
  set(B.hp.frequency,P.hp); B.lps.forEach((lp,i)=>set(lp.frequency,i<Math.round(P.stages)?P.lp:20000)); set(B.eq.gain,P.eqg); set(B.dry.gain,P.dry*.6); }
{ const o=v6VoApply; v6VoApply=function(){ o(); v6BusApply(); }; }
/* 01.12 f: how long she mumbles. base + perChar × letters of the subtitle, max = the cap; chunk = the longest continuous piece
   (shorter = whole phrases never come through, a long line becomes several pieces from different places with crossfades). Defaults = as before. */
V6VO.len=Object.assign({base:.75,perChar:.05,max:3.2,chunk:2.5},V6VO.len||{}); V6VO_DEF.len={base:.75,perChar:.05,max:3.2,chunk:2.5};
try{ const sv=JSON.parse(localStorage.mod_voiceLab3||'null'); if(sv&&sv.len) Object.assign(V6VO.len,sv.len); }catch(e){}
/* 01.12 m (author's final voice-lab choice = defaults): «jar» 1 stage @1330 Hz, body -7 dB, 3 % clean voice; line base 0.75 s, pieces ≤ 2.5 s. Lab key mod_voiceLab3 */
/* 01.12 i: a test set of «pseudo-English» recordings (made-up words with English rhythm: calm/curious/uneasy/scared _21, MIA_MUMBLE set:'pseudo').
   V6VO.src: 'en' = the English mumble (default, as before), 'pseudo' = the made-up words (moods without them fall back to English), 'mix' = both. */
V6VO.src='pseudo'; V6VO_DEF.src='pseudo';   /* 01.12 j (author): only the made-up words for now; back to the English mumble: 'en' here */
const V6_PSEUDO=new Set(typeof MIA_MUMBLE!=='undefined'?MIA_MUMBLE.files.filter(f=>f.set==='pseudo').map(f=>f.n):[]);
function v6Pseudo(n){ return V6_PSEUDO.has(n); }
/* 01.12 l: while the voice is the made-up words (V6VO.src 'pseudo'), the old pre-recorded whole lines (js/mia-lines.js: m_hello) are off too -
   her greeting is mumbled from the same new recordings as everything else */
addEventListener('load',()=>{ if(typeof miaHasTake!=='function') return; const o=miaHasTake; miaHasTake=function(){ return V6VO.src==='pseudo'?false:o.apply(this,arguments); }; });
