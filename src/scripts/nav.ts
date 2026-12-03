const links = [...document.querySelectorAll<HTMLAnchorElement>('[data-nav]')];
const sections = links.flatMap((link) => document.getElementById(link.dataset.nav ?? '') ?? []);

let queued = false;

function update() {
  queued = false;
  const line = window.innerHeight * 0.4;
  const page = document.documentElement;
  // The last section may be too short to ever reach the line.
  const atBottom = window.scrollY > 0 && window.innerHeight + window.scrollY >= page.scrollHeight - 2;
  const active = atBottom
    ? sections.at(-1)
    : sections.filter((s) => s.getBoundingClientRect().top <= line).at(-1);

  for (const link of links) {
    if (link.dataset.nav === active?.id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}

function schedule() {
  if (queued) return;
  queued = true;
  requestAnimationFrame(update);
}

window.addEventListener('scroll', schedule, { passive: true });
window.addEventListener('resize', schedule);
update();

export {};
