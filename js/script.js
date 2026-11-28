/* =========================================
   LP BARBEARIA CARAPICUIBA — script.js (Refonte)
   - Menu mobile
   - Header solto ao rolar
   - Filtro de avaliações por tema
   - Ano dinâmico no footer
   ========================================= */

(function () {
  'use strict';

  // --- Elementos ---
  const menuToggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('nav');
  const header = document.getElementById('header');
  const filtros = document.querySelectorAll('.filtro');
  const cardsAvaliacao = document.querySelectorAll('.card-avaliacao');

  // --- Menu mobile ---
  if (menuToggle && nav) {
    menuToggle.addEventListener('click', function () {
      const aberto = nav.classList.toggle('aberto');
      menuToggle.setAttribute('aria-expanded', aberto);
    });

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        if (nav.classList.contains('aberto')) {
          nav.classList.remove('aberto');
          menuToggle.setAttribute('aria-expanded', 'false');
        }
      });
    });
  }

  // --- Header: sombra ao rolar ---
  if (header) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 10) {
        header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.35)';
      } else {
        header.style.boxShadow = '';
      }
    });
  }

  // --- Filtro de avaliações por tema ---
  if (filtros.length && cardsAvaliacao.length) {
    filtros.forEach(function (filtro) {
      filtro.addEventListener('click', function () {
        // Atualiza botão ativo
        filtros.forEach(function (f) {
          f.classList.remove('ativo');
        });
        filtro.classList.add('ativo');

        const tema = filtro.getAttribute('data-filtro');

        // Mostra/esconde cards
        cardsAvaliacao.forEach(function (card) {
          const cardTema = card.getAttribute('data-tema');
          if (tema === 'todas' || cardTema === tema) {
            card.classList.add('visivel');
          } else {
            card.classList.remove('visivel');
          }
        });
      });
    });
  }

  // --- Ano dinâmico no footer ---
  const anoEl = document.getElementById('footer-ano');
  if (anoEl) {
    const ano = new Date().getFullYear();
    anoEl.textContent = '© ' + ano + ' LP Barbearia Carapicuíba. Todos os direitos reservados.';
  }
})();
