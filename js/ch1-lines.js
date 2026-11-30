"use strict";
/* THE MODERATOR — Chapter 1 chat and Mia's small talk (26.11, author: «чат тупой, мало всего; Мия мало говорит»).
   Per night: ordinary viewers, negative lines (trolls), and Mia's own chatter between scripted beats.
   Loaded after ch1v6.js. Lines with trigger words (window, door, closet...) are filtered out at pick time -
   those make Mia read them and panic (moderation.js mod2Trigger). */

const CH1L={
ru:{
 mon:{
  normal:['добрый вечер, мия!','пришёл после смены, наконец-то','какой у тебя уютный свет','что сегодня по плану?','пионы прям красивые','мия, ты сегодня долго?',
   'кот на полке лучший','обожаю эти ночные стримы','у кого тоже не спится?','поставил чай и смотрю','мия, какая у тебя клавиатура?','первый раз тут, привет всем',
   'наушники с ушками топ','звёздочки на гирлянде милота','мия, расскажи про свой день','я с телефона, звук норм','какая музыка играет?','люблю такие спокойные вечера',
   'а мы вчера тоже были, привет','чат сегодня бодрый','мия, ты рисуешь ещё?','лайк за атмосферу','кто откуда смотрит?','у меня тоже кружка с котом',
   'мия, как прошёл понедельник?','только бы не уснуть','хочу такую же лампу-кота','чат, сколько вас тут?','ночь, чай, стрим — идеально','мия, ты лучшая',
   'передаю привет из казани','кому тоже завтра на работу — добро пожаловать в клуб','опа, вовремя зашёл','это лоуфай или что?','мия, какая твоя любимая игра?','пионы от кого-то из нас?',
   'какой милый стрим','я тут просто посижу','мия, улыбнись чату','как же тут спокойно'],
  troll:['скукота, ничего не происходит','опять болтовня ни о чём','кринж','мия, ты хоть что-то умеешь?','кто вообще это смотрит','зачем я сюда зашёл',
   'стример уровня ноль','ладно, ушёл спать, тут уныло','это не контент','ору с этого чата','вы серьёзно на это смотрите?','скучнее только обои',
   'мия, лучше бы ты не стримила','хоть бы что-то сделала','зевота','пионы купила сама себе, признайся','в чате одни боты',
   'контент уровня «посижу помолчу»','какой же тут фальшивый уют','ну и стрим'],
  mia:['так, чат, как ваш понедельник? у меня длинный','я сегодня просто посижу с вами, ладно?','чай остывает быстрее, чем я его пью','кот на полке, кстати, плюшевый. не спрашивайте',
   'кто сегодня первый раз — привет, располагайтесь','мне кажется, у меня самая уютная гирлянда в интернете','если засну на клавиатуре — разбудите','пионы стоят. ни записки, ничего. странно, да?',
   'люблю, когда чат такой спокойный','вы мне пишите, я всё читаю, просто медленно','скоро сменю музыку, если надоест — скажите','так тихо сегодня. мне нравится',
   'обещаю на следующей неделе порисовать','лампа-кот — подарок от подруги','чат, вы лучше любого будильника','иногда я просто слушаю, как вы болтаете']},
 tue:{
  normal:['опять дождь, обожаю','мия, привет! как ты после вчерашнего?','какой чай сегодня?','звук дождя топ','мия, ты выспалась?','чат, держимся',
   'я поставил чай вместе с тобой','привет из дождливого питера','мия, ты норм? выглядишь уставшей','как ты вообще?','дождь + стрим = вечер удался','мия, расскажи что-нибудь',
   'а пионы ещё стоят','какая уютная погода','спокойного вечера всем','чат, давайте без драмы сегодня','мия, вчерашний эфир сохранился?','поддерживаю тебя, мия',
   'я с работы, но смотрю','какой у тебя голос спокойный','кружка с котом снова в кадре','лайк за дождь','мия, ты молодец','кто тоже пьёт чай?',
   'мия, не переживай','просто посижу тут','дождь стучит, кайф','мия, ты не одна','люблю этот стрим','мия, какой у тебя чай?',
   'я вчера тоже был, держись','чат сегодня добрый','только не грусти','мия, как настроение?','здесь так тепло','мия, ты лучшая, правда'],
  troll:['опять эта драма','вчера был цирк, сегодня продолжение?','мия, хватит нагнетать ради просмотров','постановка же, очевидно','пионы сама купила, а теперь ноешь',
   'сколько можно про своего анонима','вчера просто тень была, а вы раздули','кто-то любит внимание','скучно без скримеров','мия, ты актриса',
   'фейк фейк фейк','донат на страх?','очередной «страшный» стрим','всё ради хайпа','надоело это нытьё','скукота, дождь и чай',
   'давай уже что-нибудь интересное','опять ничего не происходит','драмаквин','это всё сценарий'],
  mia:['дождь сегодня прям уютный. ну, почти','чай с мятой. сказали, успокаивает','вчерашнее… я не хочу сегодня об этом, ладно?','вчерашний эфир пока оставлю в архиве. вдруг пригодится',
   'спасибо, что вы тут. правда','я сегодня немного дёрганая, простите','кто-нибудь знает хороший сериал на вечер?','кружка снова горячая, держу её двумя руками',
   'давайте просто поболтаем, как обычно','мне легче, когда чат шумит','если я замолкаю — это я просто думаю','дождь стучит, а я слушаю вас',
   'обещала себе не нервничать. не получается','хорошо, что вы со мной сегодня','чат, а вы чем ужинали?','я чуть-чуть устала, но я тут']},
 wed:{
  normal:['последний стрим тут?','мия, удачи с переездом!','коробки на фоне видно','куда переезжаешь?','мия, будем скучать по этой комнате','подруга сегодня заберёт?',
   'привет! как сборы?','помочь с вещами не могу, но морально тут','мия, ты справишься','новая квартира будет ещё уютнее','пионы с собой возьмёшь?','кот на полке тоже едет?',
   'грустно, что это последний стрим из этой комнаты','мия, держись','спокойного эфира','я с тобой до конца стрима','мия, ты сильная','как ты сегодня?',
   'чат, давайте поддержим','последняя ночь, атмосферно','мия, отдохни после переезда','гирлянду тоже упакуешь?','обязательно покажи новую комнату','мия, мы с тобой',
   'кто тоже тут с первого дня?','последний чай в этой кружке','как много коробок','переезд — это всегда стресс','мия, ты не одна','обнимаю, мия',
   'пусть всё будет хорошо','скорее бы завтра','мия, береги себя','хорошего переезда'],
  troll:['уезжаешь — ну и вали','опять «страшно», опять «аноним»','мия, никто за тобой не следит','на новом месте тоже будешь ныть?','хайп на переезде, гениально',
   'наконец-то последний стрим','драма до конца','мия, это уже смешно','кто поверит в эту историю','скука, коробки и нытьё',
   'сбегаешь от собственных фантазий','фейковый сталкер, реальный кринж','надеюсь, на новом месте будет контент','а слёзы будут?','как же надоело',
   'вы сами себя накрутили','мия, хватит играть жертву','очередная постановка','зачем вообще стримить в такой день','ну и цирк'],
  mia:['так, чат, это последний стрим из этой комнаты','коробки везде. я даже кружку чуть не упаковала','подруга заберёт меня сегодня после работы','мне будет не хватать этой гирлянды. её я заберу',
   'я хотела тишины, но с вами лучше','кота с полки беру с собой, конечно','на новом месте сначала куплю нормальный стол','странно прощаться с комнатой',
   'не хочу сидеть одна, поэтому я тут','спасибо, что пришли. правда','если я отвлекаюсь — это я считаю коробки','пионы, наверное, оставлю. не хочу их брать',
   'чат, а вы часто переезжали?','завтра будет длинный день','я почти собралась. почти','давайте просто поговорим, как раньше']}
},
en:{
 mon:{
  normal:['good evening, mia!','just got off my shift, finally','such cozy light','what\'s the plan tonight?','the peonies look so pretty','mia, long stream today?',
   'the cat on the shelf is the best','love these night streams','who else can\'t sleep?','made tea, watching','mia, what keyboard is that?','first time here, hi all',
   'the cat-ear headphones rule','the star garland is adorable','mia, tell us about your day','on my phone, sound is fine','what music is this?','love quiet evenings like this',
   'we were here yesterday too, hi','chat is lively tonight','mia, do you still draw?','like for the vibe','where is everyone watching from?','i have a cat mug too',
   'mia, how was your monday?','trying not to fall asleep','i want that cat lamp','chat, how many of us are here?','night, tea, stream — perfect','mia, you\'re the best',
   'hello from manchester','work tomorrow but worth it','oh, just in time','is this lofi or what?','mia, favourite game?','are the peonies from one of us?',
   'such a sweet stream','i\'ll just sit here','mia, smile for chat','it\'s so calm here'],
  troll:['boring, nothing happens','more talking about nothing','cringe','mia, can you do anything?','who even watches this','why did i come here',
   'streamer level zero','ok going to bed, this is dull','this isn\'t content','lmao this chat','you\'re seriously watching this?','wallpaper is more exciting',
   'mia, maybe don\'t stream','at least do something','yawn','you bought the peonies yourself, admit it','chat is bots',
   'content level: sit in silence','such fake cosiness','what a stream'],
  mia:['ok chat, how was your monday? mine was long','i\'ll just hang out with you tonight, ok?','my tea gets cold faster than i drink it','the cat on the shelf is a plushie. don\'t ask',
   'first time here? hi, make yourself at home','i think i have the coziest garland on the internet','if i fall asleep on the keyboard, wake me up','the peonies are still here. no note, nothing. weird, right?',
   'i love when chat is this calm','write to me, i read everything, just slowly','i\'ll change the music soon, tell me if you\'re bored','it\'s so quiet tonight. i like it',
   'i promise i\'ll draw next week','the cat lamp was a gift from a friend','you\'re better than any alarm clock, chat','sometimes i just listen to you all talk']},
 tue:{
  normal:['rain again, love it','hi mia! how are you after yesterday?','what tea tonight?','the rain sound is great','mia, did you sleep?','chat, hang in there',
   'made tea along with you','hello from rainy seattle','mia, you ok? you look tired','how are you, really?','rain + stream = good evening','mia, tell us something',
   'the peonies are still there','such cozy weather','calm evening everyone','chat, no drama tonight please','mia, is last night’s stream still up?','we support you, mia',
   'at work but watching','your voice is so calm','cat mug is back','like for the rain','mia, you\'re doing great','who else is drinking tea?',
   'mia, don\'t worry','just gonna sit here','rain tapping, so nice','mia, you\'re not alone','love this stream','mia, what tea is it?',
   'i was here yesterday too, hang in there','chat is kind tonight','don\'t be sad','mia, how\'s your mood?','it\'s so warm here','mia, you\'re the best, really'],
  troll:['this drama again','yesterday was a circus, part two?','mia, stop hyping it for views','obviously staged','you bought the peonies, now you whine',
   'enough about your anon','it was just a shadow and you all freaked out','someone loves attention','boring without jumpscares','mia, you\'re an actress',
   'fake fake fake','donate for fear?','another "scary" stream','all for the hype','tired of the whining','boring, rain and tea',
   'do something interesting already','nothing happening again','drama queen','it\'s all scripted'],
  mia:['the rain is cozy tonight. well, almost','mint tea. they say it calms you down','yesterday… i don\'t want to talk about it tonight, ok?','i’m keeping last night’s stream in the archive for now. just in case',
   'thank you for being here. really','i\'m a bit jumpy tonight, sorry','anyone know a good show for tonight?','the mug is hot again, holding it with both hands',
   'let\'s just chat like usual','it\'s easier when chat is loud','if i go quiet, i\'m just thinking','the rain is tapping and i\'m listening to you',
   'i promised myself not to be nervous. not working','glad you\'re with me tonight','chat, what did you have for dinner?','i\'m a little tired, but i\'m here']},
 wed:{
  normal:['last stream here?','mia, good luck with the move!','i can see the boxes','where are you moving?','mia, we\'ll miss this room','is your friend picking you up today?',
   'hi! how\'s the packing?','can\'t help carry, but i\'m here','mia, you\'ve got this','the new place will be even cozier','taking the peonies?','is the shelf cat moving too?',
   'sad this is the last time in this room','mia, hang in there','calm stream everyone','i\'m with you till the end','mia, you\'re strong','how are you tonight?',
   'chat, let\'s support her','last night here, so atmospheric','mia, rest after the move','packing the garland too?','show us the new room for sure','mia, we\'re with you',
   'who\'s been here since day one?','last tea from this mug','so many boxes','moving is always stressful','mia, you\'re not alone','hugs, mia',
   'let it all go well','can\'t wait for tomorrow','mia, take care','happy moving'],
  troll:['leaving? good riddance','again "scared", again "anon"','mia, nobody is following you','gonna whine at the new place too?','hype off the move, genius',
   'finally the last stream','drama till the end','mia, this is getting silly','who believes this story','boring, boxes and whining',
   'running from your own fantasies','fake stalker, real cringe','hope the new place has content','will there be tears?','so tired of this',
   'you’re all getting yourselves worked up','mia, stop playing the victim','another staged show','why even stream on a day like this','what a circus'],
  mia:['ok chat, this is the last stream from this room','boxes everywhere. i almost packed my mug','my friend is picking me up after work today','i\'ll miss this garland. i\'m taking it',
   'i wanted quiet, but it\'s better with you','the shelf cat comes with me, of course','first thing at the new place: a proper desk','it\'s weird to say goodbye to a room',
   'i don\'t want to sit alone, so i\'m here','thanks for coming. really','if i\'m distracted, i\'m counting boxes','i think i\'ll leave the peonies. i don\'t want them',
   'chat, do you move often?','tomorrow will be a long day','i\'m almost packed. almost','let\'s just talk, like before']}
}};
/* she answers someone by name now and then */
const CH1_ANS={ ru:['{u}, спасибо, что зашёл','{u}, хаха, нет, это не так','{u}, да, тот самый чай','{u}, привет! рада тебя видеть','{u}, ой, приятно','{u}, честно, не знаю','{u}, ты всегда меня смешишь','{u}, ага, я тоже так думаю'],
  en:['{u}, thanks for coming','{u}, haha, no, not really','{u}, yes, that tea','{u}, hi! glad to see you','{u}, aw, that\'s sweet','{u}, honestly, no idea','{u}, you always make me laugh','{u}, yep, i think so too'] };

function ch1Pool(kind){ if(!S||!S.night) return null; const L=CH1L[LANG]||CH1L.en, n=L[S.night.key]; return n&&n[kind]||null; }
function ch1Safe(a){ return typeof mod2Trigger==='function'?a.filter(x=>!mod2Trigger(x)):a; }
/* ordinary viewers: the night's own lines most of the time, unless the moment calls for the scared chat (ch1v6 v6_cp) */
{ const o=pickNormal; pickNormal=function(){ if(!S||!S.running||typeof v6Ch1!=='function'||!v6Ch1()) return o();
    const st=S.st, P=S.wed&&S.wed.v5, hot=(P&&['smash','seen'].includes(P.phase))||(st.stage!=='hidden'&&st.p>.3)||S.panic>55;
    const pool=ch1Pool('normal'); if(!hot&&pool&&Math.random()<.65){ const p=ch1Safe(pool); if(p.length) return freshLine(p,'ch1n_'+S.night.key); } return o(); }; }
/* negative lines: each night has its own */
{ const o=pickTroll; pickTroll=function(){ if(!S||typeof v6Ch1!=='function'||!v6Ch1()) return o(); const pool=ch1Pool('troll');
    if(pool&&Math.random()<.8){ const p=ch1Safe(pool); if(p.length) return freshLine(p,'ch1t_'+S.night.key); } return o(); }; }
/* a busier chat: about a third more lines in Chapter 1 */
{ const o=chatTick; chatTick=function(dt){ const was=S?S.chatT:0; o(dt); if(S&&S.running&&typeof v6Ch1==='function'&&v6Ch1()&&S.chatT>was+.05) S.chatT*=.68; }; }
/* Mia talks between the scripted beats: her own small talk, or a word to someone in chat */
const CH1M={ next:14 };
function ch1MiaTick(){ if(!S||!S.running||paused||typeof v6Ch1!=='function'||!v6Ch1()) { if(S&&S.t<1) CH1M.next=14; return; }
  if(S.t<CH1M.next) return;
  const monday=S.mon&&S.mon.v6;
  const busy=(monday&&(monday.goalAt!=null||monday.phase==='bye'))||S.mia.awayT>0||S.privOnly||(S.wed&&S.wed.priv)||S.panic>40||(S.st.stage!=='hidden'&&S.st.p>.3&&!S.v6Leaving)||(S.v6G&&S.v6G.vis)||(typeof captionTimer!=='undefined'&&captionTimer>0)||S.mia.phone||S.v6Ph||S.ch1Tense;
  if(busy){ CH1M.next=S.t+4; return; }
  CH1M.next=S.t+rnd(11,19);
  if(Math.random()<.3){ const viewers=S.chat.filter(m=>m.type==='normal'&&!m.banned&&S.t-m.t<15&&!m.isMod); const m=viewers.length&&viewers[(Math.random()*viewers.length)|0];
    if(m){ const A=CH1_ANS[LANG]||CH1_ANS.en; mod2Say(S.night.key+'Ch1Ans'+m.id,pick(A).replace('{u}',m.user)); return; } }
  const pool=ch1Pool('mia'); if(pool) mod2Say(S.night.key+'Ch1Mia'+((S.t*10)|0),freshLine(pool,'ch1m_'+S.night.key)); }
setInterval(()=>{ try{ ch1MiaTick(); }catch(e){} },500);
