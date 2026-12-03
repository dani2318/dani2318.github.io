export const USER = 'dani2318';
export const PROMPT = `${USER}@web:~$`;

export const SITE = {
  title: `${USER} — systems & web developer`,
  description: 'CS student building voice, networking, and low-level software.',
};

export const HERO = {
  boot: '[  ok  ] started portfolio.service',
  lead: 'I build voice, networking, and low-level software. Currently shipping a real-time voice chat in Go and C++.',
};

export const ROLES: readonly string[] = [
  'systems developer',
  'web developer',
  'CS student',
  'builds close to the metal',
];

export const TUX = [
  String.raw`  .--.`,
  String.raw` |o_o |`,
  String.raw` |:_/ |`,
  String.raw`//   \ \ `.trimEnd(),
  String.raw`(|     | )`,
  "/'\\_   _/`\\",
  String.raw`\___)=(___/`,
].join('\n');

export const ABOUT: ReadonlyArray<readonly [key: string, value: string]> = [
  ['role', 'CS student, systems & web developer'],
  ['langs', 'Rust, C++, Go, JS'],
  ['os', 'Fedora Linux'],
  ['editor', 'Zed'],
  ['focus', 'OS dev, networking, real-time voice, game tooling'],
  ['status', 'online & building'],
];

export const WHOAMI = `${USER} — CS student & systems developer running Fedora + Zed.`;

export interface Project {
  name: string;
  url: string;
  status?: 'active' | 'archived';
  desc: string;
  points: string[];
  stack: string[];
}

export const PROJECTS: readonly Project[] = [
  {
    name: 'feather-chat',
    url: 'https://github.com/seagullhq/feather-chat',
    status: 'active',
    desc: 'A small, fast voice chat app. Open it, join a room, talk.',
    points: [
      'Go backend (server) + C++/Qt6 desktop client',
      'TCP control channel, UDP voice stream encoded with Opus',
    ],
    stack: ['Go', 'C++', 'Qt6', 'Opus'],
  },
];

export const STACK: ReadonlyArray<{ group: string; items: string[] }> = [
  { group: 'systems', items: ['Rust', 'C++', 'C', 'Go'] },
  { group: 'backend', items: ['Node.js', 'Express', 'MariaDB', 'MongoDB'] },
  { group: 'gui', items: ['Qt6'] },
  { group: 'tooling', items: ['Docker', 'Git', 'Linux', 'Fedora', 'Zed'] },
];

export const SOCIALS: ReadonlyArray<{ name: string; handle: string; url: string }> = [
  { name: 'github', handle: '@dani2318', url: 'https://github.com/dani2318' },
  { name: 'x', handle: '@dani2318_', url: 'https://x.com/dani2318_' },
  { name: 'bluesky', handle: 'dani23.bsky.social', url: 'https://bsky.app/profile/dani23.bsky.social' },
  { name: 'youtube', handle: '@dani2318', url: 'https://www.youtube.com/@dani2318' },
  { name: 'twitch', handle: 'dani2318_', url: 'https://www.twitch.tv/dani2318_' },
];

export const SECTIONS = ['about', 'projects', 'stack', 'contact'] as const;

export const NAV: ReadonlyArray<{ name: string; href: string; section?: string }> = [
  ...['about', 'projects', 'stack'].map((id) => ({ name: id, href: `/#${id}`, section: id })),
  { name: 'blog', href: '/blog/' },
  { name: 'contact', href: '/#contact', section: 'contact' },
];

export const BLOG = {
  description: `Notes by ${USER}.`,
};

// The access key is public by design: it only lets visitors send mail to its owner.
// Get one at https://web3forms.com, then set PUBLIC_WEB3FORMS_KEY (see README).
export const CONTACT_FORM = {
  endpoint: 'https://api.web3forms.com/submit',
  accessKey: import.meta.env.PUBLIC_WEB3FORMS_KEY || '',
};

export const THEMES = {
  phosphor: { label: 'green', fg: '#39ff14' },
  amber: { label: 'amber', fg: '#ffb000' },
  ice: { label: 'cyan', fg: '#38bdf8' },
} as const;

export type ThemeKey = keyof typeof THEMES;
export const THEME_KEYS = Object.keys(THEMES) as ThemeKey[];
export const DEFAULT_THEME: ThemeKey = 'phosphor';
export const THEME_STORAGE_KEY = 'theme';
