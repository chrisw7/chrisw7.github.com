// Both comparisons use the figure's position in the portfolio's own scroller.
// No wheel interception: touch, keyboard, anchor jumps and reverse scroll
// produce the same state at the same position.
window.followFigureScroll = function (reader, subject, update) {
  let pending = 0;
  let previous = -1;
  const loadingFrame = subject.closest('.load-study');
  function measure() {
    pending = 0;
    const view = reader.getBoundingClientRect();
    const box = subject.getBoundingClientRect();
    if (!box.height || !view.height) return;
    const center = box.top + box.height / 2 - view.top;
    // The doctoral frame enters with the shorter hero on tall screens.
    const besideSummary = reader.clientWidth >= 600;
    const height = subject.closest('#queens-phd') && (!loadingFrame || besideSummary)
      ? Math.min(view.height, Math.max(565, reader.clientWidth * .91))
      : view.height;
    // Stacked phone figures enter from the bottom of the actual viewport.
    // In the two-column layout their entrance follows the shorter hero runway.
    const start = loadingFrame ? height - box.height * .25 : .86 * height;
    const end = loadingFrame ? Math.max(height * .28, box.height * .5 + 40) : .28 * height;
    const t = Math.max(0, Math.min(1, (start - center) / Math.max(1, start - end)));
    const fraction = t * t * (3 - 2 * t);
    if (previous === fraction) return;
    previous = fraction;
    update(fraction);
  }
  function schedule() {
    if (!pending) pending = requestAnimationFrame(measure);
  }
  reader.addEventListener('scroll', schedule, {passive:true});
  const sizes = new ResizeObserver(schedule);
  for (const el of [reader,subject,reader.querySelector('.jobs')]) sizes.observe(el);
  schedule();
};
