/* javidesignlabs — interactions v2 */
(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = window.matchMedia('(hover:hover) and (pointer:fine)').matches;

  /* ---- fit-text: scale each .fit line to exactly fill its container ---- */
  // The hero headline fills the width, but must not eat the whole first screen:
  // cap it by available height so the work below always peeks above the fold.
  const heroCap = () => {
    const lines = document.querySelectorAll('.hero .fit').length;
    if (!lines) return Infinity;
    const RESERVE = 560; // header, eyebrow row, sub-line, ticker and the peek
    return Math.max(44, (window.innerHeight - RESERVE) / lines);
  };

  const fitAll = () => {
    const hCap = heroCap();
    document.querySelectorAll('.fit').forEach(el => {
      const bound = el.closest('.fit-bound') || el.parentElement;
      const cs = getComputedStyle(bound);
      const avail = bound.clientWidth - parseFloat(cs.paddingLeft || 0) - parseFloat(cs.paddingRight || 0);
      let max = parseFloat(el.dataset.max || '230');
      if (el.closest('.hero')) max = Math.min(max, hCap);
      el.style.fontSize = '100px';
      let size = Math.min(100 * (avail / el.scrollWidth) * 0.995, max);
      el.style.fontSize = size.toFixed(2) + 'px';
      // second pass: correct any glyph-hinting drift at large sizes
      const real = el.getBoundingClientRect().width;
      if (real > avail) {
        size = size * (avail / real) * 0.995;
        el.style.fontSize = size.toFixed(2) + 'px';
      }
    });
  };
  fitAll();
  window.addEventListener('resize', fitAll);
  window.addEventListener('load', fitAll);
  if (document.fonts) {
    document.fonts.ready.then(fitAll);
    document.fonts.addEventListener('loadingdone', fitAll);
  }
  setTimeout(fitAll, 350);
  setTimeout(fitAll, 1200);

  /* ---- load sequence ---- */
  window.addEventListener('load', () => {
    requestAnimationFrame(() => document.body.classList.add('is-loaded'));
  });
  setTimeout(() => document.body.classList.add('is-loaded'), 900);

  /* ---- sticky header + floating call button ---- */
  const header = document.querySelector('.site-header');
  const fab = document.querySelector('.fab-call');
  const onScroll = () => {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 24);
    if (fab) fab.classList.toggle('show', window.scrollY > 600);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---- mobile nav ---- */
  const toggle = document.querySelector('.nav-toggle');
  const mnav = document.querySelector('.mobile-nav');
  if (toggle && mnav) {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      mnav.classList.toggle('open');
      document.body.style.overflow = open ? '' : 'hidden';
    });
    mnav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      toggle.setAttribute('aria-expanded', 'false');
      mnav.classList.remove('open');
      document.body.style.overflow = '';
    }));
  }

  /* ---- scroll reveals ---- */
  if (!reduced && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    document.querySelectorAll('[data-reveal]').forEach(el => io.observe(el));
  } else {
    document.querySelectorAll('[data-reveal]').forEach(el => el.classList.add('is-in'));
  }

  /* ---- active nav ---- */
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.main-nav a, .mobile-nav a').forEach(a => {
    if (a.getAttribute('href')?.endsWith(path)) a.classList.add('active');
  });

  /* ---- cursor dot ---- */
  if (fine && !reduced) {
    const dot = document.createElement('div');
    dot.className = 'cursor-dot';
    document.body.appendChild(dot);
    document.body.classList.add('has-cursor');
    let x = 0, y = 0, cx = 0, cy = 0;
    window.addEventListener('mousemove', e => { x = e.clientX; y = e.clientY; }, { passive: true });
    (function loop() {
      cx += (x - cx) * 0.22; cy += (y - cy) * 0.22;
      dot.style.transform = `translate(${cx}px,${cy}px) translate(-50%,-50%)`;
      requestAnimationFrame(loop);
    })();
    document.querySelectorAll('a, button, .tl-row').forEach(el => {
      el.addEventListener('mouseenter', () => dot.classList.add('grow'));
      el.addEventListener('mouseleave', () => dot.classList.remove('grow'));
    });
  }

  /* ---- floating work preview ---- */
  const list = document.querySelector('.work-list');
  if (list && fine && !reduced) {
    const box = document.createElement('div');
    box.className = 'work-preview';
    const imgs = new Map();
    list.querySelectorAll('.work-row').forEach(row => {
      const src = row.dataset.img;
      if (!src) return;
      const img = document.createElement('img');
      img.src = src; img.alt = '';
      box.appendChild(img);
      imgs.set(row, img);
    });
    document.body.appendChild(box);

    let px = 0, py = 0, tx = 0, ty = 0, active = false;
    window.addEventListener('mousemove', e => { tx = e.clientX; ty = e.clientY; }, { passive: true });
    (function follow() {
      px += (tx - px) * 0.12; py += (ty - py) * 0.12;
      box.style.left = px + 20 + 'px';
      box.style.top = py - 120 + 'px';
      requestAnimationFrame(follow);
    })();

    list.querySelectorAll('.work-row').forEach(row => {
      row.addEventListener('mouseenter', () => {
        imgs.forEach(i => i.classList.remove('show'));
        const img = imgs.get(row);
        if (img) { img.classList.add('show'); box.classList.add('on'); active = true; }
      });
      row.addEventListener('mouseleave', () => {
        box.classList.remove('on'); active = false;
      });
    });
  }

  /* ---- accordions (career) ---- */
  document.querySelectorAll('.tl-item').forEach(item => {
    const row = item.querySelector('.tl-row');
    const panel = item.querySelector('.tl-panel');
    if (!row || !panel) return;
    const flip = () => {
      const open = item.classList.toggle('open');
      panel.style.maxHeight = open ? panel.scrollHeight + 'px' : '0px';
      row.setAttribute('aria-expanded', String(open));
    };
    row.setAttribute('aria-expanded', 'false');
    row.addEventListener('click', flip);
    row.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); }
    });
  });

  /* ---- footer year ---- */
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  /* ---- analytics consent (Microsoft Clarity, opt-in only) ---- */
  const banner = document.getElementById('consent');
  const clarityId = document.querySelector('meta[name="clarity-id"]')?.content;
  const KEY = 'jdl-consent';

  const loadClarity = () => {
    if (!clarityId || window.clarity) return;
    (function(c,l,a,r,i,t,y){
      c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
      t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
      y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", clarityId);
  };

  if (banner && clarityId) {
    const choice = localStorage.getItem(KEY);
    if (choice === 'granted') loadClarity();
    else if (choice !== 'denied') banner.hidden = false;

    banner.querySelectorAll('[data-consent]').forEach(btn => {
      btn.addEventListener('click', () => {
        const v = btn.dataset.consent;
        localStorage.setItem(KEY, v);
        banner.hidden = true;
        if (v === 'granted') loadClarity();
      });
    });
  }

  // "Manage consent" link (privacy page): clears the stored choice and reopens the banner
  document.querySelectorAll('[data-consent-reset]').forEach(el => {
    el.addEventListener('click', e => {
      e.preventDefault();
      localStorage.removeItem(KEY);
      if (banner) banner.hidden = false;
      window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
    });
  });
  /* ---- theme: ten colour tokens swap, nothing else ---- */
  const rootEl = document.documentElement;
  const currentTheme = () => rootEl.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  function paintTokens() {
    const cs = getComputedStyle(rootEl);
    document.querySelectorAll('[data-token]').forEach(el => {
      const out = el.querySelector('[data-token-val]');
      if (out) out.textContent = cs.getPropertyValue(el.dataset.token).trim();
    });
    document.querySelectorAll('[data-theme-label]').forEach(el => {
      el.textContent = currentTheme() === 'light' ? 'Switch to dark' : 'Switch to light';
    });
    document.querySelectorAll('[data-theme-toggle]').forEach(el => {
      el.setAttribute('aria-pressed', String(currentTheme() === 'light'));
    });
  }
  document.querySelectorAll('[data-theme-toggle]').forEach(btn => {
    btn.addEventListener('click', () => {
      const next = currentTheme() === 'light' ? 'dark' : 'light';
      rootEl.setAttribute('data-theme', next);
      try { localStorage.setItem('jdl-theme', next); } catch (e) {}
      paintTokens();
    });
  });
  paintTokens();

  /* ---- reel: real product screens, played one at a time ---- */
  document.querySelectorAll('[data-reel]').forEach(reel => {
    const frames = [...reel.querySelectorAll('.reel-phone img')];
    const dots = [...reel.querySelectorAll('.reel-dots button')];
    const cap = reel.querySelector('.reel-cap');
    const toggle = reel.querySelector('.reel-toggle');
    if (frames.length < 2) return;
    let i = 0, timer = null, playing = !reduced;
    const show = n => {
      i = (n + frames.length) % frames.length;
      frames.forEach((f, k) => f.classList.toggle('on', k === i));
      dots.forEach((d, k) => d.classList.toggle('on', k === i));
      if (cap) cap.textContent = frames[i].dataset.cap || '';
    };
    const stop = () => { clearInterval(timer); timer = null; };
    const start = () => { stop(); if (playing) timer = setInterval(() => show(i + 1), 3200); };
    const sync = () => { if (toggle) { toggle.textContent = playing ? 'Pause' : 'Play'; toggle.setAttribute('aria-pressed', String(!playing)); } };
    dots.forEach((d, k) => d.addEventListener('click', () => { show(k); start(); }));
    if (toggle) toggle.addEventListener('click', () => { playing = !playing; sync(); start(); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? start() : stop()), { threshold: .3 }).observe(reel);
    } else start();
    sync();
  });
  /* ---- system page: drag the glass pill over the stage ---- */
  document.querySelectorAll('.glass-stage').forEach(stage => {
    const pill = stage.querySelector('.glass-pill');
    if (!pill) return;
    let px = .5, py = .5, drag = null;
    const place = () => { pill.style.left = (px * 100) + '%'; pill.style.top = (py * 100) + '%'; };
    const clamp = () => {
      const sw = stage.clientWidth, sh = stage.clientHeight;
      const mx = pill.offsetWidth / 2 / sw, my = pill.offsetHeight / 2 / sh;
      px = Math.min(1 - mx, Math.max(mx, px)); py = Math.min(1 - my, Math.max(my, py));
    };
    pill.addEventListener('pointerdown', e => {
      drag = { x: e.clientX, y: e.clientY, px, py };
      pill.setPointerCapture(e.pointerId);
      pill.classList.add('dragging');
    });
    pill.addEventListener('pointermove', e => {
      if (!drag) return;
      px = drag.px + (e.clientX - drag.x) / stage.clientWidth;
      py = drag.py + (e.clientY - drag.y) / stage.clientHeight;
      clamp(); place();
    });
    const end = () => { drag = null; pill.classList.remove('dragging'); };
    pill.addEventListener('pointerup', end);
    pill.addEventListener('pointercancel', end);
    pill.addEventListener('keydown', e => {
      const step = e.shiftKey ? .12 : .04;
      const d = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[e.key];
      if (!d) return;
      e.preventDefault();
      px += d[0]; py += d[1]; clamp(); place();
    });
    window.addEventListener('resize', () => { clamp(); place(); });
  });
})();

/* ---------- email: assembled here so the address never sits in the HTML ---------- */
(() => {
  document.querySelectorAll(".js-mail").forEach(el => {
    const a = el.dataset.u + "@" + el.dataset.d;
    if (el.tagName === "A") {
      el.href = "mailto:" + a;
      if ("show" in el.dataset) el.textContent = a;
      if ("showInner" in el.dataset) el.querySelector("span").textContent = a;
    } else {
      const link = document.createElement("a");
      link.href = "mailto:" + a; link.textContent = a;
      el.replaceWith(link);
    }
  });
})();
