'use strict';
(() => {
  const button = document.getElementById('back-to-top');
  if (!button) return;
  const update = () => { button.hidden = window.scrollY < 320; };
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('pageshow', update);
  button.addEventListener('click', () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'instant' : 'smooth' });
  });
  update();
})();
