export const PAGE_TURN = `(function(){
var sheet=new CSSStyleSheet(),calm='.morph{animation:none}';
document.adoptedStyleSheets=document.adoptedStyleSheets.concat(sheet);
function pair(url){
  var path=new URL(url).pathname,link='a[href="'+path+'"]';
  var seen=[].some.call(document.querySelectorAll(link),function(a){var r=a.getBoundingClientRect();return a.querySelector('[data-vt]')&&r.bottom>0&&r.top<innerHeight});
  return seen?'[data-vt][data-vt]{view-transition-name:none}'+link+' [data-vt=title]{view-transition-name:title}'+link+' [data-vt=cover]{view-transition-name:cover}':'';
}
addEventListener('pageswap',function(e){
  if(e.viewTransition&&e.activation)sheet.replaceSync(pair(e.activation.entry.url));
});
addEventListener('pagereveal',function(e){
  if(!e.viewTransition)return sheet.replaceSync('');
  var from=window.navigation&&navigation.activation&&navigation.activation.from;
  sheet.replaceSync(calm+(from&&from.url?pair(from.url):''));
  e.viewTransition.finished.finally(function(){sheet.replaceSync(calm)});
});
})()`;

export const PREFETCH = JSON.stringify({
  prefetch: [{ where: { and: [{ href_matches: '/*' }, { not: { href_matches: '/*.*' } }] }, eagerness: 'moderate' }],
});
