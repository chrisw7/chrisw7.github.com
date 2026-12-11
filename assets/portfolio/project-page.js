// Shared project-page runtime: motion toggle, canvas scenes and the glyph
// renderer recycled from the Workroom timeline schematics.
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const scenes = [];
  let playing = !reduced.matches, last = 0, clock = 2.4;
  const clamp = x => Math.max(0, Math.min(1, x));

  const glyph = {
    foil: ['#71614e', '#948067', '#c4a982', '#edd2a0', '#f4dcba'],
    ink: ['#565c57', '#74817a', '#9da99e', '#c3c9b7', '#ddd9c4'],
    heat: ['#7a4a33', '#a85f3c', '#d9784a', '#f2ad79', '#ffd9b0'],
    blue: ['#3f5966', '#56798a', '#7aa6bb', '#a2cfe8', '#d4ecf7'],
    chars: '·:x+#',
    // A thick line drawn as lit characters, exactly as the timeline schematics.
    stroke(g, time, x1, y1, x2, y2, thick, palette, phase = 0, pitch = 2.45) {
      const len = Math.hypot(x2 - x1, y2 - y1), count = Math.max(1, Math.ceil(len / pitch));
      const ny = (x2 - x1) / Math.max(.01, len), nx = -(y2 - y1) / Math.max(.01, len);
      for (let k = 0; k <= count; k++) for (let a = -thick; a <= thick + .001; a += 2.15) {
        const u = k / count, light = clamp(.48 + .26 * (-a / (thick || 1)) + .2 * Math.cos(u * 5 - time * .47 + phase));
        g.fillStyle = palette[Math.round(4 * light)];
        g.fillText(glyph.chars[Math.round(light * 4)], x1 + (x2 - x1) * u + nx * a, y1 + (y2 - y1) * u + ny * a);
      }
    },
    path(g, time, pts, thick, palette, phase = 0) {
      for (let i = 1; i < pts.length; i++) glyph.stroke(g, time, pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1], thick, palette, phase + i * .2);
    },
    // A filled rectangle of glyphs; used for layers and plates.
    block(g, time, x, y, w, h, palette, phase = 0, pitch = 2.3) {
      for (let yy = y + pitch / 2; yy < y + h; yy += pitch) for (let xx = x + pitch / 2; xx < x + w; xx += pitch) {
        const light = clamp(.5 + .22 * Math.cos(xx * .09 - time * .5 + phase) + .16 * Math.sin(yy * .3 + phase) - .18 * ((yy - y) / h));
        g.fillStyle = palette[Math.round(4 * light)];
        g.fillText(glyph.chars[Math.round(light * 4)], xx, yy);
      }
    },
    font(g, size) { g.font = size + 'px Consolas, monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; }
  };

  function size(c) {
    const r = c.getBoundingClientRect(), ratio = Math.min(2, devicePixelRatio || 1);
    if (!r.width || !r.height) return null;
    if (c.width !== Math.round(r.width * ratio) || c.height !== Math.round(r.height * ratio)) {
      c.width = Math.round(r.width * ratio); c.height = Math.round(r.height * ratio);
    }
    const g = c.getContext('2d'); g.setTransform(ratio, 0, 0, ratio, 0, 0); g.clearRect(0, 0, r.width, r.height);
    hook(g); g.tone = TONES[getComputedStyle(c).getPropertyValue('--canvas').trim()] || null;
    return { g, w: r.width, h: r.height };
  }

  // Canvas colours follow the tone of the section a figure sits in. Scenes
  // draw with Workroom colours; each tone maps them once and caches the result.
  const hex = v => '#' + v.map(n => Math.round(n).toString(16).padStart(2, '0')).join('');
  function rgb(v) {
    if (v[0] === '#' && v.length === 7) return [1, 3, 5].map(i => parseInt(v.slice(i, i + 2), 16)).concat(1);
    const m = /^rgba?\(([^)]+)\)$/.exec(v); if (!m) return null;
    const p = m[1].split(',').map(Number); return [p[0], p[1], p[2], p.length > 3 ? p[3] : 1];
  }
  function hsl([r, g, b]) {
    r /= 255; g /= 255; b /= 255; const hi = Math.max(r, g, b), lo = Math.min(r, g, b), l = (hi + lo) / 2, d = hi - lo;
    if (!d) return [0, 0, l];
    const s = d / (1 - Math.abs(2 * l - 1)), h = hi === r ? ((g - b) / d + 6) % 6 : hi === g ? (b - r) / d + 2 : (r - g) / d + 4;
    return [h * 60, s, l];
  }
  function fromHsl([h, s, l]) {
    const c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs((h / 60) % 2 - 1)), m = l - c / 2;
    const [r, g, b] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
    return [r + m, g + m, b + m].map(n => n * 255);
  }
  function tone(over, fn) {
    const keyed = {}, cache = new Map();
    for (const k in over) keyed[rgb(k).slice(0, 3).join()] = rgb(over[k]);
    return v => {
      if (typeof v !== 'string') return v;
      let out = cache.get(v);
      if (out === undefined) {
        const c = rgb(v);
        if (!c) out = v;
        else {
          const m = keyed[c.slice(0, 3).join()] || (fn ? fn(c) : c);
          out = c[3] < 1 ? `rgba(${m.slice(0, 3).map(Math.round).join(',')},${c[3]})` : hex(m.slice(0, 3));
        }
        cache.set(v, out);
      }
      return out;
    };
  }
  const TONES = {
    // Paper: named tokens map to their paper inks; glyph ramps flip lightness,
    // so the brightest glyph on dark becomes the darkest ink on paper.
    paper: tone({
      '#f2ad79': '#9a4a1b', '#a2cfe8': '#255f7e', '#7aa6bb': '#3f6f88', '#a99c90': '#6f6054', '#d5cdc2': '#463b34',
      '#c7bab0': '#5a4d44', '#c4a982': '#7d6338', '#c3c9b7': '#4f584c', '#8d7869': '#7a6656'
    }, c => { const [h, s, l] = hsl(c); return fromHsl([h, Math.min(1, s * 1.15), Math.max(.08, Math.min(.8, 1.04 - l))]); })
  };
  const FILL = Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype, 'fillStyle');
  const STROKE = Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype, 'strokeStyle');
  function hook(g) {
    if (g.hooked) return; g.hooked = true;
    Object.defineProperty(g, 'fillStyle', { configurable: true, get() { return FILL.get.call(this); }, set(v) { FILL.set.call(this, this.tone ? this.tone(v) : v); } });
    Object.defineProperty(g, 'strokeStyle', { configurable: true, get() { return STROKE.get.call(this); }, set(v) { STROKE.set.call(this, this.tone ? this.tone(v) : v); } });
  }

  function scene(canvas, draw) {
    const s = { canvas, draw, visible: true, dirty: true };
    s.render = () => { const ctx = size(canvas); if (ctx) draw(ctx.g, ctx.w, ctx.h, clock); s.dirty = false; };
    s.invalidate = () => { s.dirty = true; if (!playing) requestAnimationFrame(() => s.dirty && s.render()); };
    if ('IntersectionObserver' in window) new IntersectionObserver(es => es.forEach(e => { s.visible = e.isIntersecting; if (s.visible) s.invalidate(); }), { rootMargin: '80px' }).observe(canvas);
    scenes.push(s); s.render();
    return s;
  }

  function frame(t) {
    const dt = last ? Math.min(.05, (t - last) / 1000) : 0; last = t;
    if (playing) clock += dt;
    for (const s of scenes) if (s.visible && (playing || s.dirty)) s.render();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  addEventListener('resize', () => scenes.forEach(s => s.invalidate()));

  // Motion button matches the Workroom masthead.
  const button = document.querySelector('.motion');
  function sync() {
    if (!button) return;
    button.setAttribute('aria-pressed', String(playing));
    button.title = playing ? 'Pause motion' : 'Play motion';
    button.querySelector('.verb').textContent = playing ? 'Pause' : 'Play';
  }
  if (button) button.addEventListener('click', () => { playing = !playing; last = 0; sync(); });
  sync();

  // Segmented buttons: one pressed at a time, reporting the chosen value.
  function segmented(root, onChange) {
    const buttons = [...root.querySelectorAll('button')];
    const set = value => { buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.value === value))); onChange(value); };
    buttons.forEach(b => b.addEventListener('click', () => set(b.dataset.value)));
    return set;
  }

  // Videos load only when asked, so the page stays quiet and works offline.
  document.querySelectorAll('.video[data-src]').forEach(v => v.addEventListener('click', () => {
    const f = document.createElement('iframe'); f.src = v.dataset.src; f.allow = 'autoplay; fullscreen; picture-in-picture'; f.allowFullscreen = true; f.title = 'Video';
    v.replaceChildren(f); v.style.cursor = 'default';
  }, { once: true }));

  window.ProjectPage = { glyph, scene, segmented, clamp, isPlaying: () => playing };
})();
