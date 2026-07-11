'use strict';

// Sample affiliate products database
// Add your own affiliate products here
var products = {
  1: {
    id: 1,
    name: 'TechPro Max',
    description: 'Premium tech gadget that simplifies your daily life with AI-powered features',
    affiliateLink: 'https://your-affiliate-link.com/techpro-max',
    commission: '30%',
    price: '$99.99',
    category: 'tech',
    rating: 4.8,
    image: '/images/products/techpro.jpg',
    features: ['AI-powered', 'Wireless', 'Long battery life', 'Smart integration']
  },
  2: {
    id: 2,
    name: 'FitLife Pro',
    description: 'Advanced fitness tracker with personalized workout plans',
    affiliateLink: 'https://your-affiliate-link.com/fitlife-pro',
    commission: '25%',
    price: '$149.99',
    category: 'fitness',
    rating: 4.6,
    image: '/images/products/fitlife.jpg',
    features: ['Heart rate monitoring', 'GPS tracking', 'Sleep analysis', 'Water resistant']
  },
  3: {
    id: 3,
    name: 'HomeSmart Hub',
    description: 'Complete smart home automation system',
    affiliateLink: 'https://your-affiliate-link.com/homesmart-hub',
    commission: '35%',
    price: '$299.99',
    category: 'smart-home',
    rating: 4.9,
    image: '/images/products/homesmart.jpg',
    features: ['Voice control', 'Energy saving', 'Security integration', 'Easy setup']
  },
  4: {
    id: 4,
    name: 'LearnPro Academy',
    description: 'Online learning platform with courses from industry experts',
    affiliateLink: 'https://your-affiliate-link.com/learnpro',
    commission: '40%',
    price: '$49/month',
    category: 'education',
    rating: 4.7,
    image: '/images/products/learnpro.jpg',
    features: ['500+ courses', 'Certificates', 'Expert instructors', 'Lifetime access']
  },
  5: {
    id: 5,
    name: 'WealthBuilder',
    description: 'Personal finance and investment management tool',
    affiliateLink: 'https://your-affiliate-link.com/wealthbuilder',
    commission: '50%',
    price: '$19/month',
    category: 'finance',
    rating: 4.5,
    image: '/images/products/wealthbuilder.jpg',
    features: ['Portfolio tracking', 'Tax optimization', 'Expert advice', 'Goal planning']
  },
  6: {
    id: 6,
    name: 'EcoLiving Kit',
    description: 'Sustainable living starter kit for eco-conscious families',
    affiliateLink: 'https://your-affiliate-link.com/ecoliving',
    commission: '20%',
    price: '$79.99',
    category: 'lifestyle',
    rating: 4.4,
    image: '/images/products/ecoliving.jpg',
    features: ['Zero waste', 'Organic materials', 'Family size', 'Easy start']
  }
};

// Categories for filtering
var categories = [
  { id: 'tech', name: 'Technology', icon: '💻' },
  { id: 'fitness', name: 'Fitness & Health', icon: '💪' },
  { id: 'smart-home', name: 'Smart Home', icon: '🏠' },
  { id: 'education', name: 'Education', icon: '📚' },
  { id: 'finance', name: 'Finance', icon: '💰' },
  { id: 'lifestyle', name: 'Lifestyle', icon: '🌿' }
];

module.exports = {
  allProducts: function(callback) {
    var result = Object.keys(products).map(function(id) {
      return products[id];
    });
    callback(null, result);
  },

  getProduct: function(id, callback) {
    var product = products[id];
    if (product) {
      callback(null, product);
    } else {
      callback(new Error('Product not found'));
    }
  },

  getProductsByCategory: function(category, callback) {
    var result = Object.keys(products).map(function(id) {
      return products[id];
    }).filter(function(p) {
      return p.category === category;
    });
    callback(null, result);
  },

  getCategories: function() {
    return categories;
  },

  addProduct: function(product, callback) {
    var id = Object.keys(products).length + 1;
    product.id = id;
    products[id] = product;
    callback(null, product);
  }
};
