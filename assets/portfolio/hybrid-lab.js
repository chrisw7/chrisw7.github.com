// Personal section for the portfolio hybrid, second iteration. The parent
// inserts _hybrid-lab.css and calls window.mountPortrait(section) once.
// No motion: the photograph is shown as it is, on the page's own charcoal.
(() => {
  const SMITH = 'https://smithengineering.queensu.ca/news/2021/11/Inaugural-IBET-Momentum-Fellowship-recipient-Chris-Williams-to-study-wearable-tech-that-monitors-health.html';
  const NFK = 'https://nanofabkingston.ca/chris-williams-receives-the-inaugural-ibet-momentum-fellowship-at-queens/';

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }
  function external(href, className) {
    const link = el('a', className);
    link.href = href;
    link.target = '_blank';
    link.rel = 'noopener';
    return link;
  }
  function arrow() {
    const mark = el('span', 'lab-arrow', '↗');
    mark.setAttribute('aria-hidden', 'true');
    return mark;
  }

  window.mountPortrait = function (section) {
    section.classList.add('lab-section');
    section.setAttribute('aria-labelledby', 'about-title');

    const wrap = el('div', 'wrap');
    const grid = el('div', 'lab-grid');

    // Heading
    const head = el('header', 'lab-head');
    const title = el('h2', 'lab-title');
    title.id = 'about-title';
    title.append('We started with ', el('em', '', 'a few multimeters.'));
    head.append(el('p', 'lab-kicker', 'Queen’s University · Kingston, Ontario'), title);

    // Photograph, unfiltered, with its credit
    const figure = el('figure', 'lab-figure');
    const plate = el('div', 'lab-plate');
    const img = el('img', 'lab-photo');
    img.alt = 'Me in cleanroom coveralls at a microscope under amber safelight.';
    img.width = 520;
    img.height = 347;
    img.decoding = 'async';
    img.onerror = () => figure.classList.add('is-missing');
    img.src = '/assets/portfolio/press-nfk.webp';
    plate.append(img);
    const caption = el('figcaption', 'lab-caption');
    const credit = external(NFK, 'lab-credit');
    credit.append('NanoFabrication Kingston, 2021 ', arrow());
    caption.append(el('span', '', 'Photograph'), credit);
    figure.append(plate, caption);

    // Story
    const body = el('div', 'lab-body');
    body.append(
      el('p', 'lab-lede', 'In 2019, I joined Shideh Ameri’s new research group at Queen’s and helped build our first lab.'),
      el('p', 'lab-text', 'My labmates and I sourced equipment, set up instruments and developed fabrication processes around the tools available at NanoFabrication Kingston (NFK).'),
      el('p', 'lab-text', 'Over the course of my degree, I became one of NFK’s most experienced users. I helped researchers from other groups troubleshoot their fabrication processes and served on the facility’s Technical Advisory Committee.')
    );

    const ledger = el('dl', 'lab-ledger');
    for (const [term, detail] of [
      ['2021', 'Queen’s inaugural IBET Momentum Fellow'],
      ['Teaching', 'Guest lectures in microfabrication and sensor fabrication']
    ]) {
      const row = el('div', 'lab-row');
      row.append(el('dt', '', term), el('dd', '', detail));
      ledger.append(row);
    }

    const story = external(SMITH, 'lab-story');
    const family = el('img', 'lab-family');
    family.alt = 'My father in his lab, inset, and me at the microscope at Queen’s.';
    family.width = 520;
    family.height = 326;
    family.src = '/assets/portfolio/press-smith.webp';
    const storyHead = el('strong', '', 'Two generations at the bench ');
    storyHead.append(arrow());
    const copy = el('span', 'lab-story-copy');
    copy.append(el('small', '', 'Smith Engineering · Nov 2021'), storyHead);
    story.append(family, copy);

    body.append(ledger);
    grid.append(head, figure, body, story);
    wrap.append(grid);
    section.replaceChildren(wrap);

    // Kept for the hybrid's motion toggle; there is nothing to animate.
    return { setPlaying() {} };
  };
})();
