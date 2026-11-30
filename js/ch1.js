"use strict";
/* THE MODERATOR — Chapter 1, the redesign of 24.11 (evening), after the author's playtest:
   "two scares, a mini story and it's over - the first version, where you kept driving him off, was better".
   What this file adds on top of monday.js / tuesday.js / wednesday.js:
     · PRESSURE - the old stalker system (stalker.js) runs between the scripted scenes: S.stalkerOn + per-night settings.
     · LEAKS - a viewer asks something that gives away where she lives (or a thing in the frame does). Ban it before Mia
       answers out loud, or he learns it: a private message from him to the mod, and Wednesday gets harder (PROG.ch1.k).
     · THE «YES» GAME (Monday) - a guessing game on the stream: a flash of the closet lamp means «yes».
       On Wednesday the same flash is how the mod tells her «go now». No training scene.
     · TUESDAY - pressure + leaks, no torch / note / photo scenes (tueTick and dmTuesday are redefined here).
     · WEDNESDAY - a tense stream, the front door sensor, the mod decides when to tell her, then the flat map (flat.js).
   The old scene code stays in tuesday.js / wednesday.js (unused) - the backup of the previous build is in archives. */

Object.assign(STR.ru,{
  ch1_leakHow:'Этот вопрос выдаёт, где она живёт. Убери его (Бан), пока Мия не ответила вслух.',
  ch1_leakStop:'УТЕЧКА ОСТАНОВЛЕНА', ch1_leakGone:'ОН ЭТО СЛЫШАЛ', ch1_dmTag:'личное сообщение',
  ch1_boxHow:'В кадре коробка доставки — на наклейке адрес. Нажми на неё.',
  ch1_boxOk:'а, коробка… там же адрес. спасибо, модер, убрала',
  ch1_boxChat:'лол, у тебя на коробке адрес видно 👀', ch1_boxLate:'ой! убрала. надеюсь, никто не успел прочитать',
  ch1_boxDm:'Stranger_99 → тебе: «ул. Шелковичная. красивое название»',
  ch1_yes1:'чат, играем в угадайку! я загадала вещь в комнате. модер знает ответ',
  ch1_yesDm1:'Мия → тебе: «загадала нашего кота — {cat}. как только кто-то угадает — мигни лампой у шкафа»',
  ch1_yesDm2:'Мия → тебе: «теперь гирлянду. то же самое: угадали — мигни»',
  ch1_yesHow:'Когда в чате угадают — нажми «Мигнуть «да»» на лампе шкафа.',
  ch1_yesBtn:'Мигнуть «да»', ch1_yesOk:'да! {user} угадал! модер мигнул — значит «да»',
  ch1_yesWrong:'модер мигнул… «{g}»? нет же! модер, ты чего, хаха', ch1_yesLate:'модер? кто-то же угадал… ладно, сама скажу: {a}!',
  ch1_yes2:'ещё раунд! загадала новое', ch1_yesEnd:'запомнили: лампа у шкафа мигнула — значит «да». это наш с модером знак',
  ch1_taskYes:'Угадайка: мигни «да», когда угадают', ch1_taskYesS:'лампа шкафа → «Мигнуть «да»»',
  ch1_taskLeak:'Вопрос в чате выдаёт её адрес', ch1_taskLeakS:'Бан, пока она не ответила',
  ch1_recog:'модер… это он? как на твоём клипе',
  /* Tuesday */
  ch1_tueMid:'чат, кто-то всё время ходит под окнами. ладно, не обращаем внимания',
  ch1_tueBye:'всё, чат, на сегодня хватит. что-то я вымоталась. модер, спасибо, что светил',
  ch1_tueStory:'Что он узнал за два дня: {k}.', ch1_tueStory0:'Из эфира он ничего не узнал.',
  /* Wednesday */
  ch1_wedOpen:'привет, чат. сегодня коротко — завтра коробки собирать',
  ch1_wedUneasy:'странно… дверь подъезда сегодня была открыта. ладно, не будем о грустном',
  ch1_wedUneasyK:'дверь подъезда опять открыта. и на лестнице кто-то выкрутил лампочку',
  ch1_wedClick:'входная дверь: щелчок', ch1_wedTell:'Сказать Мие:', ch1_wedTellBtn:'Кто-то вошёл в квартиру',
  ch1_wedTask:'Датчик у входной: движение', ch1_wedTaskS:'Мия в наушниках и не слышит',
  ch1_wedTold:'что?.. тихо… я ничего не слышала. так. я выключаю эфир',
  ch1_wedScream:'А!.. он… он в дверях!', ch1_wedCut:'эфир прерван',
  ch1_ring:'Мия звонит', ch1_ringSub:'личный звонок', ch1_answer:'Ответить',
  ch1_callTag:'личный звонок', ch1_callSub:'Мия у телефона'
});
Object.assign(STR.en,{
  ch1_leakHow:'This question gives away where she lives. Remove it (Ban) before Mia answers out loud.',
  ch1_leakStop:'LEAK STOPPED', ch1_leakGone:'HE HEARD THAT', ch1_dmTag:'private message',
  ch1_boxHow:'A delivery box in the frame — the label shows her address. Click it.',
  ch1_boxOk:'oh, the box… it has my address on it. thanks, mod, moved it',
  ch1_boxChat:'lol your address is on that box 👀', ch1_boxLate:'oh! moved it. hope nobody read it',
  ch1_boxDm:'Stranger_99 → you: "Mulberry street. pretty name"',
  ch1_yes1:'chat, guessing game! i picked a thing in the room. the mod knows the answer',
  ch1_yesDm1:'Mia → you: "i picked our cat — {cat}. as soon as someone guesses — flash the closet lamp"',
  ch1_yesDm2:'Mia → you: "now the fairy lights. same thing: guessed — flash"',
  ch1_yesHow:'When chat guesses it — press "Flash yes" on the closet lamp.',
  ch1_yesBtn:'Flash "yes"', ch1_yesOk:'yes! {user} got it! the mod flashed — that means "yes"',
  ch1_yesWrong:'the mod flashed… "{g}"? no! mod, what, haha', ch1_yesLate:'mod? someone got it… fine, i\'ll say it: {a}!',
  ch1_yes2:'another round! new thing', ch1_yesEnd:'remember: the closet lamp flashes — that means "yes". our sign, me and the mod',
  ch1_taskYes:'Guessing game: flash "yes" when chat gets it', ch1_taskYesS:'closet lamp → "Flash yes"',
  ch1_taskLeak:'A chat question gives away her address', ch1_taskLeakS:'Ban before she answers',
  ch1_recog:'mod… is that him? like on your clip',
  ch1_tueMid:'chat, someone keeps walking under the windows. okay, we ignore it',
  ch1_tueBye:'okay chat, that\'s enough for today. i\'m worn out. mod, thanks for the light',
  ch1_tueStory:'What he learned in two days: {k}.', ch1_tueStory0:'He learned nothing from the stream.',
  ch1_wedOpen:'hi chat. short one today — boxes to pack tomorrow',
  ch1_wedUneasy:'weird… the building door was open today. okay, nothing sad tonight',
  ch1_wedUneasyK:'the building door is open again. and someone unscrewed the bulb on the stairs',
  ch1_wedClick:'front door: a click', ch1_wedTell:'Tell Mia:', ch1_wedTellBtn:'Someone came into the flat',
  ch1_wedTask:'Front door sensor: motion', ch1_wedTaskS:'Mia has her headphones on and can\'t hear',
  ch1_wedTold:'what?.. quiet… i didn\'t hear anything. okay. i\'m ending the stream',
  ch1_wedScream:'Ah!.. he… he\'s in the doorway!', ch1_wedCut:'stream interrupted',
  ch1_ring:'Mia is calling', ch1_ringSub:'private call', ch1_answer:'Answer',
  ch1_callTag:'private call', ch1_callSub:'Mia on the phone'
});

/* what can leak: asked by a viewer, answered by Mia, learned by him */
const CH1_LEAKS={
  ru:{ pharm:{u:'raincat9', q:'мия, у тебя в окне вывеска аптеки. это ЖК у парка? я там рядом', a:'ага, аптека прям под окном. удобно, кстати', dm:'аптека под окном. понял 🙂', k:'её дом — ЖК у парка'},
       alone:{u:'tiny_water', q:'ты одна живёшь? не страшно ночью?', a:'одна, соседка съехала. да нормально, у меня же вы есть', dm:'одна. хорошо', k:'она живёт одна'},
       floor:{u:'pixel_toast', q:'какой у тебя этаж? деревья в окне так близко', a:'второй. поэтому и жалюзи купила, хаха', dm:'второй этаж. невысоко', k:'второй этаж'},
       shop:{u:'mochi_sprout', q:'во сколько ты в магазин ходишь? может пересечёмся 😄', a:'после стрима, в круглосуточный. в час где-то', dm:'в час ночи. одна. запомнил', k:'в час ночи она одна идёт в магазин'},
       door:{u:'beanowl93', q:'у вас тоже домофон сломан? у меня в таком же доме не работает', a:'ой, у нас дверь подъезда вообще не закрывается', dm:'подъезд открыт. спасибо, модер', k:'дверь подъезда не закрывается'},
       keys:{u:'hazel_moth', q:'ты ключи под ковриком не оставляешь? сестра так делает лол', a:'хаха, нет. запасные у соседки, а мои на крючке у двери', dm:'ключи на крючке у двери', k:'где её ключи'},
       box:{k:'адрес с коробки'} },
  en:{ pharm:{u:'raincat9', q:'mia, there\'s a pharmacy sign in your window. is that the block by the park? i live nearby', a:'yep, the pharmacy is right under my window. handy, actually', dm:'pharmacy under the window. got it 🙂', k:'her building is by the park'},
       alone:{u:'tiny_water', q:'do you live alone? isn\'t it scary at night?', a:'alone, my flatmate moved out. it\'s fine, i have you guys', dm:'alone. good', k:'she lives alone'},
       floor:{u:'pixel_toast', q:'what floor are you on? the trees in your window are so close', a:'second. that\'s why i bought blinds, haha', dm:'second floor. not high', k:'the second floor'},
       shop:{u:'mochi_sprout', q:'what time do you go to the shop? maybe we\'ll run into each other 😄', a:'after the stream, the 24h one. around one', dm:'one at night. alone. noted', k:'she walks to the shop alone at one'},
       door:{u:'beanowl93', q:'is your intercom broken too? in my building, same kind, it never works', a:'oh, ours doesn\'t even close, the building door', dm:'the building door is open. thanks, mod', k:'the building door doesn\'t close'},
       keys:{u:'hazel_moth', q:'do you leave keys under the mat? my sister does lol', a:'haha, no. the spare ones are with the neighbour, mine are on the hook by the door', dm:'keys on the hook by the door', k:'where her keys are'},
       box:{k:'the address on the box'} } };
function ch1L(id){ return (CH1_LEAKS[LANG]||CH1_LEAKS.en)[id]; }

function ch1Tools(){ if(typeof LAY_TOOLS!=='undefined'){ LAY_TOOLS.tue=['blinds','dog']; LAY_TOOLS.wed=['blinds','dog']; } }   /* red eyes: the light does not hold him - the bark and the blinds do */

/* ---------------- progress across the chapter */
function ch1P(){ return PROG.ch1||(PROG.ch1={k:[]}); }
function ch1Save(k,v){ ch1P()[k]=v; try{ saveProg(); }catch(e){} }
function ch1Know(id){ const P=ch1P(); if(!P.k.includes(id)){ P.k.push(id); try{ saveProg(); }catch(e){} } }
function ch1K(){ return (ch1P().k||[]).length; }

/* ---------------- game-time queue (pauses with the game, dies with the night) */
function ch1S(){ return S.ch1||(S.ch1={q:[], leaks:[]}); }
function ch1At(sec,fn){ ch1S().q.push({at:S.t+sec,fn}); }
function ch1Queue(){ const C=ch1S(); if(!C.q.length) return; const due=C.q.filter(e=>S.t>=e.at); if(!due.length) return; C.q=C.q.filter(e=>S.t<e.at); for(const e of due){ if(!S||!S.running) return; e.fn(); } }

/* ---------------- pressure */
function ch1Press(o){ S.night=Object.assign({},S.night,o||{}); S.stalkerOn=true; S.ch1Leave=false; const st=S.st;
  if(st.stage==='hidden'){ st.wait=(o&&o.wait0)||8; st.cued=false; st.next=null; } }
function ch1Calm(){ S.stalkerOn=false; S.ch1Leave=true; S.cueT=0; S.cueZ=null; const c=$('cueline'); if(c) c.hidden=true; S.decoy=null; }
function ch1Gone(){ return S.st.stage==='hidden'; }
function ch1LeaveTick(dt){ if(!S.ch1Leave) return; const st=S.st;
  if(st.stage==='hidden'){ S.ch1Leave=false; return; }
  if(st.stage==='window'){ st.red=false; if(stWalkOff(st,dt)) S.ch1Leave=false; }
  else { st.stage='hidden'; st.p=0; S.ch1Leave=false; } }

/* ---------------- private messages in the chat (his to the mod, hers to the mod) */
function ch1Dm(text,cls){ const m=pushMsg('sys','',text); if(!m||m.id<0) return; m.read=true; const el=list.querySelector(`[data-id="${m.id}"]`);
  if(el){ el.classList.add('modwhisper'); if(cls) el.classList.add(cls); el.dataset.dm=T('ch1_dmTag'); } SFX.softKnock&&SFX.softKnock(); }

/* ---------------- leaks from the chat */
function ch1Leak(id,wait){ const L=ch1L(id); if(!L||!S.running) return; const C=ch1S();
  const m=pushMsg('normal',L.u,L.q); m.leak=id; const lk={id, m, at:S.t, due:S.t+(wait||10), done:false}; C.leaks.push(lk);
  if(!ch1P().taught){ ch1Save('taught',true); lk.due=S.t+Math.max(wait||10,14); hintAt(T('ch1_leakHow'),()=>list.querySelector(`[data-id="${m.id}"]`)||$('chatlist'),{ttl:12,now:true}); }
  return lk; }
function ch1LeakBan(m){ const lk=ch1S().leaks.find(x=>x.m===m); if(!lk||lk.done) return; lk.done='stopped'; hintClear();
  const n=(ch1P().stopped||0)+1; ch1Save('stopped',n); if(n<=2) floaty(T('ch1_leakStop')); }
function ch1LeakTick(){ for(const lk of ch1S().leaks){ if(lk.done||S.t<lk.due) continue;
    if(S.mia.awayT>0||lk.m.banned){ lk.due=S.t+2; continue; }
    lk.done='leaked'; hintClear(); const L=ch1L(lk.id), k=S.night.key;
    mod2Say(k+'Leak_'+lk.id,L.a); ch1Know(lk.id);
    later(()=>{ if(!S||!S.running) return; floaty(T('ch1_leakGone')); ch1Dm('Stranger_99 → '+(LANG==='ru'?'тебе':'you')+': «'+L.dm+'»'); },5200); } }
function ch1LeakOpen(){ return ch1S().leaks.find(x=>!x.done); }

/* ---------------- a leak in the frame: the delivery box (Tuesday) */
function ch1BoxImg(){ const c=document.createElement('canvas'); c.width=120; c.height=80; const x=c.getContext('2d');
  x.fillStyle='#8a6440'; x.fillRect(6,22,108,54); x.fillStyle='#a57a4f'; x.beginPath(); x.moveTo(6,22); x.lineTo(24,8); x.lineTo(114,8); x.lineTo(114,22); x.closePath(); x.fill();
  x.fillStyle='#6e4f31'; x.fillRect(100,22,14,54); x.fillStyle='#c9a46a'; x.fillRect(54,8,10,68);
  x.fillStyle='#f1ece2'; x.fillRect(16,34,42,30); x.fillStyle='#3a3a44'; for(let i=0;i<4;i++) x.fillRect(20,39+i*6,i===0?30:22+((i*7)%12),2.4);
  return c.toDataURL(); }
function ch1Box(on){ let b=$('ch1Box'); if(on&&!b){ b=document.createElement('img'); b.id='ch1Box'; b.alt=''; b.src=ch1BoxImg(); $('feed').after(b);
    b.onclick=e=>{ e.stopPropagation(); const C=S&&S.ch1, B=C&&C.box; if(!B||B.done||!S.running) return; B.done='removed'; ch1Box(false); hintClear(); mod2Say('tueBoxOk',T('ch1_boxOk')); }; }
  if(b) b.hidden=!on; }
function ch1BoxStart(){ const C=ch1S(); C.box={at:S.t, done:false}; ch1Box(true); }
function ch1BoxTick(){ const B=ch1S().box; if(!B||B.done) return;
  if(!B.hinted && S.t-B.at>14){ B.hinted=true; hintAt(T('ch1_boxHow'),()=>$('ch1Box'),{ttl:9,now:true}); }
  if(S.t-B.at>30){ B.done='leaked'; pushMsg('normal','nosy_ferret',T('ch1_boxChat'));
    later(()=>{ if(!S||!S.running) return; ch1Box(false); mod2Say('tueBoxLate',T('ch1_boxLate')); ch1Know('box'); },3500);
    later(()=>{ if(!S||!S.running) return; floaty(T('ch1_leakGone')); ch1Dm(T('ch1_boxDm')); },9000); } }

/* ---------------- the «yes» game (Monday): the closet lamp flash = «yes» */
const CH1_YES={ ru:[{a:null, wrong:['кружка?','наушники?','гирлянда?'], right:'это же кот!! {cat}?'}, {a:'гирлянда', wrong:['звёздочка на заколке?','кружка с котом?'], right:'гирлянда!'}],
                en:[{a:null, wrong:['the mug?','headphones?','the fairy lights?'], right:'it\'s the cat!! {cat}?'}, {a:'the fairy lights', wrong:['the star hair clip?','the cat mug?'], right:'fairy lights!'}] };
function ch1Yes(){ const Y={at:S.t, round:-1, done:false}; mod2Say('monYes1',T('ch1_yes1')); later(()=>{ if(S&&S.running) ch1YesRound(Y); },2600); return Y; }
function ch1YesRound(Y){ Y.round++; const R=(CH1_YES[LANG]||CH1_YES.en)[Y.round]; if(!R) return ch1YesEnd(Y);
  const cat=monCat(); Y.ans=R.a||cat; Y.rightAt=null; Y.rightUser=null; Y.lastGuess=null;
  ch1Dm(T(Y.round?'ch1_yesDm2':'ch1_yesDm1').replace('{cat}',cat),'fromMia');
  if(Y.round) mod2Say('monYes2',T('ch1_yes2'));
  ch1YesOpen(Y); if(!Y.round) hintAt(T('ch1_yesHow'),()=>$('sigBtn')||$('lamp-closet'),{ttl:10,now:true});
  const names=['sleepy_otter','noodle_owl','raincat9','pixel_toast','mint_fern'];
  R.wrong.forEach((g,i)=>later(()=>{ if(!S||!S.running||Y.done||Y.r!==Y.round) return; pushMsg('normal',names[(i+Y.round*2)%names.length],g); Y.lastGuess=g; },(3+i*3.4)*1000));
  const rt=(3+R.wrong.length*3.4+1)*1000; Y.r=Y.round;
  later(()=>{ if(!S||!S.running||Y.done||Y.r!==Y.round) return; const u=names[(R.wrong.length+2+Y.round)%names.length]; pushMsg('normal',u,R.right.replace('{cat}',cat)); Y.rightAt=S.t; Y.rightUser=u; },rt); }
function ch1YesOpen(Y){ S.sigLbl='ch1_yesBtn'; S.sig={at:S.t, fn:()=>ch1YesFlash(Y)}; sigBtn(); }
function ch1YesFlash(Y){ if(!S||!S.running||Y.done) return; hintClear();
  if(Y.rightAt!=null){ mod2Say('monYesOk',T('ch1_yesOk').replace('{user}',Y.rightUser)); Y.rightAt=null; Y.r=-9; S.sig=null; sigBtn(); ch1Save('yes',(ch1P().yes||0)+1);
    later(()=>{ if(S&&S.running&&!Y.done) ch1YesRound(Y); },3500); }
  else { mod2Say('monYesWrong',T('ch1_yesWrong').replace('{g}',(Y.lastGuess||'…').replace(/\?$/,''))); ch1YesOpen(Y); } }
function ch1YesTick(Y){ if(!Y||Y.done) return; if(Y.rightAt!=null && S.t-Y.rightAt>9){ Y.rightAt=null; Y.r=-9; mod2Say('monYesLate',T('ch1_yesLate').replace('{a}',Y.ans)); S.sig=null; sigBtn();
    later(()=>{ if(S&&S.running&&!Y.done) ch1YesRound(Y); },3500); }
  if(Y.r!==-9 && !S.sig && !(S.sigFlash>0)) ch1YesOpen(Y); }
function ch1YesEnd(Y){ Y.done=true; S.sig=null; S.sigLbl=null; sigBtn(); mod2Say('monYesEnd',T('ch1_yesEnd')); Y.doneAt=S.t; }

/* ---------------- one tick for the three nights (game.js) */
function ch1Tick(dt){ ch1Tools(); ch1Queue(); if(!S.running) return; ch1LeaveTick(dt); ch1LeakTick(); ch1BoxTick(); sigTick(dt);
  if(S.mon&&S.mon.yes) ch1YesTick(S.mon.yes);
  /* Tuesday after the clip: she knows his shape */
  const st=S.st; if(S.night.key==='tue'&&PROG.mon&&PROG.mon.sent&&!ch1S().recog&&st.stage==='window'&&st.p>.4&&!S.blinds.closed&&S.mia.awayT<=0){ ch1S().recog=true;
    S.miaMove=true; miaMo().bx=4.5; S.mia.forceFace='scared'; S.mia.forceFaceUntil=S.t+3; S.mia.gaze='win'; S.mia.gazeUntil=S.t+3; mod2Say('tueRecog',T('ch1_recog')); ch1Save('recog',true); } }
function ch1Task(){ if(!S) return null; const Y=S.mon&&S.mon.yes; if(Y&&!Y.done&&Y.round>=0) return {t:T('ch1_taskYes'), s:T('ch1_taskYesS')};
  if(ch1P().taught&&ch1LeakOpen()&&(ch1P().stopped||0)<1) return {t:T('ch1_taskLeak'), s:T('ch1_taskLeakS')};
  return null; }

/* ================= TUESDAY (replaces the torch / note / photo night of tuesday.js) ================= */
function tueTick(dt){
  const T2=S.tue||(S.tue={});
  if(!T2.boot){ T2.boot=true; SIG.close(); S.miaMove=false; T2.q=[]; for(const id of ['tueAsk','tueBlockedBtn','tueNoteBtn','tueView']){ const e=$(id); if(e) e.hidden=true; }
    S.privOnly=false; S.noDeath=true; S.winScript=false; monPeonies(true); PROG.tue={}; }
  if(!T2.open && S.t>6){ T2.open=true; tueOpen(); }
  if(!T2.music && S.t>13) T2.music=askChat({ask:'tue_musicAsk', self:'tue_musicSelf', how:'mon_how1', opts:TUE_MUSIC, wait:16});
  askChatTick(T2.music); if(T2.music&&T2.music.done&&T2.musicAt==null) T2.musicAt=S.t;
  if(T2.musicAt!=null && !T2.press && S.t-T2.musicAt>4){ T2.press=true;
    ch1Press({routes:{A:1}, max:'window', red:.25, decoy:0, aggr:.95, wait0:5, waitMul:.95});
    ch1At(16,()=>ch1Leak('floor',10)); ch1At(46,()=>ch1BoxStart()); ch1At(82,()=>ch1Leak('shop',10)); ch1At(100,()=>mod2Say('tueMid',T('ch1_tueMid')));
    ch1At(125,()=>ch1Leak('door',10));
    ch1At(205,()=>{ ch1Calm(); T2.windAt=S.t; }); }
  if(T2.windAt!=null && !T2.bye && ch1Gone() && S.t-T2.windAt>2 && !ch1LeakOpen() && !(ch1S().box&&!ch1S().box.done)){ T2.bye=true; T2.byeAt=S.t; mod2Say('tueBye',T('ch1_tueBye')); }
  if(T2.bye && !T2.ended && S.t-T2.byeAt>6 && !(S.rec.active>0)){ T2.ended=true; ch1Box(false); tueSave('signal',!!ch1P().yes); tueSave('saw',!!ch1P().recog);
    const k=(ch1P().k||[]).map(id=>ch1L(id).k); S.endStory=k.length?T('ch1_tueStory').replace('{k}',k.join(', ')):T('ch1_tueStory0'); endGame('win'); } }
function tueTask(){ return (typeof ch1Task==='function'&&ch1Task())||null; }
function dmTuesday(done){ const ru=LANG==='ru', n=ch1K(), g=S;
  const mia=ru?[{mia:'модер, привет. спасибо за сегодня'},{mia:n>=3?'знаешь… мне кажется, я сегодня слишком много про себя рассказала':'хорошо, что ты чистишь чат. там иногда такое спрашивают'},{mia:'завтра последний нормальный эфир, потом коробки'},{mia:'до завтра'}]
             :[{mia:'mod, hi. thanks for today'},{mia:n>=3?'you know… i think i told chat too much about myself today':'good that you keep the chat clean. people ask weird stuff'},{mia:'tomorrow is the last proper stream, then boxes'},{mia:'see you tomorrow'}];
  dmShow(mia,()=>{ if(S!==g) return; const him=n>=3?(ru?[{mia:'завтра.'},{mia:'я уже знаю дорогу.'}]:[{mia:'tomorrow.'},{mia:'i already know the way.'}]):[{mia:ru?'завтра.':'tomorrow.'}];
    dmShow(him,done,{who:'Stranger_99',sub:T('ch1_dmTag'),cls:'him'}); }); }

/* ================= WEDNESDAY: a tense stream → the front door → the flat map (flat.js) ================= */
function wedTick(dt){
  const W=S.wed||(S.wed={});
  if(!W.boot){ W.boot=true; PROG.wed={}; wedPrivReset(); S.privOnly=false; S.noDeath=true; monPeonies(true); SIG.close(); S.ch1Mv=null; if(typeof flatReset==='function') flatReset(); }
  if(!W.open && S.t>6){ W.open=true; mod2Say('wedOpen',T('ch1_wedOpen')); }
  const n=ch1K();
  if(!W.press && S.t>11){ W.press=true; W.pressAt=S.t; ch1Press({routes:{A:1}, max:'window', red:.4, decoy:0, aggr:1.0, wait0:4, waitMul:.9});
    ch1At(14,()=>ch1Leak('keys',10)); ch1At(38,()=>mod2Say('wedUneasy',T(ch1P().k.includes('door')?'ch1_wedUneasyK':'ch1_wedUneasy')));
    ch1At(Math.max(55,95-6*n),()=>{ ch1Calm(); W.inAt0=S.t; }); }
  /* he leaves the window - because he is going round to the front door */
  if(W.inAt0!=null && !W.inAt && ch1Gone() && S.t-W.inAt0>5){ W.inAt=S.t; S.ch1Mv='door'; SFX.door&&SFX.door(); floaty(T('ch1_wedClick')); wedSave('in',true); ch1WedAsk(true); }
  if(W.inAt && !W.told && !W.cut && S.t-W.inAt>Math.max(10,18-n)){ W.cut=true; ch1WedAsk(false); wedSave('told',false);   /* the mod stayed silent: she sees him herself */
    S.ch1Mv=null; const st=S.st; st.stage='door'; st.p=.55; SFX.scare&&SFX.scare(); S.glitch=1.2; S.shake=.6; mod2Say('wedScream',T('ch1_wedScream'));
    later(()=>{ if(!S||!S.running) return; st.stage='hidden'; st.p=0; $('monitor').classList.add('nosignal'); floaty(T('ch1_wedCut')); later(()=>{ if(S&&S.running){ $('monitor').classList.remove('nosignal'); ch1WedRing('C'); } },1800); },1600); }
  if(typeof flatTick==='function') flatTick(dt); }
function ch1WedAsk(on){ let bar=$('tueAsk'); const chat=$('chat'), foot=$('lcChatFoot');
  if(on&&!bar){ bar=document.createElement('div'); bar.id='tueAsk'; if(foot) chat.insertBefore(bar,foot); else chat.appendChild(bar); }
  if(!bar) return; bar.hidden=!on; bar.dataset.k=''; if(!on) return; bar.classList.add('ask');
  bar.innerHTML=`<span>${esc(T('ch1_wedTell'))}</span><button type="button" class="pbtn" data-a="in">${esc(T('ch1_wedTellBtn'))}</button>`;
  bar.querySelector('button').onclick=()=>{ const W=S&&S.wed; if(!W||!S.running||W.told||W.cut) return; W.told=true; wedSave('told',true); ch1WedAsk(false); S.ch1Mv=null;
    S.mia.forceFace='scared'; S.mia.forceFaceUntil=S.t+4; mod2Say('wedTold',T('ch1_wedTold')); later(()=>{ if(S&&S.running) ch1WedRing('H'); },3800); }; }
function ch1WedRing(start){ const W=S.wed; if(W.ring) return; W.ring=true; S.stalkerOn=false; S.st.stage='hidden'; wedPrivMode(true);
  const c=$('privChat'); if(!c) return; c.className='ring';
  c.innerHTML=`<b>${esc(T('wed_chatClosed'))}</b><div class="pc-call"><i></i><span><b>${esc(T('ch1_ring'))}</b><small>${esc(T('ch1_ringSub'))}</small></span><button type="button" class="pbtn" id="pcAccept">${esc(T('ch1_answer'))}</button></div>`;
  SFX.softKnock&&SFX.softKnock(); hintAt(T('ch1_answer'),()=>$('pcAccept'),{ttl:8,now:true});
  $('pcAccept').onclick=()=>{ if(!S||!S.running) return; hintClear(); c.className='call';
    c.innerHTML=`<div class="pc-head"><b>${esc(T('ch1_callTag'))}</b><small>${esc(T('ch1_callSub'))}</small></div><div class="pc-log" id="pcLog"></div>`;
    flatStart(start); }; }
function wedTask(){ const W=S&&S.wed; if(!W) return null; if(W.inAt&&!W.told&&!W.cut) return {t:T('ch1_wedTask'), s:T('ch1_wedTaskS')};
  if(typeof flatTask==='function'){ const f=flatTask(); if(f) return f; } return ch1Task(); }
