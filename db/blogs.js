'use strict';

var fs = require('fs');
var path = require('path');
var storagePath = path.join(__dirname, 'blogs.json');
var blogs = loadBlogs();
var nextId = blogs.reduce(function(maxId, blog) {
  return Math.max(maxId, Number(blog.id) || 0);
}, 0) + 1;

function loadBlogs() {
  try {
    return JSON.parse(fs.readFileSync(storagePath, 'utf8'));
  } catch (error) {
    if (error.code !== 'ENOENT') console.error('Unable to load blogs:', error.message);
    return [];
  }
}

function saveBlogs() {
  fs.writeFileSync(storagePath, JSON.stringify(blogs, null, 2));
}

module.exports = {
  getAll: function() {
    return blogs.slice().reverse(); // Return newest first
  },

  getById: function(id) {
    return blogs.find(function(b) { return b.id === id; });
  },

  getByTag: function(tag) {
    return blogs.filter(function(b) {
      return b.tags && b.tags.indexOf(tag) !== -1;
    }).reverse();
  },

  add: function(blog) {
    blog.id = nextId++;
    blog.createdAt = new Date().toISOString();
    blog.views = 0;
    blogs.push(blog);
    saveBlogs();
    return blog;
  },

  incrementViews: function(id) {
    var blog = blogs.find(function(b) { return b.id === id; });
    if (blog) {
      blog.views++;
      saveBlogs();
    }
    return blog;
  },

  getRecent: function(limit) {
    return blogs.slice(-limit).reverse();
  },

  count: function() {
    return blogs.length;
  }
};
