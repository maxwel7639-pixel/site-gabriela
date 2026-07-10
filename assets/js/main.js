(function () {
  'use strict';

  // ===== Scroll reveal =====
  // Safe-by-default: sections start visible. If IntersectionObserver is
  // available, sections not yet in view are hidden and revealed on scroll.
  // A 4s safety fallback guarantees nothing stays hidden forever.
  function setupReveal() {
    var els = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
    if (!els.length) return;

    if (!('IntersectionObserver' in window)) return;

    els.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      var inView = rect.top < window.innerHeight * 0.92 && rect.bottom > 0;
      if (!inView) el.classList.add('is-hidden');
    });

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.remove('is-hidden');
        }
      });
    }, { threshold: 0.1 });

    els.forEach(function (el) { observer.observe(el); });

    setTimeout(function () {
      els.forEach(function (el) { el.classList.remove('is-hidden'); });
      observer.disconnect();
    }, 4000);
  }

  // ===== Tilt 3D on service cards =====
  function setupTilt() {
    var cards = document.querySelectorAll('.service-card');
    cards.forEach(function (card) {
      card.addEventListener('mousemove', function (e) {
        var rect = card.getBoundingClientRect();
        var px = (e.clientX - rect.left) / rect.width;
        var py = (e.clientY - rect.top) / rect.height;
        var ry = (px - 0.5) * 14;
        var rx = (0.5 - py) * 14;
        card.style.transform = 'perspective(700px) rotateX(' + rx + 'deg) rotateY(' + ry + 'deg) scale(1.02)';
      });
      card.addEventListener('mouseleave', function () {
        card.style.transform = 'perspective(700px) rotateX(0deg) rotateY(0deg) scale(1)';
      });
    });
  }

  // ===== FAQ accordion =====
  // Clique no título expande/colapsa a resposta. Um item aberto por vez.
  function setupFaq() {
    var questions = Array.prototype.slice.call(document.querySelectorAll('.faq-question'));
    if (!questions.length) return;

    function close(btn) {
      btn.setAttribute('aria-expanded', 'false');
      var answer = btn.nextElementSibling;
      if (answer) answer.style.maxHeight = null;
    }

    questions.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var isOpen = btn.getAttribute('aria-expanded') === 'true';
        // Fecha todos antes de abrir o clicado (comportamento acordeão)
        questions.forEach(close);
        if (!isOpen) {
          btn.setAttribute('aria-expanded', 'true');
          var answer = btn.nextElementSibling;
          if (answer) answer.style.maxHeight = answer.scrollHeight + 'px';
        }
      });
    });
  }

  // ===== CTA por serviço (WhatsApp com mensagem especifica) =====
  // Monta o link wa.me com a mensagem do servico codificada na URL.
  function setupServiceCta() {
    var phone = '5554996222971';
    var links = document.querySelectorAll('.service-cta[data-service]');
    Array.prototype.forEach.call(links, function (a) {
      var service = a.getAttribute('data-service');
      var message = 'Olá, Gabriela! Vim pelo site e gostaria de agendar ' + service + '. Pode me ajudar?';
      a.href = 'https://wa.me/' + phone + '?text=' + encodeURIComponent(message);
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    setupReveal();
    setupTilt();
    setupFaq();
    setupServiceCta();
  });
})();
