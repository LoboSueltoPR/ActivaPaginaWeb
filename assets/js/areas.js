// Áreas de Activá: nombre y color del sistema de diseño (assets/css/tokens.css)
const AREAS = {
  educacion:    { nombre: 'Educación',              corto: 'Educación',    color: 'var(--area-educacion-txt)' },
  territorio:   { nombre: 'Territorio y Desarrollo Social', corto: 'Territorio', color: 'var(--area-territorio-txt)' },
  cultura:      { nombre: 'Cultura y Sector Urbano', corto: 'Cultura',      color: 'var(--area-cultura-txt)' },
  genero:       { nombre: 'Género y Diversidades',  corto: 'Género',       color: 'var(--area-genero-txt)' },
  salud:        { nombre: 'Salud y Deporte',        corto: 'Salud y Deporte', color: 'var(--area-salud-txt)' },
  comunicacion: { nombre: 'Comunicación',           corto: 'Comunicación', color: 'var(--area-comunicacion-txt)' }
};

function escHTML(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function solapasHTML(areas) {
  return (areas || []).filter(a => AREAS[a])
    .map(a => `<span class="m-sol" style="--c:${AREAS[a].color}">${escHTML(AREAS[a].corto)}</span>`).join('');
}

function aniosTexto(p) {
  if (!p.desde) return '';
  return p.hasta && p.hasta !== p.desde ? `${p.desde}–${p.hasta}` : String(p.desde);
}

const MESES_LARGOS = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
// fecha "AAAA-MM-DD" sin pasar por UTC
function partesFecha(iso) {
  const [a, m, d] = String(iso).split('-').map(Number);
  return { anio: a, mes: MESES[(m || 1) - 1], mesN: m || 1, dia: d };
}

// Hace entrar los bloques al aparecer en pantalla. Sin JS, o si algo falla, se ven igual.
function activarAparece(root = document) {
  const els = [...root.querySelectorAll('.m-aparece:not(.is-in)')];
  if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('is-in')); return; }
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
  }, { rootMargin: '0px 0px -8% 0px' });
  els.forEach(e => io.observe(e));
  setTimeout(() => els.forEach(e => e.classList.add('is-in')), 2500);
}
window.addEventListener('pageshow', e => { if (e.persisted) document.querySelectorAll('.m-aparece').forEach(el => el.classList.add('is-in')); });
