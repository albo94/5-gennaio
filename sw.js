// Tiene la pagina e i caratteri sul telefono: alla festa si apre anche senza rete.
const NOME='pacco22';
addEventListener('install',()=>skipWaiting());
addEventListener('activate',e=>e.waitUntil(clients.claim()));
addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET')return;
  if(r.mode==='navigate')e.respondWith(pagina(r));
  else if(new URL(r.url).hostname.startsWith('fonts.'))e.respondWith(caches.match(r).then(async c=>{
    if(c)return c; const x=await fetch(r), y=x.clone(); e.waitUntil(caches.open(NOME).then(d=>d.put(r,y))); return x}));
});
async function pagina(r){                       // rete se risponde entro 3 secondi, altrimenti la copia salvata
  const d=await caches.open(NOME);
  try{const x=await Promise.race([fetch(r),new Promise((_,no)=>setTimeout(no,3000))]); if(x.ok)await d.put('./',x.clone()); return x}
  catch{return await d.match('./')||Response.error()}
}
