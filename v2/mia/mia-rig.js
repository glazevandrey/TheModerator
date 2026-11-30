"use strict";
/* THE MODERATOR - «живая Мия» (28.11.2026, graphics phase 1). Loaded after mia-v2.js and rig/mrig-meta.js.
   Two small rigs on top of the existing frames, both built from AI edits of mia_v2_calm.png by tools/mia-rig-build.cjs:
   1. the front strands over her shoulders sway: their roots stay, the tips lag behind every move of her body
      (a damped spring - when she flinches or leans, the hair catches up a moment later) plus a slow idle drift;
      the layer «under» (the hoodie without the strands) covers their rest place, so nothing is doubled.
   2. her irises look around in calm/talk faces: short quick saccades between rests of 1-3 s, clipped to the eye whites.
   At rest both layers give back the original picture. Missing files → nothing changes (the plain frame is drawn).
   Called from mia-v2.js body() per figure image; physics once per game frame. */
const MRIG={ on:true, img:{}, hx:0, hv:0, hy:0, hvy:0, px:null, py:null, pvx:0, pvy:0, lt:-1,
  eye:{ x:0, y:0, tx:0, ty:0, next:0 }, k:48, c:5.5, max:1.3 };
/* faces that share calm's hair (only the face differs) - checked against calm in the 1254² frames */
MRIG.hairFaces=new Set(['calm','talk','talk_half','blink','scared','worried','surprised','panic','scared_blink','worried_blink']);
/* faces with calm's open eyes */
MRIG.eyeFaces=new Set(['calm','talk','talk_half']);
for(const n of ['strands','under','iris','eyes','eyeclip']){ const i=new Image(); i.onload=()=>MRIG.img[n]=i; i.src=MV2_BASE+'rig/mrig_'+n+'.png'; }
function mrigReady(part){ const I=MRIG.img; return MRIG.on && typeof MRIG_META!=='undefined' && (part==='hair' ? I.strands&&I.under : I.iris&&I.eyes&&I.eyeclip); }
const mrigFaceOf=im=>{ for(const k in MV2.set) if(MV2.set[k]===im) return k; return im===MV2.img?'calm':''; };

/* physics: x, y = where her figure is drawn this frame (logical feed px) */
function mrigTick(x,y){ if(!S||S.t===MRIG.lt) return; const dt=Math.max(.001,Math.min(.05,MRIG.lt<0?.016:S.t-MRIG.lt)); MRIG.lt=S.t;
  if(MRIG.px==null){ MRIG.px=x; MRIG.py=y; }
  const vx=(x-MRIG.px)/dt, vy=(y-MRIG.py)/dt; MRIG.px=x; MRIG.py=y;
  /* inertia: a change of the body's speed pushes the tips the other way, a spring brings them back */
  MRIG.hv-=Math.max(-40,Math.min(40,vx-MRIG.pvx))*.55; MRIG.hvy-=Math.max(-40,Math.min(40,vy-MRIG.pvy))*.35; MRIG.pvx=vx; MRIG.pvy=vy;
  const {k,c}=MRIG; MRIG.hv+=(-k*MRIG.hx-c*MRIG.hv)*dt; MRIG.hx+=MRIG.hv*dt; MRIG.hvy+=(-k*MRIG.hy-c*MRIG.hvy)*dt; MRIG.hy+=MRIG.hvy*dt;
  MRIG.hx=Math.max(-MRIG.max,Math.min(MRIG.max,MRIG.hx)); MRIG.hy=Math.max(-MRIG.max,Math.min(MRIG.max,MRIG.hy));
  /* the eyes: rest, then a quick move to a new point (mostly the camera, sometimes aside or down to the chat) */
  const E=MRIG.eye; if(S.t>=E.next){ const r=Math.random();
    if(r<.42){ E.tx=0; E.ty=0; } else if(r<.62){ E.tx=5.5; E.ty=3; } else if(r<.8){ E.tx=-4.5; E.ty=.5; } else { E.tx=(Math.random()-.5)*7; E.ty=(Math.random()-.3)*3; }
    E.next=S.t+(E.tx===0&&E.ty===0 ? 1.4+Math.random()*2.2 : .7+Math.random()*1.6); }
  const ke=1-Math.exp(-dt*32); E.x+=(E.tx-E.x)*ke; E.y+=(E.ty-E.y)*ke; }

/* 28.11 (graphics B): the head. No extra art - the figure above the shoulders is bent: every device row is shifted by an
   amount that grows from 0 at the shoulders to the full offset at the chin and above (the hair over the shoulders bends with
   it, nothing behind her is uncovered). Drivers, each through a spring so the head lags the body:
   looks toward the window / door when she watches him there, a jerk up when she flinches, small nods while she talks,
   a slow idle drift. Offsets in logical feed px. */
MRIG.head={ x:0, y:0, vx:0, vy:0, k:30, c:9, neck:760, chin:600, lt:-1, fl:0 };
function mrigHeadTick(){ const H=MRIG.head; if(!S||S.t===H.lt) return; const dt=Math.max(.001,Math.min(.05,H.lt<0?.016:S.t-H.lt)); H.lt=S.t;
  const mo=S.mia&&S.mia.mo, g=(S.mia&&S.mia.gaze&&S.t<(S.mia.gazeUntil||0)) ? S.mia.gaze : (typeof miaAutoGaze==='function'?miaAutoGaze():null);
  let tx=0, ty=0;   /* 28.11 (author): no sideways head motion (no lean toward him, no drift) - only up/down */
  if(mo&&mo.fl>0) ty-=1.1*Math.min(1,mo.fl/.4)*(mo.flP||1);   /* the start: the head goes up first */
  const talking=typeof MV!=='undefined'&&MV.line&&typeof A!=='undefined'&&A.ctx&&A.ctx.currentTime<MV.line.end;
  if(talking) ty+=(Math.sin(S.t*6.3)*.5+.5)*.32;
  H.vx+=(H.k*(tx-H.x)-H.c*H.vx)*dt; H.x+=H.vx*dt; H.vy+=(H.k*1.6*(ty-H.y)-H.c*H.vy)*dt; H.y+=H.vy*dt; }
function mrigHead(tq,x,y,w,h){ const H=MRIG.head; if(!MRIG.on||(Math.abs(H.x)<.02&&Math.abs(H.y)<.02)) return;
  const t=tq.canvas, m=tq.getTransform(), R=m.a, oy=m.f, ox=m.e, sv=h/1254;
  const rTop=Math.max(0,Math.floor((y)*R+oy)), rBot=Math.min(t.height,Math.ceil((y+H.neck*sv)*R+oy)); if(rBot<=rTop) return;
  const c=MRIG.hc||(MRIG.hc=document.createElement('canvas')); if(c.width!==t.width||c.height!==rBot-rTop){ c.width=t.width; c.height=rBot-rTop; }
  const q=c.getContext('2d'); q.setTransform(1,0,0,1,0,0); q.clearRect(0,0,c.width,c.height); q.drawImage(t,0,rTop,t.width,rBot-rTop,0,0,t.width,rBot-rTop);
  tq.save(); tq.setTransform(1,0,0,1,0,0); tq.clearRect(0,rTop,t.width,rBot-rTop);
  const wt=sy=>{ const u=Math.max(0,Math.min(1,(H.neck-sy)/(H.neck-H.chin))); return u*u*(3-2*u); };   /* smooth 0 at the shoulders → 1 at the chin */
  for(let d=rTop; d<rBot; d++){ const sy=((d-oy)/R-y)/sv, k=wt(sy), dy=H.y*k*R, src=Math.round(d-dy)-rTop; if(src<0||src>=c.height) continue;
    tq.drawImage(c,0,src,c.width,1,H.x*k*R,d,c.width,1); }
  tq.restore(); }

/* draws over the figure already in tq (transform: logical px → device px, scale R). x,y,w,h = the 1254² frame rect. */
function mrigBody(tq,im,x,y,w,h){ if(!MRIG.on||typeof MRIG_META==='undefined') return; const face=mrigFaceOf(im); if(!face) return;
  mrigTick(x,y); const s=w/MRIG_META.src, sv=h/MRIG_META.src, R=tq.getTransform().a, M=MRIG_META, I=MRIG.img;   /* breathing stretches her height only: x scale s, y scale sv */
  tq.save(); tq.globalCompositeOperation='source-atop';   /* never paint outside her figure */
  if(mrigReady('hair') && MRIG.hairFaces.has(face)){ const [bx,by,bw,bh]=M.strands.box, sway=Math.sin(S.t*.83)*.1+Math.sin(S.t*.37+2)*.06;
    tq.drawImage(I.under,x+bx*s,y+by*sv,bw*s,bh*sv);
    /* the strands, one device row at a time (rows on whole device pixels: no seams), shifted more toward the tips */
    const m=tq.getTransform(), oy=m.f, top=M.strands.top, tip=M.strands.tip, d0=Math.floor((y+by*sv)*R+oy), d1=Math.ceil((y+(by+bh)*sv)*R+oy);
    for(let d=d0; d<d1; d++){ const ly=(d-oy)/R, sy=(ly-y)/sv, row=sy-by; if(row<0||row>=bh) continue;
      const t=Math.max(0,Math.min(1,(sy-top)/Math.max(1,tip-top))), f=Math.pow(t,1.6), dx=(MRIG.hx+sway)*f, dy=MRIG.hy*f*.5;
      tq.drawImage(I.strands,0,row,bw,Math.min(1/(sv*R),bh-row),x+bx*s+dx,ly+dy,bw*s,1/R); } }
  if(mrigReady('eyes') && MRIG.eyeFaces.has(face) && (Math.abs(MRIG.eye.x)>.05||Math.abs(MRIG.eye.y)>.05)){ const [ex,ey,ew,eh]=M.eyes.box, pw=Math.ceil(ew*s*R)+2, ph=Math.ceil(eh*sv*R)+2;
    const c=MRIG.ec||(MRIG.ec=document.createElement('canvas')); if(c.width!==pw||c.height!==ph){ c.width=pw; c.height=ph; } const q=c.getContext('2d'), k=s*R, kv=sv*R;
    q.setTransform(1,0,0,1,0,0); q.globalCompositeOperation='source-over'; q.clearRect(0,0,pw,ph);
    q.drawImage(I.iris,MRIG.eye.x*k,MRIG.eye.y*kv,ew*k,eh*kv); q.globalCompositeOperation='destination-in'; q.drawImage(I.eyeclip,0,0,ew*k,eh*kv); q.globalCompositeOperation='source-over';
    tq.drawImage(I.eyes,x+ex*s,y+ey*sv,ew*s,eh*sv); tq.drawImage(c,0,0,pw,ph,x+ex*s,y+ey*sv,pw/R,ph/R); }
  tq.restore(); }
