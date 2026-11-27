"use client";

import { useState, useEffect, useRef, type FormEvent } from "react";
import { USER, PROJECTS, STACK, SOCIALS, THEMES } from "../data/portfolio";
import { Window } from "./Window";

type ThemeKey = keyof typeof THEMES;
type Line = { type: "in" | "out" | "err"; text: string };

export function InteractiveShell({
  onThemeChange,
}: {
  onThemeChange: (theme: ThemeKey) => void;
}) {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<Line[]>([
    { type: "out", text: "Type 'help' for available commands, or scroll down to explore." },
  ]);
  const inputRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [history]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "/" && document.activeElement !== inputRef.current) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    const next: Line[] = [...history, { type: "in", text: raw }];

    if (cmd === "clear") {
      setHistory([]);
      return;
    }

    const responses: Record<string, string> = {
      help: "commands: whoami, ls, projects, stack, socials, theme [phosphor|amber|ice], clear",
      whoami: `${USER} — CS student & systems developer running Fedora + Zed.`,
      ls: "about.md   projects/   .stack   links.txt",
      projects: PROJECTS.map((p) => `• ${p.name}: ${p.desc} (${p.url})`).join("\n"),
      stack: STACK.map((g) => `${g.group}: ${g.items.join(", ")}`).join("\n"),
      socials: SOCIALS.map((s) => `${s.name}: ${s.url}`).join("\n"),
    };

    if (cmd.startsWith("theme")) {
      const arg = cmd.split(/\s+/)[1];
      const match = (Object.keys(THEMES) as ThemeKey[]).find(
        (key) => key === arg || THEMES[key].label === arg
      );
      if (match) {
        onThemeChange(match);
        next.push({ type: "out", text: `theme switched to ${THEMES[match].label}` });
      } else {
        next.push({ type: "out", text: "usage: theme [phosphor | amber | ice]" });
      }
    } else if (responses[cmd]) {
      next.push({ type: "out", text: responses[cmd] });
    } else {
      next.push({
        type: "err",
        text: `zsh: command not found: ${cmd.split(" ")[0]} (try 'help')`,
      });
    }

    setHistory(next);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    runCommand(input);
    setInput("");
  };

  return (
    <Window
      title="zsh — interactive"
      right={<span className="hint">press / to focus</span>}
      className="shell-win"
    >
      <div
        className="shell-body"
        ref={bodyRef}
        onClick={() => inputRef.current?.focus()}
      >
        {history.map((line, idx) => (
          <div key={idx} className={`line ${line.type}`}>
            {line.type === "in" && <span className="p">{USER}@web:~$ </span>}
            <span>{line.text}</span>
          </div>
        ))}
        <form onSubmit={handleSubmit} className="prompt-row">
          <label htmlFor="cli-input" className="p">
            {USER}@web:~$
          </label>
          <input
            id="cli-input"
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            spellCheck={false}
            autoComplete="off"
            aria-label="Terminal command input"
          />
        </form>
      </div>
    </Window>
  );
}
