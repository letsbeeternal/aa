document.addEventListener('DOMContentLoaded', function(){
  // clickable tiles behavior (data-link)
  document.querySelectorAll('[data-link]').forEach(function(el){
    el.addEventListener('click', function(e){
      if(e.target.closest('a')) return;
      var href = el.getAttribute('data-link');
      if(href) window.location.href = href;
    });
    el.addEventListener('keydown', function(e){
      if(e.key === 'Enter' || e.key === ' '){
        e.preventDefault();
        var href = el.getAttribute('data-link');
        if(href) window.location.href = href;
      }
    });
  });

  // GSAP reveals (respect reduced-motion)
  if(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    document.querySelectorAll('.tile').forEach(function(t){ t.style.opacity = 1; });
    return;
  }
  if(typeof gsap !== 'undefined'){
    gsap.registerPlugin(ScrollTrigger);
    gsap.utils.toArray('.tile').forEach(function(el,i){
      gsap.fromTo(el,{y:18,opacity:0},{y:0,opacity:1,duration:0.8,ease:'power3.out',delay:i*0.04,scrollTrigger:{trigger:el,start:'top 92%'}});
    });
    gsap.utils.toArray('.portfolio-grid img').forEach(function(img){
      gsap.fromTo(img,{scale:1.02},{scale:1,duration:6,ease:'sine.inOut',repeat:-1,yoyo:true});
    });
  } else {
    // show tiles immediately if GSAP not available
    document.querySelectorAll('.tile').forEach(function(t){ t.style.opacity = 1; });
  }
});