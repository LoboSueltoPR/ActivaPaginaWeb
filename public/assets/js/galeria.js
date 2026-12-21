// Galería con visor: tocar una foto la abre grande; flechas, teclado y deslizar para pasar.
function activarGaleria(grilla, fotos) {
  const visor = document.getElementById('visor');
  const img = document.getElementById('visor-img');
  const cuenta = document.getElementById('visor-cuenta');
  let i = 0, volverA = null;

  function mostrar(n) {
    i = (n + fotos.length) % fotos.length;
    img.style.opacity = '0';
    img.onload = () => {
      // nunca más grande que la foto: agrandarla la pixela
      img.style.maxWidth = `min(100%, ${img.naturalWidth}px)`;
      img.style.maxHeight = `min(calc(100dvh - 120px), ${img.naturalHeight}px)`;
      img.style.opacity = '1';
    };
    img.src = fotos[i];
    cuenta.textContent = `${i + 1} / ${fotos.length}`;
  }
  function abrir(n, origen) {
    volverA = origen;
    mostrar(n);
    visor.hidden = false;
    document.body.classList.add('menu-open');
    document.getElementById('visor-cerrar').focus();
  }
  function cerrar() {
    visor.hidden = true;
    document.body.classList.remove('menu-open');
    if (volverA) volverA.focus();
  }

  grilla.addEventListener('click', e => {
    const b = e.target.closest('[data-i]');
    if (b) abrir(Number(b.dataset.i), b);
  });
  document.getElementById('visor-cerrar').addEventListener('click', cerrar);
  document.getElementById('visor-prev').addEventListener('click', () => mostrar(i - 1));
  document.getElementById('visor-next').addEventListener('click', () => mostrar(i + 1));
  visor.addEventListener('click', e => { if (e.target === visor) cerrar(); });
  document.addEventListener('keydown', e => {
    if (visor.hidden) return;
    if (e.key === 'Escape') cerrar();
    if (e.key === 'ArrowLeft') mostrar(i - 1);
    if (e.key === 'ArrowRight') mostrar(i + 1);
  });
  let x0 = null;
  visor.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  visor.addEventListener('touchend', e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) mostrar(i + (dx < 0 ? 1 : -1));
    x0 = null;
  });
}
