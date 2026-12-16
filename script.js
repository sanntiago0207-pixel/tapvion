const $ = (s, root=document) => root.querySelector(s);
const backdrop = $('#modalBackdrop');
const modalTitle = $('#modalTitle');
const modalContent = $('#modalContent');
const consentBackdrop = $('#consentBackdrop');
const toast = $('#toast');
const LEGAL_VERSION = 'borrador-1.0';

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
  cookies: ['Política de cookies', '<p>Esta versión no incorpora herramientas de analítica, publicidad ni cookies de terceros. Si en el futuro se añaden, se deberá informar qué tecnologías se usan, para qué sirven y cómo gestionarlas. La necesidad de consentimiento depende del tipo de cookie y de la normativa aplicable.</p>'],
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
// Agujero negro renderizado en tiempo real: disco giratorio, lente gravitacional y arrastre.
const blackHole = document.getElementById('blackHole');
const blackHoleVideo = document.getElementById('blackHoleVideo');
const hero = document.querySelector('.hero');
const spaceCanvas = document.getElementById('spaceCanvas');

if (blackHole && hero && spaceCanvas) {
  const ctx = spaceCanvas.getContext('2d');
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  let dragging = false;
  let moved = false;
  let width = 0;
  let height = 0;
  let pixelRatio = 1;
  let radius = 100;
  let anchorX = null;
  let anchorY = null;
  let pointerStartX = 0;
  let pointerStartY = 0;
  let pulseStarted = -Infinity;
  let stars = [];
  let frame = 0;

  function seededRandom(seed) {
    let value = seed >>> 0;
    return () => {
      value = (value * 1664525 + 1013904223) >>> 0;
      return value / 4294967296;
    };
  }

  function resizeCanvas() {
    const rect = hero.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    spaceCanvas.width = Math.round(width * pixelRatio);
    spaceCanvas.height = Math.round(height * pixelRatio);
    ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    radius = Math.max(64, Math.min(142, height * .19, width * .16));
    blackHole.style.width = `${radius * 4.4}px`;
    blackHole.style.height = `${radius * 2.475}px`;
    const random = seededRandom(2407);
    stars = Array.from({ length: Math.round(width * height / 4200) }, () => ({
      x: random() * width,
      y: random() * height,
      size: .35 + random() * 1.35,
      phase: random() * Math.PI * 2,
      blue: random() > .55
    }));
  }

  function drawNebula() {
    ctx.fillStyle = '#02030b';
    ctx.fillRect(0, 0, width, height);
    const clouds = [
      [width * .18, height * .36, width * .43, 'rgba(80,31,180,.25)'],
      [width * .82, height * .68, width * .38, 'rgba(25,76,176,.21)'],
      [width * .52, height * .08, width * .28, 'rgba(105,34,167,.12)']
    ];
    clouds.forEach(([x, y, r, color]) => {
      const glow = ctx.createRadialGradient(x, y, 0, x, y, r);
      glow.addColorStop(0, color);
      glow.addColorStop(1, 'rgba(2,3,11,0)');
      ctx.fillStyle = glow;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    });
  }

  function drawStars(time) {
    stars.forEach(star => {
      const twinkle = .48 + .52 * Math.sin(time * .0012 + star.phase);
      ctx.beginPath();
      ctx.fillStyle = star.blue
        ? `rgba(126,174,255,${twinkle * .72})`
        : `rgba(235,224,255,${twinkle * .78})`;
      ctx.arc(star.x, star.y, star.size * (.75 + twinkle * .35), 0, Math.PI * 2);
      ctx.fill();
    });
  }

  function drawDiskHalf(cx, cy, r, time, front) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-.055 + Math.sin(time * .00019) * .025);
    ctx.scale(1, .29);
    ctx.beginPath();
    ctx.rect(-r * 3, front ? 0 : -r * 3, r * 6, r * 3);
    ctx.clip();

    const inner = r * .68;
    const outer = r * 2.18;
    const disk = ctx.createRadialGradient(0, 0, inner * .82, 0, 0, outer);
    disk.addColorStop(0, 'rgba(255,239,206,.98)');
    disk.addColorStop(.13, 'rgba(255,175,104,.96)');
    disk.addColorStop(.31, 'rgba(195,92,255,.87)');
    disk.addColorStop(.57, 'rgba(91,67,255,.59)');
    disk.addColorStop(.82, 'rgba(32,111,255,.25)');
    disk.addColorStop(1, 'rgba(32,111,255,0)');
    ctx.shadowColor = front ? '#a958ff' : '#498dff';
    ctx.shadowBlur = front ? r * .3 : r * .2;
    ctx.beginPath();
    ctx.ellipse(0, 0, outer, outer * .72, 0, 0, Math.PI * 2);
    ctx.ellipse(0, 0, inner, inner * .7, 0, 0, Math.PI * 2, true);
    ctx.fillStyle = disk;
    ctx.fill('evenodd');
    ctx.shadowBlur = 0;

    for (let i = 0; i < 18; i++) {
      const orbit = inner + (outer - inner) * ((i % 6) / 6 + .08);
      const angle = time * (.00022 + (i % 4) * .000035) + i * 1.71;
      const span = .12 + (i % 3) * .055;
      ctx.beginPath();
      ctx.ellipse(0, 0, orbit, orbit * .72, 0, angle, angle + span);
      ctx.strokeStyle = i % 3 === 0
        ? `rgba(255,231,194,${front ? .84 : .55})`
        : `rgba(${i % 2 ? '190,111,255' : '92,156,255'},${front ? .65 : .4})`;
      ctx.lineWidth = i % 4 === 0 ? 2.2 : 1.2;
      ctx.shadowColor = ctx.strokeStyle;
      ctx.shadowBlur = 9;
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawHole(cx, cy, r, time) {
    const halo = ctx.createRadialGradient(cx, cy, r * .65, cx, cy, r * 3.15);
    halo.addColorStop(0, 'rgba(87,34,191,.44)');
    halo.addColorStop(.42, 'rgba(49,67,195,.17)');
    halo.addColorStop(1, 'rgba(6,9,33,0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(cx, cy, r * 3.15, 0, Math.PI * 2);
    ctx.fill();

    drawDiskHalf(cx, cy, r, time, false);

    ctx.save();
    ctx.shadowColor = '#e5c2ff';
    ctx.shadowBlur = r * .19;
    const photonRing = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
    photonRing.addColorStop(0, '#7fa8ff');
    photonRing.addColorStop(.32, '#f5d9ff');
    photonRing.addColorStop(.62, '#fff0d7');
    photonRing.addColorStop(1, '#9d68ff');
    ctx.beginPath();
    ctx.arc(cx, cy, r * .72, 0, Math.PI * 2);
    ctx.lineWidth = Math.max(2, r * .035);
    ctx.strokeStyle = photonRing;
    ctx.stroke();
    ctx.restore();

    const core = ctx.createRadialGradient(cx - r * .2, cy - r * .22, r * .05, cx, cy, r * .71);
    core.addColorStop(0, '#000');
    core.addColorStop(.78, '#010106');
    core.addColorStop(1, '#10071e');
    ctx.fillStyle = core;
    ctx.beginPath();
    ctx.arc(cx, cy, r * .69, 0, Math.PI * 2);
    ctx.fill();

    drawDiskHalf(cx, cy, r, time, true);

    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    for (let i = 0; i < 12; i++) {
      const angle = time * .00034 + i * Math.PI / 6;
      const px = cx + Math.cos(angle) * r * (1.05 + (i % 3) * .24);
      const py = cy + Math.sin(angle) * r * .31;
      const particle = ctx.createRadialGradient(px, py, 0, px, py, 5 + r * .035);
      particle.addColorStop(0, 'rgba(255,238,222,.9)');
      particle.addColorStop(1, 'rgba(163,99,255,0)');
      ctx.fillStyle = particle;
      ctx.fillRect(px - r * .1, py - r * .1, r * .2, r * .2);
    }
    ctx.restore();

    const pulseAge = time - pulseStarted;
    if (pulseAge >= 0 && pulseAge < 1100) {
      const progress = pulseAge / 1100;
      ctx.beginPath();
      ctx.arc(cx, cy, r * (.82 + progress * 2.25), 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(183,139,255,${1 - progress})`;
      ctx.lineWidth = 2.5 * (1 - progress) + .4;
      ctx.shadowColor = '#a56aff';
      ctx.shadowBlur = 24 * (1 - progress);
      ctx.stroke();
      ctx.shadowBlur = 0;
    }
  }

  function animate(time) {
    if (!width || !height) resizeCanvas();
    drawNebula();
    drawStars(time);
    const orbitX = motionPreference.matches ? 0 : Math.sin(time * .00032) * Math.min(46, width * .045);
    const orbitY = motionPreference.matches ? 0 : Math.sin(time * .00047) * Math.min(15, height * .018);
    const cx = dragging ? anchorX : (anchorX ?? width / 2) + orbitX;
    const cy = dragging ? anchorY : (anchorY ?? height * .48) + orbitY;
    let nasaFrameDrawn = false;
    if (blackHoleVideo && blackHoleVideo.readyState >= 2 && !blackHoleVideo.error) {
      try {
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        ctx.drawImage(blackHoleVideo, cx - radius * 2.2, cy - radius * 1.2375, radius * 4.4, radius * 2.475);
        ctx.globalCompositeOperation = 'source-over';
        ctx.beginPath();
        ctx.arc(cx, cy, radius * .53, 0, Math.PI * 2);
        ctx.fillStyle = '#000';
        ctx.shadowColor = '#000';
        ctx.shadowBlur = radius * .08;
        ctx.fill();
        ctx.restore();
        nasaFrameDrawn = true;
      } catch (_) {}
    }
    if (!nasaFrameDrawn) {
      drawHole(cx, cy, radius, motionPreference.matches ? 0 : time);
    }
    blackHole.style.left = `${cx}px`;
    blackHole.style.top = `${cy}px`;
    if (!document.hidden) frame = requestAnimationFrame(animate);
  }

  blackHole.addEventListener('pointerdown', event => {
    dragging = true;
    moved = false;
    pointerStartX = event.clientX;
    pointerStartY = event.clientY;
    const rect = hero.getBoundingClientRect();
    anchorX = event.clientX - rect.left;
    anchorY = event.clientY - rect.top;
    blackHole.setPointerCapture(event.pointerId);
  });

  blackHole.addEventListener('pointermove', event => {
    if (!dragging) return;
    if (Math.abs(event.clientX - pointerStartX) + Math.abs(event.clientY - pointerStartY) > 4) moved = true;
    const rect = hero.getBoundingClientRect();
    anchorX = Math.max(radius * 1.8, Math.min(width - radius * 1.8, event.clientX - rect.left));
    anchorY = Math.max(radius * .9, Math.min(height - radius * .9, event.clientY - rect.top));
  });

  blackHole.addEventListener('pointerup', () => { dragging = false; });
  blackHole.addEventListener('pointercancel', () => { dragging = false; });
  blackHole.addEventListener('click', event => {
    if ((event.detail === 0 || !moved) && blackHoleVideo) {
      blackHoleVideo.playbackRate = 1.8;
      blackHoleVideo.play().catch(() => {});
      window.setTimeout(() => { blackHoleVideo.playbackRate = 1; }, 1800);
    }
  });
  window.addEventListener('resize', resizeCanvas);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(animate);
    }
  });
  resizeCanvas();
  frame = requestAnimationFrame(animate);
}
termsCheck.addEventListener('change',updateAccept);privacyCheck.addEventListener('change',updateAccept);
accept.addEventListener('click',()=>{if(accept.disabled)return;const record={version:LEGAL_VERSION,acceptedAt:new Date().toISOString(),terms:true,privacyAcknowledged:true,method:'aceptación expresa mediante dos casillas independientes',userAgent:navigator.userAgent};localStorage.setItem('tapvion-consent',JSON.stringify(record));consentBackdrop.hidden=true;document.body.style.overflow='auto';notify('Aceptación registrada en este navegador.');});
$('#declineConsent').addEventListener('click',()=>{termsCheck.checked=false;privacyCheck.checked=false;updateAccept();$('#declineMessage').hidden=false;});
if(!localStorage.getItem('tapvion-consent')){consentBackdrop.hidden=false;document.body.style.overflow='hidden'}
