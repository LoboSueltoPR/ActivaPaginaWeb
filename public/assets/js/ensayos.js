// Ensayos de Activá: los que se cargan en el panel (Firebase) y los del archivo
// de Substack que viven en assets/data/ensayos-archivo.json.

async function cargarEnsayos() {
  const fuera = [];
  try {
    const archivo = await fetch('assets/data/ensayos-archivo.json').then(r => r.json());
    archivo.forEach(e => fuera.push({ ...e, fecha: e.date }));
  } catch (err) { console.error('Archivo de ensayos:', err); }

  let datos = {};
  try { datos = await fetch('assets/data/ensayos-datos.json').then(r => r.json()); } catch (err) { console.error('Datos de ensayos:', err); }

  try {
    if (typeof db !== 'undefined') {
      const snap = await db.collection(ENSAYOS_COL).orderBy('createdAt', 'desc').get();
      snap.forEach(doc => {
        const n = doc.data();
        const d = n.createdAt ? n.createdAt.toDate() : null;
        fuera.push({
          id: doc.id,
          title: n.title || '',
          authorName: autorDe(n),
          imageUrl: n.imageUrl || '',
          text: n.text || '',
          fecha: d ? `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}` : '',
          ...(datos[doc.id] || {})
        });
      });
    }
  } catch (err) { console.error('Ensayos de Firebase:', err); }

  return fuera.sort((a, b) => String(b.fecha).localeCompare(String(a.fecha)));
}

// Los ensayos cargados con el usuario general dicen "Activá" como autor:
// el nombre real está al principio del texto ("Autor: Nombre - ...").
function autorDe(n) {
  if (n.authorName && n.authorName !== 'Activá') return n.authorName;
  const tmp = document.createElement('div');
  tmp.innerHTML = n.text || '';
  const primera = (tmp.textContent || '').trim().split('\n')[0];
  const m = primera.replace(/^autor(a)?:\s*/i, '').split(' - ')[0].trim();
  return m && m.length <= 90 ? m : 'Activá';
}

document.addEventListener('DOMContentLoaded', async () => {
  const lista = document.getElementById('ensayos-lista');
  if (!lista) return;
  const ensayos = await cargarEnsayos();
  const cargando = document.getElementById('ensayos-cargando');
  if (cargando) cargando.remove();
  if (!ensayos.length) {
    lista.outerHTML = '<p class="m-cargando">No se pudieron cargar los ensayos.</p>';
    return;
  }
  lista.innerHTML = ensayos.map((e, i) => {
    const f = e.fecha ? partesFecha(e.fecha) : null;
    const a = e.area && AREAS[e.area] ? AREAS[e.area] : null;
    return `<a class="m-en m-aparece" style="--retraso:${(i % 4) * 70}ms;--c:${a ? a.color : 'var(--activa-midnight)'}" href="ensayo.html?id=${encodeURIComponent(e.id)}" data-transition data-return-hash="#ensayos">
      ${a ? `<span class="m-en__area">${escHTML(a.corto)}</span>` : ''}
      ${e.imageUrl ? `<div class="m-en__portada"><img src="${escHTML(e.imageUrl)}" alt="Portada del ensayo" loading="lazy"></div>` : ''}
      ${f ? `<time datetime="${escHTML(e.fecha)}">${f.dia} de ${MESES_LARGOS[f.mesN - 1]} de ${f.anio}</time>` : ''}
      <h3>${escHTML(e.title || 'Sin título')}</h3>
      <span>${escHTML(e.authorName || 'Activá')}</span>
    </a>`;
  }).join('');
  activarAparece(lista);
});
