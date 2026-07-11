// usage
// node server.js

process.title = 'affiliate-viral-blog';

// Load environment variables
require('dotenv').config();

// core module
var http = require('http');

// npm packages
var ErrorPage = require('error-page');
var Templar = require('templar');
var router = require('routes')();

var environment = process.env.NODE_ENV || 'development';
var config = require('./config/' + environment + '.js');
var templarOptions = { engine: config.engine, folder: config.templates };

Templar.loadFolder(config.templates);
require('./lib/daily-blog.js')();

// Import routes
var homeRoute = require('./routes/home.js');
var generateBlogRoute = require('./routes/generate-blog.js');
var blogRoute = require('./routes/blog.js');
var blogsRoute = require('./routes/blogs.js');
var productsRoute = require('./routes/products.js');

// Add routes
router.addRoute('/', homeRoute);
router.addRoute('/generate', generateBlogRoute);
router.addRoute('/generate/*', generateBlogRoute);
router.addRoute('/blog/:id', blogRoute);
router.addRoute('/blogs', blogsRoute);
router.addRoute('/blogs/*', blogsRoute);
router.addRoute('/products', productsRoute);
router.addRoute('/products/*', productsRoute);
router.addRoute('/*', require('./routes/static.js'));

http.createServer(function (req, res) {
  var requestUrl = new URL(req.url, 'http://localhost');
  req.query = {};
  requestUrl.searchParams.forEach(function(value, key) {
    req.query[key] = value;
  });
  res.error = ErrorPage(req, res, {
    404: 'not found!'
  });

  res.template = Templar(req, res, templarOptions);
  var matchedRoute = router.match(requestUrl.pathname);
  if (!matchedRoute || !matchedRoute.fn) return res.error(404);
  matchedRoute.fn(req, res, config);
}).listen(config.port);

console.log('Server Listening - http://localhost:' + config.port + '. ' + environment + ' environment');
