"use client";

import { useState } from "react";
import { Button } from "@/components/og/button";
import { ChipGroup } from "@/components/og/chip";
import { Drawer } from "@/components/og/drawer";
import { LiquidGlass } from "@/components/og/liquid-glass";
import { projects } from "@/lib/content";
import type { Project } from "@/lib/schema.dto";

const SHAPES = [1, 2, 3] as const;

export function ProjectsSection() {
  const [shown, setShown] = useState<Project | null>(null);

  return (
    <section aria-labelledby="projects-title" className="snap" id="projects">
      <div className="snap-inner">
        <header className="section-head">
          <h2 className="section-title reveal" id="projects-title">
            {projects.title}
          </h2>
          <p className="section-lede reveal" style={{ "--i": 1 } as React.CSSProperties}>
            {projects.lede}
          </p>
        </header>
        <ul className="project-row">
          {projects.items.map((p, i) => (
            <li className="reveal" key={p.id} style={{ "--i": 2 + i } as React.CSSProperties}>
              <LiquidGlass as="article" className="project-card" padding="s" shape={SHAPES[i % 3]}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img alt="" className="og-illo" src={`/illustrations/${p.illustration}.svg`} />
                <p className="role-tag">{p.roleTag}</p>
                <h3>{p.title}</h3>
                <p className="summary">{p.summary}</p>
                <p className="headline">
                  <b>{p.headline.value}</b>
                  <span>{p.headline.label}</span>
                </p>
                <div className="action">
                  <Button aria-haspopup="dialog" onClick={() => setShown(p)} size="sm" variant="glass">
                    {projects.openLabel}
                    <span className="sr-only"> {p.title}</span>
                  </Button>
                </div>
              </LiquidGlass>
            </li>
          ))}
        </ul>
      </div>

      {shown ? (
        <Drawer
          closeLabel={projects.closeLabel}
          eyebrow={shown.roleTag}
          onClose={() => setShown(null)}
          open
          title={shown.title}
        >
          <p className="dw-meta">
            {shown.org} · {shown.period}
          </p>
          <div className="dw-block">
            <h3>{projects.headings.myRole}</h3>
            <p>{shown.myRole}</p>
          </div>
          <div className="dw-block">
            <h3>{projects.headings.problem}</h3>
            <p>{shown.problem}</p>
          </div>
          <div className="dw-block">
            <h3>{projects.headings.decision}</h3>
            <p>{shown.decision}</p>
          </div>
          <div className="dw-block">
            <h3>{projects.headings.work}</h3>
            <ul className="dot-list">
              {shown.work.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
          </div>
          <div className="dw-block">
            <h3>{projects.headings.results}</h3>
            <ul className="dw-results">
              {shown.results.map((r) => (
                <li key={r.label}>
                  <b>{r.value}</b>
                  <span className="label">{r.label}</span>
                  <span className="basis">{r.basis}</span>
                </li>
              ))}
            </ul>
            {shown.note ? <p className="dw-note">{shown.note}</p> : null}
          </div>
          <div className="dw-block">
            <h3>{projects.headings.stack}</h3>
            <ChipGroup items={shown.stack} label={projects.headings.stack} size="sm" variant="accent" />
          </div>
        </Drawer>
      ) : null}
    </section>
  );
}
