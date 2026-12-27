export const OPENING = `(function(){
var root=document.documentElement,nav=performance.getEntriesByType('navigation')[0]||{};
if(!matchMedia('(min-width:761px) and (min-height:501px) and (prefers-reduced-motion:no-preference)').matches)return;
if(location.hash||nav.type==='back_forward'||(nav.type!=='reload'&&document.referrer.indexOf(location.origin+'/')===0))return;
var running=[],over=false,skips=['pointerdown','keydown','wheel'];
root.dataset.open='wait';
function $(s){return document.querySelector(s)}
function end(){
  if(over)return;over=true;
  skips.forEach(function(e){removeEventListener(e,end,true)});
  root.dataset.open='done';
  running.forEach(function(a){a.cancel()});
}
function move(el,frames,opts){opts.fill='both';var a=el.animate(frames,opts);running.push(a);return a.finished.catch(function(){})}
function land(){
  if(over)return;
  var moon=$('.opening-moon'),sky=$('.art-night'),at=sky.getBoundingClientRect(),k=at.width/1240;
  root.dataset.open='land';
  move($('.opening-paper'),{opacity:[1,0]},{duration:600,delay:120,easing:'ease-out'});
  move(sky,{opacity:[0,1]},{duration:320,delay:740,easing:'ease-out'});
  move(moon,{transform:[getComputedStyle(moon).transform,'translate('+(at.left+k*984-innerWidth/2)+'px,'+(at.top+k*259-innerHeight/2)+'px) scale('+k*422/moon.offsetWidth+')']},{duration:1000,easing:'cubic-bezier(.6,0,.1,1)'}).then(end);
}
function play(){
  if(over)return;
  root.dataset.open='wax';
  setTimeout(land,1150);setTimeout(end,4000);
}
skips.forEach(function(e){addEventListener(e,end,{capture:true,passive:true})});
function when(target,event,ready){return ready?Promise.resolve():new Promise(function(r){target.addEventListener(event,r,{once:true})})}
var art=new Image();art.src='/art/night.webp';
when(document,'visibilitychange',document.visibilityState==='visible').then(function(){
  return Promise.all([when(document,'DOMContentLoaded',document.readyState!=='loading'),Promise.race([art.decode().catch(function(){}),new Promise(function(r){setTimeout(r,1500)})])]);
}).then(play);
})()`;
