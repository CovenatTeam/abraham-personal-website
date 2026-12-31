document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      links.classList.toggle('open');
    });
  }

  var carousel = document.querySelector('.t-carousel');
  if (carousel) {
    var grid = carousel.querySelector('.t-grid');
    var firstCard = grid.querySelector('.t-card');
    var left = carousel.querySelector('.t-arrow-left');
    var right = carousel.querySelector('.t-arrow-right');
    var scrollStep = function () {
      var style = getComputedStyle(grid);
      var gap = parseFloat(style.columnGap || style.gap || 24);
      return firstCard.getBoundingClientRect().width + gap;
    };
    if (left) {
      left.addEventListener('click', function () {
        grid.scrollBy({ left: -scrollStep(), behavior: 'smooth' });
      });
    }
    if (right) {
      right.addEventListener('click', function () {
        grid.scrollBy({ left: scrollStep(), behavior: 'smooth' });
      });
    }
  }

  var reveals = document.querySelectorAll('.reveal');
  if (reveals.length) {
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.2 });
      reveals.forEach(function (el) { io.observe(el); });
    } else {
      reveals.forEach(function (el) { el.classList.add('is-visible'); });
    }
  }
});
