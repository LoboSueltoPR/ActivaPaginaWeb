// Inicio: proyectos con filtro por área y últimas coberturas

(async function proyectos() {
  const grilla = document.getElementById('proyectos-grilla');
  const filtro = document.getElementById('proyectos-filtro');
  const cuenta = document.getElementById('proyectos-cuenta');
  if (!grilla) return;

  let lista = [];
  try {
    lista = await fetch('assets/data/proyectos.json').then(r => r.json());
  } catch (err) {
    console.error(err);
    grilla.innerHTML = '<p class="m-vacio">No se pudieron cargar los proyectos.</p>';
    return;
  }
  lista.sort((a, b) => (b.hasta - a.hasta) || (a.desde - b.desde) || a.nombre.localeCompare(b.nombre));

  grilla.innerHTML = lista.map((p, i) => {
    const href = p.pagina || `proyecto.html?id=${encodeURIComponent(p.id)}`;
    return `<a class="m-pj m-aparece" style="--retraso:${(i % 3) * 70}ms" href="${escHTML(href)}" data-transition data-return-hash="#proyectos" data-areas="${escHTML((p.areas || []).join(' '))}">
      <div class="m-pj__foto">
        ${p.portada ? `<img src="${escHTML(p.portada)}" alt="" loading="lazy">` : ''}
        <div class="m-sols">${solapasHTML(p.areas)}</div>
      </div>
      <h3>${escHTML(p.nombre)}</h3>
      <span class="m-pj__anios">${escHTML(aniosTexto(p))}</span>
      ${p.resumen ? `<p>${escHTML(p.resumen)}</p>` : ''}
    </a>`;
  }).join('') + '<p class="m-vacio" id="proyectos-vacio" hidden>Todavía no hay proyectos de esta área.</p>';

  // filtro: solo las áreas que tienen proyectos
  const presentes = Object.keys(AREAS).filter(k => lista.some(p => (p.areas || []).includes(k)));
  filtro.innerHTML = [`<li><button type="button" data-area="" aria-pressed="true">Todas</button></li>`]
    .concat(presentes.map(k => `<li><button type="button" data-area="${k}" aria-pressed="false" style="--c:${AREAS[k].color}"><i aria-hidden="true"></i>${escHTML(AREAS[k].corto)}</button></li>`))
    .join('');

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
    cuenta.textContent = `${n} ${n === 1 ? 'proyecto' : 'proyectos'}${area ? ` de ${AREAS[area].nombre}` : ''}`;
    try { sessionStorage.setItem('activa-area', area); } catch (e) {}
  }

  filtro.addEventListener('click', e => {
    const b = e.target.closest('button[data-area]');
    if (b) aplicar(b.dataset.area);
  });

  let inicial = '';
  try { inicial = sessionStorage.getItem('activa-area') || ''; } catch (e) {}
  aplicar(AREAS[inicial] ? inicial : '');
  activarAparece(grilla);
})();

(async function coberturas() {
  const cont = document.getElementById('coberturas-lista');
  if (!cont) return;
  let lista = [];
  try {
    lista = await fetch('assets/data/coberturas.json').then(r => r.json());
  } catch (err) {
    console.error(err);
    return;
  }
  lista.sort((a, b) => b.fecha.localeCompare(a.fecha));
  cont.innerHTML = lista.slice(0, 8).map((c, i) => {
    const f = partesFecha(c.fecha);
    const href = c.pagina || c.ig;
    const externo = !c.pagina;
    return `<a class="m-cb m-aparece" style="--retraso:${(i % 4) * 70}ms" href="${escHTML(href)}"${externo ? ' target="_blank" rel="noopener noreferrer"' : ' data-transition data-return-hash="#coberturas"'}>
      <img src="${escHTML(c.foto)}" alt="" loading="lazy">
      <div><time datetime="${escHTML(c.fecha)}"><b>${f.dia}</b>${f.mes} ${f.anio}</time><span><strong>${escHTML(c.titulo)}</strong>${escHTML(c.lugar || '')}</span></div>
    </a>`;
  }).join('');
  activarAparece(cont);
})();

activarAparece(document);
