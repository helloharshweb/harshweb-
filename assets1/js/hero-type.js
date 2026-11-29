/* Drives the hero headline: --f (fill %) follows the hero scroll progress, --sp/--ca (RGB split) follow scroll speed. */
(function(){
  var hero=document.getElementById('hero');if(!hero)return;
  var titles=[].slice.call(hero.querySelectorAll('.hero__title'));if(!titles.length)return;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var last=scrollY,vel=0,seen=[];
  function frame(){
    var r=hero.getBoundingClientRect();
    if(r.bottom>-50&&r.top<innerHeight+50){
      var dy=scrollY-last;last=scrollY;vel+=(Math.abs(dy)-vel)*.15;
      var p=parseFloat(hero.style.getPropertyValue('--hero-p'))||0;
      var s=Math.min(1,p/.7),fill=Math.min(1,s*1.5);
      var sp=Math.min(14,vel*.9).toFixed(1),ca=Math.min(1,vel/4).toFixed(2);
      titles.forEach(function(h,i){
        if(h.dataset.t!==h.textContent)h.dataset.t=h.textContent; // keep ghosts in sync with the intro scramble
        h.style.setProperty('--f',Math.min(100,Math.max(0,(fill*1.6-i*.3)*100)).toFixed(1)+'%');
        h.style.setProperty('--sp',sp);h.style.setProperty('--ca',ca);
      });
    }else last=scrollY;
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
