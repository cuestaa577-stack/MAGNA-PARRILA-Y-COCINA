/* ============================================================
   MAGNA — Parrilla y Cocina
   Interacciones: nav, menú móvil, reveal, lightbox
   ============================================================ */
(function () {
  'use strict';

  /* ---------- Año dinámico ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Nav que se encoge ---------- */
  var nav = document.getElementById('nav');
  var onScroll = function () {
    if (!nav) return;
    nav.classList.toggle('shrink', window.scrollY > 60);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Menú móvil ---------- */
  var burger = document.getElementById('burger');
  var links = document.getElementById('navLinks');

  function closeMenu() {
    if (!burger || !links) return;
    burger.classList.remove('open');
    links.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (burger && links) {
    burger.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      burger.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    });

    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', closeMenu);
    });
  }

  /* ---------- Reveal on scroll ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* Red de seguridad: si por cualquier motivo algo no se reveló, se muestra. */
  window.setTimeout(function () {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }, 4000);

  /* ---------- Lightbox de galería ---------- */
  var lb = document.getElementById('lightbox');
  var lbImg = document.getElementById('lbImg');
  var lbClose = document.getElementById('lbClose');

  document.querySelectorAll('.gal-item').forEach(function (fig) {
    fig.addEventListener('click', function () {
      var src = fig.getAttribute('data-img');
      if (!src || !lb || !lbImg) return;
      lbImg.src = src;
      lbImg.alt = fig.querySelector('img') ? fig.querySelector('img').alt : '';
      lb.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeLb() {
    if (!lb) return;
    lb.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (lbClose) lbClose.addEventListener('click', closeLb);
  if (lb) lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeLb(); closeMenu(); }
  });

  /* ---------- Pestañas de la carta ---------- */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.menu-tab'));
  var panels = Array.prototype.slice.call(document.querySelectorAll('.menu-panel'));

  function activateTab(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.setAttribute('tabindex', on ? '0' : '-1');
    });
    panels.forEach(function (p) {
      p.classList.toggle('is-active', p.id === tab.getAttribute('aria-controls'));
    });
    if (focus) tab.focus();
  }

  if (tabs.length) {
    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { activateTab(tab, false); });
      tab.addEventListener('keydown', function (e) {
        var next = null;
        if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
        if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
        if (e.key === 'Home') next = tabs[0];
        if (e.key === 'End') next = tabs[tabs.length - 1];
        if (next) { e.preventDefault(); activateTab(next, true); }
      });
    });
  }

  /* ---------- El video se reproduce solo al entrar en pantalla ---------- */
  (function () {
    var video = document.querySelector('#video video');
    if (!video) return;
    var boton = document.getElementById('videoSonido');
    var enPantalla = false;
    var pausaDelUsuario = false;
    var silenciando = false;

    function arrancar() {
      if (!enPantalla || document.hidden || pausaDelUsuario) return;
      if (!video.paused) return;
      var p = video.play();
      if (p && p.catch) {
        p.catch(function () {
          /* Los navegadores no dejan arrancar con sonido sin que la persona
             toque: se arranca en silencio y se le ofrece activarlo. */
          video.muted = true;
          var q = video.play();
          if (q && q.catch) q.catch(function () {});
          if (boton) boton.hidden = false;
        });
      }
    }

    function parar() {
      if (video.paused) return;
      silenciando = true;
      video.pause();
    }

    video.addEventListener('pause', function () {
      if (silenciando) { silenciando = false; return; }
      if (!video.ended) pausaDelUsuario = true;
    });
    video.addEventListener('play', function () { pausaDelUsuario = false; });

    /* Se mide el video contra la pantalla en cada scroll: es lo mismo que haria
       un IntersectionObserver pero se comporta igual en todos los telefonos. */
    var ultimo = 0;
    function revisar() {
      var r = video.getBoundingClientRect();
      var alto = window.innerHeight || document.documentElement.clientHeight;
      if (!r.height) return;
      var visible = Math.min(r.bottom, alto) - Math.max(r.top, 0);
      enPantalla = (visible / r.height) >= 0.55;
      if (enPantalla) arrancar(); else parar();
    }
    function alMover() {
      var ahora = Date.now();
      if (ahora - ultimo < 120) return;
      ultimo = ahora;
      revisar();
    }
    window.addEventListener('scroll', alMover, { passive: true });
    window.addEventListener('resize', alMover);
    revisar();

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) parar(); else arrancar();
    });

    if (boton) {
      boton.addEventListener('click', function () {
        video.muted = false;
        video.volume = 1;
        boton.hidden = true;
        var r = video.play();
        if (r && r.catch) r.catch(function () {});
      });
    }
  })();

  /* ---------- Scroll suave con compensación del header ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      if (!id || id === '#') return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      var offset = nav ? nav.offsetHeight - 1 : 0;
      var top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });
})();
