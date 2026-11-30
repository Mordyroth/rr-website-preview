(()=>{
  const nav=document.getElementById('nav'),burger=document.getElementById('burger'),fab=document.querySelector('.fab');
  const onScroll=()=>{const y=window.scrollY;nav.classList.toggle('is-scrolled',y>40);fab.classList.toggle('is-on',y>window.innerHeight*.7);};
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();
  burger.addEventListener('click',()=>{const o=nav.classList.toggle('is-open');burger.setAttribute('aria-expanded',o);});
  document.querySelectorAll('.drawer a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('is-open');burger.setAttribute('aria-expanded',false);}));
  // reveal on scroll
  const els=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-in');io.unobserve(e.target);}}),{threshold:.12,rootMargin:'0px 0px -40px 0px'});
    els.forEach((el,i)=>{el.style.transitionDelay=(el.closest('.hero')?i*90:0)+'ms';io.observe(el);});
  }else els.forEach(el=>el.classList.add('is-in'));
  // stagger grid children
  document.querySelectorAll('.fleet__grid,.why__grid,.steps').forEach(g=>[...g.children].forEach((c,i)=>c.style.transitionDelay=(i%4)*80+'ms'));
  // fleet filter
  const tabs=document.querySelectorAll('.tab'),cars=document.querySelectorAll('.car');
  tabs.forEach(t=>t.addEventListener('click',()=>{
    tabs.forEach(x=>x.classList.remove('is-active'));t.classList.add('is-active');
    const f=t.dataset.filter;cars.forEach(c=>{const show=f==='all'||c.dataset.cat===f;c.classList.toggle('is-hidden',!show);if(show)c.classList.add('is-in');});
  }));
  // subtle parallax on band
  const band=document.querySelector('.band__media');
  if(band&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
    window.addEventListener('scroll',()=>{const r=band.parentElement.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight){band.style.transform=`translateY(${(r.top/innerHeight)*-40}px)`;}},{passive:true});
  }
  document.getElementById('yr').textContent=new Date().getFullYear();
})();
