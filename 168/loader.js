/* Baseline Mindset · The 168 loader.
   The baselinemindset.ca page holds only one line that loads this file.
   The app lives in index.html next to this file, so updates go live without re-pasting. */
(function(){
  if(window.__bm168)return;window.__bm168=1;   /* only ever load once, even if the line is pasted twice */
  var me=document.currentScript;
  var base=me&&me.src?me.src.replace(/[^\/]*$/,''):'https://baselinemindset-ca.github.io/tools/168/';
  var holder=document.createElement('div');holder.id='bm168-holder';
  var inBody=me&&me.parentNode&&me.parentNode!==document.head&&document.body&&document.body.contains(me);
  function place(){var b=document.body;b.insertBefore(holder,b.firstChild);}  /* always at the very top of the page, above Systeme's empty sections */
  if(document.body)place();else document.addEventListener('DOMContentLoaded',place);
  try{if(!document.querySelector('meta[name=viewport]')){var m=document.createElement('meta');m.name='viewport';m.content='width=device-width,initial-scale=1';document.head.appendChild(m);}}catch(e){}
  fetch(base+'index.html?t='+Date.now(),{cache:'no-store'}).then(function(r){
    if(!r.ok)throw new Error('HTTP '+r.status);return r.text();
  }).then(function(html){
    var doc=new DOMParser().parseFromString(html,'text/html'),out='';
    doc.querySelectorAll('head style, head link[rel=stylesheet]').forEach(function(s){out+=s.outerHTML;});
    out+=doc.body.innerHTML;
    holder.innerHTML=out;
    var olds=holder.querySelectorAll('script');
    for(var i=0;i<olds.length;i++){var o=olds[i],s=document.createElement('script');s.text=o.textContent;o.parentNode.replaceChild(s,o);}
  }).catch(function(){
    holder.innerHTML='<div style="font-family:Arial,sans-serif;padding:16px;background:#F5F2EE;color:#0A1F3D;border-radius:12px">The 168 could not load. Check your connection and refresh the page.</div>';
  });
})();
