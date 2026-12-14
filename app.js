// Reveal-on-scroll + subtle parallax glow. No tracking, no external calls.
(function () {
  var els = document.querySelectorAll('section, .card, .step, .pain, .stats > div');
  els.forEach(function (el) { el.classList.add('reveal'); });
  if (!('IntersectionObserver' in window)) {
    els.forEach(function (el) { el.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  els.forEach(function (el) { io.observe(el); });
})();

// Count-up for stat numbers when visible.
(function () {
  var nums = document.querySelectorAll('.stats b');
  if (!nums.length || !('IntersectionObserver' in window)) return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      var end = parseInt(e.target.textContent, 10);
      if (isNaN(end) || end === 0) return;
      var suffix = e.target.textContent.replace(/[0-9]/g, '');
      var start = null;
      function step(ts) {
        if (!start) start = ts;
        var p = Math.min((ts - start) / 1100, 1);
        e.target.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + suffix;
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }, { threshold: 0.4 });
  nums.forEach(function (n) { io.observe(n); });
})();

// Preloader out, cursor glow, card tilt.
(function () {
  var pre = document.getElementById('preloader');
  function done() { if (pre) pre.classList.add('done'); }
  window.addEventListener('load', function () { setTimeout(done, 450); });
  setTimeout(done, 2600);
  var glow = document.getElementById('cursorGlow');
  if (glow && window.matchMedia('(hover:hover)').matches) {
    document.addEventListener('mousemove', function (e) {
      glow.style.left = e.clientX + 'px'; glow.style.top = e.clientY + 'px';
    });
  }
  if (window.matchMedia('(hover:hover)').matches) {
    document.querySelectorAll('.card').forEach(function (card) {
      card.addEventListener('mousemove', function (e) {
        var r = card.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        card.style.transform = 'perspective(900px) rotateY(' + (x * 7) + 'deg) rotateX(' + (-y * 7) + 'deg) translateY(-4px)';
      });
      card.addEventListener('mouseleave', function () { card.style.transform = ''; });
    });
  }
})();

// Gold dust particles, hero parallax, magnetic buttons.
(function () {
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var canvas = document.getElementById('dust');
  if (canvas && !reduced) {
    var ctx = canvas.getContext('2d'), W, H, parts = [];
    function size() { W = canvas.width = innerWidth; H = canvas.height = innerHeight; }
    size(); addEventListener('resize', size);
    for (var i = 0; i < 70; i++) parts.push({ x: Math.random(), y: Math.random(), r: Math.random() * 1.8 + .4, s: Math.random() * .00045 + .00012, o: Math.random() * .55 + .15, drift: Math.random() * .0002 - .0001 });
    (function tick() {
      ctx.clearRect(0, 0, W, H);
      parts.forEach(function (p) {
        p.y -= p.s; p.x += p.drift;
        if (p.y < -0.02) { p.y = 1.02; p.x = Math.random(); }
        ctx.beginPath(); ctx.arc(p.x * W, p.y * H, p.r, 0, 6.283);
        ctx.fillStyle = 'rgba(214,184,120,' + p.o + ')'; ctx.fill();
      });
      requestAnimationFrame(tick);
    })();
  }
  var hero = document.querySelector('.hero-home');
  if (hero && !reduced && window.matchMedia('(hover:hover)').matches) {
    hero.addEventListener('mousemove', function (e) {
      var r = hero.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      hero.querySelectorAll('h1,.sub,.ctas').forEach(function (el, i) {
        el.style.transform = 'translate(' + (x * (10 - i * 3)) + 'px,' + (y * (8 - i * 2)) + 'px)';
      });
    });
    hero.addEventListener('mouseleave', function () {
      hero.querySelectorAll('h1,.sub,.ctas').forEach(function (el) { el.style.transform = ''; });
    });
    document.querySelectorAll('.btn').forEach(function (b) {
      b.addEventListener('mousemove', function (e) {
        var r = b.getBoundingClientRect();
        b.style.transform = 'translate(' + ((e.clientX - r.left) / r.width - .5) * 8 + 'px,' + ((e.clientY - r.top) / r.height - .5) * 6 - 2 + 'px)';
      });
      b.addEventListener('mouseleave', function () { b.style.transform = ''; });
    });
  }
})();

// Scroll progress + back to top.
(function () {
  var bar = document.getElementById('progress'), top = document.getElementById('toTop');
  addEventListener('scroll', function () {
    var h = document.documentElement;
    var pct = h.scrollTop / (h.scrollHeight - h.clientHeight || 1) * 100;
    if (bar) bar.style.width = pct + '%';
    if (top) top.classList.toggle('show', h.scrollTop > 600);
  }, { passive: true });
  if (top) top.addEventListener('click', function () { scrollTo({ top: 0, behavior: 'smooth' }); });
})();
