/* Rodízio SP App · destaca o dia de hoje na faixa e libera a animação de entrada */
(function () {
  'use strict';

  var html = document.documentElement;
  var DIAS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
  var FINAIS = { 1: '1 e 2', 2: '3 e 4', 3: '5 e 6', 4: '7 e 8', 5: '9 e 0' };

  // Hora oficial de São Paulo, independente do fuso do visitante
  function agoraSP() {
    try {
      var partes = new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/Sao_Paulo', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23'
      }).formatToParts(new Date());
      var mapa = {};
      partes.forEach(function (p) { mapa[p.type] = p.value; });
      var semana = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }[mapa.weekday];
      return { dia: semana, minutos: Number(mapa.hour) * 60 + Number(mapa.minute) };
    } catch (e) {
      var d = new Date();
      return { dia: d.getDay(), minutos: d.getHours() * 60 + d.getMinutes() };
    }
  }

  function marcarHoje() {
    var agora = agoraSP();
    var alvo = document.getElementById('hoje');
    var item = document.querySelector('.faixa li[data-dia="' + agora.dia + '"]');
    if (!alvo) return;

    if (!item) {
      alvo.innerHTML = '<span class="ponto" style="background:#22C55E"></span>Hoje é <strong>' + DIAS[agora.dia] +
        '</strong>: sem rodízio para carros.';
      return;
    }

    item.classList.add('hoje');
    item.setAttribute('aria-current', 'date');

    var m = agora.minutos;
    var ativo = (m >= 420 && m < 600) || (m >= 1020 && m < 1200);
    var cor = ativo ? '#E50914' : '#F5B700';
    var quando = ativo ? 'em vigor agora' : 'das 7h às 10h e das 17h às 20h';

    alvo.innerHTML = '<span class="ponto" style="background:' + cor + '"></span>Hoje é <strong>' + DIAS[agora.dia] +
      '</strong>: finais <strong>' + FINAIS[agora.dia] + '</strong>, ' + quando +
      '. Em feriados, o rodízio não vale.';
  }

  function entrar() {
    var alvos = document.querySelectorAll('.anima, .hero__telas');
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      html.classList.add('pronto');
      return;
    }
    Array.prototype.forEach.call(alvos, function (el) {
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
  }

  marcarHoje();
  entrar();
})();
