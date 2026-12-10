/* javidesignlabs — liquid glass
 *
 * Inspired by Liquid Glass UI (liquidglass.onemorethink.dev, MIT), which draws
 * its surfaces in WebGL2 with React. This site has no framework, so the same
 * idea is rebuilt here with SVG filters and no dependencies:
 *
 *  - Chromium: real refraction. Each [data-glass] surface gets its own
 *    displacement map, drawn to its size and corner radius, and the page behind
 *    it is bent through backdrop-filter: url(#…). Edges refract hardest, like a
 *    thick rounded lens; a little chromatic split sells the material.
 *  - Safari / Firefox: no url() in backdrop-filter, so they keep the frosted
 *    blur from style.css. Nothing depends on the refraction.
 *  - prefers-reduced-transparency: solid surfaces, no glass at all.
 *  - prefers-reduced-motion: no glint tracking, no lens.
 *
 * Every surface also gets a specular glint that follows the pointer (all
 * browsers), and on fine pointers the cursor becomes a magnifying lens over
 * the work images.
 */
(() => {
  const root = document.documentElement;
  const mq = q => window.matchMedia(q).matches;
  const reduced = mq('(prefers-reduced-motion: reduce)');
  const fine = mq('(hover:hover) and (pointer:fine)');

  if (mq('(prefers-reduced-transparency: reduce)')) {
    root.classList.add('lg-solid');
    return;
  }

  /* ---------- specular glint: follows the pointer across each surface ---------- */
  if (!reduced) {
    document.addEventListener('pointermove', e => {
      const el = e.target.closest && e.target.closest('[data-glass]');
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--gx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
      el.style.setProperty('--gy', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
    }, { passive: true });
  }

  /* ---------- refraction: Chromium only ---------- */
  const brands = navigator.userAgentData && navigator.userAgentData.brands;
  const chromium = !!(brands && brands.some(b => /Chromium/.test(b.brand)));
  if (!chromium) return;
  root.classList.add('lg-refract');

  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  svg.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;pointer-events:none';
  const defs = document.createElementNS(NS, 'defs');
  svg.appendChild(defs);
  document.body.appendChild(svg);

  const el = (tag, attrs) => {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    return n;
  };

  // Signed distance to a rounded rectangle centred at the origin (negative inside).
  const sdf = (px, py, hw, hh, r) => {
    const qx = Math.abs(px) - (hw - r), qy = Math.abs(py) - (hh - r);
    const ox = Math.max(qx, 0), oy = Math.max(qy, 0);
    return Math.hypot(ox, oy) + Math.min(Math.max(qx, qy), 0) - r;
  };

  /* Displacement map for a rounded surface. Red = x shift, green = y shift,
     128 = none. Inside a bezel band along the edge, samples are pulled inward
     along the edge normal, strongest at the very edge: that is what makes the
     rim look thick and curved. Drawn at reduced resolution; feImage scales it. */
  function edgeMap(w, h, radius, bezel) {
    const k = Math.min(1, 360 / Math.max(w, h));          // cap the work per surface
    const cw = Math.max(8, Math.round(w * k)), ch = Math.max(8, Math.round(h * k));
    const c = document.createElement('canvas');
    c.width = cw; c.height = ch;
    const ctx = c.getContext('2d');
    const img = ctx.createImageData(cw, ch);
    const d = img.data;
    const hw = w / 2, hh = h / 2, r = Math.min(radius, hw, hh), e = 0.75;
    for (let j = 0; j < ch; j++) {
      for (let i = 0; i < cw; i++) {
        const px = (i + .5) / k - hw, py = (j + .5) / k - hh;
        const dist = -sdf(px, py, hw, hh, r);              // depth from the edge, inside > 0
        let dx = 0, dy = 0;
        if (dist > 0 && dist < bezel) {
          const nx = sdf(px + e, py, hw, hh, r) - sdf(px - e, py, hw, hh, r);
          const ny = sdf(px, py + e, hw, hh, r) - sdf(px, py - e, hw, hh, r);
          const len = Math.hypot(nx, ny) || 1;
          const t = 1 - dist / bezel;                     // 1 at the edge, 0 at the bezel's inner side
          const m = t * t * (3 - 2 * t);                  // smooth, convex falloff
          dx = -nx / len * m; dy = -ny / len * m;         // pull inward
        }
        const o = (j * cw + i) * 4;
        d[o] = 128 + dx * 127; d[o + 1] = 128 + dy * 127; d[o + 2] = 128; d[o + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    return c.toDataURL();
  }

  /* Magnifier map for the cursor lens: samples pulled toward the centre
     (that magnifies), plus a refracting rim. */
  function lensMap(size, mag) {
    const n = Math.round(size), c = document.createElement('canvas');
    c.width = c.height = n;
    const ctx = c.getContext('2d'), img = ctx.createImageData(n, n), d = img.data;
    const R = n / 2;
    for (let j = 0; j < n; j++) {
      for (let i = 0; i < n; i++) {
        const x = (i + .5 - R) / R, y = (j + .5 - R) / R, rr = Math.hypot(x, y);
        let dx = 0, dy = 0;
        if (rr < 1) {
          dx = -x * mag; dy = -y * mag;                   // magnify
          const rim = Math.max(0, (rr - .78) / .22);      // thick rim in the outer band
          const s = rim * rim * .55;
          dx -= x / (rr || 1) * s; dy -= y / (rr || 1) * s;
        }
        const o = (j * n + i) * 4;
        d[o] = 128 + Math.max(-1, Math.min(1, dx)) * 127;
        d[o + 1] = 128 + Math.max(-1, Math.min(1, dy)) * 127;
        d[o + 2] = 128; d[o + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    return c.toDataURL();
  }

  /* One filter per surface: soft frost, then displacement. With `split`, the
     three colour channels are displaced by slightly different amounts. */
  function buildFilter(id, w, h, map, scale, frost, split) {
    const f = el('filter', {
      id, x: 0, y: 0, width: w, height: h,
      filterUnits: 'userSpaceOnUse', primitiveUnits: 'userSpaceOnUse',
      'color-interpolation-filters': 'sRGB'
    });
    f.appendChild(el('feGaussianBlur', { in: 'SourceGraphic', stdDeviation: frost, result: 'frost' }));
    f.appendChild(el('feImage', { href: map, x: 0, y: 0, width: w, height: h, preserveAspectRatio: 'none', result: 'map' }));
    const disp = (s, out) => f.appendChild(el('feDisplacementMap', {
      in: 'frost', in2: 'map', scale: s, xChannelSelector: 'R', yChannelSelector: 'G', result: out
    }));
    if (!split) {
      disp(scale, 'bent');
    } else {
      const only = (src, row, out) => f.appendChild(el('feColorMatrix', { in: src, type: 'matrix', values: row, result: out }));
      disp(scale, 'dr'); only('dr', '1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0', 'r');
      disp(scale * (1 - split), 'dg'); only('dg', '0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0', 'g');
      disp(scale * (1 - split * 2), 'db'); only('db', '0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0', 'b');
      f.appendChild(el('feBlend', { in: 'r', in2: 'g', mode: 'screen', result: 'rg' }));
      f.appendChild(el('feBlend', { in: 'rg', in2: 'b', mode: 'screen', result: 'bent' }));
    }
    f.appendChild(el('feColorMatrix', { in: 'bent', type: 'saturate', values: 1.35 }));
    return f;
  }

  /* ---------- wire up every [data-glass] surface ---------- */
  let seq = 0;
  const surfaces = new Map();

  function refresh(node) {
    const s = surfaces.get(node);
    const w = Math.round(node.offsetWidth), h = Math.round(node.offsetHeight);
    if (!w || !h) return;
    if (s.w === w && s.h === h && s.filter) { node.style.backdropFilter = `url(#${s.id})`; return; }
    const cs = getComputedStyle(node);
    const radius = parseFloat(cs.borderTopLeftRadius) || 0;
    const bezel = Math.min(parseFloat(node.dataset.glassBezel) || 18, Math.min(w, h) / 2);
    const scale = parseFloat(node.dataset.glassScale) || 36;
    const split = node.hasAttribute('data-glass-split') ? (parseFloat(node.dataset.glassSplit) || 0.03) : 0;
    const frost = parseFloat(node.dataset.glassFrost || '1.6');
    const f = buildFilter(s.id, w, h, edgeMap(w, h, radius, bezel), scale, frost, split);
    if (s.filter) s.filter.replaceWith(f); else defs.appendChild(f);
    Object.assign(s, { w, h, filter: f });
    node.style.backdropFilter = `url(#${s.id})`;
  }

  // While a surface is changing size (the header morphing into its pill), drop
  // back to the CSS frost and rebuild the map once it has settled.
  const settle = new Map();
  const ro = new ResizeObserver(entries => {
    for (const { target } of entries) {
      const s = surfaces.get(target);
      if (!s) continue;
      if (s.w && (Math.abs(target.offsetWidth - s.w) > 1 || Math.abs(target.offsetHeight - s.h) > 1)) {
        target.style.backdropFilter = '';
      }
      clearTimeout(settle.get(target));
      settle.set(target, setTimeout(() => refresh(target), 160));
    }
  });

  function adopt(node) {
    if (surfaces.has(node)) return;
    surfaces.set(node, { id: 'lg-' + (++seq), w: 0, h: 0, filter: null });
    ro.observe(node);
  }
  document.querySelectorAll('[data-glass]').forEach(adopt);
  // Surfaces added later (the consent banner) are picked up too.
  new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => {
    if (n.nodeType !== 1) return;
    if (n.matches('[data-glass]')) adopt(n);
    n.querySelectorAll && n.querySelectorAll('[data-glass]').forEach(adopt);
  }))).observe(document.body, { childList: true, subtree: true });

  /* ---------- the cursor lens ---------- */
  if (!fine || reduced) return;
  const LENS = 132;
  defs.appendChild(buildFilter('lg-lens', LENS, LENS, lensMap(LENS, 0.62), 46, 0.4, 0.045));
  const targets = '.feature-media, .shot, .proj-cover, .reel-phone';
  const hook = () => {
    const dot = document.querySelector('.cursor-dot');
    if (!dot) return false;
    document.querySelectorAll(targets).forEach(t => {
      t.addEventListener('mouseenter', () => dot.classList.add('lens'));
      t.addEventListener('mouseleave', () => dot.classList.remove('lens'));
    });
    return true;
  };
  // main.js creates the cursor dot; wait for it if this runs first.
  if (!hook()) window.addEventListener('DOMContentLoaded', hook, { once: true });
})();
