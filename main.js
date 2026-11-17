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

// ---- entrance dialog (once per browser session) ----
(function () {
  const warn = document.getElementById('warn');
  if (!warn || sessionStorage.getItem('warnSeen')) return;
  setTimeout(() => { warn.hidden = false; }, 3000);
  warn.querySelectorAll('[data-close]').forEach((b) =>
    b.addEventListener('click', () => {
      warn.hidden = true;
      sessionStorage.setItem('warnSeen', '1');
    })
  );
})();
