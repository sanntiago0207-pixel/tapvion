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
// Al tocar el horizonte se expande una onda; al arrastrar, la lente mueve el espacio.
const blackHole = document.getElementById('blackHole');
const hero = document.querySelector('.hero');

if (blackHole && hero) {
  let dragging = false;
  let moved = false;
  let lastX = 0;
  let lastY = 0;
  let driftX = 0;
  let driftY = 0;
  let rotation = 0;
  let lastAngle = 0;

  function getAngle(event) {
    const rect = blackHole.getBoundingClientRect();
    return Math.atan2(event.clientY - (rect.top + rect.height / 2), event.clientX - (rect.left + rect.width / 2)) * 180 / Math.PI;
  }

  function pulse() {
    blackHole.classList.remove('touched');
    void blackHole.offsetWidth;
    blackHole.classList.add('touched');
  }

  blackHole.addEventListener('pointerdown', event => {
    dragging = true;
    moved = false;
    lastX = event.clientX;
    lastY = event.clientY;
    lastAngle = getAngle(event);
    blackHole.setPointerCapture(event.pointerId);
  });

  blackHole.addEventListener('pointermove', event => {
    if (!dragging) return;
    const dx = event.clientX - lastX;
    const dy = event.clientY - lastY;
    if (Math.abs(dx) + Math.abs(dy) > 1) moved = true;
    driftX = Math.max(-24, Math.min(24, driftX - dx * .55));
    driftY = Math.max(-18, Math.min(18, driftY - dy * .55));
    const angle = getAngle(event);
    let difference = angle - lastAngle;
    if (difference > 180) difference -= 360;
    if (difference < -180) difference += 360;
    rotation = Math.max(-1.5, Math.min(1.5, rotation + difference * .025));
    hero.style.setProperty('--space-x', `${driftX}px`);
    hero.style.setProperty('--space-y', `${driftY}px`);
    hero.style.setProperty('--space-rotate', `${rotation}deg`);
    lastX = event.clientX;
    lastY = event.clientY;
    lastAngle = angle;
  });

  function releaseHole() {
    if (!dragging) return;
    dragging = false;
    if (!moved) pulse();
  }

  blackHole.addEventListener('pointerup', releaseHole);
  blackHole.addEventListener('pointercancel', releaseHole);
  blackHole.addEventListener('click', event => { if (event.detail === 0) pulse(); });
}
termsCheck.addEventListener('change',updateAccept);privacyCheck.addEventListener('change',updateAccept);
accept.addEventListener('click',()=>{if(accept.disabled)return;const record={version:LEGAL_VERSION,acceptedAt:new Date().toISOString(),terms:true,privacyAcknowledged:true,method:'aceptación expresa mediante dos casillas independientes',userAgent:navigator.userAgent};localStorage.setItem('tapvion-consent',JSON.stringify(record));consentBackdrop.hidden=true;document.body.style.overflow='auto';notify('Aceptación registrada en este navegador.');});
$('#declineConsent').addEventListener('click',()=>{termsCheck.checked=false;privacyCheck.checked=false;updateAccept();$('#declineMessage').hidden=false;});
if(!localStorage.getItem('tapvion-consent')){consentBackdrop.hidden=false;document.body.style.overflow='hidden'}
