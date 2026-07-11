'use strict';

var deepseek = require('./deepseek.js');
var blogsDb = require('../db/blogs.js');

module.exports = startDailyBlog;

function startDailyBlog() {
  if (process.env.DAILY_BLOG_ENABLED !== 'true') return;
  if (!deepseek.isConfigured()) {
    console.warn('Daily blog generation is enabled, but DeepSeek is not configured.');
    return;
  }

  var hour = Math.max(0, Math.min(23, parseInt(process.env.DAILY_BLOG_HOUR, 10) || 9));
  var topics = (process.env.DAILY_BLOG_TOPICS || 'trending affiliate products').split(',').map(function(topic) {
    return topic.trim();
  }).filter(Boolean);
  var niche = process.env.DAILY_BLOG_NICHE || 'technology';
  var running = false;

  async function generate() {
    if (running) return;
    running = true;
    var topic = topics[Math.floor(Math.random() * topics.length)];
    try {
      var result = await deepseek.generateViralBlog(topic, niche);
      if (!result.success) return console.error('Daily blog failed:', result.error);
      blogsDb.add(Object.assign({}, result, { topic: topic, niche: niche }));
      console.log('Daily blog published:', result.title);
    } catch (error) {
      console.error('Daily blog failed:', error.message);
    } finally {
      running = false;
    }
  }

  function schedule() {
    var now = new Date();
    var nextRun = new Date(now);
    nextRun.setHours(hour, 0, 0, 0);
    if (nextRun <= now) nextRun.setDate(nextRun.getDate() + 1);
    setTimeout(function runAndReschedule() {
      generate().finally(schedule);
    }, nextRun.getTime() - now.getTime());
    console.log('Daily blog scheduled for', nextRun.toLocaleString());
  }

  schedule();
}