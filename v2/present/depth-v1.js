"use strict";
/* THE MODERATOR - «depth v1» (28.11.2026, graphics phase 3: light and depth). Loaded after the v2 modules; switch off with
   DEPTH.on=false (or drop the <script> line in index.html). Visual only - no game rule is touched.
   1. Less haze over the webcam: the CSS scan lines 45% → 22%, the feed a little more contrast and a deeper black.
   2. The lamps glow: around the painted lamp of each zone (door: the cat night-light, window: the moon lamp, closet: the neon
      cat) a warm halo - faint on NORMAL, clearly bigger and brighter on BRIGHT, flickering with the lamp, none when dead.
      It shows the player what «Яркий» does, right on the lamp.
   3. Depth: a soft dark shadow of the chair and Mia on the room behind them (ambient occlusion) - she stops looking pasted on
      the closet. One blurred silhouette made once from the chair and her outline (no pixel reads - works from file://).
   4. The peonies (a DOM picture over the video) hide while the face screamer is on the canvas (they were drawn over it). */
const DEPTH={ on:true, scan:.22, halo:{ STABLE:.12, BOOST:.5, DIM:.05 }, haloR:{ STABLE:1.6, BOOST:3.4, DIM:1 }, shadowA:.55, shadowDX:0, shadowDY:1.2, sh:null, peonyB:1.7 };

/* 1. haze */
/* everything CSS hangs on html.dp-on, which the render wrapper below keeps in step with DEPTH.on (Codex review) */
(function(){ const css=document.createElement('style'); css.textContent=`html.dp-on #stage #feed{filter:contrast(1.16) saturate(1.18) brightness(1.03)}
  html.dp-on #stage #video .scan{opacity:${DEPTH.scan}}
  html.dp-on #video.dp-face #monPeonies{visibility:hidden}
  #stage #video.mon-dark #feed{filter:brightness(.28) saturate(.7)}`;   /* Monday «lights out»: visual-polish's #stage #feed rule used to win over layout.css's dark one */
  document.head.appendChild(css); })();

/* 2. lamp halos - drawn right after the room's own decorative bloom (door-v2 dv2DecorBloom), additive */
if(typeof dv2DecorBloom==='function'){ const o=dv2DecorBloom; dv2DecorBloom=function(c){ o(c); if(!DEPTH.on||!S||DV2.decorOff||DV2.lightSet!=='new') return;
  c.save(); c.globalCompositeOperation='lighter';
  for(const q of DV2.decorNew){ if(q.win) continue; const z=DV2.lampZone[q.n]; if(!z||!S.lamps[z]) continue; const [a0,rk]=depthHalo(z); if(a0<.003) continue;
    const f=S.lamps[z].flick==null?1:S.lamps[z].flick, a=a0*f*(1+.06*Math.sin(S.t*7.3+q.x)), r=q.r*.55*rk;
    const g=c.createRadialGradient(q.x,q.y,0,q.x,q.y,r); g.addColorStop(0,`rgba(${q.c},${a})`); g.addColorStop(.35,`rgba(${q.c},${a*.45})`); g.addColorStop(1,`rgba(${q.c},0)`);
    c.fillStyle=g; c.fillRect(q.x-r,q.y-r,r*2,r*2); }
  c.restore(); }; }

/* 6. (graphics phase 4) the lamp light eases: switching NORMAL ↔ BRIGHT ↔ off used to jump the light pool in one frame
   (radius 68 → 106). The room darkness (door-v2 dv2BuildDark) is rebuilt here with the same rules, but each zone's hole
   radius/strength follows its lamp mode over ~0.2 s. Visual only: the game still reads lampMode() as before; the overheat
   flicker (L.flick) stays instant on top. The halos (2.) follow the same eased level. */
const DEPTH_LAMP={ DEAD:[40,0], DIM:[40,.34], STABLE:[68,.74], BOOST:[106,.98] };
DEPTH.lv={}; DEPTH.lvT=-1;
function depthLampLv(){ if(!S) return;
  if(DEPTH.sRef!==S||!isFinite(DEPTH.lvT)){ DEPTH.sRef=S; DEPTH.lv={}; DEPTH.lvT=-1; }   /* a new night (new S): start from its own lamps, not the last night's (Codex review) */
  if(!isFinite(S.t)) return; const dt=DEPTH.lvT<0?1:Math.max(0,Math.min(.1,S.t-DEPTH.lvT)); DEPTH.lvT=S.t; const k=dt>=1?1:1-Math.exp(-dt*11);
  for(const z of ZONES){ const tg=DEPTH_LAMP[lampMode(z)]||DEPTH_LAMP.DEAD, v=DEPTH.lv[z]||(DEPTH.lv[z]={r:tg[0],a:tg[1]}); v.r+=(tg[0]-v.r)*k; v.a+=(tg[1]-v.a)*k; } }
if(typeof dv2BuildDark==='function'){ const o=dv2BuildDark; dv2BuildDark=function(){ if(!DEPTH.on||!S) return o.apply(this,arguments); depthLampLv();
  const d=dv2D; d.globalCompositeOperation='source-over'; d.clearRect(0,0,W,H); d.fillStyle=`rgba(8,5,10,${DV2.darkA})`; d.fillRect(0,0,W,H);
  d.globalCompositeOperation='destination-out';
  const hole=(x,y,r,a)=>{ const g=d.createRadialGradient(x,y,0,x,y,r); g.addColorStop(0,`rgba(0,0,0,${a})`); g.addColorStop(.55,`rgba(0,0,0,${a*.6})`); g.addColorStop(1,'rgba(0,0,0,0)'); d.fillStyle=g; d.fillRect(x-r,y-r,r*2,r*2); };
  for(const z of ZONES){ const L=S.lamps[z], v=DEPTH.lv[z], P=LIGHT[z]; if(!v||v.a<.004) continue; hole(P.x,P.y,v.r,v.a*(L.flick==null?1:L.flick)); }
  if(S.mia.awayT<=0) hole(MIA.x,182,84,.85); else hole(MIA.x,182,60,.5);
  hole(160,16,170,.14);
  if(!DV2.decorOff) for(const q of dv2Decor()){ if(q.win && S.blinds.closed) continue; const off=DV2.lightSet==='new'?dv2LampOff(DV2.lampZone[q.n]):0; if(off<1) hole(q.x,q.y,q.r,q.a*(1-off)); } }; }
/* the halo strength and size from the eased lamp level (a: .34 DIM, .74 NORMAL, .98 BRIGHT) */
function depthHalo(z){ const v=DEPTH.lv[z]; if(!v) return [0,1]; const a=v.a, H0=DEPTH.halo, R0=DEPTH.haloR;
  const t= a>=.74 ? [(a-.74)/.24,'STABLE','BOOST'] : a>=.34 ? [(a-.34)/.4,'DIM','STABLE'] : [a/.34,null,'DIM'];
  const lerp=(p,q,u)=>p+(q-p)*u, lo=t[1], hi=t[2]; return [ lerp(lo?H0[lo]:0,H0[hi],t[0]), lerp(lo?R0[lo]:R0.DIM,R0[hi],t[0]) ]; }

/* 3. the shadow of the chair + Mia: built once (blurred union of the clean chair and her mask), drawn under her picture */
/* two versions: chair + her (she sits there), chair alone (she is away / the empty chair) */
function depthShadow(withMia){ const k=withMia?'sh':'shC'; if(DEPTH[k]) return DEPTH[k]; if(typeof MV2==='undefined'||!MV2.L||!MV2.L.chair_layer||!MV2.L.body_mask) return null;
  const N=320, pad=24, c=document.createElement('canvas'); c.width=c.height=N+pad*2; const x=c.getContext('2d');
  x.filter='blur(9px)'; x.drawImage(MV2.L.chair_layer,pad,pad,N,N); if(withMia) x.drawImage(MV2.L.body_mask,pad,pad,N,N); x.filter='none';
  x.globalCompositeOperation='source-in'; x.fillStyle='#050208'; x.fillRect(0,0,c.width,c.height);
  const s={ c, pad:pad/N }; if(MV2.Lclean&&MV2.Lclean.chair_layer&&MV2.Lclean.body_mask) DEPTH[k]=s;   /* keep it only once the clean layers are in */
  return s; }
function depthDrawShadow(c){ if(!DEPTH.on||!S||S.v6Outro>0||!c||c.canvas!==feed) return;   /* the feed only (eyes-v1 hands a proxy of ctx to drawRoom) */ if(DEPTH.drawn) return; DEPTH.drawn=true; const s=depthShadow(!(S.mia.awayT>0||S.finaleEmpty));   /* once per frame (drawChair and drawMiaArt may both run) */ if(!s||typeof mv2Rect!=='function') return;
  const [bx,by,bw,bh]=mv2Rect(), p=s.pad*bw; c.save(); c.filter='none'; c.globalAlpha=DEPTH.shadowA;
  c.drawImage(s.c,bx-p+DEPTH.shadowDX,by-p+DEPTH.shadowDY,bw+2*p,bh+2*p); c.restore(); }
{ const o=drawMiaArt; drawMiaArt=function(c){ depthDrawShadow(c); return o.apply(this,arguments); }; }
{ const o=drawChair; drawChair=function(c){ depthDrawShadow(c); return o.apply(this,arguments); }; }

/* 5. (author: «the peonies stand out too much») the peonies were a DOM picture laid OVER the video: no night darkness, no lamp
   light, no noise or scan lines - bright, sharp, pasted on. Now they are drawn into the frame, on the desk, before the
   darkness pass (same place and size as the CSS: left 65%, bottom 2.5%, height 27%), with a contact shadow under the vase.
   The DOM picture stays (the game shows/hides it - monPeonies) but is invisible while depth is on. */
(function(){ const css=document.createElement('style'); css.textContent='html.dp-on #monPeonies{opacity:0}'; document.head.appendChild(css); })();
if(typeof drawDesk==='function'){ const o=drawDesk; drawDesk=function(c){ const r=o.apply(this,arguments); if(!DEPTH.on||!c||c.canvas!==feed) return r;
  const el=document.getElementById('monPeonies'); if(!el||el.hidden||!el.complete||!el.naturalWidth) return r;
  const h=H*.27, w=h*el.naturalWidth/el.naturalHeight, x=W*.65, y=H*(1-.025)-h;
  c.save(); const cx=x+w*.5, cy=y+h-.6; c.translate(cx,cy); c.scale(1,.18); const g=c.createRadialGradient(0,0,0,0,0,w*.32);
  g.addColorStop(0,'rgba(6,3,8,.55)'); g.addColorStop(1,'rgba(6,3,8,0)'); c.fillStyle=g; c.beginPath(); c.arc(0,0,w*.32,0,7); c.fill(); c.restore();
  c.save(); c.filter=`brightness(${DEPTH.peonyB}) saturate(.82)`; c.drawImage(el,x,y,w,h); c.restore(); return r; }; }   /* brighter before the darkness pass: after it they read as a thing on the desk in a dim room, not a sticker and not lost */

/* 4. peonies under the face screamer */
/* 7. (handoff tail) the sound button in the stream header sometimes jumped left of the clock (after a resize / high panic):
   layout.js puts it right after the pause button once; it is kept there every frame (desktop only) */
function depthHeadBtns(){ if(typeof MOBILE!=='undefined'&&MOBILE) return; const mb=document.getElementById('muteBtn'), p2=document.getElementById('pauseBtn2');
  if(mb&&p2&&p2.parentElement===mb.parentElement&&p2.nextElementSibling!==mb) p2.after(mb); }
{ const o=render; render=function(){ DEPTH.drawn=false; depthHeadBtns(); const h=document.documentElement; if(h.classList.contains('dp-on')!==DEPTH.on) h.classList.toggle('dp-on',DEPTH.on); const r=o.apply(this,arguments); try{ const v=document.getElementById('video'), on=!!(S&&S.fxFace>0);
    if(v&&v.classList.contains('dp-face')!==on) v.classList.toggle('dp-face',on); }catch(e){} return r; }; }
