'use strict';
const $=s=>document.querySelector(s), el=(tag,cls,str)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(str!==undefined)x.textContent=str;return x};
let toastTimer;
const info=(msg)=>{const x=$('#toast');x.textContent=msg;x.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>x.classList.remove('show'),3600)};
async function api(path,method='GET',data){const opt={method,credentials:'omit',cache:'no-store'};if(data!==undefined){opt.body=JSON.stringify(data);opt.headers={'Content-Type':'application/json'}}const r=await fetch('https://pranav-drive-shelf.smootharch2048.chatgpt.site'+path,opt),v=await r.json();if(!r.ok)throw Error(v.error||'Request failed.');return v}
function drive(u){try{const p=new URL(u);const id=p.pathname.match(/\/(?:d|folders)\/([\w-]+)/)?.[1]||p.searchParams.get('id');if(p.protocol!=='https:'||!['drive.google.com','docs.google.com'].includes(p.hostname)||!id||!/^[\w-]+$/.test(id))return null;return {id,type:p.pathname.includes('/folders/')?'Folder':p.pathname.startsWith('/document')?'Doc':p.pathname.startsWith('/spreadsheets')?'Sheet':p.pathname.startsWith('/presentation')?'Slides':'File'}}catch{return null}}
function button(label,fn,cls){const b=el('button',cls,label);b.type='button';b.addEventListener('click',fn);return b}
function openLink(label,url){const a=el('a','',label);a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a}
async function copy(url){try{await navigator.clipboard.writeText(url);info('Link copied')}catch{const t=el('textarea');t.value=url;document.body.append(t);t.select();try{document.execCommand('copy');info('Link copied')}catch{info('Copy failed. Open the link to copy it.')}t.remove()}}
const icons={Folder:'▰',Doc:'D',Sheet:'▦',Slides:'▤',File:'▧'};
function card(i,n,manage){const c=el('article','card');c.style.setProperty('--i',Math.min(n,15));const coverBox=el('div','cover '+i.type);coverBox.append(el('span','glyph',icons[i.type]||'▧'));
 const d=drive(i.url); if(i.img||d){const img=el('img');img.alt='';img.loading='lazy';img.referrerPolicy='no-referrer';img.src=i.img||'https://drive.google.com/thumbnail?sz=w500&id='+encodeURIComponent(d.id);img.onerror=()=>img.remove();coverBox.append(img)}
 coverBox.append(el('span','type-pill',i.type));c.append(coverBox);
 const body=el('div','card-content');body.append(el('h3','',i.name));const meta=el('div','meta');meta.append(el('span','',i.size||'Size not listed'));if(manage&&i.fav)meta.append(el('span','','★ Favourite'));body.append(meta);if(i.note)body.append(el('p','',i.note));if(i.tags){const tags=el('div');i.tags.split(',').map(x=>x.trim()).filter(Boolean).slice(0,8).forEach(t=>tags.append(el('span','tag',t)));body.append(tags)}c.append(body);
 const acts=el('div','actions');acts.append(openLink('Open link',i.url),button('Copy',()=>copy(i.url)));if(i.type==='File'&&d){const u=new URL(i.url);const key=u.searchParams.get('resourcekey');const dl='https://drive.google.com/uc?export=download&id='+encodeURIComponent(d.id)+(key?'&resourcekey='+encodeURIComponent(key):'');acts.append(openLink('Download',dl))}
 if(manage)manage(acts,i);
 c.append(acts);return c}
function empty(title,desc,action){const x=el('div','idle'),icon=el('div','idle-icon','⌕'),body=el('div');body.append(el('strong','',title),el('p','',desc));x.append(icon,body);if(action)x.append(action);return x}
