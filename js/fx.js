"use strict";
/* THE MODERATOR — interface juice (26.11, blocks 3 and 4 of the jam backlog). Loaded last; styles in css/fx.css.
   Principle: the juice lives in the interface; the room on camera stays quiet - only the stalker's arrival and her panic
   touch the picture. Everything here only adds classes / short-lived elements; game rules are untouched. */

const UFX={ lamp:{}, trust:-1, vw:null, vwT:0, panicBeat:0, stage:'hidden', glim:false };
function fxEl(tag,cls,parent){ const e=document.createElement(tag); if(cls) e.className=cls; if(parent) parent.appendChild(e); return e; }
function fxRestart(el,cls,ms){ if(!el) return; el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); if(ms) setTimeout(()=>el.classList.remove(cls),ms); }

/* ---------- 12. snapshot: white flash over the camera, a little polaroid of the frame flies into the evidence folder,
   the folder hops and its badge clicks */
function fxSnapshot(img){ const v=$('video'); if(!v) return;
  const fl=fxEl('div','fx-flash',v); setTimeout(()=>fl.remove(),520);
  const cl=$('lcClips'); if(!cl) return;
  const p=fxEl('div','fx-pol',v); if(img) fxEl('img','',p).src=img; else if(typeof V6!=='undefined'&&V6.lastCv&&typeof v6CvCopy==='function') p.appendChild(v6CvCopy(V6.lastCv)); else fxEl('i','',p);   /* no picture (tainted canvas) - an empty dark frame still flies */
  const w=v.offsetWidth, h=v.offsetHeight, pw=200, ph=118;
  const x0=w/2-pw/2, y0=h/2-ph/2-10, x1=cl.offsetLeft+cl.offsetWidth/2-pw/2, y1=cl.offsetTop+cl.offsetHeight/2-ph/2;
  p.style.left=x0+'px'; p.style.top=y0+'px';
  const a=p.animate([{transform:'translate(0,0) scale(.6) rotate(0deg)',opacity:0},{transform:'translate(0,0) scale(1) rotate(-4deg)',opacity:1,offset:.22},
    {transform:'translate(0,0) scale(1) rotate(-4deg)',opacity:1,offset:.5},{transform:`translate(${x1-x0}px,${y1-y0}px) scale(.16) rotate(8deg)`,opacity:.9}],
    {duration:1150,easing:'cubic-bezier(.5,0,.6,1)'});
  a.onfinish=()=>{ p.remove(); fxRestart(cl,'fx-hop',600); fxRestart(cl.querySelector('b'),'fx-tick',450); };
}
addEventListener('load',()=>{ if(typeof rec!=='function') return; const o=rec; rec=function(){ const n=S&&S.clips?S.clips.length:0; const r=o.apply(this,arguments);
  try{ if(S&&S.clips&&S.clips.length>n) fxSnapshot(S.clips[S.clips.length-1].img); }catch(e){} return r; }; });

/* ---------- 13. ban: a red BAN stamp on the line, then «deleted» glows (~1 s), then the line folds up and slides away;
   the toxicity number drops visibly */
banAnim=function(m){ const el=list.querySelector(`[data-id="${m.id}"]`); if(!el) return;
  el.classList.remove('sel'); el.classList.add('fx-banning'); fxEl('span','fx-stamp',el).textContent=LANG==='ru'?'БАН':'BAN';
  setTimeout(()=>{ el.classList.remove('fx-banning'); el.classList.add('deleted','cl-gone'); el.innerHTML=`<span class="t">${esc(T('deleted'))} · ${esc(m.user)}</span>`;
    setTimeout(()=>{ el.classList.remove('cl-gone'); el.style.maxHeight=el.offsetHeight+'px'; void el.offsetWidth; el.classList.add('fx-out');
      setTimeout(()=>{ el.classList.add('fx-gone'); },420); },1100); },480); };
addEventListener('load',()=>{ const o=ban; ban=function(id){ const t0=S?S.tox||0:0; const r=o.apply(this,arguments);
  try{ const d=t0-(S.tox||0); if(d>=1){ const tx=$('lcTox'); if(tx){ fxRestart(tx,'fx-drop',900); const f=fxEl('i','fx-minus',tx); f.textContent='−'+Math.round(d)+'%'; setTimeout(()=>f.remove(),1000); } } }catch(e){}
  return r; }; });

/* ---------- 14. lamp: BRIGHT - the filament flickers and the card warms up; overheat - crackle, flicker, sparks, a pop,
   then the card cools down (blue) until the lamp is back. 15/11. motion: the lamp's card gets a breathing red edge,
   but only when he is really close (the status dot alone says «there is movement» from afar). */
function fxSparks(card){ const r=fxEl('div','fx-sparks',card); for(let i=0;i<12;i++){ const s=fxEl('i','',r); const a=Math.random()*Math.PI*2, d=30+Math.random()*60;
    s.style.setProperty('--dx',Math.cos(a)*d+'px'); s.style.setProperty('--dy',Math.sin(a)*d-20+'px'); s.style.animationDelay=(Math.random()*.12)+'s'; } setTimeout(()=>r.remove(),900); }
function fxLampTick(){ if(!S||!S.lamps) return; const st=S.st;
  for(const z of ['window','closet','door']){ const c=$('lamp-'+z), L=S.lamps[z]; if(!c||!L) continue; const F=UFX.lamp[z]||(UFX.lamp[z]={mode:L.mode,out:false});
    const out=!!(L.burned||L.outT>0);
    if(L.mode==='BOOST'&&F.mode!=='BOOST'&&!out&&S.running) fxRestart(c,'fx-on',900);
    if(out&&!F.out&&S.running){ fxRestart(c,'fx-pop',700); fxSparks(c); if(typeof SFX!=='undefined'&&SFX.pop) SFX.pop(); }
    c.classList.toggle('fx-cool',out);
    const here=S.running&&typeof STAGE_LAMP!=='undefined'&&STAGE_LAMP[st.stage]===z;
    c.classList.toggle('fx-near',here&&st.stage!=='behind'&&st.p>=.55);
    c.classList.toggle('fx-warm',L.mode==='BOOST'&&!out);
    F.mode=L.mode; F.out=out; } }

/* ---------- 16. counters: viewers roll to the new number; a lost trust segment cracks and falls */
function fxViewers(){ if(!S) return 0; const tgt=S.privOnly?0:S.viewers|0, now=performance.now(), dt=Math.min(.25,(now-(UFX.vwT||now))/1000); UFX.vwT=now;
  if(UFX.vw==null||Math.abs(tgt-UFX.vw)>5000) UFX.vw=tgt; const d=tgt-UFX.vw; UFX.vw+=Math.abs(d)<1?d:d*Math.min(1,dt*3.5)+(d>0?.6:-.6);
  if((d>0&&UFX.vw>tgt)||(d<0&&UFX.vw<tgt)) UFX.vw=tgt;
  const b=document.querySelector('#lcViewers'); if(b){ b.classList.toggle('fx-up',d>3); b.classList.toggle('fx-down',d<-3); }
  return Math.round(UFX.vw); }
function fxTrustTick(){ const sg=document.querySelector('#lcTrust .segs'); if(!S||!sg) return; const n=sg.querySelectorAll('i.on').length;
  if(UFX.trust>=0&&n<UFX.trust&&S.running){ const lost=sg.children[n]; if(lost){ fxRestart(lost,'fx-crack',900); const sh=fxEl('i','fx-shard',lost); setTimeout(()=>sh.remove(),900); } }
  UFX.trust=n; }

/* ---------- 17. camera: a chromatic split + a small push-in for half a second when he shows up; a vignette and a
   heartbeat when her panic is high */
function fxCamTick(){ if(!S) return; const v=$('video'); if(!v) return; const st=S.st, g=!!(S.v6G&&S.v6G.vis);
  const came=S.running&&((st.stage!=='hidden'&&UFX.stage==='hidden')||(g&&!UFX.glim));
  if(came) fxRestart(v,'fx-chroma',520);
  UFX.stage=st.stage; UFX.glim=g;
  let vg=$('fxVig'); if(!vg){ vg=fxEl('div','',v); vg.id='fxVig'; }
  const p=S.running?Math.max(0,Math.min(1,((S.panic||0)-60)/35)):0; vg.style.opacity=p.toFixed(2);
  if(S.running&&!paused&&S.panic>=75){ const now=performance.now(), gap=S.panic>=90?720:1000; if(now-UFX.panicBeat>gap){ UFX.panicBeat=now; try{ A.ctx&&SFX.heartbeat(); }catch(e){} } } }

/* ---------- 18. the end of a night: the picture goes off like an old TV (white line, then a dot) */
function fxTvOff(){ const scr=$('screen'); if(!scr) return; const t=fxEl('div','fx-tv',$('stage')); fxEl('i','',t); setTimeout(()=>t.remove(),1100); }
addEventListener('load',()=>{ if(typeof showEnd!=='function') return; const o=showEnd; showEnd=function(){ try{ fxTvOff(); }catch(e){} return o.apply(this,arguments); }; });

setInterval(()=>{ try{ fxLampTick(); fxTrustTick(); fxCamTick(); }catch(e){} },80);
