/* Baseline Mindset · Process Point Board loader.
   The Systeme lesson holds only one line that loads this file.
   The board itself lives in board.html next to this file, so updates go live without re-pasting. */
(function(){

  /* Full width on phones: Systeme puts the lesson code in a frame inside a padded card.
     The frame is on the same site, so stretch it to the screen's edges. */
  function fullWidth(){
    try{
      var f=window.frameElement;if(!f)return;
      var P=f.ownerDocument,W=P.defaultView,vw=P.documentElement.clientWidth;
      if(vw>700){f.style.width='';f.style.maxWidth='';f.style.marginLeft='';return;}
      f.style.marginLeft='0px';
      var left=f.getBoundingClientRect().left;
      f.style.setProperty('width',vw+'px','important');
      f.style.setProperty('max-width','none','important');
      f.style.setProperty('margin-left',(-left)+'px','important');
      f.style.setProperty('display','block','important');
      var el=f.parentElement;
      while(el&&el!==P.body){if(W.getComputedStyle(el).overflowX!=='visible')el.style.setProperty('overflow','visible','important');el=el.parentElement;}
    }catch(e){}
  }
  fullWidth();setTimeout(fullWidth,600);setTimeout(fullWidth,2000);
  try{(window.frameElement?window.parent:window).addEventListener('resize',function(){setTimeout(fullWidth,150);});}catch(e){}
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
