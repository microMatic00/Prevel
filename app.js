/* ===================== PREVEL — interacciones ===================== */
/* WhatsApp: número de Prevel (formato internacional, sin signos) */
const WA_NUMBER = "5492215611002";
const WA_BASE_MSG = "Hola Prevel, quería consultar por";
function waLink(detail){
  const msg = detail ? `${WA_BASE_MSG}: ${detail}.` : `${WA_BASE_MSG}...`;
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
}

/* ---------------------------------------------------------------
   CATÁLOGO  ·  data-driven.
   Para administrar sin re-deploy, reemplazar este array por un
   fetch a PocketBase:  pb.collection('productos').getFullList()
   manteniendo las mismas claves.
----------------------------------------------------------------*/
const CATALOG = [
  { nombre:"Muro símil quebracho",
    img:"assets/similMadera2.jpeg",
    imgs:["assets/similMadera2.jpeg","assets/similMaderaO.jpeg","assets/planta+quebracho.jpg"],
    estado:"stock",
    desc:"Textura símil madera de quebracho. Cálido, natural y de muy bajo mantenimiento.",
    descFull:"Panel con textura símil madera de quebracho, fabricado en hormigón premoldeado con moldes de alta precisión que replican la veta y el color natural del quebracho. Cálido, natural y de muy bajo mantenimiento. Compatible con el sistema modular de columnas y disponible en distintas alturas para adaptarse a cada proyecto." },
  { nombre:"Muro símil ladrillo",
    img:"assets/muro-simil-ladrillo.jpg",
    imgs:["assets/muro-simil-ladrillo.jpg","assets/cerco-ladrillos1.png"],
    estado:"order",
    desc:"Apariencia de ladrillo visto resuelta en hormigón premoldeado. Pedido personalizado.",
    descFull:"Panel con apariencia de ladrillo visto, resuelto en hormigón premoldeado. Brinda una estética cálida y tradicional con la durabilidad y el bajo mantenimiento del hormigón. Cada panel replica con fidelidad la textura y el color del ladrillo. Se fabrica a pedido según las medidas y especificaciones del proyecto." },
  { nombre:"Muro hormigón liso",
    img:"assets/paradk.png",
    imgs:["assets/paradk.png"],
    estado:"order",
    desc:"Terminación lisa y estética minimalista. Ideal para frentes contemporáneos.",
    descFull:"Panel de hormigón con terminación lisa. Estética limpia y minimalista, ideal para frentes contemporáneos y proyectos de diseño que buscan una línea sencilla y prolija. La superficie uniforme del hormigón premoldeado ofrece un acabado de calidad y gran durabilidad. Disponible en distintas alturas y compatible con el sistema modular de columnas." },
  { nombre:"Muro símil ladrillo piedra",
    img:"assets/muro-simil-ladrillo-piedra.jpg",
    imgs:["assets/muro-simil-ladrillo-piedra.jpg"],
    estado:"order",
    desc:"Bloques símil piedra con gran textura y presencia. A medida del proyecto.",
    descFull:"Panel con textura símil ladrillo piedra que aporta una estética robusta y natural con gran presencia visual. Fabricado en hormigón premoldeado que replica fielmente la apariencia de la piedra rústica. Se produce a medida según los requerimientos del proyecto, en distintas alturas y combinaciones de columnas." },
];

const ALAMBRADOS = [
  { nombre:"Tejido romboidal",
    img:"assets/grilla2.png",
    imgs:["assets/grilla2.png"],
    estado:"stock",
    desc:"El alambrado clásico, versátil y económico. Disponible en distintas alturas y calibres de alambre.",
    descFull:"El alambrado de tejido romboidal es la solución clásica para delimitar terrenos, propiedades y predios. Versátil y económico, disponible en distintas alturas y calibres de alambre según el uso requerido. Se instala sobre postes de hormigón premoldeado propios. Ideal para uso residencial, rural y comercial." },
  { nombre:"Tejido cuadrado (nervomalla)",
    img:"assets/grilla2.png",
    imgs:["assets/grilla2.png"],
    estado:"stock",
    desc:"Mayor rigidez y mejor estética que el romboidal. Muy usado en jardines y frentes.",
    descFull:"El tejido cuadrado o nervomalla ofrece mayor rigidez estructural y una estética más prolija que el tejido romboidal. Muy utilizado en frentes de jardín, parques y perímetros donde se busca una buena terminación visual. Disponible en distintas alturas y combinable con postes y portones de fabricación propia." },
  { nombre:"Olímpico / doble torsión",
    img:"assets/grilla2.png",
    imgs:["assets/grilla2.png"],
    estado:"order",
    desc:"Alta resistencia y durabilidad. Recomendado para terrenos con desniveles o usos exigentes.",
    descFull:"El alambrado olímpico de doble torsión ofrece la mayor resistencia y durabilidad entre los tipos de tejido. Su estructura trenzada le permite adaptarse a terrenos con desniveles o irregularidades sin perder firmeza. Recomendado para usos más exigentes: quintas, campos, galpones y perímetros industriales. A pedido." },
];

const SOLUCIONES = [
  { nombre:"Pérgolas premoldeadas", ph:"pérgola" },
  { nombre:"Alambrados y portones", ph:"alambrado" },
  { nombre:"Baldosas", ph:"baldosa" },
  { nombre:"Postes", ph:"poste" },
  { nombre:"Parasoles", ph:"parasol" },
  { nombre:"Bancos", ph:"banco" },
  { nombre:"Topes para autos", ph:"tope" },
  { nombre:"Soluciones a medida", ph:"a medida" },
];

const TRABAJOS = [
  { img:"assets/cerco-pileta.jpg", titulo:"Cerco perimetral · borde de pileta", lugar:"Villa Elisa" },
  { img:"assets/muro-simil-quebracho.jpg", titulo:"Muro símil quebracho en jardín", lugar:"La Plata" },
  { img:"assets/cerco-patio-juegos.jpg", titulo:"Cerramiento de patio familiar", lugar:"City Bell" },
  { img:"assets/muro-hormigon-liso.jpg", titulo:"Muro hormigón liso", lugar:"La Plata" },
  { img:"assets/muro-simil-ladrillo-piedra.jpg", titulo:"Muro símil ladrillo piedra", lugar:"Villa Elisa" },
  { img:"assets/muro-blanco-jardin.jpg", titulo:"Cerramiento perimetral premoldeado", lugar:"City Bell" },
];

const TAG = { stock:['tag-stock','En stock'], order:['tag-order','A pedido'], sistema:['tag-order','Sistema'] };

const ICON_EYE = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`;

/* ---------------- Render catálogo ---------------- */
function renderCatalogo(){
  const grid = document.getElementById('catalogo-grid');
  if(grid){
    grid.innerHTML = CATALOG.map((p, i) => {
      const [cls,label] = TAG[p.estado] || TAG.order;
      return `<article class="card reveal flex flex-col cursor-pointer" onclick="openModal(${i})">
        <div class="card-media">
          <img src="${p.img}" alt="${p.nombre}" loading="lazy">
          <div class="card-view-hint">${ICON_EYE} Ver detalles</div>
        </div>
        <div class="p-5 sm:p-6 flex flex-col gap-3 grow">
          <div class="flex items-start justify-between gap-3">
            <h3 class="text-xl sm:text-2xl leading-tight">${p.nombre}</h3>
            <span class="tag ${cls} shrink-0">${label}</span>
          </div>
          <p class="text-[15px] text-[rgb(var(--muted))] grow">${p.desc}</p>
          <a class="btn btn-forest mt-1 self-start text-sm" href="${waLink(p.nombre)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">
            ${ICON_WA} Consultar
          </a>
        </div>
      </article>`;
    }).join('');
  }
  const sol = document.getElementById('soluciones-grid');
  if(sol){
    sol.innerHTML = SOLUCIONES.map(s => `
      <a href="${waLink(s.nombre)}" target="_blank" rel="noopener"
         class="card reveal flex flex-col group">
        <div class="card-media" style="aspect-ratio:4/3"><div class="ph"><span>foto · ${s.ph}</span></div></div>
        <div class="px-4 py-3 flex items-center justify-between gap-2">
          <h4 class="text-base font-semibold" style="font-family:var(--font-display)">${s.nombre}</h4>
          <span class="text-[rgb(var(--sage))] transition-transform group-hover:translate-x-1">→</span>
        </div>
      </a>`).join('');
  }
}

/* ---------------- Render alambrados ---------------- */
function renderAlambrados(){
  const grid = document.getElementById('alambrados-grid');
  if(!grid) return;
  grid.innerHTML = ALAMBRADOS.map((p, i) => {
    const [cls,label] = TAG[p.estado] || TAG.order;
    return `<article class="card reveal flex flex-col cursor-pointer" onclick="openModalAlambrado(${i})">
      <div class="card-media">
        <img src="${p.img}" alt="${p.nombre}" loading="lazy">
        <div class="card-view-hint">${ICON_EYE} Ver detalles</div>
      </div>
      <div class="p-5 sm:p-6 flex flex-col gap-3 grow">
        <div class="flex items-start justify-between gap-3">
          <h3 class="text-xl sm:text-2xl leading-tight">${p.nombre}</h3>
          <span class="tag ${cls} shrink-0">${label}</span>
        </div>
        <p class="text-[15px] text-[rgb(var(--muted))] grow">${p.desc}</p>
        <a class="btn btn-forest mt-1 self-start text-sm" href="${waLink(p.nombre)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">
          ${ICON_WA} Consultar
        </a>
      </div>
    </article>`;
  }).join('');
}

/* ---------------- Carrusel de trabajos (autoplay infinito) ---------------- */
let carIndex = 0, carTrack, carSlides;
let _carTimer = null;
const _CAR_MS = 3000;

function renderTrabajos(){
  carTrack = document.getElementById('car-track');
  if(!carTrack) return;

  // Duplicar slides para loop infinito sin cortes visibles
  carTrack.innerHTML = [...TRABAJOS, ...TRABAJOS].map((t, i) => `
    <figure class="slide" data-i="${i}">
      <img src="${t.img}" alt="${t.titulo}" loading="lazy">
      <figcaption class="slide-cap">
        <div class="eyebrow" style="opacity:.85">${t.lugar}</div>
        <div class="text-lg sm:text-2xl mt-1" style="font-family:var(--font-display);font-weight:800">${t.titulo}</div>
      </figcaption>
    </figure>`).join('');

  carSlides = [...carTrack.querySelectorAll('.slide')];

  const dots = document.getElementById('car-dots');
  dots.innerHTML = TRABAJOS.map((_,i) =>
    `<button aria-label="Ir al trabajo ${i+1}" data-dot="${i}"></button>`).join('');
  dots.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
    stopAutoplay(); goCar(+b.dataset.dot); startAutoplay();
  }));

  carTrack.addEventListener('scroll', syncDots, {passive:true});
  // Pausa al pasar el mouse, reanuda al salir
  carTrack.addEventListener('mouseenter', stopAutoplay);
  carTrack.addEventListener('mouseleave', startAutoplay);

  updateDots();
  startAutoplay();
}

function goCar(i){
  const n = TRABAJOS.length;
  carIndex = Math.max(0, Math.min(carSlides.length - 1, i));
  const el = carSlides[carIndex];
  carTrack.scrollTo({ left: el.offsetLeft - (carTrack.clientWidth - el.clientWidth) / 2, behavior:'smooth' });
  updateDots();

  // Al entrar en la zona duplicada: reset silencioso al terminar la animación
  if(carIndex >= n){
    setTimeout(() => {
      const realIdx = carIndex - n;
      const realEl  = carSlides[realIdx];
      carTrack.scrollTo({ left: realEl.offsetLeft - (carTrack.clientWidth - realEl.clientWidth) / 2, behavior:'instant' });
      carIndex = realIdx;
      updateDots();
    }, 520);
  }
}

function syncDots(){
  const center = carTrack.scrollLeft + carTrack.clientWidth / 2;
  let best = 0, bd = Infinity;
  carSlides.forEach((s, i) => {
    const d = Math.abs(s.offsetLeft + s.clientWidth / 2 - center);
    if(d < bd){ bd = d; best = i; }
  });
  carIndex = best;
  updateDots();
}

function updateDots(){
  const realIdx = carIndex % TRABAJOS.length;
  document.querySelectorAll('#car-dots button').forEach((b, i) =>
    b.setAttribute('aria-current', i === realIdx ? 'true' : 'false'));
}

function startAutoplay(){
  if(_carTimer) return;
  _carTimer = setInterval(() => goCar(carIndex + 1), _CAR_MS);
}

function stopAutoplay(){
  clearInterval(_carTimer);
  _carTimer = null;
}

/* ---------------- Iconos ---------------- */
const ICON_WA = `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.82 11.82 0 0 1 8.413 3.488 11.82 11.82 0 0 1 3.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 0 1-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 0 0 1.515 5.26l-.999 3.648 3.973-1.207zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.71.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>`;

/* ---------------- Modal de producto ---------------- */
let _modalOpen = false;

function openModal(idx){ _showModal(CATALOG[idx]); }
function openModalAlambrado(idx){ _showModal(ALAMBRADOS[idx]); }

function _showModal(p){
  if(!p) return;
  const overlay  = document.getElementById('prod-modal');
  const mainImg  = document.getElementById('modal-main-img');
  const thumbsEl = document.getElementById('modal-thumbs');
  const tagEl    = document.getElementById('modal-tag');
  const nameEl   = document.getElementById('modal-product-name');
  const descEl   = document.getElementById('modal-desc-full');
  const waBtn    = document.getElementById('modal-wa-btn');

  const imgs = (p.imgs && p.imgs.length) ? p.imgs : [p.img];
  mainImg.src = imgs[0];
  mainImg.alt = p.nombre;

  const [cls, label] = TAG[p.estado] || TAG.order;
  tagEl.className = `tag ${cls}`;
  tagEl.textContent = label;
  nameEl.textContent = p.nombre;
  descEl.textContent = p.descFull || p.desc;
  waBtn.href = waLink(p.nombre);

  if(imgs.length > 1){
    thumbsEl.innerHTML = imgs.map((src, i) =>
      `<button class="modal-thumb${i===0?' active':''}" data-src="${src}" aria-label="Foto ${i+1}">
         <img src="${src}" alt="Foto ${i+1}" loading="lazy">
       </button>`
    ).join('');
    thumbsEl.querySelectorAll('.modal-thumb').forEach(btn => {
      btn.addEventListener('click', () => {
        mainImg.style.opacity = '0';
        setTimeout(() => { mainImg.src = btn.dataset.src; mainImg.style.opacity = '1'; }, 120);
        thumbsEl.querySelectorAll('.modal-thumb').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });
    thumbsEl.style.display = '';
  } else {
    thumbsEl.innerHTML = '';
    thumbsEl.style.display = 'none';
  }

  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  overlay.scrollTop = 0;
  _modalOpen = true;
}

function closeModal(){
  document.getElementById('prod-modal').classList.remove('open');
  document.body.style.overflow = '';
  _modalOpen = false;
}

function initModal(){
  document.getElementById('modal-close').addEventListener('click', closeModal);
  document.getElementById('prod-modal').addEventListener('click', function(e){
    if(e.target === this) closeModal();
  });
  document.addEventListener('keydown', e => { if(e.key === 'Escape' && _modalOpen) closeModal(); });
}

/* ---------------- Formulario → WhatsApp ---------------- */
function initForm(){
  const form = document.getElementById('contact-form');
  if(!form) return;
  // poblar select de productos
  const sel = form.querySelector('[name=producto]');
  if(sel){
    [...CATALOG, ...SOLUCIONES, {nombre:"Otra consulta"}].forEach(p=>{
      const o=document.createElement('option'); o.value=p.nombre; o.textContent=p.nombre; sel.appendChild(o);
    });
  }
  form.addEventListener('submit',(e)=>{
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    const err = form.querySelector('.form-err');
    if(!d.nombre || !d.nombre.trim()){ err.textContent="Por favor ingresá tu nombre."; return; }
    if(!d.mensaje || !d.mensaje.trim()){ err.textContent="Contanos brevemente qué necesitás."; return; }
    err.textContent="";
    const lines = [
      `Hola Prevel, soy ${d.nombre.trim()}.`,
      d.producto ? `Consulta sobre: ${d.producto}.` : "",
      d.telefono ? `Mi teléfono: ${d.telefono}.` : "",
      "", d.mensaje.trim()
    ].filter(x=>x!==undefined).join("\n");
    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(lines)}`, "_blank", "noopener");
    const ok = form.querySelector('.form-ok');
    if(ok){ ok.style.display="flex"; }
  });
}

/* ---------------- Nav móvil ---------------- */
function initNav(){
  const burger = document.getElementById('burger');
  const mnav = document.getElementById('mnav');
  const close = document.getElementById('mnav-close');
  const open = ()=>{ mnav.classList.add('open'); document.body.style.overflow='hidden'; };
  const shut = ()=>{ mnav.classList.remove('open'); document.body.style.overflow=''; };
  burger?.addEventListener('click', open);
  close?.addEventListener('click', shut);
  mnav?.querySelectorAll('a').forEach(a=>a.addEventListener('click', shut));
  // header shadow al scrollear
  const header = document.getElementById('header');
  const onScroll = ()=> header.classList.toggle('scrolled', window.scrollY>12);
  onScroll(); window.addEventListener('scroll', onScroll, {passive:true});
}

/* ---------------- Reveal on scroll ---------------- */
function initReveal(){
  const io = new IntersectionObserver((ents)=>{
    ents.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
  }, {threshold:0.12, rootMargin:"0px 0px -8% 0px"});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
}

/* ============================ TWEAKS ============================ */
const TWEAKS = /*EDITMODE-BEGIN*/{"tone":"catalogo","headingFont":"Archivo","heroDark":0.62}/*EDITMODE-END*/;
const TONES = {
  catalogo:{ forest:"45 57 41", deep:"31 39 28", sage:"79 107 64", label:"Catálogo" },
  bosque:  { forest:"34 54 40", deep:"21 36 27", sage:"64 104 70", label:"Bosque" },
  oliva:   { forest:"58 62 36", deep:"41 44 24", sage:"99 104 54", label:"Oliva" },
};
function applyTweaks(){
  const t = TONES[TWEAKS.tone] || TONES.catalogo;
  const r = document.documentElement.style;
  r.setProperty('--forest', t.forest);
  r.setProperty('--forest-deep', t.deep);
  r.setProperty('--sage', t.sage);
  r.setProperty('--font-display', `"${TWEAKS.headingFont}", system-ui, sans-serif`);
  r.setProperty('--hero-overlay', String(TWEAKS.heroDark));
}
function pushTweak(edits){
  Object.assign(TWEAKS, edits);
  applyTweaks();
  window.parent.postMessage({ type:'__edit_mode_set_keys', edits }, '*');
  buildTweakUI();
}
function buildTweakUI(){
  const bd = document.getElementById('twk-bd');
  if(!bd) return;
  const toneBtns = Object.entries(TONES).map(([k,v])=>{
    const pressed = TWEAKS.tone===k;
    return `<button class="sw" data-tone="${k}" aria-pressed="${pressed}" title="${v.label}"
      style="background:rgb(${v.forest})"></button>`;
  }).join('');
  const fonts = ["Archivo","Oswald","Anton"];
  const fontBtns = fonts.map(f=>`<button data-font="${f}" aria-pressed="${TWEAKS.headingFont===f}" style="font-family:'${f}',sans-serif">${f}</button>`).join('');
  bd.innerHTML = `
    <div class="sect">Tono de marca</div>
    <div class="swatches" id="twk-tone">${toneBtns}</div>
    <div class="sect">Tipografía de títulos</div>
    <div class="seg" id="twk-font">${fontBtns}</div>
    <label class="row">
      <span class="lbl">Oscuridad del hero <span class="v">${Math.round(TWEAKS.heroDark*100)}%</span></span>
      <input type="range" id="twk-dark" min="0.3" max="0.85" step="0.01" value="${TWEAKS.heroDark}">
    </label>`;
  bd.querySelectorAll('#twk-tone .sw').forEach(b=>b.onclick=()=>pushTweak({tone:b.dataset.tone}));
  bd.querySelectorAll('#twk-font button').forEach(b=>b.onclick=()=>pushTweak({headingFont:b.dataset.font}));
  bd.querySelector('#twk-dark').oninput = (e)=>{
    TWEAKS.heroDark = +e.target.value; applyTweaks();
    bd.querySelector('.v').textContent = Math.round(TWEAKS.heroDark*100)+'%';
  };
  bd.querySelector('#twk-dark').onchange = (e)=> pushTweak({heroDark:+e.target.value});
}
function initTweaks(){
  const panel = document.getElementById('twk');
  buildTweakUI();
  document.getElementById('twk-x').onclick = ()=>{
    panel.classList.remove('open');
    window.parent.postMessage({ type:'__edit_mode_dismissed' }, '*');
  };
  window.addEventListener('message',(e)=>{
    const ty = e?.data?.type;
    if(ty==='__activate_edit_mode') panel.classList.add('open');
    else if(ty==='__deactivate_edit_mode') panel.classList.remove('open');
  });
  window.parent.postMessage({ type:'__edit_mode_available' }, '*');
  // arrastrar panel
  const hd = panel.querySelector('.hd'); let dx,dy,drag=false;
  hd.addEventListener('pointerdown',(e)=>{ if(e.target.id==='twk-x')return; drag=true; const r=panel.getBoundingClientRect();
    dx=e.clientX-r.left; dy=e.clientY-r.top; hd.setPointerCapture(e.pointerId); });
  hd.addEventListener('pointermove',(e)=>{ if(!drag)return; panel.style.left=(e.clientX-dx)+'px'; panel.style.top=(e.clientY-dy)+'px';
    panel.style.right='auto'; panel.style.bottom='auto'; });
  hd.addEventListener('pointerup',()=>drag=false);
}

/* ---------------- init ---------------- */
document.addEventListener('DOMContentLoaded',()=>{
  applyTweaks();
  renderCatalogo();
  renderAlambrados();
  renderTrabajos();
  initForm();
  initNav();
  initModal();
  initTweaks();
  initReveal();
  // setear enlaces WhatsApp estáticos
  document.querySelectorAll('[data-wa]').forEach(a=>{
    a.href = waLink(a.dataset.wa || "");
  });
});
