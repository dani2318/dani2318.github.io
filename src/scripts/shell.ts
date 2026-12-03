import { PROMPT } from '../data/portfolio';
import { complete, run, type Effects } from './commands';
import { setTheme } from './theme';

const body = document.querySelector<HTMLElement>('[data-shell]')!;
const log = body.querySelector<HTMLElement>('[data-shell-log]')!;
const form = body.querySelector<HTMLFormElement>('[data-shell-form]')!;
const input = form.querySelector('input')!;

const HISTORY_KEY = 'shell-history';
const HISTORY_MAX = 50;

function loadHistory(): string[] {
  try {
    const saved: unknown = JSON.parse(sessionStorage.getItem(HISTORY_KEY) ?? '[]');
    return Array.isArray(saved) ? saved.filter((s) => typeof s === 'string') : [];
  } catch {
    return [];
  }
}

const history = loadHistory();
let cursor = history.length;
let draft = '';

function remember(command: string) {
  history.push(command);
  history.splice(0, history.length - HISTORY_MAX);
  cursor = history.length;
  try {
    sessionStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  } catch {
    // History then lasts only for this page view.
  }
}

/** Appends text as DOM nodes (never as HTML), turning URLs into links. */
function appendLinked(parent: HTMLElement, text: string) {
  text.split(/(https:\/\/[^\s)]+)/).forEach((part, i) => {
    if (i % 2 === 0) return parent.append(part);
    const link = document.createElement('a');
    link.href = link.textContent = part;
    link.target = '_blank';
    link.rel = 'noreferrer';
    parent.append(link);
  });
}

function print(type: 'in' | 'out' | 'err', text: string) {
  const line = document.createElement('div');
  line.className = `line ${type}`;
  if (type === 'in') {
    const prompt = document.createElement('span');
    prompt.className = 'p';
    prompt.textContent = `${PROMPT} `;
    line.append(prompt, text);
  } else {
    appendLinked(line, text);
  }
  log.append(line);
}

const effects: Effects = {
  clear: () => log.replaceChildren(),
  setTheme,
  visit: (path) => location.assign(path),
  goTo: (id) => {
    document.getElementById(id)?.scrollIntoView();
    window.history.replaceState(null, '', id === 'top' ? location.pathname : `#${id}`);
  },
  open: (url) => window.open(url, '_blank', 'noopener,noreferrer'),
  history: () => history,
};

const scrollToEnd = () => {
  body.scrollTop = body.scrollHeight;
};

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const raw = input.value.trim();
  input.value = '';
  if (!raw) return;
  remember(raw);
  print('in', raw);
  const result = run(raw, effects);
  if (result) print(result.error ? 'err' : 'out', result.text);
  scrollToEnd();
});

let listed = false;

input.addEventListener('keydown', (event) => {
  if (event.isComposing) return;
  const repeatTab = listed;
  listed = false;

  if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
    event.preventDefault();
    if (cursor === history.length) draft = input.value;
    const step = event.key === 'ArrowUp' ? -1 : 1;
    cursor = Math.min(history.length, Math.max(0, cursor + step));
    input.value = history[cursor] ?? draft;
  } else if (event.key === 'Tab' && !event.shiftKey) {
    // Tab is only captured when it has something to do, so focus is never trapped.
    const { value, options } = complete(input.value);
    if (value !== input.value) {
      event.preventDefault();
      input.value = value;
    } else if (options.length && !repeatTab) {
      event.preventDefault();
      listed = true;
      print('out', options.join('   '));
      scrollToEnd();
    }
  } else if (event.key.toLowerCase() === 'l' && event.ctrlKey) {
    event.preventDefault();
    effects.clear();
  } else if (event.key === 'Escape') {
    input.blur();
  }
});

body.addEventListener('click', (event) => {
  if ((event.target as Element).closest('a, input, label')) return;
  if (window.getSelection()?.toString()) return;
  input.focus({ preventScroll: true });
});

window.addEventListener('keydown', (event) => {
  if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey) return;
  const target = event.target as HTMLElement;
  if (target.isContentEditable || target.matches('input, textarea, select')) return;
  event.preventDefault();
  input.focus({ preventScroll: true });
  input.scrollIntoView({ block: 'center' });
});
