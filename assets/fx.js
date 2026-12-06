// Animated title lettering, ported from GP Soccer / Vivicos Tennis UI shaders
// (scripts/ui/shaders/halftone.gdshaderinc + toast_halftone.gdshader):
//  - "dots":  45-degree halftone grid, small dots growing toward the bottom of the text,
//             drifting upward (each dot takes its size from where its centre is now).
//  - "lines": diagonal stripes drifting along the text.
// Markup: <span class="fx" data-fx="dots|lines"><span>TEXT</span></span>
(() => {
  const C45 = Math.SQRT1_2;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const STYLES = {
    dots:  { fill: ['#ffc23a', '#ff9a1f', '#ff6a1f'], pat: '#ffe680', outline: '#7a2a00', shadow: '#4a2bb8' },
    lines: { fill: ['#ffffff', '#f4efff', '#e6dcff'], pat: '#b9a2ff', outline: '#2b1680', shadow: '#6a3df0' },
  };
  const items = [];

  function setup(el) {
    const txt = el.firstElementChild;
    const cv = document.createElement('canvas');
    cv.setAttribute('aria-hidden', 'true');
    el.appendChild(cv);
    const off = document.createElement('canvas');
    const it = { el, txt, cv, off, kind: el.dataset.fx, w: 0, h: 0 };
    items.push(it);
    new ResizeObserver(() => layout(it)).observe(txt);
    layout(it);
  }

  function layout(it) {
    const cs = getComputedStyle(it.txt);
    const size = parseFloat(cs.fontSize);
    const pad = Math.ceil(size * 0.18);
    const r = it.txt.getBoundingClientRect();
    const w = Math.ceil(it.txt.offsetWidth) + pad * 2, h = Math.ceil(it.txt.offsetHeight) + pad * 2;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    Object.assign(it, { size, pad, w, h, dpr, font: `italic 900 ${size}px Kanit, sans-serif`, text: it.txt.textContent.toUpperCase() });
    for (const c of [it.cv, it.off]) { c.width = w * dpr; c.height = h * dpr; }
    Object.assign(it.cv.style, { width: w + 'px', height: h + 'px', left: -pad + 'px', top: -pad + 'px' });
    if (!r.width) return;
    draw(it, performance.now() / 1000);
  }

  function glyphs(ctx, it, x, y, mode) {
    ctx.font = it.font; ctx.textBaseline = 'alphabetic';
    if (mode === 'stroke') ctx.strokeText(it.text, x, y); else ctx.fillText(it.text, x, y);
  }

  function draw(it, t) {
    const { w, h, pad, size, dpr } = it, st = STYLES[it.kind];
    if (!w || !it.text) return;
    const ctx = it.cv.getContext('2d'), o = it.off.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); o.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h); o.clearRect(0, 0, w, h);
    o.font = it.font;
    const m = o.measureText(it.text);
    const asc = m.fontBoundingBoxAscent ?? size * 0.9, desc = m.fontBoundingBoxDescent ?? size * 0.25;
    const x = pad + size * 0.06, y = pad + (h - 2 * pad - (asc + desc)) / 2 + asc;
    const top = y - (m.actualBoundingBoxAscent ?? size * 0.7), bot = y + (m.actualBoundingBoxDescent ?? 0);

    // fill layer: gradient glyphs, then the pattern painted only on the glyphs (source-atop)
    const g = o.createLinearGradient(0, top, 0, bot);
    st.fill.forEach((c, i) => g.addColorStop(i / (st.fill.length - 1), c));
    o.fillStyle = g; glyphs(o, it, x, y, 'fill');
    o.globalCompositeOperation = 'source-atop'; o.fillStyle = st.pat;
    if (it.kind === 'dots') {
      const cell = Math.max(3, size * 0.085);          // small cells: many fine dots
      const off = (reduce ? 0 : t * size * 0.16) % (cell * 2 * C45 * 2); // upward drift
      const span = (w + h) / (cell * C45) + 4;
      for (let a = -2; a < span; a++) for (let b = -span; b < span; b++) {
        const cx = (a - b) * C45 * cell, cy = (a + b) * C45 * cell - off;
        if (cx < -cell || cx > w + cell || cy < top - cell || cy > bot + cell) continue;
        const k = Math.min(1, Math.max(0, (cy - top) / Math.max(bot - top, 1)));
        const e = k * k * (3 - 2 * k);                // smoothstep size ramp, big at the bottom
        const rad = (0.08 + 0.5 * e) * cell;
        if (rad < 0.3) continue;
        o.beginPath(); o.arc(cx, cy, rad, 0, Math.PI * 2); o.fill();
      }
    } else {
      const period = Math.max(6, size * 0.2), share = 0.42;
      const off = reduce ? 0 : (t * size * 0.35) % period;
      o.save(); o.translate(off, 0); o.beginPath();
      for (let s = -h - period; s < w + h + period; s += period) {
        o.moveTo(s, 0); o.lineTo(s + period * share, 0); o.lineTo(s + period * share + h, h); o.lineTo(s + h, h);
      }
      o.fill(); o.restore();
    }
    o.globalCompositeOperation = 'source-over';

    // composite: drop shadow, outline, fill layer
    const ow = Math.max(2, size * 0.07), sh = Math.max(2, size * 0.07);
    ctx.lineJoin = 'round'; ctx.lineWidth = ow * 2;
    ctx.strokeStyle = ctx.fillStyle = st.shadow;
    glyphs(ctx, it, x, y + sh, 'stroke'); glyphs(ctx, it, x, y + sh, 'fill');
    ctx.strokeStyle = st.outline; glyphs(ctx, it, x, y, 'stroke');
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(it.off, 0, 0);
  }

  function loop(now) { const t = now / 1000; items.forEach(it => draw(it, t)); requestAnimationFrame(loop); }

  let ready = false;
  window.FX = { refresh: () => items.forEach(layout), scan: () => { if (!ready) return; items.length = 0; document.querySelectorAll('.fx').forEach(setup); } };
  document.fonts.load('italic 900 40px Kanit').then(() => {
    ready = true; document.querySelectorAll('.fx').forEach(setup);
    if (!reduce) requestAnimationFrame(loop);
  });
})();
