"use strict";
/* THE MODERATOR — review «desk v1: the lower part of the frame» (21.11.2026). Loaded by review/window_v2 and review/closet_v1
   (before mug-v1.js). The game and mia-v2.js are untouched; this only wraps them.
   What was there (and why the keyboard was cut and the desk did not read):
     - the new Mia picture (mia_v2_<face>.png, 1254²) has her body, hands AND the keyboard painted in; its bottom is at y 173.6,
       the camera ends at y 172 → the front of the keyboard was cut;
     - mia_v2_chair_layer.png (the chair) also carries a thin keyboard bar and two scraps of «desk edge» at its bottom corners;
     - the game's drawDesk paints its own brown desk band from y 164 and then repaints the lower slice of Mia's whole composite
       (chair included) over it - so the chair sides stood in front of the desk, and the desk was a thin strip.
   Now:
     1. Mia (picture + layers + the empty chair) is lifted by DSK1.miaDY (−2.2): the whole keyboard is inside the camera.
     2. drawDesk: after the game's band, a desk plane from DSK1.back (y 161) to the bottom of the frame, a lit far edge;
        everything of the picture below that line is under the desk (the chair, the scraps of the painted desk edge).
     3. On the desk again: the keyboard from the clean chair frame, then Mia's hands through the foreground mask.
        The sticky note is redrawn on the plane (the game paints it under).
     4. mug-v1.js stands the mug on the same plane (its bottom on the desk, with its shadow). */
/* MTONE (21.11): Mia is a bright painted sprite in a dark room - a little darker and less saturated, so she sits in it.
   Applied to her whole picture (chair, body, keyboard), the empty chair, and the keyboard/hands redrawn on the desk. */
const MTONE={ on:true, b:.84, s:.82, c:.96 };
function mtoneF(){ return MTONE.on ? `brightness(${MTONE.b}) saturate(${MTONE.s}) contrast(${MTONE.c})` : 'none'; }
function mtoneWrap(fn){ return function(c){ const f0=c.filter; c.filter=mtoneF(); try{ return fn.apply(this,arguments); } finally{ c.filter=f0; } }; }
{ const a0=drawMiaArt; drawMiaArt=mtoneWrap(a0); const c0=drawChair; drawChair=mtoneWrap(c0); }
const DSK1={ on:true, miaDY:-2.2, back:161, last:null };
const DESK_FRONT={ top:1080, height:174, rows:{turn1:1, turn2:2, turn3:3, turnd1:4, turnd2:5}, mask:new Image(),
  keyboard:new Path2D('M 183 1182 L 1032 1182 L 1117 1243 L 1117 1253 L 135 1253 L 135 1243 Z') };
DESK_FRONT.mask.src=(window.MUG_BASE||'')+'hands_mask.png';
/* The same registered lower pose is used for every seated expression. */
const DESK_POSE_A={ body:new Image(), front:new Image(), swap:new Image(), bodyTop:970, frontTop:1070 };
for(const key of ['body','front']) DESK_POSE_A[key].src=(window.MUG_BASE||'')+'mia-pose-a-'+key+'.png';
DESK_POSE_A.swap.src=(window.MUG_BASE||'')+'mia-pose-a-swap-mask.png';
function deskPoseAReady(){
  return DSK1.on && MV2.on && mv2LayersReady() &&
    DESK_POSE_A.body.naturalWidth && DESK_POSE_A.front.naturalWidth && DESK_POSE_A.swap.naturalWidth;
}
function deskPoseABody(c,x,y,w,h){
  if(!deskPoseAReady()) return;
  const top=y+DESK_POSE_A.bodyTop/1254*h;
  c.globalCompositeOperation='destination-out';
  c.drawImage(DESK_POSE_A.swap,x,top,w,y+h-top);
  c.globalCompositeOperation='lighter';
  c.drawImage(DESK_POSE_A.body,x,top,w,y+h-top);
  c.globalCompositeOperation='source-over';
  if(typeof typPoseA==='function') typPoseA(c,[x,y,w,h]);
}
{ const r0=mv2Rect; mv2Rect=function(){ const r=r0.apply(this,arguments); if(DSK1.on) r[1]+=DSK1.miaDY; return r; }; }
{ const m0=miaMoRect; miaMoRect=function(r){ const o=m0.apply(this,arguments); DSK1.last=o; return o; }; }

function deskHands(c,img,r,row,poses=[],light=false){
  const {top,height,mask}=DESK_FRONT;
  if(!img||!mask.naturalWidth) return;
  const width=img.naturalWidth, [x,y,w,h]=r;
  const t=DSK1.t||(DSK1.t=document.createElement('canvas'));
  if(t.width!==width||t.height!==height){ t.width=width; t.height=height; }
  const q=t.getContext('2d');
  q.clearRect(0,0,width,height);
  q.drawImage(img,0,-top);
  const left=poses[0], right=poses[1];
  for(const pose of [left,right]){
    if(!pose) continue;
    q.clearRect(pose.side*627,0,627,height);
    q.drawImage(pose.image,pose.x,pose.y-top);
  }
  q.globalCompositeOperation='destination-in';
  if(left||right){
    for(const [side,pose] of [left,right].entries()){
      const sx=side*627;
      q.save(); q.beginPath(); q.rect(sx,0,627,height); q.clip();
      q.drawImage(mask,sx,(pose?10+side:row)*height,627,height,sx,0,627,height);
      q.restore();
    }
  } else q.drawImage(mask,0,row*height,width,height,0,0,width,height);
  q.globalCompositeOperation='source-over';
  if(light&&typeof v6MiaLight==='function'){
    q.save(); q.setTransform(width/w,0,0,1254/h,-x*width/w,-y*1254/h-top);
    v6MiaLight(q,x,y,w,h); q.restore();
  }
  c.drawImage(t,x,y+top*h/1254,w,height*h/1254);
}
function deskPoseAFront(c,[x,y,w,h]){
  const {front,frontTop}=DESK_POSE_A, t=DSK1.poseCanvas||(DSK1.poseCanvas=document.createElement('canvas'));
  if(t.width!==front.naturalWidth||t.height!==front.naturalHeight){
    t.width=front.naturalWidth; t.height=front.naturalHeight;
  }
  const q=t.getContext('2d');
  q.clearRect(0,0,t.width,t.height);
  q.drawImage(front,0,0);
  if(typeof typPoseA==='function') typPoseA(q);
  if(typeof v6MiaLight==='function'){
    q.save(); q.setTransform(1254/w,0,0,1254/h,-x*1254/w,-y*1254/h-frontTop);
    v6MiaLight(q,x,y,w,h); q.restore();
  }
  c.drawImage(t,x,y+frontTop*h/1254,w,t.height*h/1254);
}
function deskPlane(c){ const y0=DSK1.back, y1=CAM_Y+CAM_H+1;
  const g=c.createLinearGradient(0,y0,0,y1); g.addColorStop(0,'#4a3329'); g.addColorStop(.35,'#3b2820'); g.addColorStop(1,'#271a14');
  c.fillStyle=g; c.fillRect(0,y0,W,y1-y0);
  const m=c.createRadialGradient(MIA.x,y0+2,0,MIA.x,y0+2,70); m.addColorStop(0,'rgba(190,150,230,.14)'); m.addColorStop(1,'rgba(190,150,230,0)');   /* monitor light on the desk near her */
  c.fillStyle=m; c.fillRect(0,y0,W,y1-y0);
  c.fillStyle='rgba(0,0,0,.35)'; c.fillRect(0,y0,W,.9);                       /* the gap behind the far edge */
  c.fillStyle='rgba(255,205,190,.20)'; c.fillRect(0,y0+.9,W,.45);             /* the far edge catches the light */
  c.fillStyle='rgba(255,220,200,.04)'; for(let i=0;i<4;i++) c.fillRect(0,y0+3+i*2.6,W,.3);   /* a faint sheen of the laminate */
}
function deskFront(c){
  if(S.finaleEmpty || S.pullK!=null) return;
  const r=mv2Rect(), [x,y,w,h]=r, k=w/1254, keyboard=MV2.L.chair_empty;
  /* contact shadow under the keyboard's front edge */
  { const cx=x+w/2, cy=y+h-.4, rx=510*k, ry=1.3; c.save(); c.translate(cx,cy); c.scale(1,ry/rx); const g=c.createRadialGradient(0,0,0,0,0,rx);
    g.addColorStop(0,'rgba(6,3,8,.55)'); g.addColorStop(.7,'rgba(6,3,8,.3)'); g.addColorStop(1,'rgba(6,3,8,0)'); c.fillStyle=g; c.beginPath(); c.arc(0,0,rx,0,7); c.fill(); c.restore(); }
  c.save(); c.beginPath(); c.rect(0,DSK1.back,W,30); c.clip(); c.filter=mtoneF();
  if(keyboard){
    c.save(); c.translate(x,y); c.scale(k,h/1254); c.clip(DESK_FRONT.keyboard);
    c.drawImage(keyboard,0,0); c.restore();
  }
  if(S.mia.awayT<=0 && S.artRect){
    const sip=typeof DRK!=='undefined' && DRK.active && DRK.shown;
    if(sip) deskHands(c,DRK.img[sip],drkRect(),6+sip);
    else {
      const key=MV2.curKey||'calm', full=/^(turn|phone)/.test(key);
      if(!full&&deskPoseAReady()) deskPoseAFront(c,DSK1.last||r);
      else {
        const row=key.startsWith('phone')?6:(DESK_FRONT.rows[key]||0);
        const poses=typeof typDeskPoses==='function'?typDeskPoses():[];
        deskHands(c,MV2.curImg||MV2.img,full?r:(DSK1.last||r),row,poses,!full);
      }
    }
  }
  c.restore();
}
function deskNote(c){ c.fillStyle='#e9d27a'; c.save(); c.translate(236,170); c.rotate(.12); c.fillRect(-7,-6,14,12); c.restore(); }   /* the game's sticky note, back on top of the desk */
{ const dk=drawDesk; drawDesk=function(c){ const r=dk.apply(this,arguments); if(!DSK1.on||!S) return r;
    try{ deskPlane(c); deskFront(c); deskNote(c); }catch(e){ console.warn(e); } return r; }; }
