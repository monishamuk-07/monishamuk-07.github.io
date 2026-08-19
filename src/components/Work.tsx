import { ArrowUpRight } from "lucide-react";
import { archiveProjects, featuredProjects } from "../data/content";
import { TagEngineVisual } from "./TagEngineVisual";
import { Corners, Section, Tag } from "./Section";

const [flagship, ...otherFeatured] = featuredProjects;

export function Work() {
  return (
    <Section
      id="work"
      index="03"
      eyebrow="Work"
      title="Systems that make a decision, not just a script that clicks."
      lead="The current flagship build, two shipped AI systems, and an archive of earlier ML and data work."
    >
      <article className="reveal group relative grid gap-8 rounded-xl border border-line bg-panel p-6 backdrop-blur transition-colors hover:border-accent/40 sm:p-8 lg:grid-cols-[1fr_0.85fr] lg:items-center">
        <Corners />

        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-signal/35 bg-signal/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-signal">
            <span className="size-1 rounded-full bg-signal" />
            {flagship.status}
          </span>

          <h3 className="mt-4 font-display text-2xl font-semibold leading-snug text-fg">{flagship.title}</h3>
          <p className="mt-3 text-base leading-relaxed text-fg-muted">{flagship.summary}</p>

          <ul className="mt-5 space-y-2.5">
            {flagship.points.map((point) => (
              <li key={point.slice(0, 40)} className="flex gap-2.5 text-sm leading-relaxed text-fg-muted">
                <span className="mt-2 size-1 shrink-0 rounded-full bg-signal/80" />
                {point}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-2">
            {flagship.stack.map((item) => (
              <Tag key={item}>{item}</Tag>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-line bg-panel-2 p-4">
          <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-fg-faint">how it works</p>
          <TagEngineVisual />
        </div>
      </article>

      <div className="mt-5 grid gap-5 md:grid-cols-2">
        {otherFeatured.map((project) => (
          <article
            key={project.title}
            className="reveal group relative flex flex-col rounded-xl border border-line bg-panel p-6 backdrop-blur transition-colors hover:border-accent/40"
          >
            <Corners />

            <span className="w-fit rounded-full border border-line bg-panel-2 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
              {project.status}
            </span>

            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-fg">{project.title}</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-fg-muted">{project.summary}</p>

            <ul className="mt-4 flex-1 space-y-2">
              {project.points.map((point) => (
                <li key={point.slice(0, 40)} className="flex gap-2.5 text-sm leading-relaxed text-fg-faint">
                  <span className="mt-2 size-1 shrink-0 rounded-full bg-signal/70" />
                  {point}
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-2 border-t border-line pt-5">
              {project.stack.map((item) => (
                <Tag key={item}>{item}</Tag>
              ))}
            </div>

            {project.href ? (
              <a
                href={project.href}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex w-fit items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-accent transition-colors hover:text-fg"
              >
                View repository
                <ArrowUpRight className="size-3.5" />
              </a>
            ) : null}
          </article>
        ))}
      </div>

      <div className="mt-16">
        <div className="reveal flex items-center gap-3">
          <h3 className="font-mono text-xs uppercase tracking-[0.25em] text-fg-faint">Archive — earlier AI/ML work</h3>
          <span className="h-px flex-1 rule-out" />
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {archiveProjects.map((project) => {
            const Wrapper = project.href ? "a" : "div";
            return (
              <Wrapper
                key={project.title}
                {...(project.href ? { href: project.href, target: "_blank", rel: "noreferrer" } : {})}
                className="reveal group relative flex flex-col rounded-xl border border-line bg-panel-2 p-5 backdrop-blur transition-all hover:-translate-y-0.5 hover:border-accent/40"
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-accent">{project.status}</p>
                  {project.href ? (
                    <ArrowUpRight className="size-4 shrink-0 text-fg-faint transition-colors group-hover:text-accent" />
                  ) : null}
                </div>
                <h4 className="mt-2.5 font-display text-sm font-semibold leading-snug text-fg">{project.title}</h4>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-fg-muted">{project.summary}</p>
                <p className="mt-4 font-mono text-[10px] text-fg-faint">{project.stack.join(" · ")}</p>
              </Wrapper>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
