{
const D=window.DATEN,$=q=>document.querySelector(q),lokal=location.protocol==='file:',RG=lokal?'../rundgang/index.html':'../';
const H={a:['eg05','EG 05','Offen, mit großer Küche und Schleuse'],b:['eg04','EG 04','Mit Gästezimmer und Garderobe']},zahl=x=>x.toFixed(1).replace('.',',');
const ziel=(v,ort)=>RG+'?haus='+H[v][0]+(ort?'&raum='+encodeURIComponent(ort):'');
const baue=(t,o={},...k)=>{const e=document.createElement(t);for(const[n,w]of Object.entries(o))n==='text'?e.textContent=w:n==='klasse'?e.className=w:e.setAttribute(n,w);e.append(...k);return e};
if(lokal)$('#vor').href='../entscheidungsseite/index.html';document.querySelectorAll('[data-ziel]').forEach(a=>a.href=RG);
// Plaene: Ausschnitt 12,4 x 9,92 m um die Hausmitte
const zeige=(r,an)=>document.querySelectorAll('.plan a').forEach(a=>a.classList.toggle('an',an&&a.dataset.r===r));
for(const v of['a','b']){const p=baue('div',{klasse:'plan'},baue('img',{src:`bilder/plan_${H[v][0]}.webp`,alt:`Grundriss Erdgeschoss ${H[v][1]} von oben, möbliert`}));
 for(const r of D.raeume)if(r[v])for(const[x0,y0,x1,y1]of r[v].q){p.append(baue('a',{href:ziel(v,'EG,'+r[v].k),'data-r':r.n,'aria-label':`${r[v].n} in 3D ansehen`,title:`${r[v].n}, ${zahl(r[v].m)} m²`,style:`left:${((x0-5.575)/12.4+.5)*100}%;top:${(.5-(y1-4.225)/9.92)*100}%;width:${(x1-x0)/.124}%;height:${(y1-y0)/.0992}%`}))}
 $('#plaene').append(baue('div',{klasse:v},baue('div',{klasse:'titel'},baue('div',{},baue('h2',{text:H[v][1]}),baue('span',{text:H[v][2]})),baue('a',{klasse:'knopf '+v,href:ziel(v),text:'In 3D und VR ansehen'})),p))}
// Flaechen
const mx=Math.max(...D.raeume.flatMap(r=>[r.a?.m||0,r.b?.m||0]));
for(const r of D.raeume){const z=v=>r[v]?baue('div',{},baue('i',{style:`width:calc((100% - 74px)*${(r[v].m/mx).toFixed(4)})`}),zahl(r[v].m)):baue('div',{},baue('span',{klasse:'nix',text:'gibt es hier nicht'}));
 const e=baue('div',{klasse:'zeile'},baue('b',{text:r.n}),baue('div',{},z('a'),z('b')));e.onpointerenter=()=>zeige(r.n,true);e.onpointerleave=()=>zeige(r.n,false);$('#balken').append(e)}
// Bildpaare
const gross=$('#gross'),auf=(s,t)=>{gross.querySelector('img').src=s;gross.querySelector('p').textContent=t;gross.showModal()};gross.onclick=()=>gross.close();
for(const p of D.paare){const f=(v,q)=>{if(!q)return'';const s=`bilder/${H[v][0]}_${q[0]}.webp`,k=baue('button',{type:'button','aria-label':'Bild vergrößern'},baue('img',{src:s,loading:'lazy',width:1440,height:960,alt:`${p.t}, ${H[v][1]}`}));k.onclick=()=>auf(s,`${p.t} · ${H[v][1]}`);
  return baue('figure',{klasse:v},k,baue('figcaption',{},baue('b',{text:H[v][1]}),...(q[1]?[baue('a',{href:ziel(v,q[1]),text:'Hier in 3D stehen'})]:[])))};
 $('#paare').append(baue('div',{klasse:'stueck'},baue('h3',{text:p.t}),baue('p',{text:p.u}),baue('div',{klasse:'paar'},...p.b.map(([v,...q])=>f(v,q)))))}
}
