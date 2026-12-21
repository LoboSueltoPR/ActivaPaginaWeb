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

// Coberturas agrupadas por año, de la más nueva a la más vieja. pre: prefijo de ruta ('' o '../').
function coberturasPorAnio(lista, pre, volver) {
  const orden = lista.slice().sort((a, b) => b.fecha.localeCompare(a.fecha));
  const anios = [...new Set(orden.map(c => c.fecha.slice(0, 4)))];
  const ruta = u => /^https?:/.test(u) ? u : pre + u;
  return `<div class="m-anios">${anios.map(a => {
    const del = orden.filter(c => c.fecha.startsWith(a));
    return `<section class="m-anio m-aparece" aria-label="Coberturas de ${a}">
      <div class="m-anio__cab"><b>${a}</b><span>${del.length} ${del.length === 1 ? 'cobertura' : 'coberturas'}</span></div>
      <div class="m-cobs">${del.map(c => {
        const f = partesFecha(c.fecha);
        return `<a class="m-cb" href="${pre}cobertura.html?id=${encodeURIComponent(c.id)}" data-transition${volver ? ` data-return-hash="${volver}"` : ''}>
          <img src="${escHTML(ruta(c.foto))}" alt="" loading="lazy">
          <div><time datetime="${escHTML(c.fecha)}"><b>${f.dia}</b>${f.mes}</time><span><strong>${escHTML(c.titulo)}</strong>${escHTML(c.lugar || '')}</span></div>
        </a>`;
      }).join('')}</div>
    </section>`;
  }).join('')}</div>`;
}
