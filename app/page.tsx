import { CareerTimeline } from "@/components/career-timeline";
import { KeywordGraphCanvas } from "@/components/keyword-graph";
import { palettes } from "@/components/planet";
import { hero, site, timeline } from "@/lib/content";
import { keywordGraph } from "@/lib/keyword-graph";
import type { KeywordGroup } from "@/lib/schema.dto";

const groups = Object.keys(hero.groupLabels) as KeywordGroup[];

export default function HomePage() {
  return (
    <main
      className="site-shell flex min-h-dvh flex-col pb-(--gnb-clearance)"
      id="main-content"
    >
      <section
        aria-labelledby="keywords-title"
        className="flex min-h-dvh flex-col pt-12 md:pt-16"
      >
        <h1 className="text-name text-ink">{site.name}</h1>
        <p className="mt-1 text-headline text-ink-soft">{site.role}</p>

        <div className="mt-8 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
          <div>
            <h2 className="text-card text-ink" id="keywords-title">
              {hero.graphTitle}
            </h2>
            <p className="text-body text-muted">{hero.graphHint}</p>
          </div>
          <ul className="flex w-full list-none flex-wrap gap-x-4 gap-y-1 sm:w-auto">
            {groups.map((group) => (
              <li
                className="flex items-center gap-1.5 text-tag text-ink-soft"
                key={group}
              >
                <span
                  className="size-2.5 rounded-full"
                  style={{
                    background: `linear-gradient(135deg, ${palettes[group][0].light}, ${palettes[group][0].dark})`,
                  }}
                />
                {hero.groupLabels[group]}
              </li>
            ))}
          </ul>
        </div>

        <ul aria-label={hero.graphAriaLabel} className="sr-only">
          {keywordGraph.nodes.map((node) => (
            <li key={node.id}>
              {hero.groupLabels[node.group]} {node.id}
            </li>
          ))}
        </ul>
        <KeywordGraphCanvas
          className="mt-4 min-h-105 flex-1"
          graph={keywordGraph}
        />
      </section>

      <div className="mx-auto mt-24 w-full max-w-(--container-card)">
        <CareerTimeline
          linkLabel={timeline.linkLabel}
          stackLabels={timeline.stackLabels}
          steps={timeline.steps}
          title={timeline.title}
        />
      </div>
    </main>
  );
}
