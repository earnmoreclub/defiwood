'use strict';

var blogsDb = require('../db/blogs.js');

module.exports = listBlogs;

function listBlogs(req, res, config) {
  var blogs = blogsDb.getAll();
  var tag = req.query.tag;

  if (tag) {
    blogs = blogsDb.getByTag(tag);
  }

  res.template('blogs.ejs', {
    title: 'Viral Blogs - AffiliateHub',
    blogs: blogs,
    filterTag: tag
  });
}
