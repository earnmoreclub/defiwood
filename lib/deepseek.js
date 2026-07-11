'use strict';

var fetch = require('node-fetch');
require('dotenv').config();

var DEEPSEEK_API_KEY = process.env.DEEPSEEK_API_KEY;
var DEEPSEEK_API_URL = process.env.DEEPSEEK_API_URL || 'https://api.deepseek.com/v1/chat/completions';

module.exports = {
  generateViralBlog: generateViralBlog,
  generateBlogWithAffiliateLink: generateBlogWithAffiliateLink,
  isConfigured: isConfigured
};

function isConfigured() {
  return Boolean(DEEPSEEK_API_KEY && DEEPSEEK_API_KEY !== 'your-deepseek-api-key-here');
}

function parseResponseContent(content) {
  var cleaned = content.trim().replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '');
  return JSON.parse(cleaned);
}

async function generateViralBlog(topic, niche) {
  if (!isConfigured()) {
    return {
      success: false,
      error: 'DeepSeek API key not configured. Please add your API key to the .env file.',
      title: 'Configure Your API Key',
      content: 'Please configure your DeepSeek API key to generate viral blog content.',
      seoTitle: 'Setup Required - Viral Blog Generator',
      seoDescription: 'Configure your API key to start generating viral content.'
    };
  }

  var prompt = `You are an expert copywriter specializing in viral content that drives affiliate sales. Create an engaging, SEO-optimized blog post about "${topic}" in the ${niche} niche.

Requirements:
1. Start with a compelling, curiosity-grabbing headline
2. Write in a conversational, relatable tone
3. Include personal stories or examples
4. Naturally incorporate affiliate product recommendations
5. Use bullet points and subheadings for readability
6. Include a compelling call-to-action at the end
7. Make it shareable and engaging

Format the response as JSON with these fields:
{
  "title": " compelling headline",
  "excerpt": "2-3 sentence summary",
  "content": "full blog post in markdown format",
  "seoTitle": "SEO optimized title (under 60 chars)",
  "seoDescription": "SEO meta description (under 160 chars)",
  "tags": ["tag1", "tag2", "tag3"],
  "affiliateProducts": [{"name": "product name", "reason": "why recommend"}]
}`;

  try {
    var response = await fetch(DEEPSEEK_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + DEEPSEEK_API_KEY
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: [
          {
            role: 'system',
            content: 'You are an expert viral content writer and affiliate marketer. You create engaging, SEO-optimized content that converts readers into buyers.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.9,
        max_tokens: 3000
      })
    });

    if (!response.ok) {
      var errorText = await response.text();
      return {
        success: false,
        error: 'API Error: ' + response.status + ' - ' + errorText,
        title: 'Error Generating Content',
        content: 'Failed to generate content. Please check your API key and try again.',
        seoTitle: 'Error - Viral Blog Generator',
        seoDescription: 'An error occurred while generating content.'
      };
    }

    var data = await response.json();
    var content = data.choices[0].message.content;

    // Parse JSON from the response
    try {
      var parsed = parseResponseContent(content);
      return {
        success: true,
        title: parsed.title || 'Viral Blog Post',
        excerpt: parsed.excerpt || '',
        content: parsed.content || content,
        seoTitle: parsed.seoTitle || parsed.title,
        seoDescription: parsed.seoDescription || parsed.excerpt,
        tags: parsed.tags || [],
        affiliateProducts: parsed.affiliateProducts || [],
        generatedAt: new Date().toISOString()
      };
    } catch (parseError) {
      // If JSON parsing fails, return the raw content
      return {
        success: true,
        title: extractTitle(content) || 'Viral Blog Post',
        excerpt: '',
        content: content,
        seoTitle: extractTitle(content) || 'Viral Blog Post',
        seoDescription: '',
        tags: [niche, topic],
        affiliateProducts: [],
        generatedAt: new Date().toISOString()
      };
    }
  } catch (err) {
    return {
      success: false,
      error: err.message,
      title: 'Error Generating Content',
      content: 'An error occurred while generating content: ' + err.message,
      seoTitle: 'Error - Viral Blog Generator',
      seoDescription: 'An error occurred while generating content.'
    };
  }
}

async function generateBlogWithAffiliateLink(productName, productDescription, niche) {
  if (!isConfigured()) {
    return {
      success: false,
      error: 'DeepSeek API key not configured. Please add your API key to the .env file.',
      title: 'Configure Your API Key',
      content: 'Please configure your DeepSeek API key to generate viral blog content.'
    };
  }

  var prompt = `Create a compelling viral blog post promoting "${productName}" - ${productDescription} in the ${niche} niche.

Requirements:
1. Attention-grabbing headline that promises results
2. Personal story or relatable problem/solution
3. Natural product mention and benefits (not salesy)
4. Use subheadings and bullet points
5. Include social proof elements
6. End with compelling CTA

Format as JSON:
{
  "title": "headline",
  "excerpt": "2-3 sentence summary", 
  "content": "full blog post in markdown",
  "seoTitle": "SEO title",
  "seoDescription": "SEO meta description",
  "tags": ["relevant", "tags"],
  "callToAction": "compelling CTA text"
}`;

  try {
    var response = await fetch(DEEPSEEK_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + DEEPSEEK_API_KEY
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: [
          {
            role: 'system',
            content: 'You are an expert affiliate marketer who creates authentic, engaging content that naturally promotes products.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.9,
        max_tokens: 3000
      })
    });

    if (!response.ok) {
      var errorText = await response.text();
      return {
        success: false,
        error: 'API Error: ' + response.status
      };
    }

    var data = await response.json();
    var content = data.choices[0].message.content;

    try {
      var parsed = parseResponseContent(content);
      return {
        success: true,
        title: parsed.title,
        excerpt: parsed.excerpt,
        content: parsed.content,
        seoTitle: parsed.seoTitle,
        seoDescription: parsed.seoDescription,
        tags: parsed.tags,
        callToAction: parsed.callToAction,
        productName: productName,
        generatedAt: new Date().toISOString()
      };
    } catch (parseError) {
      return {
        success: true,
        title: extractTitle(content) || productName + ' Review',
        excerpt: '',
        content: content,
        seoTitle: extractTitle(content) || productName + ' Review',
        seoDescription: productDescription,
        tags: [niche, productName],
        callToAction: 'Check it out!',
        productName: productName,
        generatedAt: new Date().toISOString()
      };
    }
  } catch (err) {
    return {
      success: false,
      error: err.message
    };
  }
}

function extractTitle(content) {
  var lines = content.split('\n');
  for (var i = 0; i < lines.length; i++) {
    var line = lines[i].trim();
    if (line && !line.startsWith('#') && line.length > 10 && line.length < 150) {
      return line.replace(/^["']|["']$/g, '');
    }
  }
  return null;
}
