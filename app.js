// Load environment variables from .env (if present) before anything else
require('dotenv').config();

const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// View engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// Make bakery data available to all views
// bakery.whatsapp is sourced from WHATSAPP_NUMBER env var (see data/bakery.js)
const bakery = require('./data/bakery');
app.use((req, res, next) => {
  res.locals.bakery = bakery;
  next();
});

// Routes
const homeRoutes = require('./routes/homeRoutes');
const catalogueRoutes = require('./routes/catalogueRoutes');
const productRoutes = require('./routes/productRoutes');
const aboutRoutes = require('./routes/aboutRoutes');
const customCakeRoutes = require('./routes/customCakeRoutes');
const howItWorksRoutes = require('./routes/howItWorksRoutes');
const faqRoutes = require('./routes/faqRoutes');
const contactRoutes = require('./routes/contactRoutes');

app.use('/', homeRoutes);
app.use('/catalogue', catalogueRoutes);
app.use('/product', productRoutes);
app.use('/about', aboutRoutes);
app.use('/custom-cakes', customCakeRoutes);
app.use('/how-it-works', howItWorksRoutes);
app.use('/faq', faqRoutes);
app.use('/contact', contactRoutes);

// Static pages
app.get('/privacy', (req, res) => {
  res.render('privacy', { title: 'Privacy Policy | The Crumb Co.', page: 'privacy' });
});

app.get('/terms', (req, res) => {
  res.render('terms', { title: 'Terms & Conditions | The Crumb Co.', page: 'terms' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).render('404', { title: 'Page Not Found | The Crumb Co.', page: '404' });
});

app.listen(PORT, () => {
  console.log(`The Crumb Co. server running on http://localhost:${PORT}`);
});

module.exports = app;
