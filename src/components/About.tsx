import { GraduationCap, Sparkles } from "lucide-react";
import { about, education, highlights } from "../data/content";
import { Corners, Section, Tag } from "./Section";

export function About() {
  return (
    <Section id="about" index="01" eyebrow="About" title={about.headline}>
      <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="reveal space-y-5">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 40)} className="text-base leading-relaxed text-fg-muted">
              {paragraph}
            </p>
          ))}

          <div className="flex flex-wrap gap-2 pt-2">
            {about.focusAreas.map((area) => (
              <Tag key={area}>{area}</Tag>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="reveal group relative rounded-xl border border-line bg-panel p-5 backdrop-blur transition-colors hover:border-accent/40">
            <Corners />
            <div className="flex items-center gap-2.5 text-accent">
              <GraduationCap className="size-4" />
              <p className="font-mono text-[11px] uppercase tracking-[0.2em]">Education</p>
            </div>
            <p className="mt-3 font-display font-semibold text-fg">{education.degree}</p>
            <p className="mt-1 text-sm text-fg-muted">
              {education.school} · {education.location}
            </p>
            <p className="mt-1 font-mono text-xs text-fg-faint">{education.period}</p>
          </div>

          <div className="reveal group relative rounded-xl border border-line bg-panel p-5 backdrop-blur transition-colors hover:border-signal/40">
            <Corners />
            <div className="flex items-center gap-2.5 text-signal">
              <Sparkles className="size-4" />
              <p className="font-mono text-[11px] uppercase tracking-[0.2em]">Highlights</p>
            </div>
            <ul className="mt-3 space-y-3.5">
              {highlights.map((item) => (
                <li key={item.title}>
                  <p className="text-sm font-medium text-fg-body">{item.title}</p>
                  <p className="mt-0.5 text-sm leading-relaxed text-fg-faint">{item.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}
