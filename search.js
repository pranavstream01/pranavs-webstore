let searchVersion=0;
function spinner(){const x=el('div','loading');x.setAttribute('aria-label','Searching');x.append(el('i'),el('i'),el('i'));return x}
async function search(q){q=q.trim();if(!q)return; $('.content').hidden=false;requestAnimationFrame(()=>$('.content').scrollIntoView({block:'nearest'}));const version=++searchVersion;$('#query').value=q;$('#resultTitle').textContent='Searching…';$('#resultCount').textContent='';const res=$('#results');res.replaceChildren(spinner());$('#searchBtn').disabled=true;try{const out=await api('/api/search?q='+encodeURIComponent(q));visits.event('search');if(version!==searchVersion)return;$('#resultTitle').textContent='Results for “'+q+'”';$('#resultCount').textContent=out.items.length+' found';res.replaceChildren();if(out.items.length){const grid=el('div','grid');out.items.forEach((x,i)=>grid.append(card(x,i)));res.append(grid);$('.content').scrollIntoView({block:'nearest'})}else{const ask=button('Request resource',async()=>{ask.disabled=true;try{await api('/api/request','POST',{query:q});visits.event('request');res.replaceChildren(empty('Request sent','The owner can review your request. Search again later for new links.'));info('Request sent')}catch(e){info(e.message);ask.disabled=false}},'primary');res.append(empty('No matching links yet','Try another search or request this resource.',ask));$('.content').scrollIntoView({block:'nearest'})}}
 catch(e){if(version===searchVersion){$('#resultTitle').textContent='Search';res.replaceChildren(empty('Could not search',e.message,button('Retry',()=>search(q),'primary')))}}finally{if(version===searchVersion)$('#searchBtn').disabled=false}}
$('#searchForm').onsubmit=e=>{e.preventDefault();search($('#query').value)};document.querySelectorAll('[data-query]').forEach(b=>b.onclick=()=>search(b.dataset.query));
let idx=0;for(const word of document.querySelectorAll('#welcome h1>*')){word.replaceChildren(...Array.from(word.textContent,c=>{let i=el('i','',c);i.style.setProperty('--n',idx++);return i}))}
const ask=$('#askForm'),A=ask.elements;
$('#ask').onclick=()=>{A.what.value=$('#query').value.slice(0,130);$('#askDlg').showModal()};
$('#askClose').onclick=()=>$('#askDlg').close();
ask.onsubmit=async e=>{e.preventDefault();const q=A.what.value.trim(),n=A.who.value.trim();if(q.length<3)return;try{await api('/api/request','POST',{query:q+(n?' — '+n:'')});visits.event('request',$('#shareVisit').checked?n:'');$('#askDlg').close();ask.reset();info('Request sent. Check the WebStore again later.')}catch(e){$('#askHelp').textContent=e.message}};
$('#ig').onclick=()=>{if(!ask.reportValidity())return;const msg='Hi Pranav, '+(A.who.value.trim()?'this is '+A.who.value.trim()+'. ':'')+'I need '+A.what.value.trim();copy(msg);window.open('https://ig.me/m/prnvrts','_blank','noopener');$('#askDlg').close()};
$('#clearResults').onclick=()=>{searchVersion++;$('#searchBtn').disabled=false;$('.content').hidden=true;$('#query').value='';$('#query').focus()};
$('#query').oninput=()=>{if(!$('#query').value)$('#clearResults').click()};


const compactSearch=matchMedia('(max-width:445px)');
const fullHint=$('#query').placeholder;
function fitSearchHint(){
  $('#query').placeholder=compactSearch.matches?'Files, folders or tags':fullHint;
}
compactSearch.addEventListener('change',fitSearchHint);
fitSearchHint();
