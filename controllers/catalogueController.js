const categories = require('../data/categories');
const products = require('../data/products');

exports.catalogue = (req, res) => {
  // Group products by category
  const productsByCategory = categories.map(cat => ({
    ...cat,
    products: products.filter(p => p.category === cat.slug)
  }));

  res.render('catalogue', {
    title: 'Catalogue | The Crumb Co.',
    page: 'catalogue',
    categories,
    productsByCategory
  });
};

exports.category = (req, res) => {
  // Determine category slug from the URL path
  const slug = req.path.replace('/', '').trim();
  const category = categories.find(c => c.slug === slug);

  if (!category) {
    return res.status(404).render('404', {
      title: 'Category Not Found | The Crumb Co.',
      page: '404'
    });
  }

  const categoryProducts = products.filter(p => p.category === slug);

  res.render('categories/' + slug.replace(/-/g, '-'), {
    title: category.name + ' | The Crumb Co.',
    page: 'category',
    category,
    products: categoryProducts,
    categories
  });
};
