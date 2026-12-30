
(()=> {
const keys={saved:'safarly.saved.v51',trips:'safarly.trips.v5',currency:'safarly.currency.v5'};
const read=(k,f)=>{try{return JSON.parse(localStorage.getItem(k)||'null')??f}catch{return f}};
const valid=v=>Array.isArray(v)?v.filter(x=>x&&typeof x.title==='string'&&typeof x.details==='string'):[];
let saved=valid(read(keys.saved,[])),trips=valid(read(keys.trips,[]));
const legacy=read('safarly.saved.v4',[]);if(!saved.length&&Array.isArray(legacy))saved=legacy.filter(x=>typeof x==='string').map(title=>({title,details:'Legacy saved example'}));
const nav=document.querySelector('nav.bottom'),res=document.getElementById('results'),currency=document.getElementById('currency');
const d=document.createElement('dialog');d.style.width='min(92vw,520px)';d.setAttribute('aria-labelledby','account-title');document.body.append(d);
const el=(tag,t)=>{const x=document.createElement(tag);x.textContent=t;return x};
const btn=(t,fn)=>{const b=el('button',t);b.type='button';b.style.margin='5px';b.onclick=fn;return b};
const persist=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
function show(name){d.replaceChildren();const h=el('h2',name);h.id='account-title';d.append(h,el('p','Demo only. No confirmed bookings or payments. Data stays on this device.'));
if(name==='Saved'||name==='My trip drafts'){const arr=name==='Saved'?saved:trips,k=name==='Saved'?keys.saved:keys.trips;if(!arr.length)d.append(el('p','Nothing saved yet.'));arr.forEach((v,i)=>{const a=el('article','');a.append(el('strong',v.title),el('p',v.details),btn('Remove',()=>{arr.splice(i,1);const ok=persist(k,arr);show(name);if(!ok)d.append(el('p','Device storage unavailable.'))}));d.append(a)})}
if(name==='Profile'){d.append(el('p','Guest profile. Sign-in is not connected.'),btn('Language & currency',()=>{d.close();document.getElementById('localeDialog').showModal()}),btn('Clear local data',()=>{if(!confirm('Remove saved offers, drafts and currency from this device?'))return;try{[...Object.values(keys),'safarly.saved.v4'].forEach(k=>localStorage.removeItem(k));location.reload()}catch{d.append(el('p','Could not clear device storage.'))}}))}
d.append(btn('Close',()=>d.close()));if(!d.open)d.showModal()}
nav.querySelectorAll('button').forEach((b,i)=>{b.removeAttribute('onclick');b.addEventListener('click',()=>{if(i===0)window.scrollTo({top:0,behavior:'smooth'});else if(i===2)document.getElementById('qiblaDialog').showModal();else show(['Explore','Saved','Qibla','My trip drafts','Profile'][i])})});
new MutationObserver(()=>{res.querySelectorAll('.result-item').forEach(a=>{if(a.dataset.actionsReady)return;a.dataset.actionsReady='1';const title=(res.querySelector('h2')?.textContent||'Travel')+' · '+a.querySelector('strong').textContent;const details=[...res.children].filter(x=>x.tagName==='P').map(x=>x.textContent).join(' | ');for(const [arr,k,label] of [[saved,keys.saved,'Save offer'],[trips,keys.trips,'Add trip draft']]){const exists=()=>arr.some(x=>x.title===title&&x.details===details);const b=btn(exists()?'Saved ✓':label,()=>{if(!exists())arr.push({title,details});b.textContent=persist(k,arr)?'Saved ✓':'Saved for this session only'});a.append(b)}})}).observe(res,{childList:true,subtree:true});
try{const v=localStorage.getItem(keys.currency);if([...currency.options].some(o=>o.value===v)){currency.value=v;currency.dispatchEvent(new Event('change'))}}catch{}
currency.addEventListener('change',()=>{try{localStorage.setItem(keys.currency,currency.value)}catch{}});
})();
