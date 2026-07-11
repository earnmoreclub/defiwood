'use strict';

// npm packages
var st = require('st')
var path = require('path');

var mount = st({ path: path.join(process.cwd(), 'public'), url: '/' });

module.exports = function (req, res) {
  if (!mount(req, res)) return res.error(404)
};
