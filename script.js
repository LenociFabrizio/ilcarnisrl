/* =========================================================
   I.L. Carni SRL — interazioni
   Versione resiliente: nessun blocco resta invisibile anche
   se Tailwind (CDN) applica il layout in ritardo.
   ========================================================= */
(function () {
  'use strict';

  function init() {
    /* ---------- Year ---------- */
    var y = document.getElementById('year');
    if (y) y.textContent = new Date().getFullYear();

    /* ---------- Navbar scroll state ---------- */
    var nav = document.getElementById('nav');
    if (nav) {
      var onScroll = function () { nav.classList.toggle('scrolled', window.scrollY > 24); };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    /* ---------- Mobile menu ---------- */
    var burger = document.getElementById('burger');
    var menu = document.getElementById('mobile-menu');
    function closeMenu() {
      if (!menu) return;
      menu.classList.add('translate-x-full');
      if (burger) burger.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('menu-open');
      document.body.style.overflow = '';
    }
    if (burger && menu) {
      burger.addEventListener('click', function () {
        menu.classList.remove('translate-x-full');
        burger.setAttribute('aria-expanded', 'true');
        document.body.classList.add('menu-open');
        document.body.style.overflow = 'hidden';
      });
      menu.querySelectorAll('[data-close]').forEach(function (el) {
        el.addEventListener('click', closeMenu);
      });
    }

    /* ---------- Smooth scroll verso le ancore con offset navbar ----------
       La navbar è sticky: calcoliamo a runtime la sua altezza reale così il
       titolo della sezione non finisce mai nascosto sotto la barra. Vale
       identico su desktop e mobile (il menu mobile viene chiuso prima). */
    var prefersReduced = window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function navOffset() {
      var n = document.getElementById('nav');
      return (n ? n.offsetHeight : 80) + 12; // + piccolo margine di respiro
    }

    function scrollToHash(hash) {
      var target;
      try { target = document.querySelector(hash); } catch (e) { return false; }
      if (!target) return false;
      var top = target.getBoundingClientRect().top + window.pageYOffset - navOffset();
      if (top < 0) top = 0;
      window.scrollTo({ top: top, behavior: prefersReduced ? 'auto' : 'smooth' });
      return true;
    }

    Array.prototype.slice.call(document.querySelectorAll('a[href^="#"]'))
      .forEach(function (a) {
        var href = a.getAttribute('href');
        if (!href || href.length < 2) return; // ignora href="#" puri
        a.addEventListener('click', function (ev) {
          if (!document.querySelector(href)) return; // bersaglio assente: lascia il default
          ev.preventDefault();
          closeMenu();                 // se il menu mobile è aperto, chiudilo
          scrollToHash(href);
          if (history.pushState) history.pushState(null, '', href);
        });
      });

    // Apertura diretta con hash nell'URL: riallinea con l'offset corretto
    if (window.location.hash.length > 1) {
      window.addEventListener('load', function () {
        setTimeout(function () { scrollToHash(window.location.hash); }, 200);
      });
    }

    /* ---------- Scroll reveal (resiliente) ---------- */
    var revealEls = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
    function reveal(el) { el.classList.add('in'); }
    function revealInView() {
      var h = window.innerHeight || document.documentElement.clientHeight;
      revealEls.forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.top < h - 40 && r.bottom > 0) reveal(el);
      });
    }

    if (!('IntersectionObserver' in window)) {
      revealEls.forEach(reveal);
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { reveal(e.target); io.unobserve(e.target); }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
      revealEls.forEach(function (el) { io.observe(el); });

      // RETE DI SICUREZZA: dopo il load (Tailwind ha gia dipinto)
      // sblocca tutto cio che e gia in viewport, cosi niente resta nascosto.
      window.addEventListener('load', function () {
        setTimeout(revealInView, 150);
      });
    }

    /* ---------- Contatori animati ---------- */
    var fmt = function (n) { return n.toLocaleString('it-IT'); };
    function runCount(el) {
      var to = +el.dataset.to, suffix = el.dataset.suffix || '';
      var dur = 1600, t0 = performance.now();
      (function step(t) {
        var p = Math.min((t - t0) / dur, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = fmt(Math.round(to * eased)) + suffix;
        if (p < 1) requestAnimationFrame(step);
      })(performance.now());
    }
    var counters = Array.prototype.slice.call(document.querySelectorAll('.count'));
    if (!('IntersectionObserver' in window)) {
      counters.forEach(runCount);
    } else {
      var co = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { runCount(e.target); co.unobserve(e.target); }
        });
      }, { threshold: 0.6 });
      counters.forEach(function (el) { co.observe(el); });
    }

    /* ---------- Link di navigazione attivo ---------- */
    var ids = ['azienda', 'storia', 'prodotti', 'qualita', 'galleria', 'contatti'];
    var links = Array.prototype.slice.call(document.querySelectorAll('.navlink'));
    if ('IntersectionObserver' in window && links.length) {
      var so = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            links.forEach(function (l) {
              l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id);
            });
          }
        });
      }, { threshold: 0.4 });
      ids.forEach(function (id) { var s = document.getElementById(id); if (s) so.observe(s); });
    }

    /* ---------- Lightbox ---------- */
    var lb = document.getElementById('lightbox');
    var lbImg = document.getElementById('lb-img');
    function closeLb() {
      if (!lb) return;
      lb.classList.add('hidden'); lb.classList.remove('flex');
      document.body.style.overflow = '';
    }
    if (lb && lbImg) {
      document.querySelectorAll('[data-lightbox]').forEach(function (a) {
        a.addEventListener('click', function (ev) {
          ev.preventDefault();
          lbImg.style.opacity = '';
          lbImg.src = a.getAttribute('href');
          var inner = a.querySelector('img');
          lbImg.alt = inner ? inner.alt : '';
          lb.classList.remove('hidden'); lb.classList.add('flex');
          document.body.style.overflow = 'hidden';
        });
      });
      var lbClose = document.getElementById('lb-close');
      if (lbClose) lbClose.addEventListener('click', closeLb);
      lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
    }
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { closeLb(); closeMenu(); }
    });

    /* ---------- Marquee: pausa quando fuori dallo schermo ---------- */
    var marquees = document.querySelectorAll('.marquee');
    if ('IntersectionObserver' in window && marquees.length) {
      var mo = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          e.target.classList.toggle('paused', !e.isIntersecting);
        });
      });
      marquees.forEach(function (el) { mo.observe(el); });
    }

    /* ---------- Fallback immagini rotte ---------- */
    document.querySelectorAll('img').forEach(function (img) {
      img.addEventListener('error', function () {
        // Ignora immagini senza src reale (es. #lb-img del lightbox parte con src=""):
        // un src vuoto scatena un errore al load e nasconderebbe l'immagine.
        if (!img.getAttribute('src')) return;
        img.style.opacity = '0';
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
