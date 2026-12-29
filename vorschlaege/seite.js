{
const D=window.DATEN,$=(q,e=document)=>e.querySelector(q),$$=(q,e=document)=>[...e.querySelectorAll(q)],T=Object.fromEntries(D.map(d=>[d.k,d])),KEY='hausauswahl';
const EINL={
 E:'Die Fassade rund um die Haustür. Nummer 0 ist der bisherige Vorschlag.',
 W:'Die Giebelseite zur Hecke. Wo jetzt die Seitentür ist, seht ihr überall ein Fenster, weil eure Küchenanordnung D dort die Spüle hat.',
 D:'Eure Anordnung D mit dem Herd weiter oben, in 21 Stilen. Die Hochschränke bleiben immer hell.',
 T:'Die Wand hinter dem Fernseher im Wohnzimmer. Nummer 0 ist der jetzige Stand.'};
const PAKETE=[
 {n:'Stein und dunkles Holz',t:'Der Terrassenstein zieht sich ums Haus und kommt im Wohnzimmer wieder.',w:{E:21,W:25,D:9,T:5}},
 {n:'Helles Holz und Licht',t:'Freundlich und modern, abends stimmungsvoll beleuchtet.',w:{E:16,W:5,D:3,T:1}},
 {n:'Schlicht und grün',t:'Am wenigsten Aufwand: Putz bleibt, Eichentür und Pflanzen machen den Unterschied.',w:{E:33,W:18,D:4,T:3}}];
const FRAGEN=[
 ['holzfeld','Holzfeld zwischen den Balkontüren?','Lockert die große Putzfläche im Obergeschoss auf.'],
 ['untersicht','Unterseite des Balkons in Holz?','Macht den Essplatz auf der Terrasse gemütlicher.'],
 ['baum','Hausbaum mit Beet an der Terrasse?','Bringt Schatten und etwas Höhe in den Garten.'],
 ['module','6 Solarmodule am Norddach weglassen?','77 statt 83 Module sind 34,65 kWp. Damit bleibt die Anlage unter der 35-kWp-Grenze bei der Einkommensteuer. Bitte steuerlich noch bestätigen lassen.']];
const FERTIG=[
 ['stein','Naturstein an der Terrasse','Variante A: zwei Felder zwischen den Terrassentüren'],
 ['putz','Putz in warmem Cremeweiß','Statt Reinweiß, am ganzen Haus'],
 ['licht','Lichtkonzept','Lichtlinien am Balkon, Streiflicht auf dem Stein, Strahler an den Bäumen'],
 ['sichtschutz','Sichtschutz für die Wärmepumpe','Holzlamellen. Den nötigen Abstand für die Luft muss der Installateur bestätigen.'],
 ['plan','Küche: Anordnung D','Rundum mit Theke, Herd weiter oben. Die Seitentür wird zum Fenster, das muss in den Plan.'],
 ['dusche','Dusche im oberen WC','1,20 × 0,97 m, dafür fällt der Hochschrank weg'],
 ['solar','Photovoltaik','Haus, Gartensauna und Carport, zusammen 37,35 kWp'],
 ['batterie','Batterie mit 50 kWh','Eigener Raum im Keller']];
// ---------------------------------------------------------------- Zustand
const neu=()=>({w:{},m:Object.fromEntries(D.map(d=>[d.k,[]])),f:{},n:''});
let Z=neu(),fremd=null;
const gibt=(k,n)=>T[k].v.find(v=>v.n===n&&v.b.length);
function pruefe(o){const z=neu();if(!o||typeof o!=='object')return z;for(const d of D){if(gibt(d.k,o.w?.[d.k]))z.w[d.k]=o.w[d.k];if(Array.isArray(o.m?.[d.k]))z.m[d.k]=[...new Set(o.m[d.k])].filter(n=>gibt(d.k,n))}for(const [f] of FRAGEN)if(['ja','nein'].includes(o.f?.[f]))z.f[f]=o.f[f];if(typeof o.n==='string')z.n=o.n.slice(0,3000);return z}
try{Z=pruefe(JSON.parse(localStorage.getItem(KEY)))}catch{}
const leer=z=>!Object.keys(z.w).length&&!Object.keys(z.f).length&&!z.n&&D.every(d=>!z.m[d.k].length);
const sichern=()=>{try{localStorage.setItem(KEY,JSON.stringify(Z))}catch{}};
const kurz=z=>encodeURIComponent(JSON.stringify(z)),lies=()=>{const m=location.hash.match(/^#auswahl=(.+)$/);if(!m)return null;try{return pruefe(JSON.parse(decodeURIComponent(m[1])))}catch{return null}};
// ---------------------------------------------------------------- Bausteine
const pfad=(k,n,a)=>`bilder/${T[k].ordner}/${a==='k'?'k'+n:n+'-'+a}.webp`,name=(k,n)=>`${k}${n} ${gibt(k,n).t}`;
const el=(t,o={},...c)=>{const e=document.createElement(t);for(const [k,v] of Object.entries(o)){if(k==='on')for(const [a,b] of Object.entries(v))e.addEventListener(a,b);else if(k in e&&k!=='list')e[k]=v;else e.setAttribute(k,v)}e.append(...c.filter(x=>x!=null&&x!==false));return e};
let uhr;function melde(t,zurueck){const m=$('#meldung');m.replaceChildren(el('span',{textContent:t}));if(zurueck)m.append(el('button',{type:'button',textContent:'Rückgängig',on:{click(){Z=zurueck;alles();m.classList.remove('an')}}}));m.classList.add('an');clearTimeout(uhr);uhr=setTimeout(()=>m.classList.remove('an'),zurueck?7000:3200)}
const kopie=()=>JSON.parse(JSON.stringify(Z)),AUFW=['','gering','mittel','hoch'];
const B={};      // je Thema: aktuelle Variante, Ansicht, Filter
for(const d of D)B[d.k]={n:Z.w[d.k]??(gibt(d.k,d.tipp[0])?d.tipp[0]:d.v.find(v=>v.b.length)?.n),a:d.an[0][0],f:'Alle'};
const sicht=k=>{const b=B[k],f=b.f;return T[k].v.filter(v=>v.b.length&&(f==='Alle'||(f==='Gemerkt'?Z.m[k].includes(v.n):v.g===f)))};
function geh(k,s){const L=sicht(k).length?sicht(k):T[k].v.filter(v=>v.b.length),i=L.findIndex(v=>v.n===B[k].n);B[k].n=L[(i+s+L.length)%L.length].n;zeig(k,true)}
function merke(k,n){const a=kopie(),i=Z.m[k].indexOf(n);i<0?Z.m[k].push(n):Z.m[k].splice(i,1);Z.m[k].sort((x,y)=>x-y);alles();if(i<0)melde(`${k}${n} gemerkt`,a)}
function nimm(k,n){const a=kopie();if(Z.w[k]===n)delete Z.w[k];else Z.w[k]=n;alles();if(Z.w[k]===n)melde(`${T[k].name}: ${name(k,n)} gewählt`,a)}
const ansicht=(k,v)=>v.b.includes(B[k].a)?B[k].a:v.b[0];
// ---------------------------------------------------------------- Themen
for(const d of D){
 const k=d.k,s=el('section',{id:d.ordner});s.innerHTML=`<div class="kopfzeile"><h2></h2><span class="status"></span></div><p></p><div class="wahl"><div class="buehne"><div class="bild"><img alt=""><button type="button" class="pfeil l" aria-label="Vorherige Variante">‹</button><button type="button" class="pfeil r" aria-label="Nächste Variante">›</button><div class="an" role="group" aria-label="Ansicht"></div></div><div class="info"><div><h3></h3><p></p></div><div class="tat"><button type="button" class="merk"></button><button type="button" class="nimm haupt"></button></div></div></div><div><div class="filter" role="group" aria-label="Filter"></div><div class="klein"></div></div></div><div class="vergleich"></div>`;
 $('h2',s).textContent=d.name;$('p',s).textContent=EINL[k];$('#themen').append(s);
 $('.l',s).onclick=()=>geh(k,-1);$('.r',s).onclick=()=>geh(k,1);$('.merk',s).onclick=()=>merke(k,B[k].n);$('.nimm',s).onclick=()=>nimm(k,B[k].n);
 const bild=$('.bild',s);wische(bild,r=>geh(k,r));$('.bild>img',s).onclick=()=>grossThema(k);
 for(const g of ['Alle',...new Set(d.v.map(v=>v.g)),'Gemerkt'])$('.filter',s).append(el('button',{type:'button',on:{click(){B[k].f=g;const L=sicht(k);if(L.length&&!L.some(v=>v.n===B[k].n))B[k].n=L[0].n;zeig(k)}},'data-f':g}));
}
function wische(e,f){let x=null,y=0;e.addEventListener('touchstart',t=>{x=t.touches.length===1?t.touches[0].clientX:null;y=t.touches[0].clientY},{passive:true});e.addEventListener('touchend',t=>{if(x===null)return;const q=t.changedTouches[0],dx=q.clientX-x;if(Math.abs(dx)>45&&Math.abs(dx)>1.6*Math.abs(q.clientY-y))f(dx<0?1:-1);x=null},{passive:true})}
function zeig(k,rolle){
 const d=T[k],b=B[k],s=$('#'+d.ordner),v=gibt(k,b.n);if(!v)return;const a=ansicht(k,v),i=$('.bild>img',s),src=pfad(k,v.n,a);if(i.getAttribute('src')!==src)i.src=src;i.alt=`${v.t}, ${d.an.find(x=>x[0]===a)[1]}`;
 $('.bild',s).classList.toggle('hoch',k==='E'&&a!=='abend');
 $('.an',s).replaceChildren(...d.an.filter(x=>v.b.includes(x[0])).map(x=>el('button',{type:'button',textContent:x[1],ariaPressed:String(x[0]===a),on:{click(){b.a=x[0];zeig(k)}}})));
 $('h3',s).textContent=name(k,v.n);$('.info p',s).replaceChildren(v.u,...(v.a?[' · ',el('span',{className:'aufwand',textContent:'Aufwand '+AUFW[v.a]})]:[]));
 const m=Z.m[k].includes(v.n),g=Z.w[k]===v.n,M=$('.merk',s),N=$('.nimm',s);M.textContent=m?'★ Gemerkt':'☆ Merken';M.ariaPressed=String(m);N.textContent=g?'✓ Gewählt':'Das nehmen wir';N.ariaPressed=String(g);
 const st=$('.status',s);st.textContent=Z.w[k]!==undefined?'Gewählt: '+name(k,Z.w[k]):'Noch offen';st.classList.toggle('ja',Z.w[k]!==undefined);
 for(const f of $$('.filter button',s)){const n=f.dataset.f,z=n==='Alle'?d.v.filter(v=>v.b.length).length:n==='Gemerkt'?Z.m[k].length:0;f.textContent=n==='Alle'?`Alle ${z}`:n==='Gemerkt'?`★ Gemerkt ${z||''}`:n;f.ariaPressed=String(b.f===n)}
 const L=sicht(k),box=$('.klein',s),alt=box.dataset.l,jetzt=L.map(v=>v.n).join();
 if(alt!==jetzt){box.dataset.l=jetzt;box.replaceChildren(...L.map(v=>el('button',{type:'button','data-n':v.n,on:{click(){b.n=v.n;zeig(k);const r=$('.bild',s).getBoundingClientRect();if(r.top<40||r.bottom>innerHeight+60)$('.wahl',s).scrollIntoView({block:'start'})}}},el('img',{loading:'lazy',src:pfad(k,v.n,'k'),alt:'',width:360,height:240}),el('span',{},el('b',{textContent:k+v.n}),v.t),el('div',{className:'marke'}))));if(!L.length)box.append(el('p',{className:'leer',textContent:'Noch nichts gemerkt. Tippt bei einer Variante auf „Merken“, dann seht ihr hier eure Favoriten nebeneinander.'}))}
 for(const e of $$('.klein button',s)){const n=+e.dataset.n,w=Z.w[k]===n;e.ariaCurrent=String(n===v.n);e.classList.toggle('dabei',w);$('.marke',e).replaceChildren(...[w&&el('i',{className:'g',textContent:'✓'}),Z.m[k].includes(n)&&el('i',{className:'s',textContent:'★'}),d.tipp.includes(n)&&el('i',{textContent:'Tipp'})].filter(Boolean));if(rolle&&n===v.n)box.scrollTo({left:e.offsetLeft-box.offsetLeft-box.clientWidth/2+e.clientWidth/2,top:e.offsetTop-box.offsetTop-box.clientHeight/2+e.clientHeight/2,behavior:'smooth'})}
 const V=b.f==='Gemerkt'&&L.length>1?L:[];$('.vergleich',s).classList.toggle('hoch',k==='E'&&b.a!=='abend');$('.vergleich',s).replaceChildren(...V.map(v=>el('figure',{},el('img',{src:pfad(k,v.n,ansicht(k,v)),alt:v.t,on:{click(){b.n=v.n;zeig(k);grossThema(k)}}}),el('figcaption',{},el('b',{textContent:name(k,v.n)}),el('button',{type:'button',textContent:Z.w[k]===v.n?'✓ Gewählt':'Das nehmen wir',className:'nimm'+(Z.w[k]===v.n?' haupt':''),ariaPressed:String(Z.w[k]===v.n),on:{click:()=>nimm(k,v.n)}})))));
}
// ---------------------------------------------------------------- Grossansicht
const G=$('#gross');let gk=null;
function gross(src,t,u){$('img',G).src=src;$('img',G).alt=t;$('b',G).textContent=t;$('.fuss span',G).textContent=u||'';$('.zurueck',G).hidden=$('.vor',G).hidden=!gk;if(!G.open)G.showModal()}
function grossThema(k){gk=k;const v=gibt(k,B[k].n);gross(pfad(k,v.n,ansicht(k,v)),name(k,v.n),v.u)}
const gg=r=>{if(gk){geh(gk,r);grossThema(gk)}};$('.zurueck',G).onclick=()=>gg(-1);$('.vor',G).onclick=()=>gg(1);$('.zu',G).onclick=()=>G.close();wische(G,gg);$('img',G).onclick=()=>G.close();
addEventListener('keydown',e=>{if(e.target.closest('textarea,input'))return;const r=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!r)return;if(G.open)gg(r);else{const k=D.find(d=>{const q=$(`#${d.ordner} .bild`).getBoundingClientRect();return q.top<innerHeight*.6&&q.bottom>innerHeight*.3})?.k;if(k){geh(k,r);e.preventDefault()}}});
// ---------------------------------------------------------------- Pakete, Fragen, Entschiedenes
$('#paketliste').append(...PAKETE.filter(p=>D.every(d=>gibt(d.k,p.w[d.k]))).map(p=>el('div',{className:'paket'},el('div',{className:'vier'},...D.map(d=>el('button',{type:'button',ariaLabel:`${d.name}: ${name(d.k,p.w[d.k])} groß ansehen`,on:{click(){B[d.k].n=p.w[d.k];B[d.k].f='Alle';zeig(d.k);grossThema(d.k)}}},el('img',{loading:'lazy',alt:'',src:pfad(d.k,p.w[d.k],'k')})))),el('h3',{textContent:p.n}),el('p',{},p.t+' ',el('span',{className:'leise',textContent:D.map(d=>d.name+' '+d.k+p.w[d.k]).join(', ')})),el('button',{type:'button',textContent:'Paket übernehmen',on:{click(){const a=kopie();Object.assign(Z.w,p.w);for(const d of D)B[d.k].n=p.w[d.k];alles();melde(`Paket „${p.n}“ übernommen`,a)}}}))));
$('#fragen').append(...FRAGEN.map(([f,t,u])=>el('div',{className:'frage','data-f':f},el('div',{},el('h3',{textContent:t}),el('p',{textContent:u})),el('div',{className:'antwort',role:'group',ariaLabel:t},...['ja','nein'].map(w=>el('button',{type:'button','data-w':w,textContent:w==='ja'?'Ja':'Nein',on:{click(){Z.f[f]===w?delete Z.f[f]:Z.f[f]=w;alles()}}}))))));
$('#fertigliste').append(...FERTIG.map(([b,t,u])=>el('figure',{},el('img',{loading:'lazy',src:`bilder/sonst/${b}.webp`,alt:t,on:{click(){gk=null;gross(`bilder/sonst/${b}.webp`,t,u)}}}),el('figcaption',{},el('b',{textContent:t}),el('p',{textContent:u})))));
$('#leiste').append(...[...D.map(d=>[d.ordner,d.name,d.k]),['ideen','Fragen'],['fertig','Entschieden'],['ergebnis','Eure Auswahl']].map(([h,t,k])=>el('a',{href:'#'+h,...(k?{'data-k':k}:{})},t)));
const wacht=new IntersectionObserver(L=>{for(const e of L)if(e.isIntersecting)for(const a of $$('#leiste a')){const h=a.getAttribute('href')==='#'+e.target.id;a.classList.toggle('hier',h);if(h){const l=$('#leiste');l.scrollTo({left:a.offsetLeft-l.clientWidth/2+a.clientWidth/2,behavior:'smooth'})}}},{rootMargin:'-35% 0px -60%'});for(const s of $$('main section'))wacht.observe(s);
// ---------------------------------------------------------------- Zusammenfassung
function alsText(){const o=['Unsere Auswahl'];for(const d of D){o.push(`${d.name}: ${Z.w[d.k]!==undefined?name(d.k,Z.w[d.k]):'noch offen'}`);const m=Z.m[d.k].filter(n=>n!==Z.w[d.k]);if(m.length)o.push(`  auch gemerkt: ${m.map(n=>name(d.k,n)).join(', ')}`)}for(const [f,t] of FRAGEN)o.push(`${t} ${Z.f[f]?Z.f[f]==='ja'?'Ja':'Nein':'noch offen'}`);if(Z.n.trim())o.push('Notizen: '+Z.n.trim());return o.join('\n')}
async function kopiere(t,m){try{await navigator.clipboard.writeText(t);melde(m)}catch{const a=el('textarea',{value:t});document.body.append(a);a.select();const g=document.execCommand('copy');a.remove();melde(g?m:'Kopieren hat nicht geklappt')}}
$('#text').onclick=()=>kopiere(alsText(),'Text kopiert');
$('#teilen').onclick=async()=>{const u=location.href.split('#')[0]+'#auswahl='+kurz(Z);if(navigator.share&&matchMedia('(pointer:coarse)').matches){try{await navigator.share({title:'Unsere Auswahl',url:u});return}catch(e){if(e.name==='AbortError')return}}kopiere(u,'Link kopiert')};
$('#leeren').onclick=()=>{if(leer(Z))return;const a=kopie();Z=neu();alles();melde('Auswahl zurückgesetzt',a)};
$('#notiz').oninput=e=>{Z.n=e.target.value;sichern()};
function alles(){
 sichern();for(const d of D)zeig(d.k);if($('#notiz').value!==Z.n)$('#notiz').value=Z.n;
 $('#stand').replaceChildren(...D.map(d=>{const w=Z.w[d.k],n=w??(d.v.some(v=>v.n===0&&v.b.length)?0:null),src=n===null?(d.k==='W'?'bilder/sonst/westjetzt.webp':pfad(d.k,d.tipp[0],gibt(d.k,d.tipp[0])?.b[0]||'k')):pfad(d.k,n,gibt(d.k,n).b[0]);return el('a',{href:'#'+d.ordner},el('img',{src,alt:''}),el('div',{},el('b',{textContent:d.name}),el('span',{textContent:w!==undefined?'✓ '+name(d.k,w):`${d.v.filter(v=>v.b.length).length} Varianten, noch offen`})))}));
 for(const a of $$('#leiste a[data-k]')){a.querySelector('i')?.remove();if(Z.w[a.dataset.k]!==undefined)a.append(el('i',{textContent:'✓'}))}
 for(const q of $$('.frage'))for(const b of $$('button',q))b.ariaPressed=String(Z.f[q.dataset.f]===b.dataset.w);
 $('#liste').replaceChildren(...D.map(d=>{const w=Z.w[d.k],m=Z.m[d.k].filter(n=>n!==w);return el('div',{className:'zeile'},w!==undefined?el('img',{src:pfad(d.k,w,'k'),alt:''}):el('div',{className:'offen'}),el('div',{},el('b',{textContent:d.name+': '}),w!==undefined?name(d.k,w):'noch offen',m.length?el('small',{textContent:'Auch gemerkt: '+m.map(n=>name(d.k,n)).join(', ')}):null),el('a',{href:'#'+d.ordner,textContent:w!==undefined?'Ändern':'Aussuchen'}))}),...FRAGEN.map(([f,t])=>el('div',{className:'zeile frz'},el('div',{className:'offen',hidden:true}),el('div',{style:'grid-column:1/3'},el('b',{textContent:t+' '}),Z.f[f]?Z.f[f]==='ja'?'Ja':'Nein':'noch offen'),el('a',{href:'#ideen',textContent:Z.f[f]?'Ändern':'Beantworten'}))));
}
function ausLink(){const z=lies();if(!z||leer(z)){return}if(leer(Z)||JSON.stringify(z)===JSON.stringify(Z)){Z=z;fertigLink()}else{fremd=z;$('#link').hidden=false}}
function fertigLink(){fremd=null;$('#link').hidden=true;history.replaceState(null,'',location.pathname+location.search);for(const d of D)if(Z.w[d.k]!==undefined)B[d.k].n=Z.w[d.k];alles()}
$('#linkja').onclick=()=>{const a=kopie();Z=fremd;fertigLink();melde('Auswahl aus dem Link übernommen',a)};$('#linknein').onclick=fertigLink;addEventListener('hashchange',ausLink);
alles();ausLink();
window.HA={get Z(){return Z},B,alsText};
}
