/* Rodízio SP App · libera a animação de entrada (o conteúdo aparece mesmo sem JS) */
(function () {
  'use strict';
  var html = document.documentElement;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    html.classList.add('pronto');
    return;
  }
  Array.prototype.forEach.call(document.querySelectorAll('.anima'), function (el) {
    el.classList.add('animando');
    el.addEventListener('transitionend', function fim(ev) {
      if (ev.propertyName !== 'opacity') return;
      el.classList.remove('animando');
      el.removeEventListener('transitionend', fim);
    });
  });
  requestAnimationFrame(function () {
    requestAnimationFrame(function () { html.classList.add('pronto'); });
  });
})();
