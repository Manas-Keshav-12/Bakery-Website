const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  const faqData = require('../data/faq');
  res.render('faq', {
    title: 'FAQ | The Crumb Co.',
    page: 'faq',
    faqs: faqData
  });
});

module.exports = router;
