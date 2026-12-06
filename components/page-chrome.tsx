"use client";

/**
 * Fixed page chrome: marks the section in view (for reveal animations and the
 * dot navigation), shifts the backdrop glow with scroll progress, and toggles
 * the light / dark theme.
 */
import { useEffect, useState } from "react";
import { Button } from "@/components/og/button";

type Section = { id: string; label: string };

export function PageChrome({ sections, navLabel, toLight, toDark }: { sections: Section[]; navLabel: string; toLight: string; toDark: string }) {
  const [active, setActive] = useState(sections[0]?.id);
  const [theme, setTheme] = useState<"light" | "dark" | null>(null);

  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter((el): el is HTMLElement => !!el);
    const reveal = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) (e.target as HTMLElement).dataset.inview = "true";
      },
      { threshold: 0.18 },
    );
    const current = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const id = e.target.id;
          setActive(id);
          const index = sections.findIndex((s) => s.id === id);
          document.documentElement.style.setProperty("--progress", String(index / Math.max(1, sections.length - 1)));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    els.forEach((el) => {
      reveal.observe(el);
      current.observe(el);
    });
    return () => {
      reveal.disconnect();
      current.disconnect();
    };
  }, [sections]);

  useEffect(() => {
    // Read the theme the inline head script already applied.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
  }, []);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
    setTheme(next);
  };

  return (
    <>
      <div aria-hidden="true" className="page-backdrop" />
      <div className="chrome">
        {theme ? (
          <Button icon={theme === "dark" ? "sun" : "moon"} label={theme === "dark" ? toLight : toDark} onClick={toggle} size="sm" variant="glass" />
        ) : null}
      </div>
      <nav aria-label={navLabel} className="section-dots">
        <ol>
          {sections.map((s) => (
            <li key={s.id}>
              <a aria-current={active === s.id ? "true" : undefined} href={`#${s.id}`}>
                <span>{s.label}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
