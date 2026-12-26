const $=q=>document.querySelector(q),$$=q=>[...document.querySelectorAll(q)],root=$('#root'),dlg=$('#dlg')
const imageURL=n=>photos[n]?'images/fotos/'+n+'.webp':'images/'+String(n).padStart(3,'0')+'.jpg'
const audioURL=n=>'audio/'+String(n).padStart(3,'0')+'.mp3'
const paths={
 museum:'M12 2.8L21 8H3ZM6 11.5V17M10 11.5V17M14 11.5V17M18 11.5V17M3.5 20.5H20.5',
 scroll:'M5 8H2.5V5.5A2.25 2.25 0 0 1 7 5.5V18.5A2.25 2.25 0 0 0 11.5 18.5V16.5H21.5V18.5A2.25 2.25 0 0 1 19.25 20.75H9.25M4.75 3.25H16.5A2.25 2.25 0 0 1 18.75 5.5V16.5M10.5 8H15.5M10.5 12H15.5',
 speech:'M3 4H15V13H8L4 16.5V13H3ZM18 9H21V18H20V21.5L16 18H10V16',
 left:'M20 12H4M11 5L4 12L11 19',
 right:'M4 12H20M13 5L20 12L13 19',
 up:'M12 20V4M5 11L12 4L19 11',
 person:'M16 7A4 4 0 1 1 8 7A4 4 0 1 1 16 7ZM4 21V19Q4 14 12 14Q20 14 20 19V21Z',
 flag:'M5 22V3M5 4C10 0 15 8 21 4V15C15 19 10 11 5 15',
 shield:'M12 3L20 6V11Q20 18 12 21.5Q4 18 4 11V6ZM12 8V13M12 16.5V16.6',
 map:'M3 5L9 3L15 5L21 3V19L15 21L9 19L3 21ZM9 3V19M15 5V21',fav:'M5 21V4Q5 3 6 3H18Q19 3 19 4V21L12 16Z',sound:'M3 9H7L12 5V19L7 15H3ZM16 9Q19 12 16 15M19 6Q25 12 19 18',info:'M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12ZM12 11V17M12 7V7.2',save:'M12 3V15L7 10M12 15L17 10M3 15V20H21V15',ok:'M4 13L10 19L21 5',x:'M5 5L19 19M5 19L19 5',search:'M18 10A8 8 0 1 1 2 10A8 8 0 1 1 18 10ZM16 16L22 22',view:'M3 9V3H9M15 3H21V9M21 15V21H15M3 15V21H9',pin:'M12 22S4 14 4 9A8 8 0 0 1 20 9C20 14 12 22 12 22ZM15 9A3 3 0 1 1 9 9A3 3 0 1 1 15 9',locate:'M20 12A8 8 0 1 1 4 12A8 8 0 1 1 20 12ZM12 2V6M12 18V22M2 12H6M18 12H22M12 12H12.2'}
function ico(k,w=21,fill=false){return '<svg aria-hidden="true" width="'+w+'" height="'+w+'" viewBox="0 0 24 24" fill="'+(fill?'currentColor':'none')+'" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75"><path d="'+paths[k]+'"/></svg>'}
const b=(s,fn,cl='',attrs='')=>'<button class="'+cl+'" onclick="'+fn+'" '+attrs+'>'+s+'</button>',cap=s=>'<div class="caps">'+s+'</div>',img=(i,alt='')=>'<img alt="'+alt+'" src="'+imageURL(i)+'">',p=s=>'<p>'+s+'</p>',small=s=>'<div class="small">'+s+'</div>'
let epoch=2,site='riad',scope=0,group='',search='',langTab='general',page='history',tipTimer,stopMap=()=>{},redrawMap=()=>{},afterClose=null
function toast(s){clearTimeout(tipTimer);$('#msg').textContent=s;tipTimer=setTimeout(()=>$('#msg').textContent='',3800)}
function pop(title,html,big=false){dlg.className=big?'big':'';dlg.innerHTML='<div class="bar dtop"><h3 id="dialog-title">'+title+'</h3>'+b(ico('x'),'dlg.close()','','aria-label="Cerrar"')+'</div>'+html;if(!dlg.open)dlg.showModal();dlg.scrollTop=0}
dlg.onclose=()=>{stopSound();if(afterClose){afterClose();afterClose=null}}
dlg.addEventListener('click',e=>{if(e.target===dlg){let r=dlg.getBoundingClientRect();if(e.clientY<r.top||e.clientY>r.bottom||e.clientX<r.left||e.clientX>r.right)dlg.close()}})
function showPlace(id){site=id;scope=id==='agafay'?2:['gueliz','majorelle','menara'].includes(id)?1:0;go('map')}
const navIcons={map:'map',history:'scroll',culture:'museum',words:'speech',safety:'shield'}
for(const button of $$('#nav button')){
 button.innerHTML=ico(navIcons[button.dataset.page],25)
 button.onclick=()=>{
  if(button.dataset.page==='words'){langTab='general';group='';search=''}
  go(button.dataset.page)
 }
}
function go(next){
 page=next
 if(dlg.open)dlg.close()
 stopSound()
 stopMap()
 stopMap=redrawMap=()=>{}
 for(const button of $$('#nav button')){
  if(button.dataset.page===next)button.setAttribute('aria-current','page')
  else button.removeAttribute('aria-current')
 }
 if(next==='history')historyView()
 if(next==='culture')cultureView()
 if(next==='words')dictionary()
 if(next==='safety')safetyView()
 if(next==='map')mapView()
 window.scrollTo(0,0)
}

function cultureView(){
 const stories=culture.map(([title,i,body])=>`
  <article class="storycard">
   ${img(i,photos[i].title)}<h2>${title}</h2>${p(body)}
  </article>`).join('')
 root.innerHTML=`<div class="top"><h1>Cultura</h1></div><div class="more fade">${stories}</div>`
}

function safetyView(){
 const cautions=precautions.map(([title,body])=>`<article class="topic"><h2>${title}</h2>${Array.isArray(body)?`<ul>${body.map(x=>`<li>${x}</li>`).join('')}</ul>`:p(body)}</article>`).join('')
 root.innerHTML=`<div class="top"><h1>Precauciones</h1></div><section class="precautions fade">${cautions}</section>`
}

const historyTopics=[
 ['story','Poder y territorio'],
 ['religion','Religión y autoridad'],
 ['peninsula','Vínculos con la península']
]
const historyFacts=[
 ['city','Ciudad clave','pin'],
 ['person','Persona clave','person'],
 ['event','Hito clave','flag']
]

function eraArrow(step){
 return b(ico(step<0?'left':'right',22),'setEra(epoch+('+step+'))','era-arrow','data-step="'+step+'"')
}

function timeline(){
 const buttons=periods.map((era,i)=>b(
  `<strong>${era.short}</strong><span>${era.year}</span>`,
  'setEra('+i+')','era',`aria-label="${era.short} · ${era.year}" ${i===epoch?'aria-current="step"':''}`
 )).join('')
 return `<div class="timeline" role="group" aria-label="Línea temporal">
  ${eraArrow(-1)}<div class="rail">${buttons}</div>${eraArrow(1)}
 </div>`
}

function monument(id){
 const [name,,,,photo,,detail,description]=places[id]
 return `<article class="monument">
  <img loading="lazy" src="${imageURL(photo)}" alt="${photos[photo]?.title || 'Recreación de un patio de riad'}">
  <div>
   <h3>${name}</h3>
   <small>${detail}</small>
   <p>${description}</p>
   ${b(ico('pin',17)+'Ver en el mapa',"showPlace('"+id+"')",'map-link',`aria-label="Ver en el mapa · ${name}"`)}
  </div>
 </article>`
}

function eraContent(){
 const era=periods[epoch]
 return `<dl class="facts">
   ${historyFacts.map(([key,label,icon])=>`
    <div><dt>${ico(icon,26)}${label}</dt><dd>${era[key]}</dd></div>`).join('')}
  </dl>
  ${historyTopics.map(([key,label])=>`
   <section class="topic"><h2>${label}</h2><p>${era[key]}</p></section>`).join('')}
  <section class="monuments">
   <h2>Monumentos y puntos de interés</h2>
   ${era.sites.map(monument).join('')}
  </section>`
}

// Las presentaciones comparten el mismo hueco para que la portada no cambie de altura.
function historyView(){
 root.innerHTML=`<article class="history">
  <div class="era-cover">
   ${sceneSlide(periods[epoch].scene)}
   ${sceneButton()}
   <div class="era-intros">${periods.map((era,i)=>`
    <div class="era-intro ${i===epoch?'on':''}">
     <div class="era-year">${era.year}</div>
     <h1>${era.short}</h1>
     <p>${era.intro}</p>
    </div>`).join('')}
   </div>
   ${timeline()}
  </div>
  <div class="era-body">${eraContent()}</div>
  <footer class="era-end">${b(ico('up',22),'backToTop()','to-top','aria-label="Volver arriba" title="Volver arriba"')}</footer>
 </article>`
 refreshTimeline()
 centerEra()
}

function refreshTimeline(){
 $$('.era').forEach((button,i)=>{
  if(i===epoch)button.setAttribute('aria-current','step')
  else button.removeAttribute('aria-current')
 })
 for(const arrow of $$('.era-arrow')){
  const step=+arrow.dataset.step,target=periods[epoch+step]
  arrow.disabled=!target
  arrow.title=(step<0?'Época anterior':'Época siguiente')+(target?' · '+target.short:'')
  arrow.setAttribute('aria-label',arrow.title)
 }
 // Las portadas vecinas se cargan por adelantado.
 for(const era of [periods[epoch-1],periods[epoch+1]])if(era)new Image().src=coverURL(era.scene)
}

function centerEra(smooth=false){
 const rail=$('.rail')
 if(!rail)return
 const selected=rail.querySelector('[aria-current]')
 rail.scrollTo({left:selected.offsetLeft-(rail.clientWidth-selected.offsetWidth)/2,behavior:smooth&&!calm()?'smooth':'auto'})
}
window.addEventListener('resize',()=>centerEra())

const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches
const pause=ms=>new Promise(done=>setTimeout(done,calm()?0:ms))
let eraTurn=0
function backToTop(){window.scrollTo({top:0,behavior:calm()?'auto':'smooth'})}

async function setEra(i){
 if(!periods[i]||i===epoch)return
 epoch=i
 const turn=++eraTurn,body=$('.era-body'),focused=document.activeElement
 const keyboard=focused.matches('button:focus-visible')
 refreshTimeline()
 centerEra(true)
 $$('.era-intro').forEach((intro,n)=>intro.classList.toggle('on',n===epoch))
 if(keyboard&&focused.disabled)$('.rail [aria-current]').focus({preventScroll:true})
 changeSlide(turn)
 // Se conserva la altura durante el cambio para que la página no salte.
 body.style.minHeight=body.offsetHeight+'px'
 body.classList.add('leaving')
 await pause(320)
 if(turn!==eraTurn)return
 body.innerHTML=eraContent()
 body.classList.remove('leaving')
 await pause(1000)
 if(turn===eraTurn)body.style.minHeight=''
}

async function changeSlide(turn){
 $$('.era-slide').at(-1).insertAdjacentHTML('afterend',sceneSlide(periods[epoch].scene,'entering'))
 const slide=$$('.era-slide').at(-1)
 await Promise.race([slide.firstElementChild.decode().catch(()=>{}),pause(800)])
 if(turn!==eraTurn){slide.remove();return}
 slide.offsetWidth
 slide.classList.remove('entering')
 await pause(1000)
 while(slide.previousElementSibling?.matches('.era-slide'))slide.previousElementSibling.remove()
}

const groups={hola:'Saludos',zoco:'Compras',mesa:'Comida',calle:'Calle y taxi',riad:'En el riad',num:'Números',ayuda:'Pedir ayuda',fav:'Guardadas',all:'Todo'}
const player=new Audio()
let saved=new Set(),slow=false,playing=-1,serial=0
try{saved=new Set(JSON.parse(localStorage.getItem('darija-saved')||'[]'))}catch{}
const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim()
const topics=['hola','zoco','mesa','calle','riad','num','ayuda']
const firstWords=[0,1,4,5,11,12,120,14,18,19,21,22,121,122,123,29,42,44,48,125,54,56]
// Las frases más útiles van primero; los números conservan su orden.
function groupWords(g){
 const list=words.map((_,i)=>i).filter(i=>g==='all'||words[i][0]===g||g==='fav'&&saved.has(i))
 const rank=i=>firstWords.includes(i)?firstWords.indexOf(i):200+i
 return g==='num'?list:list.sort((i,j)=>rank(i)-rank(j))
}
function showGroup(g){langTab='words';group=g;search='';go('words')}
function showLangTab(tab){langTab=tab;group='';search='';go('words')}
function sayButton(i,note=false){
 const [,es,latin,,extra]=words[i]
 return `<button class="say ${playing===i?'playing':''}" onclick="hear(${i})" data-play="${i}">
  <span class="playbtn">${ico('sound',18)}</span>
  <span><b>${es}</b><span class="phon">${latin}</span>${note&&extra?`<span class="small">${extra}</span>`:''}</span>
 </button>`
}
const searchBox=()=>`<label class="find">${ico('search')}<input id="search" type="search" placeholder="Buscar en el diccionario" aria-label="Buscar en el diccionario"></label>`

function dictionary(){
 if(langTab==='general')languagesView()
 else if(group||search)phraseView()
 else topicsView()
}

const languagesHead=()=>`<div class="top"><h1>Idiomas</h1>
  <div class="mode tabs">${[['general','General'],['words','Palabras y expresiones']].map(([tab,label])=>
   b(label,"showLangTab('"+tab+"')",langTab===tab?'on':'',`aria-pressed="${langTab===tab}"`)).join('')}</div>
 </div>`

function languagesView(){
 const spoken=languages.map(([name,native,lang,text,share,label])=>`
  <article class="language">
   <h3>${name}${native===name?'':`<span lang="${lang}">${native}</span>`}</h3>
   <p>${text}</p>
   <div class="share"><strong>${share}</strong><span>${label}</span></div>
  </article>`).join('')
 const letters=sounds.map(([letter,text,i])=>`
  <li><strong>${letter}</strong><p>${text}</p>
   <button class="example" onclick="hear(${i})" data-play="${i}" aria-label="Escuchar ${words[i][2]}, ${words[i][1]}">${ico('sound',16)}${words[i][2]}</button>
  </li>`).join('')
 root.innerHTML=`${languagesHead()}
  <div class="fade">
   <section class="block"><h2>Las lenguas de Marrakech</h2>
    <p class="lead">Aquí es normal cambiar de lengua en mitad de una conversación. Casi todo el mundo habla <i>darija</i>, y unas pocas palabras vuestras se agradecen.</p>
    <div class="languages">${spoken}</div>
    <p class="small">Censo de Marruecos de 2024. Los datos de lectura y escritura se refieren a la población alfabetizada de 10 años o más.</p>
   </section>
   <section class="block"><h2>Leyendo la <i>darija</i></h2>
    <div class="reading">
     <div>
      <p>Las frases aparecen en letra árabe y en una transcripción pensada para quien lee en español. Es una aproximación, así que la mejor referencia son los audios, grabados por hablantes marroquíes.</p>
      <p>Las tildes marcan el ritmo. No hace falta clavar cada grupo de consonantes a la primera. Escuchad despacio y después a velocidad normal. La pronunciación puede variar de una región a otra.</p>
     </div>
     <ul class="sounds">${letters}</ul>
    </div>
   </section>
  </div>`
}

function topicsView(){
 const columns=topics.map(g=>{
  const list=groupWords(g)
  return `<section class="topic-column">
   <h2>${groups[g]}</h2>
   ${list.slice(0,5).map(i=>sayButton(i)).join('')}
   ${b('Ver las '+list.length+' frases'+ico('right',16),"showGroup('"+g+"')",'see-all',`aria-label="${groups[g]}: ver las ${list.length} frases"`)}
  </section>`
 }).join('')
 root.innerHTML=`${languagesHead()}
  <div class="findrow">${searchBox()}</div>
  <div class="topic-columns fade">${columns}
   <section class="topic-column">
    <h2>${groups.all}</h2>
    <p>${words.length} palabras y frases con audio. Guardad con el marcador las que más vayáis a usar.</p>
    ${b('Ver el diccionario'+ico('right',16),"showGroup('all')",'see-all')}
    ${b('Ver las guardadas'+ico('right',16),"showGroup('fav')",'see-all')}
   </section>
  </div>`
 $('#search').oninput=e=>{
  search=e.target.value
  if(!normalize(search))return
  group='all'
  go('words')
  $('#search').focus()
 }
}

function phraseView(){
 root.innerHTML=`${languagesHead()}
  ${b(ico('left',17)+'Todos los temas',"showLangTab('words')",'back')}
  <div class="findrow">${searchBox()}</div>
  <div class="filter"></div>
  <div class="bar dictbar"><div class="small" id="count" role="status"></div>
   <div class="mode">${b('Normal','speed(false)','','id="norm"')}${b('Lento','speed(true)','','id="slow"')}</div>
  </div>
  <div id="list"></div>`
 $('#search').value=search
 $('#search').oninput=e=>{search=e.target.value;filterWords()}
 speed(slow)
 filterWords()
}
function speed(v){slow=v;player.playbackRate=v?.76:1;$('#norm')?.classList.toggle('on',!v);$('#slow')?.classList.toggle('on',v)}
function filterWords(){
 const term=normalize(search)
 const active=term?'all':group
 $('.filter').innerHTML=Object.keys(groups).map(g=>b((g==='fav'?ico('fav',16):'')+groups[g],"category('"+g+"')",'chip '+(active===g?'on':''),`aria-pressed="${active===g}"`)).join('')
 const found=groupWords(active).filter(i=>{
  const [g,es,latin,arabic,extra]=words[i]
  return !term||normalize([es,latin,arabic,extra,groups[g]].join(' ')).includes(term)
 })
 $('#count').textContent=found.length+' de '+words.length+' audios'
 $('#list').innerHTML=found.length?'<div class="phrasegrid">'+found.map(i=>`
  <article class="phrase">${sayButton(i,true)}
   <span class="ar" dir="rtl" lang="ary">${words[i][3]}</span>
   ${b(ico('fav',21,saved.has(i)),'favorite('+i+')','fav '+(saved.has(i)?'liked':''),`aria-label="${saved.has(i)?'Quitar de guardadas':'Guardar frase'}" aria-pressed="${saved.has(i)}"`)}
  </article>`).join('')+'</div>':
  '<div class="hint">'+(term?'No hay coincidencias. Prueba otra palabra.':'Todavía no hay frases guardadas. Pulsa el marcador de una frase para tenerla aquí.')+'</div>'
}
function category(g){stopSound();group=g;search='';$('#search').value='';filterWords()}
function favorite(i){if(saved.has(i))saved.delete(i);else saved.add(i);try{localStorage.setItem('darija-saved',JSON.stringify([...saved]))}catch{}filterWords()}
function stopSound(){serial++;player.onended=null;player.onerror=null;player.pause();playing=-1;$$('.playing').forEach(el=>el.classList.remove('playing'))}
function hear(i){
 if(i===playing){stopSound();return}
 stopSound()
 playing=i
 const n=serial
 $$('[data-play="'+i+'"]').forEach(el=>el.classList.add('playing'))
 function fail(){
  if(serial!==n)return
  stopSound()
  toast('El audio no se ha podido abrir. Vuelve a pulsar para escucharlo.')
 }
 player.onended=()=>{if(serial===n)stopSound()}
 player.onerror=fail
 player.src=audioURL(i)
 player.playbackRate=slow?.76:1
 player.play().catch(fail)
}
const coords=k=>[(places[k][3]+7.98924)*94700,(31.62582-places[k][2])*111200]
const region={marr:['Marrakech',31.62582,-7.98924,0,1,'Capital de los almorávides y de los almohades, y más tarde de los saadíes. El Atlas queda al sur y el Atlántico, al oeste.'],agafay:['Agafay',31.48396,-8.19105,19,0,places.agafay[7]],fes:['Fez',34.06,-4.98,5,3,'Sede del poder idrisí y capital meriní. Al noreste de Marrakech, sus madrasas cuentan el auge de la ciudad como centro de enseñanza.'],mkn:['Mequinez',33.89,-5.55,5,5,'Mulay Ismaíl instaló su corte en esta ciudad del interior, al oeste de Fez. Cerca se encuentran las ruinas de Volubilis.'],rbt:['Rabat',34.02,-6.84,3,7,'La actual capital política conserva la torre Hasán, un alminar inacabado que pertenece al mismo ciclo de construcciones que la Koutoubia y la Giralda.'],casa:['Casablanca',33.59,-7.62,13,7,'Gran puerto y centro económico al norte de Marrakech. La costa atlántica ayuda a explicar el crecimiento de las ciudades del siglo XX.'],tet:['Tetuán',35.57,-5.37,5,6,'Muy cerca del Mediterráneo, fue sede de la administración del protectorado español en el norte.'],sev:['Sevilla',37.39,-5.99,26,2,'Sede andalusí de la corte almohade. La Giralda conserva el cuerpo del alminar de su gran mezquita.'],cor:['Córdoba',37.88,-4.78,4,1,'En Córdoba se fabricó en el siglo XII un minbar de madera y marquetería para Marrakech. El púlpito sobrevivió al cambio de dinastía.'],gra:['Granada',37.18,-3.6,6,3,'El emirato nazarí mantuvo contactos con los meriníes. Su caída en 1492 alteró la vida de numerosas familias a ambas orillas del Estrecho.'],ess:['Esauira',31.51,-9.77,18,5,'Puerto atlántico al oeste de Marrakech. Su desarrollo en época alauí conectó el comercio interior con nuevas rutas marítimas.'],uar:['Uarzazat',30.92,-6.91,18,0,'Al sureste, al otro lado del Alto Atlas. La carretera desde Marrakech cruza el paso de Tizi n’Tichka.']}
let area='marr'
// Sitúa el lugar en la línea temporal de Historia.
const epochMark=e=>`<div class="epoch">
  <div class="epoch-dots" aria-hidden="true">${periods.map((_,i)=>`<span ${i===e?'class="on"':''}></span>`).join('')}</div>
  <strong>${periods[e].short}</strong> <span>${periods[e].year}</span>
 </div>`
const osmLink='<a class="attr" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap · ODbL</a>'
function mapView(){
 if(scope===2)area=site==='agafay'?'agafay':area
 const regionMode=scope===2
 const items=regionMode?Object.keys(region):Object.keys(places).filter(k=>k!=='agafay'&&(scope||!['gueliz','menara','majorelle'].includes(k)))
 if(!items.includes(regionMode?area:site))site='riad'
 const modes=['La Medina','Marrakech','Marruecos'].map((name,i)=>b(name,'changeScope('+i+')',scope===i?'on':'',`aria-pressed="${scope===i}"`)).join('')
 root.innerHTML=`
  <div class="top map-top"><h1 class="unseen">Mapa</h1><div class="mode">${modes}</div></div>
  <div class="maplayout">
   <div class="viewport" id="view">
    <canvas aria-label="Mapa interactivo con los lugares de la guía"></canvas>
    <div id="pins"></div>
    <div class="north" aria-hidden="true">N<svg width="16" height="22" viewBox="0 0 16 22"><path d="M8 0L16 22 8 17 0 22Z" fill="currentColor"/></svg></div>
    <div class="scale"></div>
    <div class="zoom">
     ${b('+','zoomBy(1.45)','','aria-label="Acercar"')}
     ${b('−','zoomBy(1/1.45)','','aria-label="Alejar"')}
     ${b(ico('view',18),'fitMap()','','aria-label="Encuadrar"')}
     ${regionMode?'':b(ico('locate',19),"pick('riad',true)",'','aria-label="Ver el riad"')}
    </div>
    ${osmLink}
   </div>
   <aside class="mapaside">
    <div id="mapinfo" aria-live="polite"></div>
   </aside>
  </div>
  <div class="mapnote small">${regionMode?
   'Esquema de las dos orillas, con posiciones geográficas aproximadas. Elige un punto para relacionarlo con su época.':
   'Toca un punto para conocer el lugar. Arrastra para recorrer el plano y amplía para ver más nombres e imágenes. La línea azul es el Issil, el río de Marrakech, que baja casi seco buena parte del año. Las distancias son en línea recta. El patio del riad es una recreación.'}</div>`
 const viewport=$('#view'),canvas=$('canvas'),ctx=canvas.getContext('2d'),pins=$('#pins')
 const moving=new Map()
 let W,H,S,x0,y0,base,focus=regionMode?area:site,movingPin=null,down,slip=false
 const toXY=k=>{if(regionMode){let v=Array.isArray(k)?k:region[k].slice(1,3);return [(v[1]+6)*91300,(34.45-v[0])*111100]}return coords(k)}
 function pt(v){return [W/2+(v[0]-x0)*S,H/2+(v[1]-y0)*S]}
 // La geometría de las calles no cambia al arrastrar ni al ampliar.
 const streetPaths={}
 if(!regionMode){
  for(const [key,lines] of Object.entries(streets)){
   const shape=new Path2D()
   for(const line of lines){
    shape.moveTo(line[0],line[1])
    for(let i=2;i<line.length;i+=2)shape.lineTo(line[i],line[i+1])
   }
   streetPaths[key]=shape
  }
 }
 function path(points,color,width,fill){
 ctx.beginPath();for(let i=0;i<points.length;i+=2){let [x,y]=pt([points[i],points[i+1]]);if(!i)ctx.moveTo(x,y);else ctx.lineTo(x,y)}
 if(fill){ctx.fillStyle=fill;ctx.fill()}
 if(color){ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke()}
 }
 const land=(arr,fill,col,w)=>path(arr.flatMap(toXY),col,w,fill)
 let mapLabels=[]
 function layoutLabels(reserve,names){
  const size=regionMode?16:Math.min(22,12+6*S)
  const labels=regionMode?[
   [toXY([36.4,-8.5]),'Atlántico','#42736d',-.4],[toXY([35,-4.2]),'Rif','#946542'],
   [toXY([31.63,-5.6]),'Alto Atlas','#915c3e',-.43],[toXY([36.1,-2]),'Mediterráneo','#42736d']
  ]:[
   [[1210,-1000],'Río Issil','#42736d'],[[-480,-970],'Sidi Ben Slimane'],[[156,-697],'Ben Youssef'],[[650,-894],'Kaat Ben Nahid'],[[-328,-343],'Mouassine'],
   [[-20,-212],'Zocos'],[[690,844],'Mellah'],[[79,1151],'Kasbah'],[[-786,234],'Hivernage'],
   [[-1878,-865],'Guéliz'],[[875,-143],'Bab Aylan'],[[-697,-738],'Bab Doukkala']
  ]
  ctx.font='500 '+size+'px Figtree, sans-serif'
  mapLabels=[]
  for(const [[x,y],name,color='#916d53',angle=0] of labels){
   if(names.has(name))continue
   if(!regionMode&&S<.15&&!['Río Issil','Guéliz','Kasbah','Mellah'].includes(name))continue
   const w=ctx.measureText(name).width+8,h=size+Math.abs(Math.sin(angle))*w
   if(reserve([x*S-w/2,y*S-h/2,w,h]))mapLabels.push({x,y,name,color,angle,size,w,h})
  }
 }
 function background(){
 ctx.fillStyle=regionMode?'#bfd5d0':'#f1e6d1';ctx.fillRect(0,0,W,H);ctx.lineJoin='round';ctx.lineCap='round'
 if(regionMode){
 land([[25,-17],[29,-10.2],[30,-9.7],[30.4,-9.6],[30.75,-9.86],[31.5,-9.77],[32.3,-9.25],[33,-8.62],[33.6,-7.62],[34,-6.85],[34.8,-6.35],[35.8,-5.81],[35.84,-5.34],[35.5,-5.2],[35.2,-4.6],[35.44,-3],[35.1,-2.4],[37,2],[36,9],[15,9],[15,-19]],'#efe0be','#a6b99f',1)
 land([[43,-13],[38,-9],[37,-9],[37.1,-7],[36.55,-6.2],[36,-5.55],[36.7,-4.5],[36.8,-2.3],[38,0],[44,5]],'#eee1c9','#adbea5',1)
 for(let j=0;j<20;j++){let v=toXY([30.55+.128*j+Math.sin(j)*.16,-9.55+j*.31]);path([v[0]-32000,v[1]+17000,v[0],v[1]-19000,v[0]+30000,v[1]+17000],null,0,'#ae805e55')}
 for(let a of [[[31.62,-8],[33.59,-7.62],[34,-6.84],[33.89,-5.55],[34.06,-4.98]],[[31.62,-8],[31.5,-9.77]],[[31.62,-8],[30.92,-6.91]]])land(a,null,'#cfbda3',2)
 }else{
 ctx.save()
 ctx.translate(...pt([0,0]))
 ctx.scale(S,S)
 for(let [g,stroke,width,fill] of [['park',null,0,'#bfc99e'],['water',null,0,'#90bbbe'],['river','#90bbbe',15],['mon',null,0,'#dbad89'],['square',null,0,'#fff6df'],['foot','#faf3df',1.8],['res','#fffdf1',3.3],['main','#ddc199',10],['main','#fff9ec',7],['wall','#ba7451',5.5]]){
  if(g==='foot'&&S<.135)continue
  if(fill){ctx.fillStyle=fill;ctx.fill(streetPaths[g])}
  if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=Math.max(.65/S,width*1.6);ctx.stroke(streetPaths[g])}
 }
 ctx.restore()
 }
 for(const {x,y,name,color,angle,size,w,h} of mapLabels){
  const [px,py]=pt([x,y])
  const margin=Math.min(px-w/2,W-px-w/2,py-h/2,H-py-h/2-24)
  if(margin<=0)continue
  ctx.save()
  ctx.globalAlpha=Math.min(1,margin/14)
  ctx.translate(px,py)
  ctx.rotate(angle)
  ctx.font='500 '+size+'px Figtree, sans-serif'
  ctx.textAlign='center'
  ctx.textBaseline='middle'
  ctx.fillStyle=color
  ctx.fillText(name,0,0)
  ctx.restore()
 }
 }
 function detail(k){
  const place=(regionMode?region:places)[k]
  let html
  if(regionMode)html=`<h3>${place[0]}</h3>${p(place[5])}${epochMark(place[4])}`
  else{
   const [x,y]=coords(k),[u,l]=coords('riad'),d=Math.hypot(x-u,y-l)
   const dir=['norte','noreste','este','sureste','sur','suroeste','oeste','noroeste'][(8+Math.round(Math.atan2(x-u,l-y)*4/Math.PI))%8]
   const where=k==='riad'?place[9]:
    'A unos '+(d>=1000?(d/1000).toFixed(1).replace('.',',')+' km':Math.round(d/10)*10+' m')+' al '+dir+' del riad en línea recta'
   html=`<img class="placepic" src="${imageURL(place[4])}" alt="${photos[place[4]]?.title||'Recreación de un patio de riad'}">
    ${cap(place[6])}<h3>${place[0]}</h3>${small(where)}${p(place[7])}${epochMark(place[5])}`
  }
  $('#mapinfo').innerHTML=html
  $('.mapaside').scrollTop=0
 }
 const distTo=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
 // El orden y el lado de cada rótulo son independientes de la selección y del encuadre.
 const rank=regionMode?
  ['marr','sev','fes','rbt','ess','gra','cor','agafay','tet','casa','mkn','uar']:
  ['riad','plaza','koutoubia','ben','bahia','majorelle','gueliz','menara','wall','agnaou','jardin','badi','especias','tumbas','fotos','mellah','souk','qubba','laton','kasbah']
 const side={
  plaza:'west',koutoubia:'west',agnaou:'west',jardin:'west',badi:'west',souk:'west',laton:'west',
  especias:'east',tumbas:'east',casa:'west',sev:'west',fes:'east',uar:'east',
  agafay:'south',mkn:'south',gra:'south'
 }
 pins.innerHTML=rank.filter(k=>items.includes(k)).map(k=>{
  const name=regionMode?region[k][0]:places[k][1]
  return `<button type="button" class="pin ${side[k]||''}" data-k="${k}" aria-label="${(regionMode?region:places)[k][0]}" aria-pressed="${k===focus}">
   <span>${regionMode?'':img(places[k][4])}${name}</span>
  </button>`
 }).join('')
 const markers=[...pins.children].map(button=>{
  const key=button.dataset.k
  const xy=toXY(key)
  const nearest=Math.min(...items.filter(k=>k!==key).map(k=>distTo(xy,toXY(k))))
  return {key,button,xy,nearest}
 })
 const scaleBar=$('.scale')
 function measurePins(){
  for(const marker of markers){
   const {button}=marker,caption=button.firstElementChild,photo=caption.firstElementChild
   const anchor=button.getBoundingClientRect()
   function relativeBounds(element,insetX=0,insetTop=0,insetBottom=0){
    const r=element.getBoundingClientRect()
    return [r.left-anchor.left-anchor.width/2+insetX,r.top-anchor.top-anchor.height/2+insetTop,
            r.width-2*insetX,r.height-insetTop-insetBottom]
   }
   marker.label=relativeBounds(caption)
   // Excluimos el borde transparente de la foto al comprobar solapamientos.
   marker.photo=photo&&relativeBounds(photo,10,9,16)
   marker.name=caption.textContent
  }
 }
 function layoutPins(){
  // Reservamos el espacio en coordenadas del plano, incluidos los puntos fuera de pantalla.
  const occupied=markers.map(({xy:[x,y]})=>[x*S-6,y*S-6,12,12])
  const names=new Set()
  function reserve([x,y,w,h]){
   if(occupied.some(([a,b,c,d])=>x<a+c+5&&x+w+5>a&&y<b+d+5&&y+h+5>b))return false
   occupied.push([x,y,w,h])
   return true
  }
  for(const {button,label,photo,xy,nearest,name} of markers){
   const x=xy[0]*S,y=xy[1]*S
   button.style.left=x+'px'
   button.style.top=y+'px'
   const atPoint=([dx,dy,w,h])=>[x+dx,y+dy,w,h]
   const named=reserve(atPoint(label))
   if(named)names.add(name)
   button.classList.toggle('crowded',nearest*S<14)
   button.classList.toggle('named',named)
   button.classList.toggle('pictured',!!(named&&photo&&reserve(atPoint(photo))))
  }
  layoutLabels(reserve,names)
  const scale=[5,10,20,50,100,200,500,1000,2000,5000,10000,25000,50000,100000,200000,500000].filter(k=>k*S<85).pop()||5
  scaleBar.textContent=scale>=1000?scale/1000+' km':scale+' m'
  scaleBar.style.width=scale*S+'px'
 }
 function draw(){
  background()
  const [x,y]=pt([0,0])
  pins.style.transform=`translate(${x}px,${y}px)`
  for(const {button,xy} of markers){
   const [px,py]=pt(xy)
   const tab=px>=0&&px<W&&py>=0&&py<H?0:-1
   if(button.tabIndex!==tab)button.tabIndex=tab
  }
 }
 function fit(){
  W=viewport.clientWidth
  H=viewport.clientHeight
  const dpi=Math.min(2,window.devicePixelRatio||1)
  canvas.width=W*dpi
  canvas.height=H*dpi
  ctx.setTransform(dpi,0,0,dpi,0,0)
  measurePins()
  const xs=markers.map(m=>m.xy[0]),ys=markers.map(m=>m.xy[1])
  const top=regionMode?42:20-Math.min(...markers.map(m=>m.photo[1])),bottom=45
  const left=regionMode?40:55,right=regionMode?90:scope?88:60
  base=S=Math.min((W-left-right)/(Math.max(...xs)-Math.min(...xs)),(H-top-bottom)/(Math.max(...ys)-Math.min(...ys)))
  x0=(Math.max(...xs)+Math.min(...xs))/2+(right-left)/(2*S)
  y0=(Math.max(...ys)+Math.min(...ys))/2+(bottom-top)/(2*S)
  layoutPins()
  draw()
 }
 function zoom(mult,x=W/2,y=H/2,dx=0,dy=0){
  // Incluso en Ciudad, el zoom debe permitir separar los monumentos de la Medina.
  const maxScale=regionMode?base*10:Math.max(base*10,1.5)
  const s=Math.max(.8*base,Math.min(maxScale,S*mult))
  x0+=(x-W/2)*(1/S-1/s)-dx/S
  y0+=(y-H/2)*(1/S-1/s)-dy/S
  if(s!==S){
   S=s
   layoutPins()
  }
  draw()
 }
 pick=(k,locate=false)=>{
  if(!items.includes(k))return
  focus=k
  if(regionMode)area=k
  else site=k
  for(const {key,button} of markers)button.setAttribute('aria-pressed',key===focus)
  if(locate){
   const [x,y]=pt(toXY(k))
   if(x<20||x>W-20||y<20||y>H-25||(x>W-60&&y<190)){
    [x0,y0]=toXY(k)
    draw()
   }
  }
  detail(k)
 }
 zoomBy=n=>zoom(n);fitMap=fit
 function local(e){
  const r=canvas.getBoundingClientRect()
  return [e.clientX-r.left,e.clientY-r.top]
 }
 viewport.onpointerdown=e=>{
  if(e.target.closest('.zoom,a'))return
  const xy=local(e)
  moving.set(e.pointerId,xy)
  viewport.setPointerCapture(e.pointerId)
  if(moving.size===1){
   slip=false
   down=xy
   movingPin=e.target.closest('[data-k]')?.dataset.k
  }else slip=true
 }
 viewport.onpointermove=e=>{
  if(!moving.has(e.pointerId))return
  const old=moving.get(e.pointerId),pos=local(e)
  if(!slip&&distTo(pos,down)<=5)return
  slip=true
  const dx=pos[0]-old[0],dy=pos[1]-old[1]
  if(moving.size===2){
   const other=[...moving].find(([id])=>id!==e.pointerId)[1]
   zoom(distTo(other,pos)/Math.max(1,distTo(other,old)),(other[0]+pos[0])/2,(other[1]+pos[1])/2,dx/2,dy/2)
  }else{
   x0-=dx/S
   y0-=dy/S
   draw()
  }
  moving.set(e.pointerId,pos)
 }
 viewport.onpointerup=e=>{
  if(!moving.delete(e.pointerId)||slip)return
  const xy=local(e)
  const [nearest,distance]=markers.map(m=>[m.key,distTo(xy,pt(m.xy))]).sort((a,b)=>a[1]-b[1])[0]
  if(distance<10)pick(nearest)
  else if(movingPin)pick(movingPin)
  else if(distance<17)pick(nearest)
 }
 viewport.onpointercancel=()=>{slip=true;moving.clear()}
 pins.onclick=e=>{if(e.detail===0&&e.target.closest('[data-k]'))pick(e.target.closest('[data-k]').dataset.k)}
 viewport.onwheel=e=>{e.preventDefault();zoom(Math.exp(-e.deltaY*.003),...local(e))}
 fit();detail(focus);redrawMap=fit
 let ob=new ResizeObserver(()=>{if(viewport.clientWidth!==W||viewport.clientHeight!==H)fit()});ob.observe(viewport);stopMap=()=>ob.disconnect()
}
let pick,zoomBy,fitMap
function changeScope(n){scope=n;if(n===2)area='marr';if(n===0&&!['riad','plaza','ben'].includes(site))site='riad';go('map')}
const refs=[
 ['UNESCO · Medina de Marrakech','https://whc.unesco.org/es/list/331'],['Metropolitan Museum · Almorávides y almohades','https://www.metmuseum.org/es/essays/the-art-of-the-almoravid-and-almohad-periods-ca-1062-1269'],['Metropolitan Museum · El minbar de Córdoba','https://resources.metmuseum.org/resources/metpublications/pdf/The_Minbar_from_the_Kutubiyya_Mosque.pdf'],['Turismo de Marruecos · Dinastías','https://www.visitmorocco.com/es/descubrir-marruecos/historia-dinastica-de-marruecos'],['UNESCO · La medina de Fez','https://whc.unesco.org/en/list/170/'],['UNESCO · Rabat','https://whc.unesco.org/en/list/1401/'],['UNESCO · La tradición oral de Jemaa el Fna','https://ich.unesco.org/en/RL/jemaa-el-fna-square-and-its-cultural-space-00014'],['Archnet · Qubba','https://www.archnet.org/sites/1739'],['Archnet · Mezquita de la Kasbah','https://www.archnet.org/sites/1743'],['Archnet · El Badi','https://www.archnet.org/sites/20915'],['Archnet · La Bahía','https://www.archnet.org/sites/2843'],['Madrasa Ben Youssef · Historia','https://www.medersabenyoussef.ma/en/histoire/'],['Turismo de Marrakech · Mellah','https://visitmarrakech.com/es/listing/le-mellah/'],['Constitución marroquí de 2011','https://maroc.ma/sites/default/files/2024-10/constitution_du_1er_juillet_2011.pdf'],['Mapa © OpenStreetMap y colaboradores · ODbL 1.0','https://www.openstreetmap.org/copyright'],['Peace Corps Morocco · Moroccan Arabic, lecciones 1–30','https://files.peacecorps.gov/multimedia/audio/languagelessons/morocco/MO_Arabic_Language_Lessons.pdf'],['Lingua Libre · Darija','https://commons.wikimedia.org/wiki/Category:Lingua_Libre_pronunciation-ary'],['Licencia de las grabaciones de Lingua Libre · CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0/']
]
const historySources=[
 ['European Scientific Journal · Las crecidas del Issil','https://eujournal.org/index.php/esj/article/view/1681'],
 ['Museo Sin Fronteras · Los meriníes','https://islamicart.museumwnf.org/dynasty.php?id=35'],
 ['UNESCO · Fundación de Fez el Yedid','https://whc.unesco.org/document/152893#page=2'],
 ['UNESCO · Ciudad histórica de Mequinez','https://whc.unesco.org/en/list/793'],
 ['Portal de Marruecos · Fechas clave de la historia','https://maroc.ma/es/historia-de-marruecos/fechas-clave?page=11']
]
const cultureSources=[
 ['Alto Comisionado de Planificación · Censo de 2024','https://www.hcp.ma/Chiffres-cles-du-RGPH-2024_a4036.html'],
 ['UNESCO · Gnawa','https://ich.unesco.org/en/RL/gnawa-01170'],
 ['Lonely Planet · El <i>hammam</i> en Marrakech','https://www.lonelyplanet.com/articles/how-to-hammam-tips-tricks-marrakesh-best-spas'],
 ['Gobierno británico · Seguridad en Marruecos','https://www.gov.uk/foreign-travel-advice/morocco/safety-and-security'],
 ['Gobierno británico · Teléfonos de emergencia','https://www.gov.uk/foreign-travel-advice/morocco/getting-help'],
 ['Turismo de Marrakech · Teléfonos útiles','https://visitmarrakech.com/en/planification/infos-numeros-utiles/']
]
const llCredit=k=>['«'+words.find(w=>w[5]===k)[1]+'» · '+files[k].split(')-')[1].split('-')[0].replace(' (DERDAKI ILIAS',' (DERDAKI ILIAS)'),'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(files[k].replaceAll(' ','_'))]
const sourceTabs={
 history:['Historia y mapa',()=>sourceLinks(refs.slice(0,15).concat(historySources))],
 culture:['Cultura',()=>sourceLinks(cultureSources)],
 images:['Imágenes',()=>photoCredits()],
 audio:['Audios',()=>`<p>Grabaciones de Peace Corps Morocco recortadas por expresión y palabras de Lingua Libre, con el crédito de cada hablante. Seis ejemplos combinan fragmentos, por lo que cambia la voz. Los audios se han convertido a MP3 y se ha ajustado el volumen. Las adaptaciones de Lingua Libre conservan la licencia CC BY-SA 4.0.</p>
  ${sourceLinks(refs.slice(15))}${sourceLinks(Object.keys(files).map(llCredit))}`]
}
const sourceLinks=list=>list.map(([title,url])=>`<a rel="noopener" target="_blank" href="${url}">${title}</a>`).join('')
function about(){
 pop('Fuentes',`<div class="source-tabs"><div class="mode">${Object.entries(sourceTabs).map(([key,[label]])=>
   b(label,"showSources('"+key+"')",'','data-source="'+key+'"')).join('')}</div></div>
  <div class="inside source-list" tabindex="0" role="region" aria-label="Lista de fuentes"></div>`)
 dlg.className='sources'
 showSources('history')
}
function showSources(key){
 for(const button of $$('[data-source]')){
  const on=button.dataset.source===key
  button.classList.toggle('on',on)
  button.setAttribute('aria-pressed',on)
 }
 $('.source-list').innerHTML=sourceTabs[key][1]()
 $('.source-list').scrollTop=0
}
$('#about').innerHTML=ico('info')
// Los rótulos del mapa se miden con la tipografía ya cargada.
document.fonts.load('500 16px Figtree').then(()=>redrawMap())
// Al recargar se vuelve a la misma sección y al mismo punto. En una ventana nueva se empieza por Historia.
window.addEventListener('pagehide',()=>{
 try{sessionStorage.setItem('atlas-view',JSON.stringify({page,epoch,site,scope,area,langTab,group,search,top:scrollY}))}catch{}
})
function restoreView(){
 let view={}
 try{view=JSON.parse(sessionStorage.getItem('atlas-view'))||{}}catch{}
 if(periods[view.epoch])epoch=view.epoch
 if(places[view.site])site=view.site
 if([0,1,2].includes(view.scope))scope=view.scope
 if(region[view.area])area=view.area
 if(view.langTab==='words')langTab='words'
 if(groups[view.group])group=view.group
 if(typeof view.search==='string')search=view.search
 go(['map','history','culture','words','safety'].includes(view.page)?view.page:'history')
 if(view.top>0)window.scrollTo(0,view.top)
}
history.scrollRestoration='manual'
restoreView()

// En la web publicada, el navegador guarda la guía completa para usarla sin conexión.
if(location.protocol==='https:'||location.hostname==='localhost'){
 const first=!navigator.serviceWorker?.controller
 navigator.serviceWorker?.register('service-worker.js').then(()=>navigator.serviceWorker.ready).then(()=>{if(first)toast('Listo. Ya puedes usar la guía sin conexión.')}).catch(()=>toast('No se ha podido guardar la guía. Vuelve a abrirla con conexión.'))
}
