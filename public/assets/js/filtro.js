// Inicio: filtro de proyectos por área. Las tarjetas ya vienen armadas desde el build.
(function () {
  const grilla = document.getElementById('proyectos-grilla');
  const filtro = document.getElementById('proyectos-filtro');
  const cuenta = document.getElementById('proyectos-cuenta');
  if (!grilla || !filtro) return;
  const tarjetas = [...grilla.querySelectorAll('.m-pj')];
  const vacio = document.getElementById('proyectos-vacio');

  function aplicar(area) {
    let n = 0;
    tarjetas.forEach(t => {
      const ok = !area || t.dataset.areas.split(' ').includes(area);
      t.classList.toggle('is-out', !ok);
      if (ok) { n++; t.classList.add('is-in'); }
    });
    vacio.hidden = n > 0;
    filtro.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.area === area)));
    cuenta.textContent = `${n} ${n === 1 ? 'proyecto' : 'proyectos'}${area && AREAS[area] ? ` de ${AREAS[area].nombre}` : ''}`;
    try { sessionStorage.setItem('activa-area', area); } catch (e) {}
  }

  filtro.addEventListener('click', e => {
    const b = e.target.closest('button[data-area]');
    if (b) aplicar(b.dataset.area);
  });

  let inicial = '';
  try { inicial = sessionStorage.getItem('activa-area') || ''; } catch (e) {}
  if (AREAS[inicial]) aplicar(inicial);
})();
