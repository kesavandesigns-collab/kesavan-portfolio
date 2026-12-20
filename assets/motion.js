/* Homepage motion: hero letter rise + roll, scroll reveals, pixel image reveal,
   scroll-linked statement, marquee drift, dot cursor, smooth scroll. Design untouched. */
(function () {
  var root = document.documentElement;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  root.classList.add('mo');
  var fine = matchMedia('(pointer:fine)').matches;

  /* ---------- 1. Hero name: split into letters ---------- */
  var big = document.querySelector('.big');
  if (big) {
    var n = 0;
    [].forEach.call(big.children, function (line) {
      var t = line.textContent; line.textContent = ''; line.setAttribute('aria-hidden', 'true');
      for (var i = 0; i < t.length; i++) {
        var c = document.createElement('i'); c.className = 'ch';
        c.textContent = t[i]; c.style.setProperty('--d', (n++ * 38) + 'ms');
        line.appendChild(c);
      }
      /* hover: letters roll over one by one */
      line.addEventListener('mouseenter', function () {
        if (line.classList.contains('roll')) return;
        line.classList.add('roll');
        setTimeout(function () { line.classList.remove('roll'); }, 900 + line.children.length * 35);
      });
    });
    big.setAttribute('aria-label', 'Product Designer');
    requestAnimationFrame(function () { requestAnimationFrame(function () { big.classList.add('in'); }); });
    /* every few seconds the second line rolls on its own, like a living wordmark */
    setInterval(function () {
      var l = big.children[1]; if (!l || document.hidden || l.classList.contains('roll')) return;
      l.classList.add('roll'); setTimeout(function () { l.classList.remove('roll'); }, 1300);
    }, 6000);
  }

  /* ---------- 2. Headings: words slide up from a mask ---------- */
  function splitWords(el) {
    if (el.dataset.sw) return; el.dataset.sw = 1;
    var k = 0;
    (function walk(node) {
      [].slice.call(node.childNodes).forEach(function (ch) {
        if (ch.nodeType === 3) {
          var parts = ch.textContent.split(/(\s+)/), f = document.createDocumentFragment();
          parts.forEach(function (p) {
            if (!p) return;
            if (/^\s+$/.test(p)) { f.appendChild(document.createTextNode(p)); return; }
            var m = document.createElement('span'); m.className = 'wm';
            var w = document.createElement('span'); w.className = 'w8'; w.textContent = p;
            w.style.setProperty('--d', (k++ * 55) + 'ms'); m.appendChild(w); f.appendChild(m);
          });
          ch.parentNode.replaceChild(f, ch);
        } else if (ch.nodeType === 1 && ch.tagName !== 'BR') {
          if (/pill|chip|star/.test(ch.className)) { ch.classList.add('pop'); ch.style.setProperty('--d', (k++ * 55) + 'ms'); }
          else walk(ch);
        }
      });
    })(el);
  }
  document.querySelectorAll('.sec .h2, .cta h2').forEach(function (h) { splitWords(h); h.classList.add('rv-w'); });

  /* ---------- 3. Blocks fade-rise in, staggered ---------- */
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); if (e.target._px) e.target._px(); } });
  }, { rootMargin: '0px 0px -12% 0px' });
  function watch(sel, stagger) {
    document.querySelectorAll(sel).forEach(function (el, i) {
      if (el.dataset.rv) return; el.dataset.rv = 1;
      if (!el.classList.contains('rv-w')) el.classList.add('rv');
      if (stagger) el.style.setProperty('--d', (i % 4) * 90 + 'ms');
      io.observe(el);
    });
  }
  function scan() {
    watch('.rv-w');
    watch('.head p, .say p, .cta > .w > p, .flt, .teams small');
    watch('.teams b', 1);
    watch('.sv', 1); watch('.pj', 1); watch('.st', 1); watch('.xp li', 1); watch('.ct', 1);
    document.querySelectorAll('.pj .img, .sv .pic').forEach(pixel);
  }

  /* ---------- 4. Images build in from pixels ---------- */
  function pixel(box) {
    if (box._pxd) return; box._pxd = 1;
    var cv = document.createElement('canvas'); cv.className = 'px'; cv.setAttribute('aria-hidden', 'true');
    box.appendChild(cv);
    var host = box.closest('.pj, .sv') || box;
    var run = function () {
      var r = box.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1);
      if (!r.width) { cv.remove(); return; }
      cv.width = Math.round(r.width * dpr); cv.height = Math.round(r.height * dpr);
      var g = cv.getContext('2d'), size = Math.max(14, Math.round(r.width / 22)) * dpr;
      var cols = Math.ceil(cv.width / size), rows = Math.ceil(cv.height / size), cells = [];
      var col = getComputedStyle(document.body).backgroundColor;
      var accents = ['#d6ff3b', '#2a22f2', col, col, col];
      for (var y = 0; y < rows; y++) for (var x = 0; x < cols; x++) cells.push([x, y, Math.random() * 0.75 + (y / rows) * 0.25, accents[(Math.random() * accents.length) | 0]]);
      cells.forEach(function (c) { g.fillStyle = c[3]; g.fillRect(c[0] * size, c[1] * size, size + 1, size + 1); });
      var t0 = performance.now(), dur = 900;
      (function frame(now) {
        var p = (now - t0) / dur;
        g.clearRect(0, 0, cv.width, cv.height);
        cells.forEach(function (c) { if (c[2] > p) { g.fillStyle = c[2] - p < 0.08 ? '#d6ff3b' : c[3]; g.fillRect(c[0] * size, c[1] * size, size + 1, size + 1); } });
        if (p < 1.05) requestAnimationFrame(frame); else cv.remove();
      })(t0);
    };
    host._px = host._px || run; if (host === box) io.observe(box);
  }

  scan();
  var grid = document.getElementById('grid');
  if (grid) new MutationObserver(function () { scan(); grid.querySelectorAll('.pj').forEach(function (p) { p.classList.add('in'); if (p._px) p._px(); }); }).observe(grid, { childList: true });

  /* ---------- 5. Statement lights up word by word as you scroll ---------- */
  var say = document.querySelector('.say h2');
  if (say) {
    splitWords(say); say.classList.add('sc');
    var units = say.querySelectorAll('.w8, .pop');
  }

  /* ---------- 6. Scroll-linked: marquee drift + statement ---------- */
  var tapes = [].slice.call(document.querySelectorAll('.tape'));
  var ticking = false;
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var y = window.scrollY;
      tapes.forEach(function (t, i) {
        var w = t.firstElementChild ? t.firstElementChild.offsetWidth : 1;
        var s = ((y * 0.6) % w) * (i ? -1 : 1);
        t.style.setProperty('--shift', s.toFixed(1) + 'px');
      });
      if (say && units) {
        var r = say.getBoundingClientRect(), vh = innerHeight;
        var p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.45)));
        var on = Math.round(p * units.length);
        for (var i = 0; i < units.length; i++) units[i].classList.toggle('lit', i < on);
      }
    });
  }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- 7. Button arrows nudge ---------- */
  document.querySelectorAll('.btn').forEach(function (b) {
    [].slice.call(b.childNodes).forEach(function (n) {
      if (n.nodeType === 3 && /[→↓↗]/.test(n.textContent)) {
        var f = document.createElement('span'); f.innerHTML = n.textContent.replace(/([→↓↗])/, '<span class="ar">$1</span>');
        b.replaceChild(f, n);
      }
    });
  });

  if (!fine) return;

  /* ---------- 8. Dot cursor that grows over links ---------- */
  var cur = document.createElement('div'); cur.className = 'cur'; cur.setAttribute('aria-hidden', 'true');
  document.body.appendChild(cur);
  var mx = -100, my = -100, cx = -100, cy = -100;
  addEventListener('mousemove', function (e) { mx = e.clientX; my = e.clientY; }, { passive: true });
  (function loop() { cx += (mx - cx) * 0.22; cy += (my - cy) * 0.22; cur.style.transform = 'translate(' + cx + 'px,' + cy + 'px)'; requestAnimationFrame(loop); })();
  document.addEventListener('mouseover', function (e) {
    var a = e.target.closest('a, button, .xp li');
    cur.classList.toggle('over', !!a);
    var pj = e.target.closest('.pj');
    cur.dataset.label = pj ? 'View case' : (e.target.closest('.ct') ? 'Say hi' : '');
  });
  document.addEventListener('mouseleave', function () { mx = my = -100; });

  /* ---------- 9. Smooth scroll ---------- */
  var s = document.createElement('script');
  s.src = '/assets/lenis.min.js';
  s.onload = function () {
    if (!window.Lenis) return;
    var lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    (function raf(t) { lenis.raf(t); requestAnimationFrame(raf); })(performance.now());
    lenis.on('scroll', onScroll);
    document.addEventListener('click', function (e) {
      var a = e.target.closest('a[href^="#"]'); if (!a) return;
      var id = a.getAttribute('href'); var el = id.length > 1 ? document.querySelector(id) : null;
      if (!el && id !== '#top') return;
      e.preventDefault(); lenis.scrollTo(el || 0, { offset: 0, duration: 1.2 }); history.replaceState(null, '', id);
    });
  };
  document.head.appendChild(s);
})();
