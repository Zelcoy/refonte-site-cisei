// Menu mobile : ouvre et ferme la navigation
document.querySelectorAll('.menu-btn').forEach((btn) => {
  const nav = document.getElementById(btn.getAttribute('aria-controls'));
  if (!nav) return;
  btn.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    btn.setAttribute('aria-expanded', String(open));
    btn.textContent = open ? '✕' : '☰';
  });
});
