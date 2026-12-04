/* Baseline Mindset · Process Point Board loader.
   The Systeme lesson holds only one line that loads this file.
   The board itself lives in board.html next to this file, so updates go live without re-pasting. */
(function(){
  var me=document.currentScript;
  var base=me&&me.src?me.src.replace(/[^\/]*$/,''):'https://baselinemindset-ca.github.io/tools/ppb/';
  var holder=document.createElement('div');
  if(me&&me.parentNode)me.parentNode.insertBefore(holder,me);else document.body.appendChild(holder);
  fetch(base+'board.html?t='+Date.now(),{cache:'no-store'}).then(function(r){
    if(!r.ok)throw new Error('HTTP '+r.status);return r.text();
  }).then(function(html){
    holder.innerHTML=html;
    var olds=holder.querySelectorAll('script');
    for(var i=0;i<olds.length;i++){
      var o=olds[i],s=document.createElement('script');
      for(var a=0;a<o.attributes.length;a++)s.setAttribute(o.attributes[a].name,o.attributes[a].value);
      s.text=o.textContent;o.parentNode.replaceChild(s,o);
    }
  }).catch(function(e){
    holder.innerHTML='<div style="font-family:Arial,sans-serif;padding:16px;background:#F5F2EE;color:#0A1F3D;border-radius:12px">The Process Point Board could not load. Check your connection and refresh the page.</div>';
  });
})();
