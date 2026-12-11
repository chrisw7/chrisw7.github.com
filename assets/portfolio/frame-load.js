// Geometry, per-triangle engineering strain and hinge-tip separation are reconstructed
// from the saved solutions by generate_frame_surface.py, before display rounding.
window.mountFrameLoad = function (bay) {
  const sweep = window.frameSweep;
  const last = sweep.positions.length - 1;
  // Piecewise-linear % scale; every tick has an explicit numeric label. The two
  // low-strain intervals reveal the outer folds and the centre of the struts.
  const ticks = [-2, 0, 2, 10, 40];
  const colours = [[90,164,207], [159,155,155], [238,191,126], [241,130,72], [192,49,55]];
  const shadesPerInterval = 24;
  const lastShade = (ticks.length - 1) * shadesPerInterval;
  function shadeFor(value) {
    let right = 1;
    while (right < ticks.length - 1 && value > ticks[right]) right++;
    const fraction = (value - ticks[right - 1]) / (ticks[right] - ticks[right - 1]);
    return Math.round((right - 1 + fraction) * shadesPerInterval);
  }
  const groups = sweep.principal.map(values => {
    const buckets = Array.from({length: lastShade + 1}, () => []);
    values.forEach((value, i) => buckets[shadeFor(value)].push(sweep.triangles[i]));
    return buckets;
  });
  const reader = bay.closest('.reader');
  const figure = document.createElement('figure');
  figure.className = 'pc-figure load-study';
  const rangeId = 'frame-extension-' + document.querySelectorAll('.load-study').length;
  figure.innerHTML = `
    <div class="pc-head"><span class="pc-title">Frame under load</span><span class="pc-kicker">COMSOL</span></div>
    <div class="pc-stage">
      <svg viewBox="0 0 640 346" role="img" aria-label="The frame opens around the transistor on its upper mounting pad. The view stays centred between the grips.">
        <desc>Each colour shows the largest principal engineering strain on one triangle of the top surface. Blue marks compression, grey marks zero, and warmer colours indicate extension. The dashed line joins the two inward-facing hinge tips. Global strain is the increase in their horizontal separation divided by the initial model gap of 3.242 mm. The fabricated test frame had a 4.44 mm initial gap.</desc>
        <path class="load-outline" fill-rule="evenodd"/>
        <g class="load-field"></g>
        <path class="load-tip-span"/>
        <path class="load-tip-ends"/>
        <path class="load-device-leader"/>
      </svg>
      <span class="load-device-label" title="Graphene field-effect transistor">Transistor</span>
    </div>
    <div class="load-controls">
      <label for="${rangeId}">Global strain <span class="load-global"></span></label>
      <input id="${rangeId}" type="range" min="0" max="100" step="any" value="0" aria-label="Global frame strain between the inward-facing hinge tips">
      <button type="button" class="pc-action">Apply strain</button>
    </div>
    <figcaption>
      <div class="load-field-heading"><span>Max. principal surface strain</span><span class="load-step"></span></div>
      <div class="load-ramp" aria-hidden="true"></div>
      <div class="load-ticks" aria-label="Strain scale">${ticks.map(value => '<span>' + value + '%</span>').join('')}</div>
    </figcaption>`;
  const stage = figure.querySelector('.pc-stage');
  const outline = stage.querySelector('.load-outline');
  const field = stage.querySelector('.load-field');
  const tipSpan = stage.querySelector('.load-tip-span');
  const deviceLeader = stage.querySelector('.load-device-leader');
  const tipEnds = stage.querySelector('.load-tip-ends');
  const paths = Array.from({length: lastShade + 1}, (_, band) => {
    const left = Math.min(Math.floor(band / shadesPerInterval), colours.length - 2);
    const fraction = band / shadesPerInterval - left;
    const rgb = colours[left].map((v, i) => Math.round(v + (colours[left + 1][i] - v) * fraction));
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.style.color = 'rgb(' + rgb.join(',') + ')';
    field.append(path);
    return path;
  });
  const transistor = window.deviceInset('Transistor on its parylene island, enlarged on the upper pad.');
  stage.append(transistor);
  bay.append(figure);

  const range = figure.querySelector('input');
  const play = figure.querySelector('button');
  const stepLabel = figure.querySelector('.load-step');
  const globalLabel = figure.querySelector('.load-global');
  figure.style.setProperty('--load-ramp', colours.map(rgb => 'rgb(' + rgb.join(',') + ')').join(','));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const explicitlyPaused = () => reader.dataset.motionChoice === 'pause';
  const reducedSteps = () => reduced.matches && reader.dataset.motionChoice !== 'play';
  const nearestSaved = value => Math.round(value * last) / last;
  let position = 0;
  let pageFraction = 0;
  let lastReaderTop = reader.scrollTop;
  let manualAnchor = null;
  let animation = 0;
  let target = 0;
  let playing = false;
  let dragging = false;
  let lastReading = -1;

  function render(t) {
    t = Math.max(0, Math.min(1, t));
    position = t;
    const full = t >= 1;
    const load = t * last;
    const lower = Math.floor(load);
    const upper = Math.min(last, lower + 1);
    const interpolate = (a, b) => a + (b - a) * (load - lower);
    const points = sweep.positions[lower].map(([x, y], i) => {
      const end = sweep.positions[upper][i];
      return interpolate(x, end[0]).toFixed(2) + ',' + interpolate(y, end[1]).toFixed(2);
    });
    outline.setAttribute('d', sweep.boundary.map(loop => 'M' + loop.map(i => points[i]).join('L') + 'Z').join(''));
    const tips = sweep.hingeTips[lower].map((point, i) =>
      point.map((v, axis) => interpolate(v, sweep.hingeTips[upper][i][axis])));
    tipSpan.setAttribute('d', 'M' + tips[0].join(',') + 'L' + tips[1].join(','));
    tipEnds.setAttribute('d', tips.map(([x, y]) => 'M' + x + ',' + (y - 3.5) + 'v7').join(''));
    const padX = interpolate(sweep.pad[lower][0], sweep.pad[upper][0]);
    const padY = interpolate(sweep.pad[lower][1], sweep.pad[upper][1]);
    stage.style.setProperty('--pad-x', padX / 640 * 100 + '%');
    stage.style.setProperty('--pad-y', padY / 346 * 100 + '%');
    deviceLeader.setAttribute('d', 'M' + (padX + 11) + ',' + (padY - 7) + ' L380,18 H438');
    const nearest = Math.round(load);
    groups[nearest].forEach((triangles, band) => {
      // One same-colour path per shade avoids rebuilding 1,276 DOM nodes.
      if (!triangles.length && nearest === lastReading) return;
      const d = triangles.map(([a, b, c]) => 'M' + points[a] + 'L' + points[b] + 'L' + points[c] + 'Z');
      paths[band].setAttribute('d', d.join(''));
    });
    // The displayed tips move linearly between adjacent saved positions, so
    // their gap and its global engineering strain follow the same interpolation.
    const frameStrain = interpolate(sweep.frameStrain[lower], sweep.frameStrain[upper]);
    globalLabel.textContent = Math.round(frameStrain) + '%';
    if (nearest !== lastReading) {
      stepLabel.textContent = 'Step ' + (nearest + 1) + '/' + (last + 1);
      lastReading = nearest;
    }
    if (!dragging) range.value = String(t * 100);
    range.setAttribute('aria-valuetext', globalLabel.textContent + ' global model strain. Local field from saved step ' + (nearest + 1) + ' of ' + (last + 1));
    play.textContent = playing ? 'Pause' : full ? 'Release' : 'Apply strain';
    play.setAttribute('aria-label', playing ? 'Pause frame motion' : full ? 'Release frame extension' : 'Apply strain to the frame');
  }
  function stop() {
    cancelAnimationFrame(animation);
    animation = 0;
    playing = false;
  }
  function anchorHere() {
    manualAnchor = { scroll: pageFraction, position };
    lastReaderTop = reader.scrollTop;
  }
  function settle(value) {
    target = value;
    if (animation) return;
    let previous = performance.now();
    function step(now) {
      const dt = Math.max(0, Math.min(80, now - previous));
      previous = now;
      const next = position + (target - position) * (1 - Math.exp(-dt / 100));
      if (Math.abs(target - next) < .001) { animation = 0; render(target); return; }
      render(next);
      animation = requestAnimationFrame(step);
    }
    animation = requestAnimationFrame(step);
  }
  window.followFigureScroll(reader, stage, fraction => {
    const scrolled = Math.abs(reader.scrollTop - lastReaderTop) >= .5;
    lastReaderTop = reader.scrollTop;
    pageFraction = fraction;
    if (dragging || explicitlyPaused()) return;
    // A late layout measurement can move the figure inside a stationary
    // reader. Keep a manually selected strain until the reader scrolls.
    if (manualAnchor && !scrolled) { anchorHere(); return; }
    if (playing) { stop(); anchorHere(); }
    let next = fraction;
    if (manualAnchor) {
      const a = manualAnchor;
      if (fraction < a.scroll) next = a.position * fraction / a.scroll;
      else if (fraction > a.scroll) next = a.position + (1 - a.position) * (fraction - a.scroll) / (1 - a.scroll);
      else next = a.position;
      if (fraction === 0 || fraction === 1) manualAnchor = null;
    }
    if (reducedSteps()) render(nearestSaved(next));
    else settle(next);
  });
  range.addEventListener('pointerdown', () => { stop(); dragging = true; });
  function finishDrag() { if (dragging) { dragging = false; anchorHere(); } }
  window.addEventListener('pointerup', finishDrag);
  window.addEventListener('pointercancel', finishDrag);
  range.addEventListener('input', () => { stop(); render(Number(range.value) / 100); anchorHere(); });
  range.addEventListener('keydown', event => {
    const load = position * last;
    let next;
    if (['ArrowRight', 'ArrowUp'].includes(event.key)) next = Math.floor(load + .000001) + 1;
    else if (['ArrowLeft', 'ArrowDown'].includes(event.key)) next = Math.ceil(load - .000001) - 1;
    else return;
    event.preventDefault();
    stop();
    render(Math.max(0, Math.min(last, next)) / last);
    anchorHere();
  });
  play.addEventListener('click', () => {
    const wasPlaying = playing;
    stop();
    anchorHere();
    if (wasPlaying) { render(position); return; }
    const from = position, to = from >= 1 ? 0 : 1;
    if (explicitlyPaused() || reducedSteps()) { render(to); anchorHere(); return; }
    const start = performance.now(), duration = Math.max(450, Math.abs(to - from) * 2350);
    playing = true;
    function step(now) {
      const t = Math.min(1, (now - start) / duration);
      if (t === 1) { stop(); render(to); anchorHere(); return; }
      render(from + (to - from) * t * t * (3 - 2 * t));
      animation = requestAnimationFrame(step);
    }
    animation = requestAnimationFrame(step);
  });
  function syncMotion() {
    stop();
    manualAnchor = null;
    if (explicitlyPaused() || dragging) render(position);
    else if (reducedSteps()) render(nearestSaved(pageFraction));
    else settle(pageFraction);
  }
  new MutationObserver(syncMotion).observe(reader, {attributes:true, attributeFilter:['data-motion-choice']});
  reduced.addEventListener('change', syncMotion);
  render(0);
};
