// === Ensayos Activá — carga pública ===

document.addEventListener('DOMContentLoaded', loadEnsayos);

async function loadEnsayos() {
    const loading = document.getElementById('ensayos-loading');
    const empty   = document.getElementById('ensayos-empty');
    const grid    = document.getElementById('ensayos-grid');
    if (!grid) return;

    try {
        const snapshot = await db.collection(ENSAYOS_COL)
            .orderBy('createdAt', 'desc')
            .get();

        if (loading) loading.style.display = 'none';

        if (snapshot.empty) {
            if (empty) empty.style.display = 'block';
            return;
        }

        snapshot.forEach(doc => grid.appendChild(createEnsayoCard(doc.id, doc.data())));
    } catch (error) {
        if (loading) loading.textContent = 'No se pudieron cargar los ensayos.';
        console.error('Error cargando ensayos:', error);
    }
}

function createEnsayoCard(id, note) {
    const card = document.createElement('a');
    card.className = 'ensayo-card';
    card.href = `ensayo.html?id=${id}`;
    card.setAttribute('data-transition', '');

    const date = note.createdAt ? formatDate(note.createdAt.toDate()) : '';

    const tmp = document.createElement('div');
    tmp.innerHTML = note.text || '';
    const plain = (tmp.textContent || '').trim();
    const preview = plain.length > 140 ? plain.substring(0, 140) + '…' : plain;

    card.innerHTML = `
        <div class="ensayo-card__img">
            <img src="${note.imageUrl || ''}" alt="${escapeHtml(note.title || '')}" loading="lazy">
        </div>
        <div class="ensayo-card__body">
            <div class="ensayo-card__meta">
                <span class="ensayo-card__author">${escapeHtml(note.authorName || 'Activá')}</span>
                ${date ? `<span class="ensayo-card__date">${date}</span>` : ''}
            </div>
            ${note.title ? `<h3>${escapeHtml(note.title)}</h3>` : ''}
            <p>${escapeHtml(preview)}</p>
        </div>`;
    return card;
}

function formatDate(date) {
    return date.toLocaleDateString('es-AR', { year: 'numeric', month: 'long', day: 'numeric' });
}
function escapeHtml(text) {
    const d = document.createElement('div');
    d.textContent = text ?? '';
    return d.innerHTML;
}
