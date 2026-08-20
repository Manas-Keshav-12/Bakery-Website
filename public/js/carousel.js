// carousel.js — Hero image carousel with full accessibility

(function () {
  'use strict';

  var carousel = document.getElementById('heroCarousel');
  if (!carousel) return;

  var slides = carousel.querySelectorAll('.hero-slide');
  var indicators = document.querySelectorAll('.carousel-indicator');
  var prevBtn = document.getElementById('carouselPrev');
  var nextBtn = document.getElementById('carouselNext');

  var currentIndex = 0;
  var totalSlides = slides.length;
  var autoplayInterval = null;
  var autoplayDelay = 5000;
  var isPaused = false;

  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function goToSlide(index) {
    if (index < 0) index = totalSlides - 1;
    if (index >= totalSlides) index = 0;

    slides[currentIndex].classList.remove('active');
    slides[currentIndex].setAttribute('aria-hidden', 'true');

    slides[index].classList.add('active');
    slides[index].setAttribute('aria-hidden', 'false');

    if (indicators[currentIndex]) {
      indicators[currentIndex].classList.remove('active');
      indicators[currentIndex].setAttribute('aria-selected', 'false');
    }
    if (indicators[index]) {
      indicators[index].classList.add('active');
      indicators[index].setAttribute('aria-selected', 'true');
    }

    currentIndex = index;
  }

  function nextSlide() {
    goToSlide(currentIndex + 1);
  }

  function prevSlide() {
    goToSlide(currentIndex - 1);
  }

  function startAutoplay() {
    if (prefersReducedMotion) return;
    stopAutoplay();
    autoplayInterval = setInterval(nextSlide, autoplayDelay);
  }

  function stopAutoplay() {
    if (autoplayInterval) {
      clearInterval(autoplayInterval);
      autoplayInterval = null;
    }
  }

  function pauseAutoplay() {
    isPaused = true;
    stopAutoplay();
  }

  function resumeAutoplay() {
    isPaused = false;
    startAutoplay();
  }

  // Button controls
  if (nextBtn) {
    nextBtn.addEventListener('click', function () {
      nextSlide();
      pauseAutoplay();
      // Resume after a delay
      setTimeout(resumeAutoplay, 3000);
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', function () {
      prevSlide();
      pauseAutoplay();
      setTimeout(resumeAutoplay, 3000);
    });
  }

  // Indicator controls
  indicators.forEach(function (indicator) {
    indicator.addEventListener('click', function () {
      var index = parseInt(this.getAttribute('data-index'), 10);
      goToSlide(index);
      pauseAutoplay();
      setTimeout(resumeAutoplay, 3000);
    });
  });

  // Pause on hover
  carousel.addEventListener('mouseenter', pauseAutoplay);
  carousel.addEventListener('mouseleave', resumeAutoplay);

  // Keyboard navigation
  document.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') {
      prevSlide();
      pauseAutoplay();
      setTimeout(resumeAutoplay, 3000);
    } else if (e.key === 'ArrowRight') {
      nextSlide();
      pauseAutoplay();
      setTimeout(resumeAutoplay, 3000);
    }
  });

  // Touch/swipe support
  var touchStartX = 0;
  var touchEndX = 0;

  carousel.addEventListener('touchstart', function (e) {
    touchStartX = e.changedTouches[0].screenX;
    pauseAutoplay();
  }, { passive: true });

  carousel.addEventListener('touchend', function (e) {
    touchEndX = e.changedTouches[0].screenX;
    var diff = touchStartX - touchEndX;

    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    }

    setTimeout(resumeAutoplay, 3000);
  }, { passive: true });

  // Set initial aria-hidden
  slides.forEach(function (slide, i) {
    slide.setAttribute('aria-hidden', i === 0 ? 'false' : 'true');
  });

  // Start autoplay
  startAutoplay();

  // Pause when tab is not visible
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) {
      pauseAutoplay();
    } else {
      resumeAutoplay();
    }
  });
})();
