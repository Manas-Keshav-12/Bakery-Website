// main.js — Navbar scroll, scroll reveal (12px), hero word-reveal, marquee

(function () {
  'use strict';

  // ── Navbar scroll state ──
  var navbar = document.getElementById('navbar');
  if (navbar) {
    var onScroll = function () {
      navbar.classList.toggle('scrolled', window.scrollY > 15);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ── Active nav link ──
  var currentPath = window.location.pathname;
  document.querySelectorAll('.navbar-link').forEach(function (link) {
    var href = link.getAttribute('href');
    if (
      href === currentPath ||
      (href === '/' && currentPath === '/') ||
      (href !== '/' && currentPath.indexOf(href) === 0)
    ) {
      link.classList.add('active');
    }
  });

  // ── Scroll reveal (12px translateY — already set in CSS; JS just fires .revealed) ──
  var revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length > 0) {
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var el = entry.target;
            var delay = el.getAttribute('data-delay');
            if (delay) {
              el.style.transitionDelay = delay + 'ms';
            }
            el.classList.add('revealed');
            observer.unobserve(el);
          }
        });
      }, {
        threshold: 0.1,
        rootMargin: '0px 0px -32px 0px'
      });
      revealEls.forEach(function (el) { observer.observe(el); });
    } else {
      // No IntersectionObserver — reveal all immediately
      revealEls.forEach(function (el) { el.classList.add('revealed'); });
    }
  }

  // ── Hero word-reveal ──
  // The CSS animation already runs via .hero-word-inner keyframes.
  // This block is a safety net: if prefers-reduced-motion is active,
  // the CSS already disables animations. Nothing extra needed here.
  // But we DO ensure the words are visible on load regardless:
  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    document.querySelectorAll('.hero-word-inner').forEach(function (w) {
      w.style.transform = 'none';
      w.style.opacity = '1';
      w.style.animation = 'none';
    });
  }

  // ── Marquee — pause on hover (CSS handles it; JS adds keyboard/focus support) ──
  document.querySelectorAll('.marquee-strip').forEach(function (strip) {
    strip.addEventListener('focusin', function () {
      strip.querySelector('.marquee-track').style.animationPlayState = 'paused';
    });
    strip.addEventListener('focusout', function () {
      strip.querySelector('.marquee-track').style.animationPlayState = '';
    });
  });

})();
