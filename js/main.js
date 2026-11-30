/* =========================================
   LP BARBEARIA CARAPICUÍBA — Editorial Premium
   main.js: menu, header, reveal GSAP, Lenis,
   stagger do hero, botões magnéticos, filtro.
   Progressivo: funciona sem GSAP/Lenis.
   ========================================= */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(pointer: fine)').matches;

  /* ---------- Ano no rodapé ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Header: sombra/linha ao rolar ---------- */
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () {
      if (window.scrollY > 8) header.classList.add('is-scrolled');
      else header.classList.remove('is-scrolled');
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- Menu mobile ---------- */
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('navegacao');
  if (toggle && nav) {
    var closeMenu = function () {
      nav.classList.remove('is-open');
      toggle.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    };
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', open);
    });
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });
  }

  /* ---------- Filtro de avaliações ---------- */
  var filtros = document.querySelectorAll('.filtro');
  var cards = document.querySelectorAll('.card-avaliacao');
  if (filtros.length && cards.length) {
    filtros.forEach(function (filtro) {
      filtro.addEventListener('click', function () {
        filtros.forEach(function (f) { f.classList.remove('ativo'); });
        filtro.classList.add('ativo');
        var tema = filtro.getAttribute('data-filtro');
        cards.forEach(function (card) {
          var t = card.getAttribute('data-tema');
          card.classList.toggle('visivel', tema === 'todas' || t === tema);
        });
      });
    });
  }

  /* ---------- Fallback reveal (sem GSAP / reduced motion) ---------- */
  var reveals = document.querySelectorAll('.reveal');
  var heroAnims = document.querySelectorAll('.hero-anim');
  if (!window.gsap || reduceMotion) {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
    heroAnims.forEach(function (el) { el.style.opacity = '1'; });
  }

  /* ---------- Lenis (scroll suave) ---------- */
  if (window.Lenis && !reduceMotion) {
    var lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);
    if (window.gsap && window.ScrollTrigger) {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
      gsap.ticker.lagSmoothing(0);
    }
  }

  /* ---------- GSAP: hero stagger + reveal on scroll ---------- */
  if (window.gsap && window.ScrollTrigger && !reduceMotion) {
    gsap.registerPlugin(ScrollTrigger);

    gsap.fromTo(heroAnims, { y: 26, opacity: 0 },
      { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.09, delay: 0.15, clearProps: 'transform' });

    reveals.forEach(function (el) {
      gsap.to(el, {
        opacity: 1, y: 0, duration: 0.8, ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 88%' },
        onStart: function () { el.classList.add('is-visible'); }
      });
    });
  }

  /* ---------- Botões magnéticos ---------- */
  if (!reduceMotion && finePointer) {
    document.querySelectorAll('.magnetic').forEach(function (el) {
      el.addEventListener('mousemove', function (e) {
        var rect = el.getBoundingClientRect();
        var mx = e.clientX - rect.left - rect.width / 2;
        var my = e.clientY - rect.top - rect.height / 2;
        el.style.transform = 'translate(' + mx * 0.22 + 'px,' + my * 0.3 + 'px)';
      });
      el.addEventListener('mouseleave', function () { el.style.transform = ''; });
    });
  }
})();