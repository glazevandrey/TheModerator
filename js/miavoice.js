"use strict";
/* Mia's supplied voice, using the five approved examples as delivery profiles.
   Spoken subtitles, the Wednesday video call, short reactions and quiet chatter share one bus.
   The PCM bank is prepared offline: faster syllables retain the original adult timbre.
   Messenger text, other people and system prompts remain text. No game state or scene timing is changed. */
const MIAV={
 version:'mia-approved-2026-11-26',vol:.9,quiet:.36,rateVar:.023,charsPerPiece:5,
 /* 26.11 (author): faster delivery - the full 0.3 s grains sounded like distinct МИ МА МЭ.
    Play the first 62% of each grain at x1.06 and halve the gaps: ~6 syllables/s, same adult timbre. */
 cut:.58,rate:1.08,gap:1,contour:1,trem:0,   /* tune in tools/mia-tuner.html (open in a browser), then paste the numbers here */
 maxDur:3.55,durBase:.75,durPerChar:.055,
 mood:{calm:{group:[3,4],pause:1,share:1,vol:1},warm:{group:[3,5],pause:.8,share:1,vol:1},
  curious:{group:[2,4],pause:1.15,share:.9,vol:.96},uneasy:{group:[2,3],pause:1.35,share:.75,vol:.94},
  scared:{group:[1,2],pause:1.7,share:.5,vol:.86},soft:{group:[2,3],pause:1.3,share:.7,vol:.78}},
 punct:{',':.14,';':.20,':':.18,'—':.20,'-':.12,'.':.26,'!':.22,'?':.31,'…':.36},
 tenseAt:40,scaredAt:75,duck:{to:.28,attack:.035,release:.4},
 danger:/creak|thud|door|step|knock|glass|ring|glitch|slam|bang|near|scream/,
 react:/^(m_|v_|mia_scream)/
};
const VOL_VOICE_DEF=.4;   /* 01.12 (author): Mia's voice 40 % by default */
if(typeof VOL_DEF!=='undefined'&&VOL_DEF.voice==null)VOL_DEF.voice=VOL_VOICE_DEF;
const MV={line:null,busy:0,duckN:0,last:[],bank:null,context:null,reaction:null};
function miaBus(){
 if(!A.ctx)return null;
 if(!A.voice){A.voice=A.ctx.createGain();A.voice.gain.value=.7*volOf('voice');A.voiceDuck=A.ctx.createGain();A.voiceDuck.gain.value=1;A.voice.connect(A.voiceDuck).connect(A.out);}
 return A.voice;
}
{const original=applyVol;applyVol=function(){original.apply(this,arguments);if(A.ctx&&A.voice)A.voice.gain.setTargetAtTime(.7*volOf('voice'),A.ctx.currentTime,.03);};}
function miaBank(){
 if(!A.ctx||typeof MIA_VOICE_BANK==='undefined')return null;
 if(MV.bank&&MV.context===A.ctx)return MV.bank;
 const raw=atob(MIA_VOICE_BANK.pcm16),buf=A.ctx.createBuffer(1,raw.length/2,MIA_VOICE_BANK.sampleRate),data=buf.getChannelData(0);
 for(let i=0;i<data.length;i++){let n=raw.charCodeAt(i*2)|(raw.charCodeAt(i*2+1)<<8);if(n>32767)n-=65536;data[i]=n/32768;}
 MV.context=A.ctx;MV.bank=buf;return buf;
}
function miaVoMood(text,opt){
 const requested=opt&&opt.mood;if(requested)return requested==='tense'?'uneasy':requested;
 const panic=S&&S.panic||0,str=String(text||''),call=!!(S&&S.wed&&S.wed.priv&&['brief','play'].includes(S.wed.priv.phase));
 if(panic>=MIAV.scaredAt)return 'scared';if(panic>=MIAV.tenseAt||call)return 'uneasy';
 if(opt&&opt.quiet)return 'soft';if(/\?\s*$/.test(str))return 'curious';
 if(/спасибо|привет|рада|хаха|thank|hello|hi\b|haha/i.test(str))return 'warm';return 'calm';
}
function miaPick(profile){
 const pool=MIA_VOICE_BANK.profiles[profile]||MIA_VOICE_BANK.profiles.calm;
 const free=pool.filter(g=>!MV.last.includes(g.id)),chosen=free[(Math.random()*free.length)|0]||pool[0];
 MV.last.push(chosen.id);if(MV.last.length>5)MV.last.shift();return chosen;
}
function miaStop(fade){
 const line=MV.line;if(!line||!A.ctx)return;MV.line=null;const t=A.ctx.currentTime,f=fade==null?.045:fade;
 try{line.g.gain.cancelScheduledValues(t);line.g.gain.setValueAtTime(line.level,t);line.g.gain.linearRampToValueAtTime(0,t+f);}catch(e){}
 for(const source of line.srcs)try{source.stop(t+f+.005);}catch(e){}
 if(typeof MOUTH!=='undefined')MOUTH.segs=MOUTH.segs.filter(([a,b])=>a<t&&b<=t+f);
 setTimeout(()=>{try{line.g.disconnect();if(line.filter)line.filter.disconnect();}catch(e){}},(f+.12)*1000);
}
function miaPiece(line,t,profile,rate,ending){
 const ctx=A.ctx,bank=miaBank(),entry=miaPick(profile),[off,len]=entry.grain,source=ctx.createBufferSource(),gain=ctx.createGain(),take=len*MIAV.cut;
 source.buffer=bank;source.playbackRate.setValueAtTime(rate,t);
 if(ending==='?')source.playbackRate.linearRampToValueAtTime(rate*(1+.065*MIAV.contour),t+take/rate*.85);
 else if(ending==='.'||ending==='…')source.playbackRate.linearRampToValueAtTime(rate*(1-.035*MIAV.contour),t+take/rate*.85);
 const duration=take/rate,attack=Math.min(.006,duration*.1),release=Math.min(.03,duration*.25),v=.92+Math.random()*.13;
 gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(v,t+attack);gain.gain.setValueAtTime(v,t+duration-release);gain.gain.linearRampToValueAtTime(0,t+duration);
 let osc=null,og=null;
 if(MIAV.trem>0){osc=ctx.createOscillator();og=ctx.createGain();osc.frequency.value=6.5+Math.random()*2;
  og.gain.value=MIAV.trem*rate;osc.connect(og).connect(source.playbackRate);osc.start(t);osc.stop(t+duration+.05);}
 source.connect(gain).connect(line.g);source.start(t,off,take);source.stop(t+duration+.03);line.srcs.push(source);
 source.onended=()=>{source.disconnect();gain.disconnect();if(osc){osc.disconnect();og.disconnect();}};
 if(typeof MOUTH!=='undefined'){MOUTH.segs.push([t+.012,t+duration*.76]);if(MOUTH.segs.length>100)MOUTH.segs.splice(0,MOUTH.segs.length-100);MOUTH.last=t;}
 return duration;
}
/* Whole pre-recorded mumble lines (route 1): js/mia-lines.js holds one take per say() key.
   Only lines with a file use it; everything else keeps the syllable synth. Same bus, ducking,
   mouth sync and stop/pause handling as the synth lines. */
const MVL={buf:{},wait:{}};
function miaHasTake(key,mood){ return mood!=='scared'&&key&&typeof MIA_LINES!=='undefined'&&MIA_LINES[key]&&MVL.buf[key]!==null; }
function miaLinePlay(buf,opt){
 const ctx=A.ctx;miaStop(.035);
 const line={g:ctx.createGain(),srcs:[],level:(opt.quiet?MIAV.quiet:MIAV.vol),state:S,night:!!(S&&S.running),profile:'line',filter:null,caption:opt.caption};
 line.g.gain.value=line.level;
 if(S&&S.night&&S.night.mod==='cold'){line.filter=ctx.createBiquadFilter();line.filter.type='lowpass';line.filter.frequency.value=2600;line.g.connect(line.filter).connect(A.voice);}else line.g.connect(A.voice);
 const start=Math.max(ctx.currentTime+.025,MV.busy),source=ctx.createBufferSource();
 source.buffer=buf;source.connect(line.g);source.start(start);line.srcs.push(source);
 line.start=start;line.end=start+buf.duration;line.pieces=1;MV.line=line;
 source.onended=()=>{source.disconnect();};
 if(typeof MOUTH!=='undefined'){for(let t=start+.03;t<line.end-.06;t+=.13)MOUTH.segs.push([t,Math.min(t+.085,line.end)]);if(MOUTH.segs.length>100)MOUTH.segs.splice(0,MOUTH.segs.length-100);MOUTH.last=start;}
}
function miaSpeak(text,opt){
 opt=opt||{};if(!MIA_VOICE||!A.ctx||A.muted||volOf('voice')<=0||!miaBus()||!miaBank())return;
 const str=String(text||''),letters=(str.match(/[\p{L}\p{N}]/gu)||[]).length;if(!letters)return;
 const req=MV.req=(MV.req||0)+1,key=opt.key,profile=miaVoMood(str,opt);
 if(miaHasTake(key,profile)){
  const cached=MVL.buf[key];
  if(cached&&cached!=='busy'){miaLinePlay(cached,opt);return;}
  (MVL.wait[key]=MVL.wait[key]||[]).push({req,opt,state:S});
  if(cached!=='busy'){
   MVL.buf[key]='busy';
   try{
    const bin=atob(MIA_LINES[key].split(',')[1]),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);
    A.ctx.decodeAudioData(u.buffer,buf=>{
     MVL.buf[key]=buf;const wait=MVL.wait[key]||[];delete MVL.wait[key];
     const pending=wait.find(item=>item.req===MV.req);
     if(pending&&pending.state===S&&(!pending.opt.caption||(pending.opt.caption===captionVoice&&captionTimer>0)))miaLinePlay(buf,pending.opt);
    },()=>{MVL.buf[key]=null;delete MVL.wait[key];});
   }catch(e){MVL.buf[key]=null;}
  }
  return;
 }
 miaStop(.035);const ctx=A.ctx,mood=MIAV.mood[profile]||MIAV.mood.calm;
 const bankProfile=profile==='scared'?'uneasy':profile,level=(opt.quiet?MIAV.quiet:MIAV.vol)*mood.vol;
 const line={g:ctx.createGain(),srcs:[],level,state:S,night:!!(S&&S.running),profile,filter:null,caption:opt.caption};line.g.gain.value=level;
 if(S&&S.night&&S.night.mod==='cold'){line.filter=ctx.createBiquadFilter();line.filter.type='lowpass';line.filter.frequency.value=2600;line.g.connect(line.filter).connect(A.voice);}else line.g.connect(A.voice);
 const start=Math.max(ctx.currentTime+.025,MV.busy),limit=Math.min(MIAV.maxDur,MIAV.durBase+letters*MIAV.durPerChar)*(opt.quiet?.72:1);
 const chunks=str.match(/[^,.;:!?…—]+[,.;:!?…—\s]*/g)||[str];let t=start,carry=.5,total=0,group=0;MV.line=line;
 outer:for(const chunk of chunks){
  const count=(chunk.match(/[\p{L}\p{N}]/gu)||[]).length;if(!count)continue;
  const punctuation=(chunk.trim().match(/[,.;:!?…—-]$/)||[])[0];carry+=count/MIAV.charsPerPiece*mood.share;
  let left=Math.floor(carry);carry-=left;if(!left&&!total&&chunk===chunks[chunks.length-1])left=1;
  while(left>0){const size=Math.min(left,Math.round(rnd(mood.group[0],mood.group[1])));left-=size;group++;
   for(let i=0;i<size;i++){
    if(total&&t-start>.0&&t-start+.37>limit)break outer;
    const rate=MIAV.rate+(Math.random()*2-1)*MIAV.rateVar,ending=i===size-1&&left===0?punctuation:null;
    t+=miaPiece(line,t,bankProfile,rate,ending)+rnd(.006,.018)*MIAV.gap;total++;
   }
   if(left>0)t+=rnd(.07,.15)*mood.pause*MIAV.gap;
  }
  t+=(punctuation?MIAV.punct[punctuation]||.17:rnd(.08,.14))*mood.pause*MIAV.gap;
 }
 line.start=start;line.end=t;line.pieces=total;line.groups=group;
}
function mumble(n,quiet){if(MV.line&&A.ctx&&A.ctx.currentTime<MV.line.end)return;miaSpeak('ма'.repeat(Math.max(2,n|0)*2),{quiet:!!quiet});}
function miaDuck(duration){
 if(!A.ctx||!miaBus())return;const g=A.voiceDuck.gain,t=A.ctx.currentTime,id=++MV.duckN;
 g.cancelScheduledValues(t);g.setValueAtTime(g.value,t);g.linearRampToValueAtTime(MIAV.duck.to,t+MIAV.duck.attack);
 setTimeout(()=>{if(MV.duckN!==id||!A.ctx)return;const u=A.ctx.currentTime;g.cancelScheduledValues(u);g.setValueAtTime(g.value,u);g.linearRampToValueAtTime(1,u+MIAV.duck.release);},Math.max(150,Math.min(1.2,duration||.4)*1000));
}
/* Reactions use the same voice slider instead of being coupled to the sound-effects slider. */
const MIA_REACTION_ALIAS={m_ugu:'ugu',m_o:'oh',m_questedmmm:'hmm',m_hm:'hmm',m_breathout:'breath',v_breath:'breath'};
function miaReaction(name,volume,pan,rate){
 if(!A.ctx||A.muted||volOf('voice')<=0||!miaBus())return 0;
 const ctx=A.ctx,quiet=/^(m_ugu|m_hm|v_breath)$/.test(name),speaking=MV.line&&ctx.currentTime<MV.line.end;
 if(quiet&&speaking)return 0;if(MV.reaction&&ctx.currentTime<MV.reaction.end)return 0;
 const alias=MIA_REACTION_ALIAS[name],grain=alias&&MIA_VOICE_BANK.reactions[alias],buffer=grain?miaBank():SCR.buf[name];if(!buffer)return 0;
 if(speaking)miaStop(.035);const source=ctx.createBufferSource(),gain=ctx.createGain();source.buffer=buffer;
 const speed=rate||1,duration=(grain?grain[1]:buffer.duration)/speed,start=ctx.currentTime+.015;
 source.playbackRate.value=speed;gain.gain.value=(volume==null?1:volume)*(grain?.8:(SFX_DATA[name]&&SFX_DATA[name].gain||1));
 source.connect(gain).connect(A.voice);if(grain)source.start(start,grain[0],grain[1]);else source.start(start);
 MV.reaction={source,gain,end:start+duration,state:S,night:!!(S&&S.running)};MV.busy=start+duration+.04;
 source.onended=()=>{source.disconnect();gain.disconnect();if(MV.reaction&&MV.reaction.source===source)MV.reaction=null;};
 if(typeof MOUTH!=='undefined'&&alias!=='breath'){for(let t=start+.02;t<start+duration-.03;t+=.15)MOUTH.segs.push([t,Math.min(t+.09,start+duration)]);MOUTH.last=start;}
 return duration;
}
{const original=sp;sp=function(name,vol,pan,rate){if(MIAV.react.test(String(name||'')))return miaReaction(name,vol,pan,rate);const d=original.apply(this,arguments);if(MIAV.danger.test(String(name||'')))miaDuck(d);return d;};}
addEventListener('load',()=>{for(const key of Object.keys(SFX)){if(typeof SFX[key]!=='function'||!MIAV.danger.test(key))continue;const original=SFX[key];SFX[key]=function(){miaDuck(.5);return original.apply(this,arguments);};}});
function miaStopAll(fade){miaStop(fade);if(MV.reaction&&A.ctx){try{MV.reaction.source.stop(A.ctx.currentTime+(fade||0));}catch(e){}MV.reaction=null;}MV.busy=0;}
{const original=setPause;setPause=function(v){if(v)miaStopAll(.045);return original.apply(this,arguments);};}
{const original=endGame;endGame=function(){miaStopAll(.055);return original.apply(this,arguments);};}
{const original=quitToMenu;quitToMenu=function(){miaStopAll(.035);return original.apply(this,arguments);};}
{const original=startNight;startNight=function(){miaStopAll(0);MV.last=[];return original.apply(this,arguments);};}
document.addEventListener('visibilitychange',()=>{if(document.hidden)miaStopAll(0);});
(function watch(){const line=MV.line,reaction=MV.reaction;
 if(line&&(paused||document.hidden||A.muted||line.state!==S||line.night&&(!S||!S.running)))miaStop(.035);
 else if(line&&A.ctx&&A.ctx.currentTime>=line.end)miaStop(0);
 if(reaction&&(paused||document.hidden||A.muted||reaction.state!==S||reaction.night&&(!S||!S.running)))miaStopAll(.025);
 requestAnimationFrame(watch);
})();

/* ===== 26.11: MUMBLE PHRASES (author's tuner: tools/mia-hum-tuner.html, preset miaFinal) =====
   Whole pieces of the author's mumble phrases (js/mia-mumble.js), shuffled from different phrases of the same mood,
   played x1.35 through a «closed mouth» chain: highpass → lowpass ×3 → EQ dip → compressor → gain → soft limiter.
   Replaces the syllable synth for spoken lines; until the phrases are decoded the synth still speaks. */
const MUM={ hp:240, lp:960, stages:3, eqf:360, eqg:-3, cth:-19, cra:5, gain:.6, gapMin:.06, gapMax:.14, fo:.08,
  durBase:.5, durPerChar:.05, maxDur:3.2, rate:1.35, quiet:.55, ceiling:.45, knee:.22,
  post:1.6,   /* the game's voice bus is 0.7×slider(0.8)=0.56: this makes the default slider sound like the tuner */
  moodMap:{calm:'calm',warm:'warm',curious:'curious',uneasy:'uneasy',scared:'scared',soft:'calm'} };
const MUMS={ ready:false, busy:false, ctx:null, files:[], curve:null };
function mumLoad(){ if(MUMS.busy||typeof MIA_MUMBLE==='undefined'||!A.ctx) return; if(MUMS.ready&&MUMS.ctx===A.ctx) return;
  MUMS.busy=true; MUMS.ctx=A.ctx; const list=MIA_MUMBLE.files; let left=list.length; const out=[];
  for(const f of list){ try{ const bin=atob(f.a.split(',')[1]), u=new Uint8Array(bin.length); for(let i=0;i<bin.length;i++) u[i]=bin.charCodeAt(i);
      A.ctx.decodeAudioData(u.buffer,buf=>{ out.push({n:f.n,m:f.m,g:f.g,p:f.p,buf}); if(--left===0){ MUMS.files=out; MUMS.ready=true; MUMS.busy=false; } },()=>{ if(--left===0){ MUMS.files=out; MUMS.ready=out.length>0; MUMS.busy=false; } });
    }catch(e){ if(--left===0){ MUMS.files=out; MUMS.ready=out.length>0; MUMS.busy=false; } } } }
addEventListener('pointerdown',()=>setTimeout(mumLoad,50)); addEventListener('keydown',()=>setTimeout(mumLoad,50));
function mumCurve(){ if(MUMS.curve) return MUMS.curve; const n=4096,c=new Float32Array(n),k=MUM.knee,cl=MUM.ceiling;
  for(let i=0;i<n;i++){ const x=i/(n-1)*2-1,a=Math.abs(x); c[i]=a<=k?x:Math.sign(x)*(cl-(cl-k)*Math.exp(-(a-k)/(cl-k))); } return MUMS.curve=c; }
function mumFade(n){ const a=new Float32Array(n); for(let i=0;i<n;i++) a[i]=Math.pow(1-i/(n-1),1.5); return a; }
/* pieces for one line: shuffled, not the same phrase twice in a row, 85-125 % of the target length */
function mumAssemble(mood,letters){ const pool=[]; for(const f of MUMS.files) if(f.m===mood) for(const [s,e] of f.p) pool.push({f,s,e,dur:e-s});
  if(!pool.length) return null; const target=Math.max(.8,Math.min(MUM.maxDur,MUM.durBase+letters*MUM.durPerChar)), chosen=[], used=new Set(); let sum=0, last=MV.mumLast||null, guard=0;
  while(sum<.85*target&&guard++<300){ const c=pool.filter(p=>!used.has(p)&&p.f.n!==last&&(!chosen.length||sum+p.dur<=1.25*target)); if(!c.length) break;
    const p=c[(Math.random()*c.length)|0]; used.add(p); last=p.f.n; chosen.push(p); sum+=p.dur; }
  MV.mumLast=last; return chosen.length?chosen:null; }
function mumSpeak(str,opt,letters){ const ctx=A.ctx, mood=MUM.moodMap[miaVoMood(str,opt)]||'calm', pcs=mumAssemble(mood,letters); if(!pcs) return false;
  miaStop(.035);
  const line={g:ctx.createGain(),srcs:[],level:opt.quiet?MUM.quiet:1,state:S,night:!!(S&&S.running),profile:'mumble',mood,filter:null,nodes:[],caption:opt.caption}; line.g.gain.value=line.level;
  line.g.connect(A.voice);   /* the «closed mouth» chain sits on the whole voice bus (miaBus below) */
  const start=Math.max(ctx.currentTime+.025,MV.busy); let t=start;
  for(const p of pcs){ const src=ctx.createBufferSource(), g=ctx.createGain(), dur=p.dur/MUM.rate, fo=Math.min(MUM.fo,dur*.5);
    src.buffer=p.f.buf; src.playbackRate.value=MUM.rate;
    g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(p.f.g,t+.01); g.gain.setValueAtTime(p.f.g,t+dur-fo-.002); g.gain.setValueCurveAtTime(mumFade(32).map(v=>v*p.f.g),t+dur-fo,fo);
    src.connect(g).connect(line.g); src.start(t,p.s); src.stop(t+dur+.02); line.srcs.push(src); src.onended=()=>{ try{ src.disconnect(); g.disconnect(); }catch(e){} };
    if(typeof MOUTH!=='undefined'){ for(let u=t+.03;u<t+dur-.05;u+=.14) MOUTH.segs.push([u,Math.min(u+.09,t+dur)]); if(MOUTH.segs.length>100) MOUTH.segs.splice(0,MOUTH.segs.length-100); MOUTH.last=t; }
    t+=dur+rnd(MUM.gapMin,MUM.gapMax); }
  line.start=start; line.end=t; line.pieces=pcs.length; MV.line=line; return true; }
{ const o=miaSpeak; miaSpeak=function(text,opt){ opt=opt||{};
    if(MIA_VOICE&&A.ctx&&!A.muted&&volOf('voice')>0&&miaBus()&&!miaHasTake(opt.key,miaVoMood(text,opt))){
      mumLoad(); if(MUMS.ready){ const str=String(text||''), letters=(str.match(/[\p{L}\p{N}]/gu)||[]).length; if(letters&&mumSpeak(str,opt,letters)){ MV.req=(MV.req||0)+1; return; } } }
    return o.apply(this,arguments); }; }

/* 26.11 b: the «closed mouth» chain on the WHOLE voice bus - lines, the syllable fallback, «hm / ugu», breathing, gasps -
   so nothing of hers sounds clean next to the filtered lines. The slider comes after the chain (the compressor sees the
   same level whatever the slider). Only her big scream (mia_scream) bypasses it: muffled it loses the scare.
   bus: A.voice (in, 1) → highpass → lowpass ×3 → EQ → compressor → gain → limiter → post → A.voiceVol (0.7×slider) → duck → out */
miaBus=function(){ if(!A.ctx) return null; if(A.voice&&A.voiceVol) return A.voice; const c=A.ctx;
  A.voice=c.createGain(); A.voice.gain.value=1; let tail=A.voice; const add=n=>{ tail.connect(n); tail=n; };
  const hp=c.createBiquadFilter(); hp.type='highpass'; hp.frequency.value=MUM.hp; hp.Q.value=.7; add(hp);
  for(let i=0;i<MUM.stages;i++){ const lp=c.createBiquadFilter(); lp.type='lowpass'; lp.frequency.value=MUM.lp; lp.Q.value=.7; add(lp); }
  const eq=c.createBiquadFilter(); eq.type='peaking'; eq.frequency.value=MUM.eqf; eq.Q.value=1; eq.gain.value=MUM.eqg; add(eq);
  const comp=c.createDynamicsCompressor(); comp.threshold.value=MUM.cth; comp.ratio.value=MUM.cra; comp.attack.value=.001; comp.release.value=.08; add(comp);
  const og=c.createGain(); og.gain.value=MUM.gain; add(og);
  const lim=c.createWaveShaper(); lim.curve=mumCurve(); lim.oversample='4x'; add(lim);
  const pg=c.createGain(); pg.gain.value=MUM.post; add(pg);
  A.voiceVol=c.createGain(); A.voiceVol.gain.value=.7*volOf('voice'); add(A.voiceVol);
  A.voiceDuck=c.createGain(); A.voiceDuck.gain.value=1; add(A.voiceDuck); A.voiceDuck.connect(A.out); return A.voice; };
{ const o=applyVol; applyVol=function(){ o.apply(this,arguments); if(A.ctx&&A.voiceVol){ const t=A.ctx.currentTime; A.voice.gain.cancelScheduledValues(t); A.voice.gain.setValueAtTime(1,t); A.voiceVol.gain.setTargetAtTime(.7*volOf('voice'),t,.03); } }; }

/* her reactions: the author's new takes where there is a match (gasp, yelp, relief sigh); the rest keep the old sounds,
   all through the chain above. The scream goes around the chain. */
const MUMR={ buf:{}, busy:false, ctx:null, map:{v_gasp2:'gasp_01',v_surprise:'gasp_01',v_ai:'yelp_01',m_breathout:'sigh_01'} };
function mumReactLoad(){ if(MUMR.busy||typeof MIA_MUMBLE==='undefined'||!MIA_MUMBLE.react||!A.ctx||MUMR.ctx===A.ctx) return; MUMR.busy=true; MUMR.ctx=A.ctx; MUMR.buf={};
  const L=Object.entries(MIA_MUMBLE.react); let left=L.length;
  for(const [k,r] of L){ try{ const bin=atob(r.a.split(',')[1]), u=new Uint8Array(bin.length); for(let i=0;i<bin.length;i++) u[i]=bin.charCodeAt(i);
      A.ctx.decodeAudioData(u.buffer,b=>{ MUMR.buf[k]={b,g:r.g,s:r.s,e:r.e}; if(--left===0) MUMR.busy=false; },()=>{ if(--left===0) MUMR.busy=false; }); }catch(e){ if(--left===0) MUMR.busy=false; } } }
addEventListener('pointerdown',()=>setTimeout(mumReactLoad,80)); addEventListener('keydown',()=>setTimeout(mumReactLoad,80));
{ const o=miaReaction; miaReaction=function(name,volume,pan,rate){ mumReactLoad();
    if(name==='mia_scream'){   /* around the chain: straight to the slider stage */
      if(!A.ctx||A.muted||volOf('voice')<=0||!miaBus()||!SCR.buf[name]) return 0; const c=A.ctx, src=c.createBufferSource(), g=c.createGain(); src.buffer=SCR.buf[name];
      g.gain.value=(volume==null?1:volume)*(SFX_DATA[name]&&SFX_DATA[name].gain||1)*.9; src.connect(g).connect(A.voiceVol); src.start(c.currentTime+.01); src.onended=()=>{ try{ src.disconnect(); g.disconnect(); }catch(e){} };
      if(MV.line) miaStop(.03); return SCR.buf[name].duration; }
    const R=MUMR.buf[MUMR.map[name]];
    if(R&&A.ctx&&!A.muted&&volOf('voice')>0&&miaBus()){ const c=A.ctx, speaking=MV.line&&c.currentTime<MV.line.end;
      if(MV.reaction&&c.currentTime<MV.reaction.end) return 0; if(speaking) miaStop(.035);
      const src=c.createBufferSource(), g=c.createGain(), dur=R.e-R.s, start=c.currentTime+.015; src.buffer=R.b; g.gain.value=(volume==null?1:volume)*R.g;
      src.connect(g).connect(A.voice); src.start(start,R.s,dur); MV.reaction={source:src,gain:g,end:start+dur,state:S,night:!!(S&&S.running)}; MV.busy=start+dur+.04;
      src.onended=()=>{ try{ src.disconnect(); g.disconnect(); }catch(e){} if(MV.reaction&&MV.reaction.source===src) MV.reaction=null; };
      return dur; }
    return o.apply(this,arguments); }; }
/* her other two sounds that went around the voice bus (miaGasp, the fake-scare laugh) - now hers too */
MIAV.react=/^(m_|mia_scream|mia_laugh)/;   /* 26.11 (author): gasps and breaths (v_*, mia_gasp) play the old recordings straight, without the closed-mouth filter - through it they sounded wrong */ MUMR.map.mia_gasp='gasp_01'; MUMR.map.mia_laugh='laugh_01';
{ const o=miaReaction; miaReaction=function(name){ if(name==='mia_laugh') MUMR.map.mia_laugh=Math.random()<.5?'laugh_01':'laugh_02'; return o.apply(this,arguments); }; }
