'use strict';

var productsDb = require('../db/products.js');

module.exports = listProducts;

function listProducts(req, res, config) {
  var category = req.query.category;

  if (category) {
    productsDb.getProductsByCategory(category, function(er, products) {
      if (er) return res.error(er);
      res.template('products.ejs', {
        title: 'Products - AffiliateHub',
        products: products,
        categories: productsDb.getCategories(),
        currentCategory: category
      });
    });
  } else {
    productsDb.allProducts(function(er, products) {
      if (er) return res.error(er);
      res.template('products.ejs', {
        title: 'Products - AffiliateHub',
        products: products,
        categories: productsDb.getCategories(),
        currentCategory: null
      });
    });
  }
}
