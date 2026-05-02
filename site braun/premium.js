/* ════════════════════════════════════════════════════════════
   Braun Construction Home — Premium JS
   Progressive enhancement: safe if selectors don't exist.
   ════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  /* ── Scroll progress bar ───────────────────────────────── */
  var bar = document.createElement('div');
  bar.id = 'px-progress';
  document.body.prepend(bar);

  /* ── Parallax + hero depth scroll ─────────────────────── */
  var heroBg      = document.querySelector('.hero-bg');
  var heroContent = document.querySelector('.hero-content');
  var heroLogoWrap = document.querySelector('.hero-logo-wrap');
  var heroH       = window.innerHeight;

  window.addEventListener('scroll', function () {
    var sy    = window.scrollY;
    var total = document.body.scrollHeight - window.innerHeight;

    /* Progress bar */
    bar.style.width = (total > 0 ? (sy / total) * 100 : 0) + '%';

    /* Hero parallax: bg moves up at 28% of scroll speed */
    if (heroBg && sy < heroH * 1.4) {
      heroBg.style.transform = 'translateY(' + (sy * 0.28) + 'px)';
    }

    /* Hero content: gently lifts + fades as user scrolls out */
    if (heroContent && sy < heroH) {
      var p = sy / heroH;
      var eased = p * p; /* quadratic — slow at start, faster at end */
      heroContent.style.transform  = 'translateY(' + (-sy * 0.12) + 'px)';
      heroContent.style.opacity    = String(Math.max(0, 1 - eased * 1.6));
    } else if (heroContent && sy >= heroH) {
      heroContent.style.opacity = '0';
    }

    /* Logo parallax: moves slightly slower than bg for depth */
    if (heroLogoWrap && sy < heroH * 1.2) {
      heroLogoWrap.style.transform = 'translateY(' + (-sy * 0.06) + 'px)';
    }

  }, { passive: true });

  /* ── IntersectionObserver factory ─────────────────────── */
  function watch(selector, threshold, cb) {
    var els = document.querySelectorAll(selector);
    if (!els.length) return;
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { cb(e.target); obs.unobserve(e.target); }
      });
    }, { threshold: threshold });
    els.forEach(function (el) { obs.observe(el); });
  }

  /* ── Gold divider draw ─────────────────────────────────── */
  watch('.divider', 0.5, function (el) {
    setTimeout(function () { el.classList.add('px-drawn'); }, 180);
  });

  /* ── Section heading underline ─────────────────────────── */
  watch('.section-heading', 0.4, function (el) {
    el.classList.add('px-heading-in');
  });

  /* ── Counter animation ─────────────────────────────────── */
  function runCounter(el) {
    var raw = el.textContent.trim();
    var m = raw.match(/^([\d,]+)(\+?)$/);
    if (!m) return; // "MA & RI", "★ 5.0" — skip
    var target   = parseInt(m[1].replace(/,/g, ''), 10);
    var suffix   = m[2] || '';
    var duration = 1400;
    var start    = null;
    function step(ts) {
      if (!start) start = ts;
      var t = Math.min((ts - start) / duration, 1);
      var ease = 1 - Math.pow(1 - t, 4); // easeOutQuart
      var val  = Math.round(target * ease);
      el.textContent = (target >= 1000 ? val.toLocaleString('en-US') : val) + suffix;
      if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* ── Trust bar: stagger + counters ────────────────────── */
  var trustInner = document.querySelector('.trust-inner');
  if (trustInner) {
    trustInner.classList.add('px-stagger');
    new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('px-visible');
        e.target.querySelectorAll('.trust-num').forEach(function (n, i) {
          setTimeout(function () { runCounter(n); }, i * 110);
        });
      });
    }, { threshold: 0.35 }).observe(trustInner);
  }

  /* ── Stagger groups ────────────────────────────────────── */
  [
    { sel: '.services-grid',  thr: 0.08 },
    { sel: '.portfolio-grid', thr: 0.08 },
    { sel: '.reviews-grid',   thr: 0.08 },
    { sel: '.about-pillars',  thr: 0.15 },
  ].forEach(function (cfg) {
    document.querySelectorAll(cfg.sel).forEach(function (el) {
      el.classList.add('px-stagger');
      new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add('px-visible');
          }
        });
      }, { threshold: cfg.thr }).observe(el);
    });
  });

  /* ── About image wrap ──────────────────────────────────── */
  var aboutWrap = document.querySelector('.about-img-wrap');
  if (aboutWrap) {
    aboutWrap.classList.add('px-stagger');
    new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('px-visible'); }
      });
    }, { threshold: 0.2 }).observe(aboutWrap);
  }

  /* ── CTA watermark animate ─────────────────────────────── */
  watch('#cta', 0.15, function (el) {
    el.classList.add('px-in-view');
  });

  /* ── Portfolio filters ─────────────────────────────────── */
  watch('.portfolio-filters, .pf-filters', 0.3, function (el) {
    el.classList.add('px-in');
  });

  /* ── Services page: sb-block with stagger ──────────────── */
  var sbBlocks = document.querySelectorAll('.sb-block');
  sbBlocks.forEach(function (el, i) {
    el.style.transitionDelay = (i * 0.04) + 's';
    new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('px-in');
        }
      });
    }, { threshold: 0.1 }).observe(el);
  });

  /* ── Portfolio page: pf-item per grid ──────────────────── */
  document.querySelectorAll('.pf-grid').forEach(function (grid) {
    var items = grid.querySelectorAll('.pf-item');
    new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        items.forEach(function (item, i) {
          setTimeout(function () { item.classList.add('px-in'); }, i * 65);
        });
      });
    }, { threshold: 0.04 }).observe(grid);
  });

  /* ── Portfolio page: before/after cards ────────────────── */
  document.querySelectorAll('.ba-card').forEach(function (el, i) {
    el.style.transitionDelay = (i * 0.1) + 's';
    new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('px-in'); }
      });
    }, { threshold: 0.15 }).observe(el);
  });

  /* ── Contact page: cf-card + cf-info ───────────────────── */
  watch('.cf-card, .cf-info', 0.1, function (el) {
    el.classList.add('px-in');
  });

  /* ── Any remaining .fade-up children: filter buttons ───── */
  watch('.portfolio-filters', 0.3, function (el) {
    el.classList.add('px-in');
  });

  /* ════════════════════════════════════════════════════════
     FRONTEND-DESIGN SKILL — Editorial Luxury Craft
     ════════════════════════════════════════════════════════ */

  /* ── Grain texture on dark sections ────────────────────── */
  ['#hero', '#about', '#testimonials'].forEach(function (sel) {
    var el = document.querySelector(sel);
    if (el) el.classList.add('px-grain');
  });

  /* ── Architectural section numbers ─────────────────────── */
  var sectionNums = [
    { sel: '#services',     num: '01' },
    { sel: '#about',        num: '02' },
    { sel: '#portfolio',    num: '03' },
    { sel: '#testimonials', num: '04' },
  ];
  sectionNums.forEach(function (cfg) {
    var el = document.querySelector(cfg.sel);
    if (!el) return;
    el.setAttribute('data-num', cfg.num);
    el.classList.add('px-has-num');
  });

  /* ── About: vertical gold line reveal ──────────────────── */
  var aboutContent = document.querySelector('.about-content');
  if (aboutContent) {
    new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          setTimeout(function () {
            e.target.classList.add('px-line-in');
          }, 300);
        }
      });
    }, { threshold: 0.3 }).observe(aboutContent);
  }

  /* ── Footer gold line reveal ────────────────────────────── */
  var footer = document.querySelector('#footer');
  if (footer) {
    new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('px-footer-in'); }
      });
    }, { threshold: 0.1 }).observe(footer);
  }

  /* ── Apply italic Playfair to hero em (gold line) ───────── */
  var heroEm = document.querySelector('.hero-h1 em');
  if (heroEm) heroEm.classList.add('px-serif');

  /* ── Wrap section heading spans for subtle italic  ───────── */
  /* (only headings that say "Crafted to Last" or key gold spans) */
  document.querySelectorAll('.cta-headline').forEach(function (el) {
    el.style.fontFamily = "'Oswald', sans-serif";
  });

})();
