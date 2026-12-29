const menu = document.querySelector('#menu');
const nav = document.querySelector('#navegacion');
const desktop = matchMedia('(min-width: 52rem)');

function setMenu(open = false) {
  menu.hidden = desktop.matches;
  nav.hidden = !desktop.matches && !open;
  menu.setAttribute('aria-expanded', String(open));
}

setMenu();
desktop.addEventListener('change', () => setMenu());
menu.addEventListener('click', () => setMenu(nav.hidden));
nav.addEventListener('click', event => {
  const link = event.target.closest('a');
  if (!link || desktop.matches) return;
  const section = document.getElementById(link.hash.slice(1));
  if (section) {
    section.setAttribute('tabindex', '-1');
    section.focus({ preventScroll: true });
  }
  setMenu();
});
document.querySelector('.header').addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu();
    menu.focus();
  }
});

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const blocks = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(items => {
    for (const item of items) {
      if (!item.isIntersecting) continue;
      item.target.classList.remove('pending');
      observer.unobserve(item.target);
    }
  }, { threshold: .12 });

  blocks.forEach(block => {
    block.classList.add('pending');
    observer.observe(block);
  });
  reducedMotion.addEventListener('change', event => {
    if (!event.matches) return;
    observer.disconnect();
    blocks.forEach(block => block.classList.remove('pending'));
  });
}

const modalPrivacidad = document.querySelector('#modal-privacidad');
const abrirPrivacidad = document.querySelector('#abrir-privacidad');
const cerrarPrivacidad = document.querySelector('#cerrar-privacidad');

if (modalPrivacidad && abrirPrivacidad && cerrarPrivacidad) {
  abrirPrivacidad.addEventListener('click', () => modalPrivacidad.showModal());
  cerrarPrivacidad.addEventListener('click', () => modalPrivacidad.close());
  modalPrivacidad.addEventListener('click', event => {
    if (event.target === modalPrivacidad) modalPrivacidad.close();
  });
}

const anioActual = document.querySelector('#anio-actual');
if (anioActual) anioActual.textContent = String(new Date().getFullYear());

const header = document.querySelector('.header');
if (header) {
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 24);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

const fbIframe = document.querySelector('.fb-iframe');
if (fbIframe) {
  const fitFacebook = () => {
    const w = Math.max(260, Math.min(500, Math.floor(fbIframe.clientWidth)));
    const url = new URL(fbIframe.src);
    if (url.searchParams.get('width') !== String(w)) {
      url.searchParams.set('width', String(w));
      fbIframe.src = url.toString();
    }
  };
  fitFacebook();
}
