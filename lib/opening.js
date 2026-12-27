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
function mid(el){var r=el.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]}
function tall(el){return parseFloat(getComputedStyle(el).height)}
function land(){
  if(over)return;
  var sign=$('.opening-sign'),name=$('.who .signature'),a=mid(sign),b=mid(name);
  root.dataset.open='land';
  move($('.opening-paper'),{opacity:[1,0]},{duration:650,delay:180,easing:'ease-out'});
  move(sign,[{transform:'translate(0px,0px) scale(1) rotate(4deg)'},{transform:'translate('+(b[0]-a[0])+'px,'+(b[1]-a[1])+'px) scale('+tall(name)/tall(sign)+') rotate(4deg)',strokeWidth:'19px',color:getComputedStyle(name).color}],{duration:950,easing:'cubic-bezier(.6,0,.1,1)'}).then(end);
}
function play(){
  if(over)return;
  root.dataset.open='sign';
  skips.forEach(function(e){addEventListener(e,end,{capture:true,passive:true})});
  setTimeout(land,1300);setTimeout(end,4000);
}
function parsed(){document.readyState==='loading'?addEventListener('DOMContentLoaded',play):play()}
if(document.visibilityState==='visible')parsed();
else document.addEventListener('visibilitychange',parsed,{once:true});
})()`;
