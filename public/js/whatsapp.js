// whatsapp.js — WhatsApp enquiry helpers
// Generates product-specific WhatsApp enquiry messages.
// This does NOT place an order — it only opens a WhatsApp chat with a pre-filled message.

(function () {
  'use strict';

  // Expose a global helper for generating WhatsApp links with custom messages
  window.BakeATude = window.BakeATude || {};

  /**
   * Build a WhatsApp link with a pre-filled enquiry message.
   * @param {string} phone - WhatsApp number in international format (no +)
   * @param {string} message - The message text to pre-fill
   * @returns {string} Full WhatsApp URL
   */
  window.BakeATude.buildWhatsAppLink = function (phone, message) {
    return 'https://wa.me/' + phone + '?text=' + encodeURIComponent(message);
  };

  /**
   * Build a product-specific enquiry message.
   * @param {string} productName - Name of the product
   * @returns {string} Pre-filled enquiry message
   */
  window.BakeATude.buildProductMessage = function (productName) {
    return 'Hi Bake.A.Tude, I would like to enquire about ' + productName +
      '. My event date is [DATE] and I need approximately [SERVINGS] servings. ' +
      'Could you please let me know the availability and pricing?';
  };

  /**
   * Build a custom cake enquiry message.
   * @returns {string} Pre-filled custom cake enquiry message
   */
  window.BakeATude.buildCustomCakeMessage = function () {
    return 'Hi Bake.A.Tude, I would like to enquire about a custom cake. ' +
      'My idea is [DESCRIBE YOUR IDEA], event date is [DATE], ' +
      'and I need approximately [SERVINGS] servings.';
  };

  // Attach to any element with data-whatsapp-product attribute
  document.addEventListener('DOMContentLoaded', function () {
    var productLinks = document.querySelectorAll('[data-whatsapp-product]');
    productLinks.forEach(function (link) {
      var productName = link.getAttribute('data-whatsapp-product');
      var phone = link.getAttribute('data-whatsapp-phone');
      if (productName && phone) {
        var message = window.BakeATude.buildProductMessage(productName);
        link.href = window.BakeATude.buildWhatsAppLink(phone, message);
      }
    });
  });
})();
