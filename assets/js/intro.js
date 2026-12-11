/* GBÁDÉ loading intro.
   The purple fill is the page loading: it rises as images, fonts and the page itself finish loading,
   so a slow connection fills slowly and a fast one fills fast. When it is full the doors open. */
(function(){
  var root=document.documentElement, intro=document.getElementById('intro');
  if(!intro||!root.classList.contains('intro-on')) return;

  // second door = identical copy of the first, so the word splits down the middle
  var l=intro.querySelector('.intro-half.l'), r=l.cloneNode(true);
  r.className='intro-half r';
  r.innerHTML=r.innerHTML.replace(/id="i-letters"/g,'id="i-letters-r"').replace(/url\(#i-letters\)/g,'url(#i-letters-r)');
  r.setAttribute('aria-hidden','true');
  intro.appendChild(r);
  requestAnimationFrame(function(){requestAnimationFrame(function(){intro.classList.add('go');});});

  var rises=intro.querySelectorAll('.i-rise');
  var EMPTY=430, FULL=-30;                      // fill height in SVG units
  function paint(v){ var y=(EMPTY+(FULL-EMPTY)*v).toFixed(1)+'px'; for(var i=0;i<rises.length;i++) rises[i].style.transform='translateY('+y+')'; }
  paint(0);

  /* ---- real loading progress ---- */
  var total=0, done=0, pageLoaded=document.readyState==='complete';
  function tick(){ done++; }
  var imgs=[].slice.call(document.images).filter(function(i){return !intro.contains(i);});
  imgs.forEach(function(img){
    total++;
    if(img.complete) done++; else { img.addEventListener('load',tick); img.addEventListener('error',tick); }
  });
  total++;                                       // web fonts
  if(document.fonts&&document.fonts.ready){ document.fonts.ready.then(tick); } else done++;
  total++;                                       // the page itself (css, scripts, everything else)
  if(pageLoaded) done++; else window.addEventListener('load',function(){ pageLoaded=true; tick(); });

  function target(){
    var t=Math.min(1,done/total);
    return (pageLoaded&&t>=1)?1:Math.min(t,0.96); // only reach 100% once everything has really loaded
  }

  /* ---- animate toward the real progress ---- */
  var level=0, last=performance.now(), opened=false, fullAt=0, start=last;
  function open(){
    if(opened) return; opened=true;
    root.classList.add('intro-opening');
    intro.classList.add('open');
    document.dispatchEvent(new Event('gbade-intro-open'));   // the music player starts on this
    setTimeout(function(){
      root.classList.remove('intro-on','intro-opening');
      if(intro.parentNode) intro.parentNode.removeChild(intro);
    },1300);
  }
  function frame(now){
    if(opened) return;
    var dt=Math.min(0.1,(now-last)/1000); last=now;
    var t=target();
    level+= (t-level)*(1-Math.exp(-dt*5));    // smooth catch-up: ~0.6s to reach a fast load
    if(t===1&&level>0.995){ level=1; if(!fullAt) fullAt=now; }
    paint(level);
    if(fullAt&&now-fullAt>300){ open(); return; } // brief hold on the full word, then open
    if(now-start>25000){ open(); return; }        // safety: never trap a visitor on a very slow load
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  intro.addEventListener('click',function(e){ if(e.target.closest('.i-skip')) open(); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape') open(); });
})();
