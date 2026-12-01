"use strict";
/* ======================= PLAY STATS (01.12.2026, jam build: Chapter 1, three nights) =======================
   Anonymous events through GoatCounter (site themoderator-game). No cookies, no ids: one request per event.
   Sends only from itch (*.itch.zone / *.itch.io). file://, localhost and the Steam project send nothing.
   Every path gets the prefix «jam/» so the three-night data does not mix with the old eight-night campaign.
   Funnel: jam/open → jam/night/mon/start/normal → jam/night/mon/win (or lose/<reason>) → tue → wed → jam/ch1/final/...
   Also: jam/mon/shots/N, jam/ch1/q1|q2/<answer>, jam/ch1/outro, jam/quit/<night>/<how>, jam/time/<N>m, jam/lang/<ru|en>.
   Off for one browser: 5 quick clicks on the red dot of the menu logo (localStorage mod_nostats; the dot turns grey).
   Test without sending: localStorage.mod_statsDebug='1' → events go to STATS.log and the console only.
   Old 8-night version: lost; the Steam stub is in archives/stats_before_goat_2026-12-01/js/stats.js */
const STATS={on:false,debug:false,sent:{},t0:0,min:0,played:0,quitSent:true,log:[],   /* quitSent: true until a night begins (game.js begin() resets it) */
  site:'https://themoderator-game.goatcounter.com/count',prefix:'jam/',marks:[2,5,10,20]};
function statsOff(){ try{ return localStorage.mod_nostats==='1'; }catch(e){ return false; } }
function statsInit(){ STATS.t0=Date.now();
  try{ STATS.debug=localStorage.mod_statsDebug==='1'; }catch(e){}
  STATS.on=STATS.debug||/(^|\.)itch\.(zone|io)$/.test(location.hostname);
  stat('open'); stat('lang/'+(typeof LANG!=='undefined'?LANG:'?'));
  /* play time: counts only while a night is running and not paused */
  setInterval(()=>{ if(typeof S!=='undefined'&&S&&S.running&&!(typeof paused!=='undefined'&&paused)&&!document.hidden) STATS.played+=10;
    const m=STATS.played/60; for(const k of STATS.marks) if(m>=k) stat('time/'+k+'m'); },10000);
  addEventListener('pagehide',e=>{ if(!e.persisted) statQuit('close'); });   /* persisted = kept in the back/forward cache, may come back */
  statsPaint();
}
function statSend(path){
  if(STATS.debug){ STATS.log.push(path); try{ console.log('[stat]',path); }catch(e){} return; }
  const u=STATS.site+'?p='+encodeURIComponent(path)+'&t='+encodeURIComponent(path)+'&e=true'+
    '&s='+encodeURIComponent((screen.width||0)+','+(screen.height||0)+','+(devicePixelRatio||1))+
    '&r='+encodeURIComponent(document.referrer||'')+'&rnd='+Math.random().toString(36).slice(2);
  try{ if(navigator.sendBeacon&&navigator.sendBeacon(u)) return; }catch(e){}
  try{ const i=new Image(); i.src=u; }catch(e){}
}
/* once: send at most once per browser (otherwise once per page load) */
function stat(path,once){
  try{ if(!STATS.on||statsOff()||!path) return; path=STATS.prefix+path;
    if(STATS.sent[path]) return; STATS.sent[path]=1;
    if(once){ const k='mod_statOnce_'+path; if(localStorage[k]) return; localStorage[k]='1'; }
    statSend(path); }catch(e){}
}
/* left in the middle of a night: which night, how (menu / close). Paused counts too (pause sets S.running=false). */
function statQuit(how){
  try{ if(STATS.quitSent||typeof S==='undefined'||!S||S.over||!S.night||(S.tut&&S.tut.active)) return; STATS.quitSent=true;
    stat('quit/'+S.night.key+'/'+how); }catch(e){}
}
/* Chapter 1 hooks: ch1v6.js loads after this file → wrap on load */
addEventListener('load',()=>{
  if(typeof endGame==='function'){ const o=endGame; endGame=function(reason){
    try{ if(S&&S.running&&S.night&&S.night.key==='mon'&&reason==='win'){ const ev=(PROG.ch1&&PROG.ch1.ev)||0; stat('mon/shots/'+Math.min(ev,10)); } }catch(e){}
    return o.apply(this,arguments); }; }
  if(typeof wedPrivSafe==='function'){ const o=wedPrivSafe; wedPrivSafe=function(P){
    try{ if(P&&P.phase!=='done'){ const c=PROG.ch1||{}, ev=c.ev||0, nt=!!c.note, strong=(typeof V6_STRONG!=='undefined'?V6_STRONG:8);
      stat('night/wed/win'); stat('ch1/final/'+(ev>=strong&&nt?'strong':ev>=1?'mid':'weak')); stat('ch1/final',true); } }catch(e){}
    return o.apply(this,arguments); }; }
  if(typeof v6Outro==='function'){ const o=v6Outro; v6Outro=function(){
    try{ const c=PROG.ch1||{}; if(c.endQ1) stat('ch1/q1/'+c.endQ1); if(c.endQ2) stat('ch1/q2/'+c.endQ2); stat('ch1/outro'); }catch(e){}
    return o.apply(this,arguments); }; }
});
/* 5 quick clicks on the logo's red dot: stats off/on for this browser */
/* the grey dot is CSS: body.nostat .logoO (css/styles.css) */
function statsPaint(){ try{ document.body.classList.toggle('nostat',statsOff()); }catch(e){} }
(()=>{ let n=0,t=0;
  document.addEventListener('click',e=>{ if(!e.target.closest||!e.target.closest('.logoO')) return;
    const now=Date.now(); n=now-t<600?n+1:1; t=now;
    if(n>=5){ n=0; try{ if(statsOff()) delete localStorage.mod_nostats; else localStorage.mod_nostats='1'; }catch(err){} statsPaint(); } },true);
})();
