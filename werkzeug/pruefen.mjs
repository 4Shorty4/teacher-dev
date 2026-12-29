// Wöchentliche Prüfung: sucht neue Apps bei teacher.dev, testet alle Links und macht fehlende Bildschirmfotos.
// Neue Einträge kommen mit "roh": true in daten/neu.json. Beschreibung und Lehrplan ergänzt danach daten/ergaenzt.json.
import fs from 'node:fs';
const D='daten/',lies=(f,d)=>{try{return JSON.parse(fs.readFileSync(D+f,'utf8'))}catch{return d}};
const zeilen=l=>'[\n'+l.map(x=>JSON.stringify(x)).join(',\n')+'\n]\n',schreib=(f,v)=>fs.writeFileSync(D+f,Array.isArray(v)?(v.length?zeilen(v):'[]\n'):JSON.stringify(v,null,1)+'\n');
const katalog=lies('katalog.json',[]),neu=lies('neu.json',[]),erg=lies('ergaenzt.json',[]),stand=lies('stand.json',{}),pruef=lies('pruefung.json',{}),bilder=lies('bilder.json',{}),technik=lies('technik.json',{});
const heute=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Berlin'}).format(new Date());
const UA='Mozilla/5.0 (compatible; teacher-dev-uebersicht/1.0; +https://github.com/4Shorty4/teacher-dev)';
export const norm=u=>{try{const x=new URL(u);return x.hostname.replace(/^www\./,'')+x.pathname.replace(/\/+$/,'')}catch{return''}};
const klar=s=>s.replace(/<(script|style|svg)[\s\S]*?<\/\1>/gi,' ').replace(/<[^>]+>/g,' ').replace(/&amp;/g,'&').replace(/&#0?39;|&apos;|&rsquo;/g,"'").replace(/&quot;/g,'"').replace(/&nbsp;/g,' ').replace(/&#(\d+);/g,(_,n)=>String.fromCodePoint(+n)).replace(/&\w+;/g,' ').replace(/\s+/g,' ').trim();
const hol=async(u,ms=25000)=>{const r=await fetch(u,{headers:{'user-agent':UA,accept:'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8'},redirect:'follow',signal:AbortSignal.timeout(ms)});return{ok:r.ok,status:r.status,text:r.ok?await r.text():'',url:r.url}};
const anker=(h,basis)=>[...h.matchAll(/<a\b[^>]*?href\s*=\s*["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi)].map(m=>{let u='';try{u=new URL(m[1].replace(/&amp;/g,'&'),basis).href}catch{}return{u,t:klar(m[2])}}).filter(a=>a.u);
const meta=(h,n)=>klar((h.match(new RegExp(`<meta[^>]+(?:name|property)=["']${n}["'][^>]*content=["']([^"']*)["']`,'i'))||h.match(new RegExp(`<meta[^>]+content=["']([^"']*)["'][^>]*(?:name|property)=["']${n}["']`,'i'))||[])[1]||'');
// Tagesübersicht: auf jeden Tageslink folgen die Links zur App
export const tageLesen=h=>{const o=[];let akt=null;for(const a of anker(h,'https://www.teacher.dev/daily')){const m=a.u.match(/teacher\.dev\/daily\/(\d{4}-\d\d-\d\d)/);if(m){if(akt&&akt.tag==m[1]){if(a.t.length>akt.titel.length)akt.titel=a.t}else{akt={tag:m[1],titel:a.t,links:[]};o.push(akt)}}else if(akt&&(/teacher\.dev\/apps\/[\w-]+/.test(a.u)||!/teacher\.dev|instagram|tiktok|youtube|github|mailto:/.test(a.u)))akt.links.push(a.u)}return o.filter(x=>x.links.length)};
const SEITEN=[['mathfigures.com','mf-',['Mathe']],['physicsfigures.com','pf-',['Physik']],['chemistryfigures.com','cf-',['Chemie']],['biologyfigures.com','bf-',['Biologie']],['earthsciencefigures.com','ef-',['Erdkunde']],['computersciencefigures.com','if-',['Informatik']],['econfigures.com','wf-',['Wirtschaft']],['tinysims.com','ts-',['Biologie']]];
// Querverweise und Rubriken, die keine eigenen Einträge sind
const IGNOR=new Set(['cf-length-reading','cf-nuclide-notation','pf-nuclide-notation','pf-half-life-graph','pf-temperature-reading','pf-coordinate-grid','mf-vector-diagram','ts-science','ts-social-studies']);
const KEINE=/^(about|privacy|reuse|settings|terms|contact|support|llms|sitemap|robots|feedback|examples|linking|embed|index)/;
const fachVon=s=>/math|algebra|geometr|fraction|equation|graph|multipl|divis|number|angle|decimal|percent/i.test(s)?['Mathe']:/physic|force|circuit|motion|wave|energy|optic/i.test(s)?['Physik']:/chem|molecul|atom|reaction/i.test(s)?['Chemie']:/biolog|cell|ecolog|animal|plant|genetic/i.test(s)?['Biologie']:/geograph|map|earth|weather|climate/i.test(s)?['Erdkunde']:/history|timeline|civic/i.test(s)?['Geschichte']:/spell|phonic|vocab|reading|writing|grammar|word/i.test(s)?['Englisch']:/music|instrument/i.test(s)?['Musik']:/\bart\b|draw|color/i.test(s)?['Kunst']:/autis|special ed|speech|iep|aac/i.test(s)?['Förderung']:['Alle Fächer'];
const grafik={ph:'Material und Prüfen',g:'Folie oder Ausdruck',a:'Sofort einsetzbar',z:'Nur Vorbereitung',nv:'Alle Niveaus',e:'Grafik für Tests und Arbeitsblätter',sp:'Englisch, Beschriftung änderbar',k:'Keine Anmeldung nötig'};
const inter={ph:'Üben',g:'Schülergeräte',a:'Kurz einrichten',z:'Übungsphase',nv:'Alle Niveaus',e:'Interaktiv für Schüler',sp:'Englisch',k:'Nicht angegeben'};
async function suchen(){
 const alle=[...katalog,...neu,...erg],urls=new Set(alle.map(a=>norm(a.u))),ids=new Set(alle.map(a=>a.id)),namen=new Set(alle.map(a=>(a.n||'').toLowerCase().replace(/ \(gesamtseite\)/,'')));
 const dazu=[],fehler=[];const rein=(id,a)=>{if(IGNOR.has(id)||ids.has(id)||urls.has(norm(a.u))||namen.has(a.n.toLowerCase()))return;ids.add(id);urls.add(norm(a.u));namen.add(a.n.toLowerCase());const x={id,...a,roh:true,lp:[],seit:heute};neu.push(x);dazu.push(x)};
 let kern=0;const tagZu={};
 try{const r=await hol('https://www.teacher.dev/daily');const l=tageLesen(r.text);if(!l.length)throw Error('keine Tage erkannt');kern++;
  for(const d of [...l].reverse())for(const u of d.links)tagZu[norm(u)]??=d;
  for(const d of l)for(const u of d.links){if(/teacher\.dev\/apps\//.test(u)||urls.has(norm(u))||new URL(u).pathname.length>1&&SEITEN.some(s=>norm(u).startsWith(s[0])))continue;
   let n=new URL(u).hostname.replace(/^www\./,'').split('.')[0],b='';try{const p=await hol(u);n=klar((p.text.match(/<title[^>]*>([\s\S]*?)<\/title>/i)||[])[1]||n).split(/ [|–—-] /)[0]||n;b=meta(p.text,'description')}catch{}
   rein(new URL(u).hostname.replace(/^www\./,'').split('.')[0],{n,u:u.replace(/\/$/,''),d:b||d.titel,f:fachVon(d.titel+' '+b),t:'Neu gefunden',tag:d.tag,...inter})}
 }catch(e){fehler.push('Tagesübersicht: '+e.message)}
 try{const r=await hol('https://www.teacher.dev/apps');const s=[...new Set(anker(r.text,'https://www.teacher.dev/apps').map(a=>a.u.match(/teacher\.dev\/apps\/([\w-]+)\/?$/)?.[1]).filter(Boolean))];if(s.length<20)throw Error('nur '+s.length+' Apps erkannt');kern++;
  for(const x of s){if(ids.has(x)||urls.has('teacher.dev/apps/'+x))continue;const p=await hol(`https://www.teacher.dev/apps/${x}/`);const n=klar((p.text.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)||[])[1]||x);const v=anker(p.text,p.url).find(a=>/visit app|open app|try it/i.test(a.t));const b=meta(p.text,'description');const d=tagZu['teacher.dev/apps/'+x];
   if(v&&urls.has(norm(v.u))){ids.add(x);continue}rein(x,{n,u:v?.u||`https://www.teacher.dev/apps/${x}/`,d:/solve real problems/.test(b)?d?.titel||n:b||n,f:fachVon(b+' '+(d?.titel||'')+' '+n),t:'Neu gefunden',tag:d?.tag,...inter})}
 }catch(e){fehler.push('Galerie: '+e.message)}
 for(const[h,pre,f]of SEITEN)try{const r=await hol(`https://${h}/`);if(!r.ok)throw Error(r.status);const m=new Map();for(const a of anker(r.text,r.url)){const x=new URL(a.u);const p=x.pathname.replace(/^\/|\/$/g,'');if(x.hostname.replace(/^www\./,'')!=h||!p||p.includes('/')||p.includes('.')||KEINE.test(p))continue;if(a.t.length>(m.get(p)||'').length)m.set(p,a.t)}
  for(const[p,txt]of m){const n=p.split('-').map(w=>w[0].toUpperCase()+w.slice(1)).join(' ');rein(pre+p,{n:pre=='ts-'?'Tiny Sims: '+n:n,u:`https://${h}/${p}`,d:txt||n,f,t:'Neu gefunden',...(pre=='ts-'?inter:grafik)})}
 }catch(e){fehler.push(h+': '+e.message)}
 return{dazu,fehler,kern}}
async function links(){const alle=new Map();[...katalog,...neu].forEach(a=>alle.set(a.id,a));erg.forEach(a=>alle.set(a.id,{...alle.get(a.id),...a}));const l=[...alle.values()].filter(a=>a.u&&!a.weg);let i=0,kaputt=0;
 const einer=async()=>{while(i<l.length){const a=l[i++];let ok=false;for(let v=0;v<3&&!ok;v++){try{const r=await hol(a.u,20000);ok=r.ok||[401,403,405,429].includes(r.status)}catch{}if(!ok&&v<2)await new Promise(r=>setTimeout(r,v?60000:3000))}if(ok)delete pruef[a.id];else{pruef[a.id]=(pruef[a.id]||0)+1;kaputt++;console.log('nicht erreichbar:',a.id,a.u)}}};
 await Promise.all(Array.from({length:6},einer));
 if(kaputt>l.length*.4){console.log('Zu viele Fehler, vermutlich Netzproblem: Ergebnis verworfen');return l}
 schreib('pruefung.json',pruef);schreib('links.json',Object.fromEntries(Object.entries(pruef).filter(([,n])=>n>=1).map(([k])=>[k,1])));console.log(l.length,'Links geprüft,',kaputt,'gestört');return l}
// Öffnet jede App einmal wie ein deutscher Browser: Foto, Sprache, Cookies und fremde Server festhalten
async function fotos(l){const messen=a=>!/^(mf|pf|cf|bf|ef|if|wf)-/.test(a.id);const o=l.filter(a=>!pruef[a.id]&&(!a.img&&!bilder[a.id]||messen(a)&&!technik[a.id])).slice(0,+process.env.FOTOS||120);if(!o.length)return;const{chromium}=await import('playwright-core'),sharp=(await import('sharp')).default;const b=await chromium.launch({channel:'chrome'});let i=0;
 const einer=async()=>{while(i<o.length){const a=o[i++];const c=await b.newContext({viewport:{width:1280,height:853},locale:'de-DE'});const p=await c.newPage();
  try{let ziel=a.u;if(/teacher\.dev\/apps\//.test(ziel)){const h=await hol(ziel);ziel=anker(h.text,h.url).find(x=>/visit app|open app/i.test(x.t))?.u||ziel}
   const eigen=new URL(ziel).hostname.replace(/^www\./,''),fremd=new Set();p.on('request',r=>{try{const h=new URL(r.url()).hostname.replace(/^www\./,'');if(h&&h!=eigen&&!h.endsWith('.'+eigen))fremd.add(h)}catch{}});
   await p.goto(ziel,{waitUntil:'load',timeout:35000});await p.waitForTimeout(3500);
   if(!a.img){const s=await p.screenshot({type:'png'});await sharp(s).resize(720).webp({quality:76}).toFile(`bilder/${a.id}.webp`);bilder[a.id]=`bilder/${a.id}.webp`}
   technik[a.id]={ziel,sprache:await p.evaluate(()=>document.documentElement.lang),cookies:(await c.cookies()).map(x=>x.name+'@'+x.domain.replace(/^\./,'')+(x.expires>0?' '+Math.max(1,Math.round((x.expires-Date.now()/1000)/86400))+' T':' Sitzung')),fremd:[...fremd].sort(),stand:heute};console.log('geöffnet',a.id)}catch(e){console.log('nicht geöffnet',a.id,e.message.split('\n')[0])}await c.close()}};
 await Promise.all([einer(),einer(),einer()]);await b.close();schreib('bilder.json',bilder);schreib('technik.json',technik)}
if(process.argv[1]?.endsWith('pruefen.mjs')){
 const{dazu,fehler,kern}=await suchen();console.log(dazu.length,'neu:',dazu.map(a=>a.n).join(', ')||'–');fehler.forEach(f=>console.log('::warning::'+f));
 if(dazu.length)schreib('neu.json',neu);const l=await links();await fotos(l).catch(e=>console.log('::warning::Fotos: '+e.message));
 if(kern==2)schreib('stand.json',{geprueft:heute,neu:dazu.length?dazu.map(a=>a.n):stand.neu||[]});
 if(process.env.GITHUB_STEP_SUMMARY)fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY,`${dazu.length} neue Einträge\n\n${dazu.map(a=>`- [${a.n}](${a.u})`).join('\n')}\n`);
 if(kern<2)process.exitCode=1}
