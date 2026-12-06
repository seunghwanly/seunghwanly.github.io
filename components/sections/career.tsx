import { Icon } from "@/components/og/icon";
import { LiquidGlass } from "@/components/og/liquid-glass";
import { career } from "@/lib/content";

export function CareerSection() {
  return (
    <section aria-labelledby="career-title" className="snap" id="career">
      <div className="snap-inner">
        <header className="section-head">
          <h2 className="section-title reveal" id="career-title">
            {career.title}
          </h2>
          <p className="section-lede reveal" style={{ "--i": 1 } as React.CSSProperties}>
            {career.lede}
          </p>
        </header>
        <div className="career-grid">
          <div className="reveal" style={{ "--i": 2 } as React.CSSProperties}>
            <LiquidGlass className="career-card" padding="s" shape={1}>
              <ol className="career-list">
                {career.items.map((item) => (
                  <li key={item.org}>
                    <p className="meta">
                      <span className="period">{item.period}</span>
                      <span>{item.role}</span>
                    </p>
                    <h3>{item.org}</h3>
                    <p className="summary">{item.summary}</p>
                    <ul className="dot-list">
                      {item.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </LiquidGlass>
          </div>
          <div className="reveal" style={{ "--i": 3 } as React.CSSProperties}>
            <LiquidGlass className="activities" padding="s" shape={2}>
              <h3>{career.activitiesTitle}</h3>
              <ul className="activity-list">
                {career.activities.map((a) => (
                  <li key={a.title}>
                    <span className="period">{a.period}</span>
                    {a.href ? (
                      <a className="title" href={a.href} rel="noreferrer" target="_blank">
                        {a.title}
                        <Icon name="arrow-up-right" size={16} />
                      </a>
                    ) : (
                      <span className="title">{a.title}</span>
                    )}
                    <p>{a.summary}</p>
                  </li>
                ))}
              </ul>
            </LiquidGlass>
          </div>
        </div>
      </div>
    </section>
  );
}
