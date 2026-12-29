// Prüft alle Einträge vor dem Hochladen: node werkzeug/daten-pruefen.mjs
import fs from 'node:fs';
const l=f=>JSON.parse(fs.readFileSync('daten/'+f,'utf8'));
const W={e:['Grafik für Tests und Arbeitsblätter','Interaktiv für Schüler','Arbeitsblatt oder Test bauen','Klasse organisieren'],ph:['Einstieg und Erklären','Üben','Wiederholen und Spielen','Material und Prüfen','Organisieren'],g:['Board oder Beamer','Board und Schülergeräte','Schülergeräte','Lehrergerät','Folie oder Ausdruck'],a:['Sofort einsetzbar','Kurz einrichten','Braucht Vorbereitung'],z:['5 bis 10 Minuten','Übungsphase','Ganze Stunde','Läuft nebenbei','Nur Vorbereitung'],nv:['Eher zur Unterstützung','Alle Niveaus','Eher anspruchsvoll'],sp:['Auch auf Deutsch','Englisch','Englisch, Beschriftung änderbar','Englisch, Spanisch, Französisch'],k:['Keine Anmeldung nötig','Kein Konto, aber Name nötig','Konto oder Klassencode','Nicht angegeben']};
const F=['Mathe','Physik','Biologie','Chemie','Erdkunde','Informatik','Englisch','Deutsch','Wirtschaft','Geschichte','Kunst','Musik','Alltag','Förderung','Alle Fächer'];
const LP=Object.fromEntries(l('lehrplan.json').map(x=>[x.id,x])),m=new Map();for(const d of ['katalog.json','neu.json','ergaenzt.json'])for(const a of l(d))m.set(a.id,{...m.get(a.id),...a});
const fehler=[],offen=[];const urls=new Map();
for(const a of m.values()){const f=t=>fehler.push(a.id+': '+t);if(a.weg)continue;if(!a.n||!a.d)f('Name oder Beschreibung fehlt');if(!/^https:\/\//.test(a.u||''))f('Adresse fehlt');
 const u=(a.u||'').replace(/^https:\/\/(www\.)?|\/$/g,'');if(urls.has(u))f('gleiche Adresse wie '+urls.get(u));urls.set(u,a.id);
 if(!Array.isArray(a.f)||!a.f.length||a.f.some(x=>!F.includes(x)))f('Fach '+a.f);for(const k in W)if(!W[k].includes(a[k]))f(k+' = '+a[k]);
 if(a.roh){offen.push(a.id);continue}
 if(!Array.isArray(a.ds)||!['gruen','gelb','rot','offen'].includes(a.ds[0])||!a.ds[1])f('Datenschutz');
 for(const x of a.lp||[]){if(!Array.isArray(x)||!LP[x[0]])f('Lehrplan '+x);else{if(!['w','s'].includes(x[1]))f('Lehrplan '+x+': w oder s fehlt');if(x[2]&&!/^([5-9]|1[0-3])$/.test(x[2]))f('Klasse '+x[2]);if(!LP[x[0]].f.some(y=>a.f.includes(y))&&LP[x[0]].l!='N')f('Lehrplan '+x[0]+' passt nicht zum Fach')}}
 if(a.t=='Kräfte und Hebel'){if((a.lp||[]).some(x=>/^po-/.test(x[0])))f('Kräfte und Hebel gehören nicht in die Oberstufe');if(!(a.lp||[]).some(x=>x[2]=='10'))f('Kräfte und Hebel brauchen Klasse 10')}}
console.log(m.size,'Einträge,',offen.length,'noch nicht eingeordnet'+(offen.length?': '+offen.join(', '):''));if(fehler.length){console.log('FEHLER\n'+fehler.join('\n'));process.exit(1)}console.log('Alles in Ordnung');
