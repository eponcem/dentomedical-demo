const tooth = 'M29 11C18 5 6 10 8 24c1 6 5 9 6 18 2 17 9 18 11 6 2-14 7-14 9 0 2 12 9 11 11-6 1-9 5-12 6-18C53 9 41 5 29 11Zm-6-2q8 6 14 5';
const services = [
 ['Ortodoncia','Alineación de dientes y corrección de la mordida.','Conoce las opciones de brackets y alineadores para tu caso. En la primera cita revisamos tu mordida y conversamos sobre tus objetivos.',tooth+' M3 25q8 3 19 3m-2-5h9v10h-9zM29 28h7m0-5h9v10h-9zM45 28l13-3'],
 ['Implantes dentales','Alternativas para reemplazar dientes perdidos.','Evaluamos la zona donde falta el diente y te explicamos las etapas de un implante, los estudios necesarios y otras alternativas disponibles.','M30 9C12 2 5 14 13 29h34C55 14 48 2 30 9Zm-6-2q5 5 13 5M20 29l6 25q4 6 8 0l6-25M19 38l23-4M20 45l20-4M22 52l16-4'],
 ['Estética dental','Blanqueamiento y diseño de sonrisa.','Explora opciones para ajustar el tono o la forma de tus dientes, como blanqueamiento o carillas. Te orientamos según la salud de tu sonrisa.', 'M31 12C14 3 4 14 10 30l5 17q4 18 10 0 4-20 9 0 6 18 10-1l4-15M43 3q0 12 12 12-12 0-12 12 0-12-12-12 12 0 12-12ZM54 25v10m-5-5h10'],
 ['Odontopediatría','Cuidado dental para niñas y niños.','Una visita a su ritmo para conocer la consulta, revisar sus dientes y resolver en familia las dudas sobre el cepillado y los controles.',tooth+' M21 23v3m16-3v3m-13 3q5 7 11 0'],
 ['Limpieza dental','Higiene profesional de dientes y encías.','En esta visita revisamos tus encías, realizamos una limpieza y te mostramos cómo cuidar las zonas de difícil acceso en casa.',tooth+' M16 20q6-5 12 0t14 0M18 27q6-5 12 0t12 0'],
 ['Evaluación dental','Revisión general y plan de atención.','Conversamos sobre tus inquietudes y revisamos dientes y encías para definir juntos los siguientes pasos.', 'M34 12Q29 9 23 11C8 4 3 18 10 31l5 18q4 12 7-4l3-9m28-6a13 13 0 1 1-26 0 13 13 0 1 1 26 0ZM49 40l10 13M34 29l5 5 7-9']
];
const track = document.querySelector('.track');
const info = document.querySelector('#info');
for(const [title,summary,detail,path] of services){
  const card = document.createElement('button');
  card.className='card';
  card.innerHTML=`<svg class="icon" viewBox="0 0 64 64"><path d="${path}"/></svg><strong>${title}</strong><span>${summary}</span><svg><use href="#arrow"/></svg>`;
  card.onclick=()=>{
    info.querySelector('h2').textContent=title;
    info.querySelector('p').textContent=detail;
    info.querySelector('[data-reservar]').dataset.reservar=title;
    info.showModal();
  };
  track.append(card);
}
info.querySelector('.close').onclick=()=>info.close();
info.querySelector('[data-reservar]').onclick=()=>info.close();
document.querySelectorAll('.controls button').forEach((button,i)=>{
  button.onclick=()=>{
    const max=track.scrollWidth-track.clientWidth;
    const step=track.children[1].offsetLeft-track.children[0].offsetLeft;
    const x=track.scrollLeft;
    const left=i ? (x>=max-2?0:x+step) : (x<=2?max:x-step);
    track.scrollTo({left,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  };
});
const menu=document.querySelector('.menu');
const nav=document.querySelector('nav');
function toggleMenu(open){
  nav.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',String(open));
  if(open) nav.querySelector('a').focus();
}
document.addEventListener('click',e=>toggleMenu(menu.contains(e.target)&&!nav.classList.contains('open')));
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&nav.classList.contains('open')){toggleMenu(false);menu.focus()}
});
