(function(){
  var header=document.getElementById('header'),btn=document.getElementById('menuBtn'),nav=document.getElementById('nav'),icon=document.getElementById('menuIcon');
  var y=document.getElementById('year');if(y)y.textContent=new Date().getFullYear();
  function onScroll(){header.classList.toggle('scrolled',window.scrollY>8)}
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();
  function setMenu(open){nav.classList.toggle('open',open);btn.setAttribute('aria-expanded',open);btn.setAttribute('aria-label',open?'Menyunu bağla':'Menyunu aç');icon.setAttribute('d',open?'M6 6l12 12M18 6 6 18':'M4 7h16M4 12h16M4 17h16')}
  btn.addEventListener('click',function(){setMenu(!nav.classList.contains('open'))});
  nav.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){setMenu(false)})});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')setMenu(false)});

  var root=document.documentElement,themeBtn=document.getElementById('themeBtn'),meta=document.getElementById('themeColor');
  function applyTheme(t,save){root.setAttribute('data-theme',t);meta.setAttribute('content',t==='dark'?'#0E1626':'#F5F4F0');themeBtn.setAttribute('aria-label',t==='dark'?'İşıqlı rejimə keç':'Qaranlıq rejimə keç');if(save){try{localStorage.setItem('theme',t)}catch(e){}}}
  applyTheme(root.getAttribute('data-theme'),false);
  themeBtn.addEventListener('click',function(){applyTheme(root.getAttribute('data-theme')==='dark'?'light':'dark',true)});
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change',function(e){var saved;try{saved=localStorage.getItem('theme')}catch(_){}if(!saved)applyTheme(e.matches?'dark':'light',false)});
  var copyBtn=document.getElementById('copyBtn');
  if(copyBtn)copyBtn.addEventListener('click',function(){
    var t='yusifrustamli2008@gmail.com';
    (navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){copyBtn.textContent='Kopyalandı ✓'},function(){copyBtn.textContent='Alınmadı'}).finally(function(){setTimeout(function(){copyBtn.textContent='Kopyala'},1800)});
  });

  var els=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(entries){entries.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}})},{threshold:.12,rootMargin:'0px 0px -40px 0px'});
    els.forEach(function(el,i){el.style.transitionDelay=(i%4)*60+'ms';io.observe(el)});
  }else{els.forEach(function(el){el.classList.add('in')})}

  var links=nav.querySelectorAll('a[href^="#"]:not(.btn)');
  var spy=new IntersectionObserver(function(entries){entries.forEach(function(en){if(en.isIntersecting){links.forEach(function(l){l.classList.toggle('active',l.getAttribute('href')==='#'+en.target.id)})}})},{rootMargin:'-45% 0px -50% 0px'});
  ['startaplar','haqqimizda','elaqe'].forEach(function(id){var el=document.getElementById(id);if(el)spy.observe(el)});
})();
