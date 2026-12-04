(() => {
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const menu=document.querySelector('.menu-panel'), toggle=document.querySelector('.menu-toggle');
 function closeMenu(){menu.classList.remove('open');menu.inert=true;toggle.classList.remove('active');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Open menu');document.body.style.overflow='';}
 toggle.addEventListener('click',()=>{if(menu.classList.contains('open'))return closeMenu();menu.classList.add('open');menu.inert=false;toggle.classList.add('active');toggle.setAttribute('aria-expanded','true');toggle.setAttribute('aria-label','Close menu');document.body.style.overflow='hidden';});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
 document.querySelectorAll('nav a').forEach(a=>{if(a.pathname===location.pathname)a.setAttribute('aria-current','page')});
 const v=document.querySelector('#hero-video'), vb=document.querySelector('#video-toggle');
 if(v&&vb){if(reduced){v.autoplay=false;v.pause();vb.textContent='▶ Play'}vb.addEventListener('click',()=>{if(v.paused){v.play().catch(()=>{});vb.textContent='Ⅱ Pause'}else{v.pause();vb.textContent='▶ Play'}});}
 if(!reduced&&window.gsap){
  gsap.registerPlugin(ScrollTrigger);
  if(window.Lenis){const lenis=new Lenis({duration:1.15});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);}
  gsap.from('.mask > span',{yPercent:115,duration:1.1,stagger:.13,ease:'power4.out',delay:.1});
  gsap.utils.toArray('.reveal').forEach(el=>gsap.from(el,{y:42,opacity:0,duration:.8,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 91%',once:true}}));
  gsap.utils.toArray('.project,.service-block').forEach(el=>gsap.from(el,{y:25,opacity:.3,duration:.65,scrollTrigger:{trigger:el,start:'top 95%',once:true}}));
  document.querySelectorAll('.magnetic').forEach(el=>{el.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=el.getBoundingClientRect();gsap.to(el,{x:(e.clientX-r.left-r.width/2)*.15,y:(e.clientY-r.top-r.height/2)*.2,duration:.3})});el.addEventListener('pointerleave',()=>gsap.to(el,{x:0,y:0,duration:.45,ease:'elastic.out(1,.5)'}));});
 }
 document.querySelectorAll('.project').forEach(el=>{const vid=el.querySelector('video');if(!vid||reduced)return;const play=()=>{if(!vid.src)vid.src=vid.dataset.src;vid.play().then(()=>el.classList.add('playing')).catch(()=>{})};const pause=()=>{vid.pause();el.classList.remove('playing')};el.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')play()});el.addEventListener('pointerleave',pause);el.addEventListener('focus',play);el.addEventListener('blur',pause);});
 const rail=document.querySelector('.rail');if(rail){const move=dir=>rail.scrollBy({left:dir*rail.querySelector('.project').offsetWidth,behavior:reduced?'instant':'smooth'});document.querySelector('.rail-prev').onclick=()=>move(-1);document.querySelector('.rail-next').onclick=()=>move(1);let x=0,start=0,down=false,drag=false;rail.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;down=true;drag=false;x=e.clientX;start=rail.scrollLeft});window.addEventListener('pointermove',e=>{if(!down)return;if(Math.abs(e.clientX-x)>8){drag=true;rail.scrollLeft=start+x-e.clientX}});window.addEventListener('pointerup',()=>down=false);rail.addEventListener('click',e=>{if(drag){e.preventDefault();e.stopPropagation();drag=false}},true);}
 const search=document.querySelector('#client-search');if(search)search.addEventListener('input',()=>{let count=0;document.querySelectorAll('.all-clients .client').forEach(c=>{const match=c.querySelector('img').alt.toLowerCase().includes(search.value.trim().toLowerCase());c.hidden=!match;if(match)count++});document.querySelector('#no-clients').hidden=count>0;});
 const form=document.querySelector('#contact-form');if(form)form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);const body=Array.from(d.entries()).map(([k,v])=>k+': '+v).join('\n');document.querySelector('#form-message').textContent='Your inquiry is ready in your email app. Review it before sending.';location.href='mailto:info@bridgeofminds.com?subject='+encodeURIComponent('Website inquiry — '+d.get('interest'))+'&body='+encodeURIComponent(body);});
 if(!reduced)document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a||e.defaultPrevented||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0||a.origin!==location.origin||a.pathname===location.pathname)return;e.preventDefault();document.querySelector('.transition').classList.add('out');setTimeout(()=>location.href=a.href,320)});
 window.addEventListener('pageshow',()=>document.querySelector('.transition').classList.remove('out'));
})();
