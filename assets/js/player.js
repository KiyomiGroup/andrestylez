/* Casanova background music: plays the first 20 seconds at a low volume, then fades out.
   Starts the moment the loading intro opens onto the site (or straight away when there is no intro). Browsers only allow sound after a first tap/click/key, so if autoplay is
   blocked it starts on the visitor's first interaction). A floating button pauses / resumes it.
   Drop the track at assets/audio/casanova.mp3. If the file is missing, the player stays hidden. */
(function(){
  var script=document.currentScript;
  var SRC=new URL('../audio/casanova.mp3',script.src).href;
  var PRESAVE='https://unitedmasters.com/m/casanova-27';
  var VOL=0.18, LIMIT=20, FADE=2.5, KEY_PAUSED='gbade-music-paused', KEY_TIME='gbade-music-time', KEY_DONE='gbade-music-done';  // quiet background level; plays the first 20s, then fades out

  var css=document.createElement('style');
  css.textContent=
  '.gb-player{position:fixed;left:max(16px,env(safe-area-inset-left,0px));bottom:max(16px,env(safe-area-inset-bottom,0px));z-index:900;display:flex;align-items:center;gap:12px;'+
  'padding:6px 18px 6px 6px;border-radius:99px;background:rgba(26,15,46,.92);color:#fff;font:500 11px "Space Mono",monospace;letter-spacing:1.5px;text-transform:uppercase;'+
  'box-shadow:0 10px 30px rgba(26,15,46,.28);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);opacity:0;transform:translateY(10px);transition:opacity .5s,transform .5s}'+
  '.gb-player.show{opacity:1;transform:none}'+
  'html.intro-on .gb-player{display:none}'+
  '.gb-play{width:40px;height:40px;border-radius:50%;border:0;background:#6C2BD9;color:#fff;cursor:pointer;display:grid;place-items:center;padding:0;flex:none;transition:background .2s}'+
  '.gb-play:hover{background:#8a4df0}'+
  '.gb-play svg{width:16px;height:16px;fill:currentColor}'+
  '.gb-play .i-pause{display:none}.gb-player.playing .i-pause{display:block}.gb-player.playing .i-play{display:none}'+
  '.gb-meta{display:flex;flex-direction:column;gap:2px;line-height:1.2;text-align:left}'+
  '.gb-meta a{color:#fff;text-decoration:none}.gb-meta a:hover{text-decoration:underline}'+
  '.gb-meta small{font-size:9px;opacity:.65;letter-spacing:1.2px}'+
  '.gb-eq{display:none;align-items:flex-end;gap:2px;height:14px;margin-left:2px}.gb-player.playing .gb-eq{display:flex}'+
  '.gb-eq i{width:3px;background:#b794ff;border-radius:1px;animation:gb-eq 1s ease-in-out infinite}'+
  '.gb-eq i:nth-child(2){animation-delay:.25s}.gb-eq i:nth-child(3){animation-delay:.5s}.gb-eq i:nth-child(4){animation-delay:.12s}'+
  '@keyframes gb-eq{0%,100%{height:3px}50%{height:14px}}'+
  '@media(max-width:700px){.gb-player{bottom:max(76px,env(safe-area-inset-bottom,0px));padding-right:14px}.gb-meta small{display:none}}'+
  '@media(prefers-reduced-motion:reduce){.gb-eq i{animation:none;height:8px}}';
  document.head.appendChild(css);

  var audio=new Audio(); audio.src=SRC; audio.loop=false; audio.preload='auto'; audio.volume=0;
  var ui=document.createElement('div'); ui.className='gb-player'; ui.setAttribute('role','group'); ui.setAttribute('aria-label','Music player');
  ui.innerHTML=
    '<button type="button" class="gb-play" aria-label="Pause music">'+
      '<svg class="i-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>'+
      '<svg class="i-pause" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>'+
    '</button>'+
    '<div class="gb-meta"><a href="'+PRESAVE+'" target="_blank" rel="noopener">Casanova</a><small>Out now</small></div>'+
    '<div class="gb-eq" aria-hidden="true"><i></i><i></i><i></i><i></i></div>';
  var btn=ui.querySelector('.gb-play');

  var userPaused=false; try{ userPaused=sessionStorage.getItem(KEY_PAUSED)==='1'||sessionStorage.getItem(KEY_DONE)==='1'; }catch(e){}
  try{ var t=parseFloat(sessionStorage.getItem(KEY_TIME)); if(t>0) audio.addEventListener('loadedmetadata',function(){ if(t<LIMIT) audio.currentTime=t; },{once:true}); }catch(e){}

  function setUI(){ var on=!audio.paused; ui.classList.toggle('playing',on); btn.setAttribute('aria-label',on?'Pause music':'Play music'); }
  function fadeIn(){ var v=0; clearInterval(audio._f); audio._f=setInterval(function(){ v=Math.min(VOL,v+0.05); audio.volume=v; if(v>=VOL){ clearInterval(audio._f); audio._f=0; } },70); }
  function play(){ return audio.play().then(function(){ fadeIn(); setUI(); return true; }).catch(function(){ setUI(); return false; }); }
  function pause(){ audio.pause(); setUI(); }
  function finish(){ audio.pause(); audio.currentTime=0; userPaused=true; try{sessionStorage.setItem(KEY_DONE,'1');sessionStorage.removeItem(KEY_TIME);}catch(e){} setUI(); }
  audio.addEventListener('timeupdate',function(){
    var t=audio.currentTime;
    if(t>=LIMIT){ finish(); return; }
    if(t>LIMIT-FADE && !audio._f){ audio.volume=Math.max(0,VOL*(LIMIT-t)/FADE); }   // gentle fade-out over the last 2.5s
  });
  audio.addEventListener('ended',finish);

  btn.addEventListener('click',function(e){
    e.stopPropagation();
    if(audio.paused){ userPaused=false; try{sessionStorage.setItem(KEY_PAUSED,'0');sessionStorage.removeItem(KEY_DONE);}catch(x){} if(audio.currentTime>=LIMIT-0.5) audio.currentTime=0; audio.volume=0; play(); }
    else { userPaused=true; try{sessionStorage.setItem(KEY_PAUSED,'1');}catch(x){} pause(); }
  });
  audio.addEventListener('play',setUI); audio.addEventListener('pause',setUI);

  // blocked autoplay -> start on the visitor's first tap / click / key press
  var intro=function(){ var c=document.documentElement.classList; return c.contains('intro-on')&&!c.contains('intro-opening'); };
  function onGesture(e){
    if(ui.contains(e.target)) return;
    if(intro()) return;                 // nothing plays while the loading intro is still on screen
    if(userPaused){ cleanup(); return; }
    play().then(function(ok){ if(ok) cleanup(); });
  }
  var evts=['pointerdown','pointerup','click','keydown','touchend'];   // the first real tap / click / key press / finished swipe
  function cleanup(){ evts.forEach(function(n){ document.removeEventListener(n,onGesture,true); }); }
  evts.forEach(function(n){ document.addEventListener(n,onGesture,true); });

  // remember position so the music carries on between pages
  function save(){ try{ if(audio.currentTime>0) sessionStorage.setItem(KEY_TIME,String(audio.currentTime)); }catch(e){} }
  window.addEventListener('pagehide',save); setInterval(save,2000);
  // pause when the tab is hidden, resume when back (unless the visitor paused it)
  document.addEventListener('visibilitychange',function(){
    if(document.hidden){ if(!audio.paused){ audio._wasPlaying=true; audio.pause(); } }
    else if(audio._wasPlaying&&!userPaused){ audio._wasPlaying=false; audio.play().then(fadeIn).catch(function(){}); }
  });

  // only show the player if the track actually exists
  audio.addEventListener('error',function(){ if(ui.parentNode) ui.parentNode.removeChild(ui); cleanup(); });
  audio.addEventListener('canplay',function(){
    if(!ui.parentNode){ document.body.appendChild(ui); requestAnimationFrame(function(){ ui.classList.add('show'); }); }
    begin();
  },{once:true});

  // start playing when the intro opens onto the site (or immediately if there is no intro on this page)
  var ready=false, started=false;
  function begin(){ ready=true; go(); }
  function go(){
    if(started||!ready||intro()||userPaused) return;
    started=true;
    play();                              // allowed when the browser trusts the site; otherwise the first tap/click starts it
  }
  document.addEventListener('gbade-intro-open',function(){ setTimeout(function(){ started=false; go(); },0); });
})();
