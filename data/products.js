// Product information for The Crumb Co.
// This data will eventually be replaced by MySQL.
// "price: null" means "Price on enquiry"
// Any field set to null means "Details to be confirmed"

const products = [
  // === Customised Cakes ===
  {
    slug: 'belgian-chocolate-truffle-cake',
    name: 'Belgian Chocolate Truffle Cake',
    category: 'custom-cakes',
    description: 'Rich chocolate sponge layered with silky chocolate ganache and finished with a smooth truffle coating. A decadent classic designed for chocolate lovers and special celebrations.',
    image: '/images/belgian chocolate truffle.jpeg',
    gallery: [
      'https://images.pexels.com/photos/34833097/pexels-photo-34833097.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/9475871/pexels-photo-9475871.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/32125117/pexels-photo-32125117.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'
    ],
    flavours: ['Vanilla', 'Chocolate', 'Red Velvet', 'Details to be confirmed'],
    sizes: ['1 kg', '1.5 kg', '2 kg', 'Custom'],
    servings: '10–30+ servings',
    price: null,
    availability: 'Made to order — please enquire for availability',
    dietary: ['Eggless option available on request', 'Contains gluten, dairy']
  },
  {
    slug: 'classic-red-velvet-cake',
    name: 'Classic Red Velvet Cake',
    category: 'custom-cakes',
    description: 'Soft red velvet sponge layered with smooth cream cheese frosting and finished with delicate red velvet crumbs. A timeless choice for birthdays, anniversaries and intimate celebrations.',
    image: '/images/red-velvet-cake.webp',
    gallery: [
      'https://images.pexels.com/photos/2144200/pexels-photo-2144200.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/12616001/pexels-photo-12616001.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/32437628/pexels-photo-32437628.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'
    ],
    flavours: ['Chocolate', 'Chocolate Truffle', 'Belgian Chocolate'],
    sizes: ['500 g', '1 kg', '1.5 kg', '2 kg'],
    servings: '6–30 servings',
    price: null,
    availability: 'Made to order — please enquire for availability',
    dietary: ['Eggless option available on request', 'Contains gluten, dairy']
  },
  {
    slug: 'pistachio-berry-luxe-cake',
    name: 'Pistachio Berry Luxe Cake',
    category: 'custom-cakes',
    description:  'Delicate pistachio sponge paired with creamy pistachio frosting and finished with fresh berries and crushed pistachios for an elegant balance of nutty and fruity flavours.',
    image: '/images/pistachio.jpeg',
    gallery: [
      'https://images.pexels.com/photos/248475/pexels-photo-248475.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/15078902/pexels-photo-15078902.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'
    ],
    flavours: ['Vanilla', 'Butterscotch', 'Details to be confirmed'],
    sizes: ['1 kg', '1.5 kg', '2 kg'],
    servings: '10–25 servings',
    price: null,
    availability: 'Made to order — please enquire for availability',
    dietary: ['Eggless option available on request', 'Contains gluten, dairy']
  },

  {
    slug: 'strawberry-cream-dream-cake',
    name: 'Strawberry Cream Dream Cake',
    category: 'custom-cakes',
    description:  'Delicate pistachio sponge paired with creamy pistachio frosting and finished with fresh berries and crushed pistachios for an elegant balance of nutty and fruity flavours.',
    image: '/images/Strawberry-Cream-Dream-Bars-19.jpg',
    gallery: [
      '/images/Strawberry-Cream-Dream-Bars-19.jpg',
      '/images/belgian chocolate truffle.jpeg'
    ],
    flavours: ['Vanilla', 'Butterscotch', 'Details to be confirmed'],
    sizes: ['1 kg', '1.5 kg', '2 kg'],
    servings: '10–25 servings',
    price: null,
    availability: 'Made to order — please enquire for availability',
    dietary: ['Eggless option available on request', 'Contains gluten, dairy']
  },

  // === Wedding Cakes ===
  {
    slug: 'classic-white-wedding-cake',
    name: 'Classic White Wedding Cake',
    category: 'wedding-cakes',
    description: 'A timeless three-tier white wedding cake with delicate piping and fresh floral accents. An elegant centrepiece for your wedding celebration.',
    image: 'https://images.pexels.com/photos/1702373/pexels-photo-1702373.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: [
      'https://images.pexels.com/photos/1702373/pexels-photo-1702373.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/17001742/pexels-photo-17001742.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/30233124/pexels-photo-30233124.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'
    ],
    flavours: ['Vanilla', 'Almond', 'Lemon', 'Details to be confirmed'],
    sizes: ['2 tier', '3 tier', '4 tier', 'Custom'],
    servings: '30–150+ servings',
    price: null,
    availability: 'Made to order — advance booking recommended',
    dietary: ['Eggless option available on request', 'Contains gluten, dairy']
  },
  {
    slug: 'floral-garden-wedding-cake',
    name: 'Floral Garden Wedding Cake',
    category: 'wedding-cakes',
    description: 'A romantic three-tier wedding cake decorated with cascading fresh flowers and a soft colour palette. Designed to complement your wedding theme.',
    image: 'https://images.pexels.com/photos/38986757/pexels-photo-38986757.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: [
      'https://images.pexels.com/photos/38986757/pexels-photo-38986757.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/38598633/pexels-photo-38598633.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/33105601/pexels-photo-33105601.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'
    ],
    flavours: ['Vanilla', 'Rose', 'Details to be confirmed'],
    sizes: ['2 tier', '3 tier', 'Custom'],
    servings: '30–100+ servings',
    price: null,
    availability: 'Made to order — advance booking recommended',
    dietary: ['Eggless option available on request', 'Contains gluten, dairy']
  },
  {
    slug: 'golden-anniversary-cake',
    name: 'Golden Anniversary Cake',
    category: 'wedding-cakes',
    description: 'A sophisticated anniversary cake with golden accents and elegant floral detailing. Perfect for milestone anniversaries and golden celebrations.',
    image: 'https://images.pexels.com/photos/32081637/pexels-photo-32081637.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: [
      'https://images.pexels.com/photos/32081637/pexels-photo-32081637.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/38090266/pexels-photo-38090266.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'
    ],
    flavours: ['Vanilla', 'Chocolate', 'Details to be confirmed'],
    sizes: ['1 kg', '1.5 kg', '2 tier'],
    servings: '10–40 servings',
    price: null,
    availability: 'Made to order — please enquire for availability',
    dietary: ['Eggless option available on request', 'Contains gluten, dairy']
  },

  // === Desserts ===
  {
    slug: 'berry-cheesecake',
    name: 'Berry Cheesecake',
    category: 'desserts',
    description: 'A creamy baked cheesecake topped with fresh berries and a berry compote. Smooth, rich and indulgent.',
    image: 'https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: [
      'https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/29653160/pexels-photo-29653160.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/14107/pexels-photo-14107.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'
    ],
    flavours: ['Classic', 'Strawberry', 'Blueberry'],
    sizes: ['Whole cake', 'Slice', 'Mini'],
    servings: '6–12 servings (whole)',
    price: null,
    availability: 'Made to order — please enquire for availability',
    dietary: ['Eggless option available on request', 'Contains gluten, dairy']
  },
  {
    slug: 'fig-tart',
    name: 'Fresh Fig Tart',
    category: 'desserts',
    description: 'A delicate tart filled with vanilla custard and topped with fresh figs. An elegant dessert for gatherings and gifting.',
    image: 'https://images.pexels.com/photos/24247771/pexels-photo-24247771.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: [
      'https://images.pexels.com/photos/24247771/pexels-photo-24247771.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/17988077/pexels-photo-17988077.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'
    ],
    flavours: ['Vanilla Custard', 'Seasonal Fruit'],
    sizes: ['Individual', 'Medium', 'Large'],
    servings: '2–10 servings',
    price: null,
    availability: 'Made to order — please enquire for availability',
    dietary: ['Contains gluten, dairy', 'Eggless option available on request']
  },
  {
    slug: 'assorted-macarons',
    name: 'Assorted Macarons',
    category: 'desserts',
    description: 'A colourful selection of French macarons in a variety of flavours. Perfect for gifting, dessert tables and special occasions.',
    image: 'https://images.pexels.com/photos/9051734/pexels-photo-9051734.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: [
      'https://images.pexels.com/photos/9051734/pexels-photo-9051734.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/32836572/pexels-photo-32836572.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/32599680/pexels-photo-32599680.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'
    ],
    flavours: ['Pistachio', 'Raspberry', 'Chocolate', 'Vanilla', 'Details to be confirmed'],
    sizes: ['Box of 6', 'Box of 12', 'Custom'],
    servings: '2–12+ pieces',
    price: null,
    availability: 'Made to order — please enquire for availability',
    dietary: ['Contains gluten, dairy, nuts']
  },

  // === Whole Wheat Breads ===
  {
    slug: 'whole-wheat-sandwich-loaf',
    name: 'Whole Wheat Sandwich Loaf',
    category: 'whole-wheat-breads',
    description: 'A soft and wholesome whole wheat loaf, perfect for sandwiches and everyday meals. Baked fresh with simple, clean ingredients.',
    image: 'https://images.pexels.com/photos/33866869/pexels-photo-33866869.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: [
      'https://images.pexels.com/photos/33866869/pexels-photo-33866869.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/33866861/pexels-photo-33866861.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'
    ],
    flavours: ['Plain Whole Wheat', 'Seeded'],
    sizes: ['500 g', '1 kg'],
    servings: '8–16 slices',
    price: null,
    availability: 'Baked fresh — please enquire for availability',
    dietary: ['Eggless', 'Contains gluten']
  },
  {
    slug: 'artisan-wheat-loaf',
    name: 'Artisan Whole Wheat Loaf',
    category: 'whole-wheat-breads',
    description: 'A rustic artisan-style whole wheat loaf with a hearty crust and soft crumb. Ideal for soups, toast and sharing.',
    image: 'https://images.pexels.com/photos/28354523/pexels-photo-28354523.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: [
      'https://images.pexels.com/photos/28354523/pexels-photo-28354523.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/5732768/pexels-photo-5732768.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'
    ],
    flavours: ['Plain Whole Wheat', 'Seeded', 'Herb'],
    sizes: ['500 g', '1 kg'],
    servings: '8–16 slices',
    price: null,
    availability: 'Baked fresh — please enquire for availability',
    dietary: ['Eggless', 'Contains gluten']
  },
  {
    slug: 'sliced-wheat-bread',
    name: 'Sliced Wheat Bread',
    category: 'whole-wheat-breads',
    description: 'Freshly baked sliced whole wheat bread, convenient for quick meals and snacks. Soft texture with a light crust.',
    image: 'https://images.pexels.com/photos/33866865/pexels-photo-33866865.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: [
      'https://images.pexels.com/photos/33866865/pexels-photo-33866865.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/30644008/pexels-photo-30644008.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'
    ],
    flavours: ['Plain Whole Wheat'],
    sizes: ['500 g', '1 kg'],
    servings: '10–20 slices',
    price: null,
    availability: 'Baked fresh — please enquire for availability',
    dietary: ['Eggless', 'Contains gluten']
  },

  // === Petit Gateaux ===
  {
    slug: 'mini-fruit-cakes',
    name: 'Mini Fruit Cakes',
    category: 'petit-gateaux',
    description: 'A collection of colourful mini fruit cakes with floral garnish. Individual-sized portions perfect for gatherings and gifting.',
    image: 'https://images.pexels.com/photos/20810838/pexels-photo-20810838.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: [
      'https://images.pexels.com/photos/20810838/pexels-photo-20810838.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/31928752/pexels-photo-31928752.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/2337821/pexels-photo-2337821.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'
    ],
    flavours: ['Vanilla', 'Berry', 'Lemon', 'Details to be confirmed'],
    sizes: ['Box of 4', 'Box of 6', 'Box of 12'],
    servings: '4–12 pieces',
    price: null,
    availability: 'Made to order — please enquire for availability',
    dietary: ['Eggless option available on request', 'Contains gluten, dairy']
  },
  {
    slug: 'mini-cheesecake-bites',
    name: 'Mini Cheesecake Bites',
    category: 'petit-gateaux',
    description: 'Individual mini cheesecakes topped with fresh fruit and floral garnish. A refined dessert for elegant gatherings.',
    image: 'https://images.pexels.com/photos/31928753/pexels-photo-31928753.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: [
      'https://images.pexels.com/photos/31928753/pexels-photo-31928753.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/1352295/pexels-photo-1352295.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'
    ],
    flavours: ['Classic', 'Berry', 'Caramel'],
    sizes: ['Box of 6', 'Box of 12', 'Custom'],
    servings: '6–12+ pieces',
    price: null,
    availability: 'Made to order — please enquire for availability',
    dietary: ['Eggless option available on request', 'Contains gluten, dairy']
  },
  {
    slug: 'elegant-petit-fours',
    name: 'Elegant Petit Fours',
    category: 'petit-gateaux',
    description: 'Assorted petits fours with delicate finishes and artistic designs. A luxurious touch for dessert tables and special celebrations.',
    image: 'https://images.pexels.com/photos/29388910/pexels-photo-29388910.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    gallery: [
      'https://images.pexels.com/photos/29388910/pexels-photo-29388910.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/1352295/pexels-photo-1352295.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'
    ],
    flavours: ['Vanilla', 'Chocolate', 'Almond', 'Details to be confirmed'],
    sizes: ['Box of 6', 'Box of 12', 'Custom'],
    servings: '6–12+ pieces',
    price: null,
    availability: 'Made to order — please enquire for availability',
    dietary: ['Contains gluten, dairy, nuts']
  }
];

module.exports = products;
