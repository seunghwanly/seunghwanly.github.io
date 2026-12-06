import { Button } from "@/components/og/button";
import { ChipGroup } from "@/components/og/chip";
import { Icon } from "@/components/og/icon";
import { identity, site } from "@/lib/content";

export function IdentitySection({ nextId }: { nextId: string }) {
  return (
    <section aria-labelledby="identity-name" className="snap" id="identity">
      <div className="snap-inner id-grid">
        <div>
          <h1 className="id-name reveal" id="identity-name" style={{ "--i": 0 } as React.CSSProperties}>
            {site.name}
          </h1>
          <p className="id-role reveal" style={{ "--i": 1 } as React.CSSProperties}>
            {site.role}
          </p>
          <p className="id-intro reveal" style={{ "--i": 2 } as React.CSSProperties}>
            {identity.intro.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </p>
          <div className="id-principles reveal" style={{ "--i": 3 } as React.CSSProperties}>
            <p className="id-principles-label">{identity.principlesLabel}</p>
            <ChipGroup items={identity.principles} label={identity.principlesLabel} variant="glass" />
          </div>
          <div className="id-links reveal" style={{ "--i": 4 } as React.CSSProperties}>
            {identity.links.map((link) => (
              <Button external={link.icon === "github"} href={link.href} key={link.href} variant="glass">
                {link.label}
              </Button>
            ))}
          </div>
        </div>
        <div aria-hidden="true" className="id-art reveal" style={{ "--i": 2 } as React.CSSProperties}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" src="/illustrations/layers.svg" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" src="/illustrations/smartphone.svg" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" src="/illustrations/terminal.svg" />
        </div>
      </div>
      <a className="scroll-hint" href={`#${nextId}`}>
        {identity.scrollHint}
        <Icon name="arrow-right" size={16} />
      </a>
    </section>
  );
}
