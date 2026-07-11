'use strict';

var blogsDb = require('../db/blogs.js');
var productsDb = require('../db/products.js');
var renderMarkdown = require('../lib/markdown.js');

module.exports = viewBlog;

function viewBlog(req, res, config) {
  var id = parseInt(req.params.id, 10);

  var blog = blogsDb.getById(id);
  if (!blog) {
    return res.error(404, 'Blog post not found');
  }

  // Increment views
  blogsDb.incrementViews(id);

  // Get related products if any
  var relatedProducts = [];
  if (blog.affiliateProducts && blog.affiliateProducts.length > 0) {
    productsDb.allProducts(function(er, products) {
      if (!er) {
        relatedProducts = products.filter(function(p) {
          return blog.affiliateProducts.some(function(ap) {
            return p.name.toLowerCase().indexOf(ap.name.toLowerCase()) !== -1;
          });
        });
      }
      renderBlog();
    });
  } else {
    renderBlog();
  }

  function renderBlog() {
    var recentBlogs = blogsDb.getRecent(5);

    res.template('blog.ejs', {
      title: blog.title + ' - AffiliateHub',
      blog: blog,
      renderedContent: renderMarkdown(blog.content),
      relatedProducts: relatedProducts,
      recentBlogs: recentBlogs,
      seoTitle: blog.seoTitle || blog.title,
      seoDescription: blog.seoDescription || blog.excerpt
    });
  }
}
