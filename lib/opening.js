export const OPENING = `(function(){
var root=document.documentElement,nav=performance.getEntriesByType('navigation')[0]||{};
if(!matchMedia('(min-width:761px) and (min-height:501px) and (prefers-reduced-motion:no-preference)').matches)return;
if(location.hash||nav.type==='back_forward'||(nav.type!=='reload'&&document.referrer.indexOf(location.origin+'/')===0))return;
var $=function(s){return document.querySelector(s)},running=[],over=false,skips=['pointerdown','keydown','wheel'];
root.dataset.open='wait';
function wait(ms){return new Promise(function(r){setTimeout(r,ms)})}
function end(){
  if(over)return;over=true;
  skips.forEach(function(e){removeEventListener(e,end,true)});
  root.dataset.open='done';
  running.forEach(function(a){a.cancel()});
}
function move(el,frames,opts){
  opts.fill='both';var a=el.animate(frames,opts);running.push(a);return a.finished.catch(function(){});
}
function mid(el){var r=el.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2,w:r.width,l:r.left,t:r.top}}
function go(x,y,s,extra){return Object.assign({transform:'translate('+x+'px,'+y+'px) scale('+s+')'},extra)}
function dawn(){
  if(over)return;
  var cx=innerWidth/2,cy=innerHeight/2,ease='cubic-bezier(.62,0,.12,1)',T=1450;
  var night=mid($('.art-night')),west=mid($('.art-clouds')),name=$('.who .signature'),n=mid(name);
  var moon=$('.opening-moon'),sign=$('.opening-sign'),clouds=$('.opening-west'),k=night.w/1240;
  var r=moon.offsetWidth/2.4,h=parseFloat(getComputedStyle(name).height)/parseFloat(getComputedStyle(sign).height);
  root.dataset.open='dawn';
  move($('.opening-sky'),{transform:['none','translateY(-100%)']},{duration:T*.86,easing:'cubic-bezier(.55,0,.35,1)'});
  move($('.opening-east'),[go(0,0,1),go(innerWidth*.3,innerHeight*.4,1.1,{opacity:0})],{duration:T*.8,easing:'cubic-bezier(.6,0,.4,1)'});
  move(clouds,[go(0,0,1),go(west.l,west.t,west.w/clouds.offsetWidth)],{duration:T,easing:ease});
  move($('.art-night'),{opacity:[0,1]},{duration:T*.3,delay:T*.64,easing:'ease-out'});
  move(sign,[{transform:'translate(0px,0px) scale(1) rotate(4deg)',color:'#0b1d3a'},{transform:'translate('+(n.x-cx)+'px,'+(n.y-cy)+'px) scale('+h+') rotate(4deg)',color:getComputedStyle(name).color,strokeWidth:'19px'}],{duration:T*.92,easing:ease});
  move(moon,[go(0,0,1),go(night.l+k*984-cx,night.t+k*259-cy,k*211/r)],{duration:T*.86,easing:ease});
  wait(T).then(end);
}
function load(src){var i=new Image();i.src=src;return i.decode().catch(function(){})}
function play(){
  if(over)return;
  root.dataset.open='sign';
  skips.forEach(function(e){addEventListener(e,end,{capture:true,passive:true})});
  wait(1450).then(dawn);
  wait(5000).then(end);
}
var seen=new Promise(function(r){
  if(document.visibilityState==='visible')return r();
  document.addEventListener('visibilitychange',function f(){if(document.visibilityState==='visible'){document.removeEventListener('visibilitychange',f);r()}});
});
var parsed=new Promise(function(r){document.readyState==='loading'?addEventListener('DOMContentLoaded',r):r()});
seen.then(function(){return Promise.race([Promise.all([load('/art/night.webp'),load('/art/clouds.webp'),parsed]).then(function(){return true}),wait(3000)])})
  .then(function(ok){ok?play():parsed.then(end)});
})()`;
