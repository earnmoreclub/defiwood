'use strict';

var productsDb = require('../db/products.js');
var blogsDb = require('../db/blogs.js');
var deepseek = require('../lib/deepseek.js');

module.exports = home;

function home(req, res, config) {
  productsDb.allProducts(function(er, products) {
    if (er) return res.error(er);

    var recentBlogs = blogsDb.getRecent(5);
    var categories = productsDb.getCategories();
    var apiConfigured = deepseek.isConfigured();

    res.template('index.ejs', {
      title: 'AffiliateHub - Discover Top Products & Viral Content',
      products: products,
      recentBlogs: recentBlogs,
      categories: categories,
      apiConfigured: apiConfigured,
      blogCount: blogsDb.count()
    });
  });
}
