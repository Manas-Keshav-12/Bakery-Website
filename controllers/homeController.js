const bakery = require('../data/bakery');
const categories = require('../data/categories');
const products = require('../data/products');

exports.index = (req, res) => {
  // Featured products: one from each main category for visual variety
  const featuredSlugs = [
    'classic-white-wedding-cake',
    'berry-cheesecake',
    'mini-fruit-cakes',
    'belgian-chocolate-truffle-cake'
  ];
  const featured = featuredSlugs
    .map(slug => products.find(p => p.slug === slug))
    .filter(Boolean);

  // Hero carousel images
  const heroImages = [
    'https://images.pexels.com/photos/30233124/pexels-photo-30233124.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    'https://images.pexels.com/photos/17931469/pexels-photo-17931469.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    'https://images.pexels.com/photos/1682472/pexels-photo-1682472.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    'https://images.pexels.com/photos/32459865/pexels-photo-32459865.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'
  ];

  // Occasion cards
  const occasions = [
    { name: 'Birthday', icon: 'birthday-cake', link: '/catalogue/custom-cakes' },
    { name: 'Wedding', icon: 'wedding-cake', link: '/catalogue/wedding-cakes' },
    { name: 'Anniversary', icon: 'anniversary', link: '/catalogue/custom-cakes' },
    { name: 'Gifting', icon: 'gifting', link: '/catalogue/petit-gateaux' },
    { name: 'Custom Cake', icon: 'custom', link: '/custom-cakes' }
  ];

  res.render('index', {
    title: 'The Crumb Co. | Home Bakery in Hyderabad',
    page: 'home',
    bakery,
    categories,
    featured,
    heroImages,
    occasions
  });
};
