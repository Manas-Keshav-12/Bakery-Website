const products = require('../data/products');
const categories = require('../data/categories');

exports.show = (req, res) => {
  const slug = req.params.slug;
  const product = products.find(p => p.slug === slug);

  if (!product) {
    return res.status(404).render('404', {
      title: 'Product Not Found | The Crumb Co.',
      page: '404'
    });
  }

  const category = categories.find(c => c.slug === product.category);

  // Related products from the same category
  const related = products
    .filter(p => p.category === product.category && p.slug !== product.slug)
    .slice(0, 3);

  res.render('products/product', {
    title: product.name + ' | The Crumb Co.',
    page: 'product',
    product,
    category,
    related
  });
};
