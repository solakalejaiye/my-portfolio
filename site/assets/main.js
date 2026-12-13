// Small progressive enhancements. The site works without JavaScript.
(function () {
  var root = document.documentElement;
  root.classList.remove('no-js');

  // Theme toggle (remembers choice when storage is available)
  try {
    var saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') root.setAttribute('data-theme', saved);
  } catch (e) {}
  var toggle = document.querySelector('[data-theme-toggle]');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var current = root.getAttribute('data-theme') ||
        (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      var next = current === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      toggle.setAttribute('aria-label', 'Switch to ' + (next === 'dark' ? 'light' : 'dark') + ' theme');
      try { localStorage.setItem('theme', next); } catch (e) {}
    });
  }

  // Local time in the UK
  var clock = document.querySelector('[data-clock]');
  function tick() {
    if (!clock) return;
    try {
      clock.textContent = new Intl.DateTimeFormat('en-GB', {
        hour: '2-digit', minute: '2-digit', timeZone: 'Europe/London'
      }).format(new Date()) + ' in the UK';
    } catch (e) {}
  }
  tick(); setInterval(tick, 30000);

  // Header border once scrolled
  var header = document.querySelector('.site-header');
  function onScroll() { if (header) header.classList.toggle('scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // Reveal on scroll
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  // Case study table of contents: highlight current chapter
  var links = document.querySelectorAll('.toc a');
  if (links.length && 'IntersectionObserver' in window) {
    var map = {};
    links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          links.forEach(function (a) { a.classList.remove('active'); });
          var a = map[e.target.id]; if (a) a.classList.add('active');
        }
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    document.querySelectorAll('.chapter[id]').forEach(function (s) { spy.observe(s); });
  }

  var year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();
})();

// Rotating greeting on the letter-style homepage
(function () {
  var g = document.querySelector('[data-greet]'), l = document.querySelector('[data-greet-lang]');
  if (!g || !l || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var words = [['Hello', 'English'], ['Ẹ n lẹ', 'Yoruba'], ['Sannu', 'Hausa'], ['Ndewo', 'Igbo']], i = 0;
  setInterval(function () { i = (i + 1) % words.length; g.textContent = words[i][0]; l.textContent = words[i][1]; }, 2600);
})();
