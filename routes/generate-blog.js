'use strict';

var deepseek = require('../lib/deepseek.js');
var blogsDb = require('../db/blogs.js');

module.exports = generateBlog;

function generateBlog(req, res, config) {
  var topic = req.query.topic;
  var niche = req.query.niche || 'technology';

  // If no topic provided, show the form
  if (!topic) {
    res.template('generate-blog.ejs', {
      title: 'Generate Viral Blog',
      apiConfigured: deepseek.isConfigured(),
      error: null,
      loading: false,
      niche: niche
    });
    return;
  }

  // If API not configured, show error
  if (!deepseek.isConfigured()) {
    res.template('generate-blog.ejs', {
      title: 'Generate Viral Blog',
      error: 'DeepSeek API key not configured. Please add your API key to the .env file.',
      topic: topic,
      niche: niche
    });
    return;
  }

  // Generate blog and redirect
  deepseek.generateViralBlog(topic, niche).then(function(result) {
    if (result.success) {
      // Save blog to database
      var blog = blogsDb.add({
        title: result.title,
        excerpt: result.excerpt,
        content: result.content,
        seoTitle: result.seoTitle,
        seoDescription: result.seoDescription,
        tags: result.tags,
        affiliateProducts: result.affiliateProducts,
        topic: topic,
        niche: niche
      });

      // Redirect to the new blog post
      res.writeHead(302, { Location: '/blog/' + blog.id });
      res.end();
    } else {
      res.template('generate-blog.ejs', {
        title: 'Generate Viral Blog',
        error: result.error,
        topic: topic,
        niche: niche
      });
    }
  }).catch(function(err) {
    res.template('generate-blog.ejs', {
      title: 'Generate Viral Blog',
      error: 'Failed to generate blog: ' + err.message,
      topic: topic,
      niche: niche
    });
  });
}
