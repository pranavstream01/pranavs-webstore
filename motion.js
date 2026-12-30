// Leave a matching frame in view when motion is off or video playback is blocked.
const film=document.getElementById('sunFilm');
const motionButton=document.getElementById('motionButton');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const cat=document.querySelector('.cat');
let wantsMotion=!reduced.matches;
try{if(localStorage.getItem('workplaceMotion')==='off')wantsMotion=false}catch{}
function paintMotion(enabled){
  document.documentElement.classList.toggle('still',!enabled);
  if(cat){
    if(enabled)cat.unpauseAnimations?.();
    else cat.pauseAnimations?.();
  }
  motionButton.dataset.motion=enabled?'on':'off';
  const label=enabled?'Pause animation':'Play animation';
  motionButton.setAttribute('aria-label',label);
  motionButton.title=label;
}
function applyMotion(){
  if(!wantsMotion||document.hidden){
    film.pause();
    paintMotion(false);
    return;
  }
  film.muted=true;
  if(!film.getAttribute('src')){
    const mp4=film.canPlayType('video/mp4; codecs="avc1.640028"');
    film.src=mp4?'./art/sun-cat.mp4':'./art/sun-cat.webm';
  }
  paintMotion(true);
  film.play().catch(e=>{
    if(e.name==='NotAllowedError'&&wantsMotion&&!document.hidden){
      wantsMotion=false;paintMotion(false);
    }
  });
}
film.addEventListener('error',()=>{
  if(!film.dataset.retried){
    film.dataset.retried='true';
    film.src=film.getAttribute('src').endsWith('.mp4')?'./art/sun-cat.webm':'./art/sun-cat.mp4';
    applyMotion();
  }else{
    film.hidden=true;
    paintMotion(wantsMotion);
  }
});
film.addEventListener('playing',()=>{if(!wantsMotion||document.hidden)film.pause();else paintMotion(true)});
motionButton.addEventListener('click',()=>{
  wantsMotion=!wantsMotion;
  try{localStorage.setItem('workplaceMotion',wantsMotion?'on':'off')}catch{}
  applyMotion();
});
reduced.addEventListener('change',event=>{
  wantsMotion=!event.matches;
  try{if(localStorage.getItem('workplaceMotion')==='off')wantsMotion=false}catch{}
  applyMotion();
});
document.addEventListener('visibilitychange',applyMotion);
applyMotion();
