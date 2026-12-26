const pastURL=key=>'images/epocas/'+key+'.webp'

function photoCredit(key){
 const {file,author,license,year}=photos[key]
 const type=license.includes('BY-SA')?'by-sa':'by'
 const version=license.split(' ').pop()
 const source='https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(file)
 return `<a href="${source}" target="_blank" rel="noopener">${author}, ${year}</a> ·
  <a href="https://creativecommons.org/licenses/${type}/${version}/" target="_blank" rel="noopener">${license}</a>`
}

const coverURL=key=>scenes[key].coverPhoto?imageURL(key):pastURL(key)

function sceneSlide(key,state=''){
 const scene=scenes[key]
 const alt=scene.coverPhoto?scene.present:'Recreación · '+scene.past
 return `<div class="era-slide ${state}" data-scene="${key}"><img src="${coverURL(key)}" alt="${alt}" fetchpriority="high"></div>`
}

function sceneButton(){
 return `<button class="open-scene" onclick="openScene(periods[epoch].scene)" aria-haspopup="dialog" aria-label="Ver el cambio" title="Ver el cambio">
   <svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round">
    <circle cx="12" cy="12" r="9"/><path d="M12 3v18M12 3a9 9 0 0 0 0 18Z" fill="currentColor"/>
   </svg>
  </button>`
}

function openScene(key){
 const scene=scenes[key],photo=photos[key]
 const markers=scene.points.map(([x,y],i)=>
  `<span class="scene-number" aria-hidden="true" style="left:${x}%;top:${y}%">${i+1}</span>`
 ).join('')
 function view(label,date,type,src,alt){
  return `<figure>
   <figcaption><strong>${label}</strong> ${date} · ${type}</figcaption>
   <div class="scene-frame">
    <img src="${src}" alt="${alt}">
    ${markers}
   </div>
  </figure>`
 }
 pop(scene.title,`
  <div class="scene-content">
   <div class="scene-pair">
    ${view('Antes',scene.date,'Recreación',pastURL(key),scene.past)}
    ${view('Después',photo?.year??'Hoy',photo?'Fotografía':'Ilustración',imageURL(scene.modern??key),scene.present)}
   </div>
   <ol class="scene-points" aria-label="Dos diferencias principales">
    ${scene.points.map(([,,name,description],i)=>`
     <li>
      <span class="scene-number" aria-hidden="true">${i+1}</span>
      <div><strong>${name}</strong> ${description}</div>
     </li>`).join('')}
   </ol>
   <div class="scene-credit">${photo?'Foto de '+photoCredit(key)+' · Recreación con IA a partir de la foto.':'Ambas imágenes son recreaciones con IA del paisaje del Haouz.'}</div>
  </div>`,true)
 dlg.classList.add('scene-viewer')
}
