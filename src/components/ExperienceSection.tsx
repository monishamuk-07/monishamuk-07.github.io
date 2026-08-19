import { experience } from "../data/content";
import { Corners, Section, Tag } from "./Section";

export function ExperienceSection() {
  return (
    <Section
      id="experience"
      index="02"
      eyebrow="Experience"
      title="Three years of shipping automation, most recently inside Revit."
      lead="From deep learning OCR on a steel plant floor to a pyRevit extension that resolves tag collisions on its own."
    >
      <ol className="relative space-y-8 pl-6 sm:pl-8">
        <span
          className="pointer-events-none absolute inset-y-0 left-0 w-px"
          style={{ background: "linear-gradient(to bottom, transparent, var(--line-strong) 12%, var(--line-strong) 88%, transparent)" }}
          aria-hidden="true"
        />

        {experience.map((job) => (
          <li key={`${job.company}-${job.period}`} className="reveal relative">
            <span
              className={`absolute -left-[31px] top-6 flex size-3 rounded-full sm:-left-[39px] ${
                job.current ? "bg-accent shadow-[0_0_0_4px_var(--bg),0_0_16px_2px_var(--accent)]" : "bg-line-strong shadow-[0_0_0_4px_var(--bg)]"
              }`}
            >
              {job.current ? <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" /> : null}
            </span>

            <div className="group relative rounded-xl border border-line bg-panel p-5 backdrop-blur transition-colors hover:border-accent/40 sm:p-6">
              <Corners />

              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="font-display text-lg font-semibold text-fg">
                  {job.role}
                  <span className="text-accent"> · {job.company}</span>
                </h3>
                <p className="font-mono text-xs text-fg-faint">{job.period}</p>
              </div>
              <p className="mt-1 text-sm text-fg-faint">{job.location}</p>

              <ul className="mt-4 space-y-2.5">
                {job.points.map((point) => (
                  <li key={point.slice(0, 40)} className="flex gap-3 text-sm leading-relaxed text-fg-muted">
                    <span className="mt-2 size-1 shrink-0 rounded-full bg-accent/70" />
                    {point}
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                {job.stack.map((item) => (
                  <Tag key={item}>{item}</Tag>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
