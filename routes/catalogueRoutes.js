const express = require('express');
const router = express.Router();
const catalogueController = require('../controllers/catalogueController');

// Main catalogue page
router.get('/', catalogueController.catalogue);

// Category-specific pages
router.get('/custom-cakes', catalogueController.category);
router.get('/wedding-cakes', catalogueController.category);
router.get('/desserts', catalogueController.category);
router.get('/whole-wheat-breads', catalogueController.category);
router.get('/petit-gateaux', catalogueController.category);

module.exports = router;
