import { ROLES } from '../data/portfolio';

const target = document.querySelector<HTMLElement>('[data-typer]');
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

let word = 0;
let length = 0;
let deleting = false;
let timer: number | undefined;

function tick() {
  const current = ROLES[word] ?? '';
  if (!deleting && length < current.length) length++;
  else if (!deleting) deleting = true;
  else if (length > 0) length--;
  else {
    deleting = false;
    word = (word + 1) % ROLES.length;
  }

  const next = ROLES[word] ?? '';
  if (target) target.textContent = next.slice(0, length);
  const delay = !deleting && length === next.length ? 1500 : deleting ? 28 : 65;
  timer = window.setTimeout(tick, delay);
}

function start() {
  window.clearTimeout(timer);
  if (!target) return;
  if (reduced.matches) {
    target.textContent = ROLES.join(' · ');
    return;
  }
  word = 0;
  length = ROLES[0]?.length ?? 0;
  deleting = false;
  target.textContent = ROLES[0] ?? '';
  timer = window.setTimeout(tick, 1500);
}

reduced.addEventListener('change', start);
start();
