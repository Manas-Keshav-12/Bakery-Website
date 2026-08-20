// faq.js — Accessible FAQ accordion

(function () {
  'use strict';

  var questions = document.querySelectorAll('.faq-question');
  if (questions.length === 0) return;

  questions.forEach(function (question) {
    question.addEventListener('click', function () {
      var answerId = this.getAttribute('aria-controls');
      var answer = document.getElementById(answerId);
      var isOpen = this.getAttribute('aria-expanded') === 'true';

      if (isOpen) {
        // Close
        this.setAttribute('aria-expanded', 'false');
        if (answer) {
          answer.style.maxHeight = '0';
          setTimeout(function () {
            answer.hidden = true;
          }, 300);
        }
      } else {
        // Open
        this.setAttribute('aria-expanded', 'true');
        if (answer) {
          answer.hidden = false;
          answer.style.maxHeight = answer.scrollHeight + 'px';
        }
      }
    });
  });
})();
