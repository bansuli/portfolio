/* Home page behavior: typewriter headline, roll-down bio panel, entrance dialog. */

// ---- typewriter ----
(function () {
  const el = document.getElementById('typed');
  if (!el) return;
  const words = ['Architect', 'Designer', 'Musician', 'Fashion Lover', 'Woman in tech'];
  let wordIdx = 0, len = 0, deleting = false;

  function tick() {
    const word = words[wordIdx];
    let delay;
    if (!deleting) {
      if (len < word.length) { len++; delay = 95 + Math.random() * 70; }
      else { deleting = true; delay = 1400; }            // hold on the full word
    } else {
      if (len > 0) { len--; delay = 55; }
      else { deleting = false; wordIdx = (wordIdx + 1) % words.length; delay = 350; }
    }
    el.textContent = word.slice(0, len);
    setTimeout(tick, delay);
  }
  tick();
})();

// ---- roll-down bio panel ----
(function () {
  const btn = document.getElementById('learn-more');
  const panel = document.getElementById('panel');
  if (!btn || !panel) return;
  let pinned = false;

  const set = (open) => {
    panel.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', String(open));
  };
  btn.addEventListener('mouseenter', () => set(true));
  btn.addEventListener('mouseleave', () => { if (!pinned) set(false); });
  btn.addEventListener('click', () => { pinned = !pinned; set(pinned); });
})();

// ---- entrance dialog (on a real page load, not on in-site navigation) ----
(function () {
  const warn = document.getElementById('warn');
  if (!warn) return;

  // Did the browser actually (re)load this page, rather than follow a link?
  const nav = performance.getEntriesByType('navigation')[0];
  const reloaded = nav
    ? nav.type === 'reload'
    : performance.navigation && performance.navigation.type === 1;

  // Did we arrive from another page on this site (e.g. back from a project)?
  let fromThisSite = false;
  try {
    fromThisSite = !!document.referrer &&
      new URL(document.referrer).origin === location.origin;
  } catch (e) { /* malformed referrer: treat as external */ }

  if (!reloaded && fromThisSite) return;   // came back from a project page

  setTimeout(() => { warn.hidden = false; }, 150);
  warn.querySelectorAll('[data-close]').forEach((b) =>
    b.addEventListener('click', () => { warn.hidden = true; })
  );
})();
