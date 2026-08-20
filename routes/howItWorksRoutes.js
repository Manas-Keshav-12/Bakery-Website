const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.render('how-it-works', {
    title: 'How It Works | The Crumb Co.',
    page: 'how-it-works'
  });
});

module.exports = router;
