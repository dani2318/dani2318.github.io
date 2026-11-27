export const USER = "dani2318";

export const PROJECTS = [
  {
    name: "feather-chat",
    url: "https://github.com/seagullhq/feather-chat",
    status: "active",
    desc: "A small, fast voice chat app. Open it, join a room, talk.",
    points: [
      "Go backend (server) + C++/Qt6 desktop client",
      "TCP control channel, UDP voice stream encoded with Opus",
    ],
    stack: ["Go", "C++", "Qt6", "Opus"],
  },
  // { name: "", url: "", status: "archived", desc: "", points: [], stack: [] },
];

export const STACK = [
  { group: "systems", items: ["Rust", "C++", "C", "Go"] },
  { group: "backend", items: ["Node.js", "Express", "MariaDB", "MongoDB"] },
  { group: "gui", items: ["Qt6"] },
  { group: "tooling", items: ["Docker", "Git", "Linux", "Fedora", "Zed"] },
];

export const SOCIALS = [
  { name: "github", handle: "@dani2318", url: "https://github.com/dani2318" },
  { name: "x", handle: "@dani2318_", url: "https://x.com/dani2318_" },
  { name: "bluesky", handle: "dani23.bsky.social", url: "https://bsky.app/profile/dani23.bsky.social" },
  { name: "youtube", handle: "@dani2318", url: "https://www.youtube.com/@dani2318" },
  { name: "twitch", handle: "dani2318_", url: "https://www.twitch.tv/dani2318_" },
];

export const NAV = ["about", "projects", "stack", "contact"];

export const ROLES = [
  "systems developer",
  "web developer",
  "CS student",
  "builds close to the metal",
];

export const THEMES = {
  phosphor: { label: "green", fg: "#39ff14" },
  amber: { label: "amber", fg: "#ffb000" },
  ice: { label: "cyan", fg: "#38bdf8" },
};