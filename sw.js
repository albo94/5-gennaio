// Tiene la pagina e i caratteri sul telefono: alla festa si apre anche senza rete.
const NOME='pacco22';
addEventListener('install',()=>skipWaiting());
addEventListener('activate',e=>e.waitUntil(clients.claim()));
addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET')return;
  const u=new URL(r.url), qui=new URL('./',location.href);
  if(r.mode==='navigate'){if(u.origin===qui.origin&&[qui.pathname,qui.pathname+'index.html'].includes(u.pathname))e.respondWith(pagina())}
  else if(u.hostname.startsWith('fonts.'))e.respondWith(caches.match(r).then(async c=>{
    if(c)return c; const x=await fetch(r), y=x.clone(); e.waitUntil(caches.open(NOME).then(d=>d.put(r,y))); return x}));
});
// Chiede sempre se c'è una versione nuova; se la rete non risponde entro 3 secondi usa la copia salvata.
// La copia la cambia la pagina stessa (TUTTO in sito.html), solo quando ha già scaricato tutti i pezzi nuovi.
async function pagina(){
  const salvata=await (await caches.open(NOME)).match('./');
  try{const x=await Promise.race([fetch('./',{cache:'no-cache'}),new Promise((_,no)=>{if(salvata)setTimeout(no,3000)})]); if(x.ok||!salvata)return x}catch{}
  return salvata||Response.error();
}
