// product-gallery.js — Product image gallery thumbnail switching

(function () {
  'use strict';

  var mainImage = document.getElementById('galleryMain');
  if (!mainImage) return;

  var thumbs = document.querySelectorAll('.product-gallery-thumb');

  thumbs.forEach(function (thumb) {
    thumb.addEventListener('click', function () {
      var src = this.getAttribute('data-src');

      // Update main image with fade
      mainImage.style.opacity = '0';
      setTimeout(function () {
        mainImage.src = src;
        mainImage.style.opacity = '1';
      }, 200);

      // Update active state
      thumbs.forEach(function (t) {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      this.classList.add('active');
      this.setAttribute('aria-selected', 'true');
    });
  });
})();
