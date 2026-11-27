"use client";

import { useState, useEffect } from "react";
import {
  USER,
  PROJECTS,
  STACK,
  SOCIALS,
  NAV,
  ROLES,
  THEMES,
} from "@/data/portfolio";
import { useTyper } from "@/hooks/useTyper";
import { Window } from "@/components/Window";
import { InteractiveShell } from "@/components/InteractiveShell";

const Section = ({
  id,
  cmd,
  children,
}: {
  id: string;
  cmd: string;
  children: React.ReactNode;
}) => (
  <section id={id} className="sec">
    <h2>
      <span className="p">{USER}@web:~$</span> {cmd}
    </h2>
    {children}
  </section>
);

export default function Home() {
  const role = useTyper(ROLES);
  const [active, setActive] = useState("");
  const [theme, setTheme] = useState<keyof typeof THEMES>("phosphor");
  const [copied, setCopied] = useState("");

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    document.querySelectorAll("section[id]").forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  const copyHandle = (e: React.MouseEvent, text: string) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard?.writeText(text);
    setCopied(text);
    setTimeout(() => setCopied(""), 1500);
  };

  return (
    <div
      className="app"
      style={{ "--fg": THEMES[theme].fg } as React.CSSProperties}
    >
      <header className="nav">
        <a href="#top" className="logo">
          <span className="p">&gt;</span> {USER}
        </a>
        <nav>
          {NAV.map((n) => (
            <a key={n} href={`#${n}`} className={active === n ? "on" : ""}>
              ~/{n}
            </a>
          ))}
        </nav>
        <div className="theme-sw" role="group" aria-label="Color theme">
          {(Object.keys(THEMES) as Array<keyof typeof THEMES>).map((key) => (
            <button
              key={key}
              type="button"
              title={`Theme: ${THEMES[key].label}`}
              className={theme === key ? "active" : ""}
              style={{ background: THEMES[key].fg }}
              onClick={() => setTheme(key)}
            />
          ))}
        </div>
      </header>

      <main>
        <section id="top" className="hero">
          <div className="hero-grid">
            <div>
              <pre className="boot">{`[  ok  ] started portfolio.service`}</pre>
              <h1>
                Hi, I&apos;m <span className="p glow">{USER}</span>
              </h1>
              <p className="typer">
                <span className="p">$</span> {role}
                <span className="cur" />
              </p>
              <p className="lead">
                I build voice, networking, and low-level software. Currently shipping a
                real-time voice chat in Go and C++.
              </p>
              <div className="cta">
                <a className="btn" href="#projects">./projects</a>
                <a className="btn ghost" href="#contact">./contact</a>
              </div>
            </div>

            <InteractiveShell onThemeChange={setTheme} />
          </div>
        </section>

        <Section id="about" cmd="neofetch --off">
          <Window title="about.md">
            <div className="inner about">
              <pre className="art" aria-hidden="true">{`  .--.
 |o_o |
 |:_/ |
//   \\ \\
(|     | )
/'\\_   _/\`\\
\\___)=(___/`}</pre>
              <dl>
                <dt>role</dt><dd>CS student, systems &amp; web developer</dd>
                <dt>langs</dt><dd>Rust, C++, Go, JS</dd>
                <dt>os</dt><dd>Fedora Linux</dd>
                <dt>editor</dt><dd>Zed</dd>
                <dt>focus</dt><dd>OS dev, networking, real-time voice, game tooling</dd>
                <dt>status</dt><dd><span className="dot" /> online &amp; building</dd>
              </dl>
            </div>
          </Window>
        </Section>

        <Section id="projects" cmd="ls -la ~/projects">
          <div className={`grid ${PROJECTS.length === 1 ? "single" : ""}`}>
            {PROJECTS.map((p) => (
              <a key={p.name} className="card" href={p.url} target="_blank" rel="noreferrer">
                <div className="bar">
                  <div className="dots"><i /><i /><i /></div>
                  <span>{p.name}</span>
                  {p.status && <span className="badge">{p.status}</span>}
                </div>
                <div className="inner">
                  <h3>{p.name}</h3>
                  <p>{p.desc}</p>
                  <ul>{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
                  <div className="card-foot">
                    <div className="tags">{p.stack.map((s) => <span key={s}>{s}</span>)}</div>
                    <span className="go">github ↗</span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </Section>

        <Section id="stack" cmd="cat ~/.stack">
          <div className="grid stack">
            {STACK.map((g) => (
              <Window key={g.group} title={g.group}>
                <div className="inner tags">
                  {g.items.map((s) => <span key={s}>{s}</span>)}
                </div>
              </Window>
            ))}
          </div>
        </Section>

        <Section id="contact" cmd="ping -c 4 social">
          <Window title="links">
            <div className="inner links">
              {SOCIALS.map((s) => (
                <a key={s.name} href={s.url} target="_blank" rel="noreferrer">
                  <span className="p">→</span>
                  <span className="s-name">{s.name}</span>
                  <em>{s.url.replace("https://", "")}</em>
                  <button
                    type="button"
                    className="copy-btn"
                    onClick={(e) => copyHandle(e, s.handle)}
                    title={`Copy ${s.handle}`}
                  >
                    {copied === s.handle ? "copied" : "copy"}
                  </button>
                </a>
              ))}
            </div>
          </Window>
        </Section>
      </main>

      <footer>
        <div>
          <span className="p">{USER}@web:~$</span> exit <span className="cur" />
        </div>
        <small>© {new Date().getFullYear()} {USER}</small>
      </footer>
    </div>
  );
}