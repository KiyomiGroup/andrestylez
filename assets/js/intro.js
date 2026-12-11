(function(){
  var root=document.documentElement, intro=document.getElementById('intro');
  if(!intro||!root.classList.contains('intro-on')) return;
  // second door = identical copy of the first, so the word splits down the middle
  var l=intro.querySelector('.intro-half.l'), r=l.cloneNode(true);
  r.className='intro-half r';
  r.innerHTML=r.innerHTML.replace(/id="i-letters"/g,'id="i-letters-r"').replace(/url\(#i-letters\)/g,'url(#i-letters-r)');
  r.setAttribute('aria-hidden','true');
  intro.appendChild(r);
  requestAnimationFrame(function(){requestAnimationFrame(function(){intro.classList.add('go');setTimeout(open,8600);});});
  var opened=false;
  function open(){
    if(opened) return; opened=true;
    try{sessionStorage.setItem('gbade-intro','1');}catch(e){}
    root.classList.add('intro-opening');
    intro.classList.add('open');
    setTimeout(function(){
      root.classList.remove('intro-on','intro-opening');
      intro.parentNode&&intro.parentNode.removeChild(intro);
    },1300);
  }
  intro.addEventListener('click',function(e){ if(e.target.closest('.i-skip')) open(); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape') open(); });
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches) setTimeout(open,600);
  // the doors open on their own once the fill reaches the top (~8.6s); Skip / Esc open them sooner
})();
