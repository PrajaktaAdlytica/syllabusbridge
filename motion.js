
if(!reduced&&window.gsap&&window.ScrollTrigger){
 gsap.registerPlugin(ScrollTrigger);
 if(window.Lenis&&matchMedia('(min-width:951px)').matches&&!location.pathname.startsWith('/demo/')){lenis=new Lenis({duration:0.8,anchors:{offset:-82}});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0)}
 document.querySelectorAll('.chapter-head,.split,.score,.roles,.prices,.closing,.product').forEach((el,i)=>gsap.from(el,{y:el.matches('.product')?22:15,x:el.matches('.split')?12:0,duration:.62,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 94%',once:true}}));
 if($('.frontispiece')){
  gsap.to('.front-art img',{scale:1.06,yPercent:3,ease:'none',scrollTrigger:{trigger:'.frontispiece',start:'top top',end:'bottom top',scrub:true}});
  const chapterMotion=gsap.matchMedia();
  chapterMotion.add('(prefers-reduced-motion: no-preference)',()=>{
   gsap.fromTo('.archive-window>img',{scale:1.08,yPercent:-2},{scale:1.02,yPercent:1,ease:'none',scrollTrigger:{trigger:'.casefile',start:'top bottom',end:'bottom top',scrub:true}});
   gsap.fromTo('.provenance',{'--trace-length':0},{'--trace-length':1,ease:'none',scrollTrigger:{trigger:'.provenance',start:'top 90%',end:'65% 54%',scrub:.2}});
   gsap.fromTo('.invitation',{'--plate-position':'-12px'},{'--plate-position':'12px',ease:'none',scrollTrigger:{trigger:'.invitation',start:'top bottom',end:'bottom top',scrub:true}});
  });
  gsap.from('.edition-file',{y:34,duration:.85,ease:'power2.out',scrollTrigger:{trigger:'.archive-window',start:'top 80%',once:true}});
  gsap.from('.file-heading h2',{x:-24,duration:.72,ease:'power2.out',scrollTrigger:{trigger:'.casefile',start:'top 80%',once:true}});
  gsap.from('.lab-heading h2',{y:22,duration:.75,scrollTrigger:{trigger:'.ai-lab',start:'top 84%',once:true}});
 }
}
const rail=$('.suite-story');
if(rail&&window.gsap&&window.ScrollTrigger){
 gsap.matchMedia().add('(min-width: 1000px) and (min-height: 780px) and (prefers-reduced-motion: no-preference)',()=>{
  rail.classList.add('running');const track=rail.querySelector('.suite'),clip=rail.querySelector('.rail-clip');const travel=()=>Math.max(0,track.scrollWidth-clip.clientWidth);
  const tween=gsap.to(track,{x:()=>-travel(),ease:'none',scrollTrigger:{trigger:rail,start:()=> 'top '+document.querySelector('.nav').offsetHeight+'px',end:()=>'+='+Math.max(260,travel()*1.7),scrub:.4,pin:true,invalidateOnRefresh:true}});
  const focus=e=>{const target=e.target.closest('.product');if(!target||!target.matches(':focus-visible')||!travel())return;const st=tween.scrollTrigger;const y=st.start+Math.min(target.offsetLeft,travel())/travel()*(st.end-st.start);if(lenis)lenis.scrollTo(y,{immediate:true});else window.scrollTo(0,y)};
  track.addEventListener('focusin',focus);return()=>{track.removeEventListener('focusin',focus);rail.classList.remove('running')};
 })
}

if(!reduced && window.ScrollTrigger && window.gsap){
 const scene=gsap.matchMedia();
 scene.add('(prefers-reduced-motion: no-preference)',()=>{
  document.querySelectorAll('.chapter:has(.prices),.chapter:has(.roles),.chapter:has(#workbench-story)').forEach(chapter=>{
   gsap.fromTo(chapter,{'--plate-shift':'-3%'},{'--plate-shift':'3%',ease:'none',scrollTrigger:{trigger:chapter,start:'top bottom',end:'bottom top',scrub:true}});
  });
  for(const [selector,offset] of [['.file-heading',-35],['.lab-heading>p',32],['#workbench-story .chalkquote',40],['.about-spread .provenance',32]]){
   const element=document.querySelector(selector);
   if(!element)continue;
   gsap.fromTo(element,{x:offset,clipPath:'inset(0 0 10% 0)',opacity:.42},{x:0,opacity:1,clipPath:'inset(-3%)',ease:'power1.out',scrollTrigger:{trigger:element.parentElement,start:'top 98%',end:'top 56%',scrub:.25}});
  }
 });
}
