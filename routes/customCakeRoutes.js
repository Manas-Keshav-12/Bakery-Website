const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.render('custom-cakes', {
    title: 'Custom Cakes | The Crumb Co.',
    page: 'custom-cakes'
  });
});

module.exports = router;
