const $ = (s, root=document) => root.querySelector(s);
const backdrop = $('#modalBackdrop');
const modalTitle = $('#modalTitle');
const modalContent = $('#modalContent');
const consentBackdrop = $('#consentBackdrop');
const toast = $('#toast');
const LEGAL_VERSION = 'borrador-1.0';

// Carga el contenido que el editor visual guarda en content/site.json.
async function loadEditableContent() {
  try {
    const response = await fetch('./content/site.json', { cache: 'no-cache' });
    if (!response.ok) return;
    const content = await response.json();
    if (content.meta?.title) {
      document.title = content.meta.title;
      for (const selector of ['meta[property="og:title"]', 'meta[name="twitter:title"]']) {
        const tag = document.querySelector(selector);
        if (tag) tag.content = content.meta.title;
      }
    }
    if (content.meta?.description) {
      const description = document.getElementById('pageDescription');
      if (description) description.content = content.meta.description;
      const socialDescription = document.querySelector('meta[property="og:description"]');
      if (socialDescription) socialDescription.content = content.meta.description;
    }
    for (const element of document.querySelectorAll('[data-cms-text]')) {
      const path = element.dataset.cmsText.split('.');
      let value = content;
      for (const key of path) value = value?.[key];
      if (typeof value === 'string') element.textContent = value;
    }
    if (Array.isArray(content.features)) {
      const grid = document.getElementById('featureGrid');
      if (grid) {
        grid.replaceChildren();
        content.features.forEach((feature, index) => {
          const card = document.createElement('article');
          card.className = 'feature-card';
          const number = document.createElement('span');
          number.textContent = feature.number || String(index + 1).padStart(2, '0');
          const title = document.createElement('h3');
          title.textContent = feature.title || '';
          const description = document.createElement('p');
          description.textContent = feature.description || '';
          card.append(number, title, description);
          grid.append(card);
        });
      }
    }
  } catch (error) {
    console.warn('No se pudo cargar el contenido editable de TAPVION.', error);
  }
}
loadEditableContent();

// Rastro luminoso tipo fluido inspirado en SplashCursor, adaptado a la web estática.
(() => {
  const canvas = document.getElementById('splashCursor');
  if (!canvas) return;
  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const points = [];
  const splashes = [];
  const maxPoints = 24;
  let width = 0, height = 0, scale = 1, pointer = null, lastFrame = 0;

  function resize() {
    scale = Math.min(window.devicePixelRatio || 1, window.innerWidth < 700 ? 1.25 : 1.6);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  window.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch' || reducedMotion.matches) return;
    const now = performance.now();
    if (pointer) {
      const dx = event.clientX - pointer.x, dy = event.clientY - pointer.y;
      const distance = Math.hypot(dx, dy);
      const count = Math.min(5, Math.ceil(distance / 18));
      for (let i = 1; i <= count; i++) {
        const t = i / count;
        points.push({ x: pointer.x + dx * t, y: pointer.y + dy * t, born: now, size: 5 + Math.random() * 4 });
      }
    }
    pointer = { x: event.clientX, y: event.clientY };
    if (points.length > maxPoints) points.splice(0, points.length - maxPoints);
  }, { passive: true });

  window.addEventListener('pointerdown', event => {
    if (event.pointerType === 'touch' || reducedMotion.matches) return;
    const now = performance.now();
    splashes.push({ x: event.clientX, y: event.clientY, born: now, hue: 268, power: 1 });
  }, { passive: true });
  window.addEventListener('blur', () => { pointer = null; points.length = 0; });

  function draw(now) {
    const dt = Math.min(40, now - (lastFrame || now));
    lastFrame = now;
    ctx.clearRect(0, 0, width, height);
    const live = points.filter(p => now - p.born < 620);
    points.length = 0;
    points.push(...live);
    if (live.length > 1) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 1; i < live.length; i++) {
        const a = live[i - 1], b = live[i];
        const life = Math.max(0, 1 - (now - b.born) / 620);
        const sway = Math.sin(now * .004 + i * .7) * (1 + dt * .025);
        ctx.beginPath();
        ctx.moveTo(a.x + sway, a.y - sway);
        ctx.quadraticCurveTo((a.x + b.x) / 2 - sway * 2, (a.y + b.y) / 2 + sway * 2, b.x, b.y);
        ctx.lineWidth = b.size * life;
        ctx.lineCap = 'round';
        ctx.strokeStyle = `rgba(126,75,255,${.26 * life})`;
        ctx.shadowBlur = 20;
        ctx.shadowColor = '#8b42ff';
        ctx.stroke();
        ctx.lineWidth = Math.max(1, b.size * .26 * life);
        ctx.strokeStyle = `rgba(185,210,255,${.52 * life})`;
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#4388ff';
        ctx.stroke();
      }
      ctx.restore();
    }
    for (let i = splashes.length - 1; i >= 0; i--) {
      const splash = splashes[i];
      const age = (now - splash.born) / 650;
      if (age >= 1) { splashes.splice(i, 1); continue; }
      const radius = 12 + age * 82;
      const alpha = (1 - age) * .7;
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.lineWidth = 2.5 * (1 - age) + .4;
      ctx.strokeStyle = `hsla(${splash.hue},100%,72%,${alpha})`;
      ctx.shadowColor = '#9b52ff';
      ctx.shadowBlur = 22 * (1 - age);
      ctx.beginPath();
      ctx.ellipse(splash.x, splash.y, radius, radius * .68, age * 1.8, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(splash.x, splash.y, radius * .48, age * 2, age * 2 + Math.PI * 1.45);
      ctx.stroke();
      ctx.restore();
    }
    requestAnimationFrame(draw);
  }
  if (!reducedMotion.matches) requestAnimationFrame(draw);
})();

const sections = {
  nosotros: ['Quiénes somos', `<p>En <strong>TAPVION TECHNOLOGY</strong> transformamos ideas en experiencias digitales. Somos un proyecto tecnológico enfocado en el diseño y creación de páginas web modernas, claras y funcionales.</p><div class="modal-list"><div><strong>Misión</strong><br>Crear soluciones digitales innovadoras que conviertan las ideas de nuestros clientes en páginas web.</div><div><strong>Visión</strong><br>Ser reconocidos por crear experiencias digitales creativas, modernas y funcionales.</div></div>`],
  servicios: ['Servicios', `<p>Diseñamos y desarrollamos páginas web que se adaptan a celulares, tablets y computadores.</p><div class="modal-list"><div>✦ Diseño web personalizado</div><div>✦ Desarrollo de páginas responsivas</div><div>✦ Landing pages y sitios informativos</div><div>✦ Publicación y orientación para tu proyecto</div></div><p>¿Tienes un proyecto en mente? Cuéntanos tu idea y conversemos.</p>`],
  catalogo: ['Catálogo', `<p>Aquí conocerás los sitios web creados por TAPVION TECHNOLOGY.</p><div class="modal-list"><div>Próximamente: nuestro primer proyecto publicado.</div></div><p>Los enlaces de cada proyecto se agregarán cuando estén publicados.</p>`],
  contacto: ['Contacto', `<p>Elige el canal por el que quieres comunicarte con nosotros.</p><div class="action-links"><a href="https://wa.me/Santiagog7?s=t" target="_blank" rel="noopener">WhatsApp ↗</a><a href="https://www.instagram.com/sanntiagoss?evlk=Ym84bXoxYW0xM3N4" target="_blank" rel="noopener">Instagram ↗</a></div>`],
  idea: ['Cuéntanos tu idea', `<p>Describe brevemente la página web que imaginas. En esta primera versión el formulario es demostrativo y no almacena respuestas.</p><form id="ideaForm"><label class="form-field">Tu nombre (opcional)<input name="name" maxlength="80" autocomplete="name"></label><label class="form-field">¿Qué página tienes en mente?<textarea name="idea" required maxlength="2000" placeholder="Cuéntanos qué necesitas..."></textarea></label><label class="check-row"><input type="checkbox" required> He leído la <button class="inline-link" type="button" data-legal="privacy">Política de privacidad</button>.</label><button class="primary-action" type="submit">PREPARAR MENSAJE →</button></form>`],
  sugerencias: ['Buzón de sugerencias', `<p>Tus comentarios nos ayudan a mejorar. En esta versión el formulario es demostrativo y todavía no guarda datos en una base de datos.</p><form id="suggestionForm"><label class="form-field">Sugerencia<textarea name="suggestion" required maxlength="1500" placeholder="Escribe tu sugerencia..."></textarea></label><label class="check-row"><input type="checkbox" required> He leído la <button class="inline-link" type="button" data-legal="privacy">Política de privacidad</button>.</label><button class="primary-action" type="submit">PREPARAR SUGERENCIA →</button></form>`],
  legal: ['Información legal', `<p><strong>Importante:</strong> estos apartados son una estructura inicial, no documentos legales definitivos. Antes de recibir datos o pagos reales, deben completarse con los datos del responsable y revisarse conforme a la normativa aplicable en Colombia.</p><div class="modal-list"><div><strong>Términos y condiciones</strong><br>Reglas de uso del sitio y contratación de servicios. <button class="inline-link" data-legal="terms">Consultar borrador</button></div><div><strong>Política de privacidad</strong><br>Tratamiento, finalidad, derechos y contacto del responsable. <button class="inline-link" data-legal="privacy">Consultar borrador</button></div><div><strong>Política de cookies</strong><br>Esta maqueta no instala cookies de analítica o publicidad. <button class="inline-link" data-legal="cookies">Consultar borrador</button></div><div><strong>Política de reembolsos</strong><br>Condiciones de cancelación y devolución que deben definirse antes de vender. <button class="inline-link" data-legal="refunds">Consultar borrador</button></div></div>`]
};
const legalDocs = {
  terms: ['Términos y condiciones', '<p>Este sitio presenta información sobre TAPVION TECHNOLOGY y sus servicios de diseño y creación web. El alcance, precio, tiempos, entregables, revisiones, soporte y condiciones de cada proyecto deberán acordarse por escrito antes de iniciar.</p><p>El titular del sitio, sus datos de contacto, domicilio, condiciones de contratación y mecanismos de reclamación deben completarse antes de publicar comercialmente.</p>'],
  privacy: ['Política de privacidad', '<p>Antes de recopilar datos reales se debe identificar al responsable del tratamiento, explicar las finalidades, indicar cómo ejercer los derechos de consulta, actualización, rectificación y supresión, y habilitar un canal de contacto.</p><p>Se recomienda solicitar únicamente los datos estrictamente necesarios y obtener autorización válida cuando corresponda, conforme a la Ley 1581 de 2012 y sus normas reglamentarias.</p>'],
  cookies: ['Política de cookies', '<p>Esta versión no incorpora cookies de seguimiento, analítica, publicidad ni terceros. Guarda localmente en tu navegador la aceptación legal y la preferencia de este aviso; esos datos no se envían al servidor. Si en el futuro se añaden tecnologías opcionales, se informará qué son y cómo gestionarlas.</p>'],
  refunds: ['Política de reembolsos', '<p>La política definitiva debe explicar cómo solicitar cancelaciones o reembolsos, los plazos, el tratamiento de anticipos, los trabajos ya realizados y las excepciones legales aplicables. No se deben prometer condiciones que la empresa no pueda cumplir.</p>']
};
function showModal(title, html){ modalTitle.textContent=title; modalContent.innerHTML=html; backdrop.hidden=false; document.body.style.overflow='hidden'; }
function closeModal(){ backdrop.hidden=true; document.body.style.overflow=consentBackdrop.hidden?'auto':'hidden'; }
function notify(message){toast.textContent=message;toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),3200)}
function openSection(key){const s=sections[key];if(s)showModal(s[0],s[1]);$('#mainNav').classList.remove('open');$('#menuToggle').setAttribute('aria-expanded','false')}
document.addEventListener('click',e=>{
 const open=e.target.closest('[data-open]'); if(open){openSection(open.dataset.open);return}
 const legal=e.target.closest('[data-legal]'); if(legal){const d=legalDocs[legal.dataset.legal];if(d)showModal(d[0],d[1]);return}
});
$('#modalClose').addEventListener('click',closeModal);
backdrop.addEventListener('click',e=>{if(e.target===backdrop)closeModal()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeModal();$('#mainNav').classList.remove('open')}});
$('#menuToggle').addEventListener('click',()=>{const nav=$('#mainNav');nav.classList.toggle('open');$('#menuToggle').setAttribute('aria-expanded',nav.classList.contains('open')?'true':'false')});
$('#themeToggle').addEventListener('click',()=>{document.body.classList.toggle('light-mode');$('#themeToggle').textContent=document.body.classList.contains('light-mode')?'☀':'☾'});
$('#modalContent').addEventListener('submit',e=>{if(e.target.id==='ideaForm'||e.target.id==='suggestionForm'){e.preventDefault();const isIdea=e.target.id==='ideaForm';const field=e.target.querySelector('textarea').value.trim();if(!field)return;const message=isIdea?`Hola, soy ${e.target.name.value||'un cliente'}. Tengo esta idea para una página web: ${field}`:`Tengo una sugerencia para TAPVION TECHNOLOGY: ${field}`;window.open('https://wa.me/Santiagog7?s=t&text='+encodeURIComponent(message),'_blank','noopener');notify('Se preparó el mensaje en WhatsApp. Aún no se guarda en una base de datos.');closeModal();}});
const termsCheck=$('#termsCheck'), privacyCheck=$('#privacyCheck'), accept=$('#acceptConsent');
$('#currentYear').textContent=new Date().getFullYear();
function updateAccept(){accept.disabled=!(termsCheck.checked&&privacyCheck.checked)}
// El video ocupa el fondo. El cursor desplaza suavemente la cámara en vertical.
const backgroundVideo = document.getElementById('spaceBackgroundVideo');
if (backgroundVideo) {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let targetY = 0;
  let cameraY = 0;
  let cameraFrame = 0;

  function cameraRange() { return Math.min(72, window.innerHeight * .07); }
  window.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse') return;
    targetY = (event.clientY / window.innerHeight - .5) * cameraRange();
  }, { passive: true });
  window.addEventListener('blur', () => { targetY = 0; });

  function moveCamera(time) {
    const drift = reduceMotion.matches ? 0 : Math.sin(time * .00022) * Math.min(16, window.innerHeight * .016);
    const destination = targetY + drift;
    cameraY += (destination - cameraY) * .025;
    backgroundVideo.style.setProperty('--camera-y', `${cameraY.toFixed(2)}px`);
    if (document.hidden) { cameraFrame = 0; return; }
    cameraFrame = requestAnimationFrame(moveCamera);
  }

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && !cameraFrame) cameraFrame = requestAnimationFrame(moveCamera);
  });
  cameraFrame = requestAnimationFrame(moveCamera);
}
termsCheck.addEventListener('change',updateAccept);privacyCheck.addEventListener('change',updateAccept);
accept.addEventListener('click',()=>{if(accept.disabled)return;const record={version:LEGAL_VERSION,acceptedAt:new Date().toISOString(),terms:true,privacyAcknowledged:true,method:'aceptación expresa mediante dos casillas independientes',userAgent:navigator.userAgent};localStorage.setItem('tapvion-consent',JSON.stringify(record));consentBackdrop.hidden=true;document.body.style.overflow='auto';notify('Aceptación registrada en este navegador.');});
$('#declineConsent').addEventListener('click',()=>{termsCheck.checked=false;privacyCheck.checked=false;updateAccept();$('#declineMessage').hidden=false;});
if(!localStorage.getItem('tapvion-consent')){consentBackdrop.hidden=false;document.body.style.overflow='hidden'}
const cookieNotice=$('#cookieNotice');
if(!localStorage.getItem('tapvion-cookie-notice'))cookieNotice.hidden=false;
$('#dismissCookieNotice').addEventListener('click',()=>{localStorage.setItem('tapvion-cookie-notice','seen');cookieNotice.hidden=true});
