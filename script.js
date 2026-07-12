// Theme toggle — initial theme is set in <head> before paint
const toggle = document.getElementById('theme-toggle');
function syncToggleLabel() {
  const dark = document.documentElement.dataset.theme === 'dark';
  toggle.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
}
toggle.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  localStorage.setItem('theme', next);
  syncToggleLabel();
});
syncToggleLabel();

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Scroll reveal — staggered within each batch that intersects together
const revealEls = document.querySelectorAll('.reveal');
if (reduceMotion || !('IntersectionObserver' in window)) {
  revealEls.forEach(el => el.classList.add('visible'));
} else {
  const io = new IntersectionObserver(entries => {
    entries.filter(e => e.isIntersecting).forEach((e, i) => {
      e.target.style.transitionDelay = `${i * 90}ms`;
      e.target.classList.add('visible');
      io.unobserve(e.target);
    });
  }, { threshold: 0.12 });
  revealEls.forEach(el => io.observe(el));
}

// Hero terminal typing — content is fully present in HTML for no-JS/SEO;
// with motion allowed, hide lines and replay them typed
const term = document.getElementById('terminal-body');
if (term && !reduceMotion) {
  const lines = [...term.querySelectorAll('.t-line')];
  lines.forEach(l => (l.style.visibility = 'hidden'));

  const sleep = ms => new Promise(r => setTimeout(r, ms));

  (async () => {
    await sleep(500);
    for (const line of lines) {
      const cmd = line.querySelector('.cmd');
      line.style.visibility = 'visible';
      if (cmd) {
        const text = cmd.textContent;
        cmd.textContent = '';
        for (const ch of text) {
          cmd.textContent += ch;
          await sleep(45);
        }
        await sleep(220);
      } else {
        await sleep(120);
      }
    }
  })();
}
