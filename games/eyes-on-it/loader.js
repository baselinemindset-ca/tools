/* Baseline Mindset · Eyes on It loader.
   The baselinemindset.ca/eyes-on-it page holds only one line that loads this file.
   The game lives in index.html next to this file and opens full screen over the page. */
(function(){
  if(window.__bmEyes)return;window.__bmEyes=1;
  var me=document.currentScript;
  var base=me&&me.src?me.src.replace(/[^\/]*$/,''):'https://baselinemindset-ca.github.io/tools/games/eyes-on-it/';
  var holder=document.createElement('div');holder.id='bm-eyes';
  holder.style.cssText='position:fixed;inset:0;z-index:2147483000;overflow-y:auto;-webkit-overflow-scrolling:touch;background:radial-gradient(120% 80% at 50% 0%,#17314f 0%,#0b1522 60%),#0b1522';
  function place(){document.body.appendChild(holder);document.documentElement.style.overflow='hidden';document.body.style.overflow='hidden';}
  if(document.body)place();else document.addEventListener('DOMContentLoaded',place);
  try{var v=document.querySelector('meta[name=viewport]');if(!v){v=document.createElement('meta');v.name='viewport';document.head.appendChild(v);}v.content='width=device-width,initial-scale=1,viewport-fit=cover';}catch(e){}
  var circle=/[?&]circle(=|&|$)/.test(location.search),team=/[?&](team|join)(=|&|$)/.test(location.search);
  fetch((circle?base+'../next-one/index.html':base+(team?'challenge.html':'index.html'))+'?t='+Date.now(),{cache:'no-store'}).then(function(r){
    if(!r.ok)throw new Error('HTTP '+r.status);return r.text();
  }).then(function(html){
    var doc=new DOMParser().parseFromString(html,'text/html');
    doc.querySelectorAll('head link[rel=stylesheet],head link[rel=preconnect]').forEach(function(l){document.head.appendChild(l.cloneNode(true));});
    var t=doc.querySelector('title');if(t)document.title=t.textContent+' · Baseline Mindset';
    var out='';doc.querySelectorAll('head style').forEach(function(s){out+=s.outerHTML;});
    out+=doc.body.innerHTML;
    if(!document.body.contains(holder))place();
    holder.innerHTML=out;
    var olds=holder.querySelectorAll('script');
    for(var i=0;i<olds.length;i++){var o=olds[i],s=document.createElement('script');s.text=o.textContent;o.parentNode.replaceChild(s,o);}
  }).catch(function(){
    holder.innerHTML='<div style="font-family:Arial,sans-serif;padding:24px;color:#eaf3fb;text-align:center">Eyes on It could not load. Check your connection and refresh the page.</div>';
  });
})();
