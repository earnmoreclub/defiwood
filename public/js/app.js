// AffiliateHub - Client-side JavaScript

document.addEventListener('DOMContentLoaded', function() {
  // Smooth scroll for anchor links
  Array.prototype.forEach.call(document.querySelectorAll('a[href^="#"]'), function(anchor) {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // Navbar background on scroll
  var header = document.querySelector('.header');
  if (header) {
    window.addEventListener('scroll', function() {
      if (window.scrollY > 50) {
        header.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
      } else {
        header.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.05)';
      }
    });
  }

  // Mobile menu toggle (if needed)
  var menuToggle = document.querySelector('.menu-toggle');
  var navLinks = document.querySelector('.nav-links');
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', function() {
      navLinks.classList.toggle('active');
    });
  }

  // Form validation
  var forms = document.querySelectorAll('form');
  Array.prototype.forEach.call(forms, function(form) {
    form.addEventListener('submit', function(e) {
      var required = form.querySelectorAll('[required]');
      var valid = true;
      Array.prototype.forEach.call(required, function(input) {
        if (!input.value.trim()) {
          valid = false;
          input.style.borderColor = '#ef4444';
        } else {
          input.style.borderColor = '#d1d5db';
        }
      });
      if (!valid) {
        e.preventDefault();
        alert('Please fill in all required fields');
      }
    });
  });
});
