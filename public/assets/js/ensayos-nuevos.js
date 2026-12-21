// Suma al listado los ensayos cargados en el panel después del último armado del sitio.
// Lee Firestore (solo lectura) y los muestra con la página /ensayos/ver/?id=…
(async function () {
  const lista = document.getElementById('ensayos-lista');
  if (!lista) return;
  const ya = new Set([...lista.querySelectorAll('[data-id]')].map(a => a.dataset.id));
  let docs = [];
  try {
    const r = await fetch('https://firestore.googleapis.com/v1/projects/activapage/databases/(default)/documents/ensayos?pageSize=300&mask.fieldPaths=title&mask.fieldPaths=createdAt&mask.fieldPaths=authorName');
    docs = (await r.json()).documents || [];
  } catch (err) { console.error('Ensayos nuevos:', err); return; }
  const nuevos = docs
    .map(d => ({ id: d.name.split('/').pop(), f: d.fields || {} }))
    .filter(d => !ya.has(d.id))
    .sort((a, b) => String(b.f.createdAt?.timestampValue).localeCompare(String(a.f.createdAt?.timestampValue)));
  if (!nuevos.length) return;
  const html = nuevos.map(d => {
    const t = d.f.title?.stringValue || 'Sin título';
    const iso = (d.f.createdAt?.timestampValue || '').slice(0, 10);
    const fecha = iso ? (() => { const p = partesFecha(iso); return `${p.dia} de ${MESES_LARGOS[p.mesN - 1]} de ${p.anio}`; })() : '';
    return `<a class="m-en is-in" href="/ensayos/ver/?id=${encodeURIComponent(d.id)}" data-id="${escHTML(d.id)}">
      ${fecha ? `<time datetime="${escHTML(iso)}">${fecha}</time>` : ''}
      <h3>${escHTML(t)}</h3><span>${escHTML(d.f.authorName?.stringValue || 'Activá')}</span></a>`;
  }).join('');
  lista.insertAdjacentHTML('afterbegin', html);
})();
