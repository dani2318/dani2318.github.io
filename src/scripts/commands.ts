import {
  ABOUT,
  PROJECTS,
  SECTIONS,
  SOCIALS,
  STACK,
  THEMES,
  THEME_KEYS,
  WHOAMI,
  type ThemeKey,
} from '../data/portfolio';

export interface Effects {
  clear(): void;
  setTheme(theme: ThemeKey): void;
  goTo(section: string): void;
  visit(path: string): void;
  open(url: string): void;
  history(): readonly string[];
}

export interface Result {
  text: string;
  error?: boolean;
}

interface Command {
  usage: string;
  args?: () => readonly string[];
  run(arg: string, fx: Effects): Result | void;
}

const out = (text: string): Result => ({ text });
const err = (text: string): Result => ({ text, error: true });

const about = () => ABOUT.map(([key, value]) => `${key.padEnd(8)}${value}`).join('\n');
const projects = () => PROJECTS.map((p) => `• ${p.name}: ${p.desc} (${p.url})`).join('\n');
const stack = () => STACK.map((g) => `${g.group}: ${g.items.join(', ')}`).join('\n');
const socials = () => SOCIALS.map((s) => `${s.name}: ${s.url}`).join('\n');

const FILES = new Map([
  ['about.md', about],
  ['.stack', stack],
  ['links.txt', socials],
]);

const targets = [...PROJECTS, ...SOCIALS];

const COMMANDS = new Map<string, Command>(
  Object.entries<Command>({
    help: {
      usage: 'help',
      run: (): Result => {
        const list: string = [...COMMANDS.values()].map((c: Command) => c.usage).join(', ');
        return out(`commands: ${list}\nkeys: ↑/↓ history, Tab complete, Ctrl+L clear, Esc leave`);
      },
    },
    whoami: { usage: 'whoami', run: () => out(WHOAMI) },
    ls: { usage: 'ls', run: () => out('about.md   blog/   projects/   .stack   links.txt') },
    blog: { usage: 'blog', run: (_, fx) => fx.visit('/blog/') },
    about: { usage: 'about', run: () => out(about()) },
    projects: { usage: 'projects', run: () => out(projects()) },
    stack: { usage: 'stack', run: () => out(stack()) },
    socials: { usage: 'socials', run: () => out(socials()) },
    cat: {
      usage: 'cat <file>',
      args: () => [...FILES.keys()],
      run: (arg) => {
        if (!arg) return err('usage: cat <file>');
        if (/^projects\/?$/.test(arg)) return err('cat: projects/: Is a directory');
        const file = FILES.get(arg);
        return file ? out(file()) : err(`cat: ${arg}: No such file or directory`);
      },
    },
    cd: {
      usage: 'cd <section>',
      args: () => [...SECTIONS, 'blog'],
      run: (arg, fx) => {
        const name = arg.replace(/^~\/?/, '').replace(/\/$/, '');
        const id = name || 'top';
        if (id === 'blog') return fx.visit('/blog/');
        if (id !== 'top' && !(SECTIONS as readonly string[]).includes(id)) {
          return err(`cd: no such file or directory: ${arg}`);
        }
        fx.goTo(id);
      },
    },
    open: {
      usage: 'open <name>',
      args: () => targets.map((t) => t.name),
      run: (arg, fx) => {
        const target = targets.find((t) => t.name === arg);
        if (!target) return err(`usage: open [${targets.map((t) => t.name).join(' | ')}]`);
        fx.open(target.url);
        return out(`opening ${target.url}`);
      },
    },
    theme: {
      usage: 'theme [name|color]',
      args: () => [...new Set([...THEME_KEYS, ...THEME_KEYS.map((k) => THEMES[k].label)])],
      run: (arg, fx) => {
        const match = THEME_KEYS.find((k) => k === arg || THEMES[k].label === arg);
        if (!match) return out(`usage: theme [${THEME_KEYS.join(' | ')}]`);
        fx.setTheme(match);
        return out(`theme switched to ${THEMES[match].label}`);
      },
    },
    history: {
      usage: 'history',
      run: (_, fx) => {
        const lines = fx.history().map((line, i) => `${String(i + 1).padStart(4)}  ${line}`);
        return out(lines.join('\n'));
      },
    },
    clear: { usage: 'clear', run: (_, fx) => fx.clear() },
  }),
);

export function run(raw: string, fx: Effects): Result | void {
  const [name = '', ...rest] = raw.trim().split(/\s+/);
  const command = COMMANDS.get(name.toLowerCase());
  if (!command) return err(`zsh: command not found: ${name} (try 'help')`);
  return command.run(rest.join(' ').toLowerCase(), fx);
}

const commonPrefix = (words: string[]) =>
  words.reduce((prefix, word) => {
    while (!word.startsWith(prefix)) prefix = prefix.slice(0, -1);
    return prefix;
  });

/** Completes the last word. `options` lists the candidates when ambiguous. */
export function complete(input: string): { value: string; options: string[] } {
  const unchanged = { value: input, options: [] };
  const parts = input.trimStart().split(/\s+/);
  if (!input.trim() || parts.length > 2) return unchanged;

  const [name = '', arg] = parts;
  const partial = (arg ?? name).toLowerCase();
  const pool =
    arg === undefined ? [...COMMANDS.keys()] : (COMMANDS.get(name.toLowerCase())?.args?.() ?? []);
  const matches = pool.filter((c) => c.startsWith(partial));
  if (!matches.length) return unchanged;

  const single = matches.length === 1;
  const word = commonPrefix(matches);
  const head = arg === undefined ? '' : `${name} `;
  const space = single && arg === undefined && COMMANDS.get(word)?.args ? ' ' : '';
  return { value: head + word + space, options: single ? [] : matches };
}
