// Short-lived, tab-scoped analytics. Search text and link targets never enter the payload.
const visits=(()=>{
  const endpoint='https://pranav-drive-shelf.smootharch2048.chatgpt.site/api/visit';
  const visitKey='pranavs-webstore.visit',optKey='pranavs-webstore.noVisits';
  const browserChoice=navigator.globalPrivacyControl===true||navigator.doNotTrack==='1'||window.doNotTrack==='1';
  const optOut=()=>{try{return localStorage.getItem(optKey)==='yes'}catch{return false}};
  let off=browserChoice||optOut(), state=null, touched=Date.now(), lastSent=0;
  const day=t=>Math.floor((t+19800000)/86400000);
  const getState=()=>{try{return JSON.parse(sessionStorage.getItem(visitKey))}catch{return null}};
  const clearState=()=>{state=null;try{sessionStorage.removeItem(visitKey)}catch{}};
  const referral=(()=>{
    try{
      const domain=new URL(document.referrer).hostname.toLowerCase();
      if(domain===location.hostname)return 'Direct / unknown';
      const sites={'instagram.com':'Instagram','whatsapp.com':'WhatsApp','youtube.com':'YouTube',
        'youtu.be':'YouTube','github.com':'GitHub','facebook.com':'Facebook','linkedin.com':'LinkedIn',
        'google.com':'Google','google.co.in':'Google','chatgpt.com':'ChatGPT'};
      for(const [site,name] of Object.entries(sites))if(domain===site||domain.endsWith('.'+site))return name;
      return 'Other website';
    }catch{return 'Direct / unknown'}
  })();
  function send(data){
    return fetch(endpoint,{method:'POST',keepalive:true,cache:'no-store',credentials:'omit',
      referrerPolicy:'origin',body:JSON.stringify(data)}).catch(()=>{});
  }
  function event(kind,name){
    try{
      if(off||optOut()||!window.crypto?.randomUUID)return;
      const now=Date.now();
      if(kind==='pulse'&&(document.hidden||now-touched>120000||now-lastSent<45000))return;
      if(kind!=='pulse')touched=now;
      state=state||getState();
      if(!state?.id||now-state.at>1800000||day(state.at)!==day(now)){
        state={id:crypto.randomUUID()};
        if(kind==='pulse')kind='view';
      }
      state.at=now;
      try{sessionStorage.setItem(visitKey,JSON.stringify(state))}catch{}
      lastSent=now;
      send({id:state.id,kind,referral,...(kind==='request'&&name?{share:true,name}:{})});
    }catch{} // The rest of the site works without analytics or browser storage.
  }
  const dlg=$('#privacyDialog'), choice=$('#visitChoice'), who=$('#askForm').elements.who;
  function updateNotice(){
    choice.checked=!off;
    choice.disabled=browserChoice;
    $('#privacyReason').hidden=!browserChoice;
    $('#nameChoice').hidden=off||!who.value.trim();
    if($('#nameChoice').hidden)$('#shareVisit').checked=false;
  }
  function setOff(value){
    off=browserChoice||value;
    if(off){
      const current=state||getState();
      if(current?.id)send({kind:'forget',id:current.id});
      clearState();
    }else if(!document.hidden)event('view');
    updateNotice();
  }
  $('#privacyOpen').onclick=()=>{updateNotice();dlg.showModal()};
  $('#privacyClose').onclick=()=>dlg.close();
  choice.onchange=()=>{
    try{if(choice.checked)localStorage.removeItem(optKey);else localStorage.setItem(optKey,'yes')}catch{}
    setOff(!choice.checked);
  };
  window.addEventListener('storage',e=>{if(e.key===optKey)setOff(optOut())});
  who.addEventListener('input',()=>{$('#shareVisit').checked=false;updateNotice()});
  $('#askForm').addEventListener('reset',()=>queueMicrotask(updateNotice));
  updateNotice();
  if(!document.hidden)event('view');
  function wake(){
    touched=Date.now();
    if(touched-lastSent>=45000)event(lastSent?'pulse':'view');
  }
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)wake()});
  for(const type of ['pointerdown','keydown','scroll'])window.addEventListener(type,wake,{passive:true});
  setInterval(()=>{if(!off&&!document.hidden)event('pulse')},50000);
  $('#results').addEventListener('click',e=>{
    const a=e.target.closest('.actions a');
    if(a)event(a.textContent==='Download'?'download':'open');
    if(e.target.closest('.actions button')?.textContent==='Copy')event('copy');
  });
  return {event};
})();
