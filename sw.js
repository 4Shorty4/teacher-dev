// Offline-Fähigkeit: Seite und Daten zuerst aus dem Netz, sonst aus dem Speicher. Bilder und Schriften zuerst aus dem Speicher.
const N='teacher-dev-2',KERN=['./','stil.css','app.js','zeichnungen.js','qr.js','manifest.webmanifest','daten/katalog.json','daten/lehrplan.json','daten/neu.json','daten/ergaenzt.json','daten/links.json','daten/bilder.json','daten/technik.json','daten/stand.json'];
self.addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>Promise.all(KERN.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('teacher-dev-')&&x!=N).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!='GET'||u.origin!=location.origin||!u.href.startsWith(self.registration.scope))return;
 const fest=/\/(bilder|schriften|icons)\//.test(u.pathname);
 const netz=()=>fetch(r,fest?{}:{cache:'no-cache'}).then(a=>{if(a.ok){const k=a.clone();caches.open(N).then(c=>c.put(r,k))}return a});
 e.respondWith(fest?caches.match(r).then(a=>a||netz()):netz().catch(()=>caches.match(r,{ignoreSearch:true}).then(a=>a||caches.match('./'))))});
