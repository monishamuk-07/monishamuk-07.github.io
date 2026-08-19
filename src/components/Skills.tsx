import { skillGroups } from "../data/content";
import { Corners, Section } from "./Section";

export function Skills() {
  return (
    <Section
      id="skills"
      index="04"
      eyebrow="Skills"
      title="The stack behind the automation."
      lead="Revit-side tooling first, with the backend and ML foundations that make the tooling reason well."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group) => (
          <div
            key={group.title}
            className={`reveal group relative rounded-xl border p-5 backdrop-blur transition-colors ${
              group.lead
                ? "border-accent/30 bg-accent/[0.05] hover:border-accent/55 sm:col-span-2 lg:col-span-1"
                : "border-line bg-panel hover:border-accent/35"
            }`}
          >
            <Corners />

            <h3 className={`font-display text-sm font-semibold ${group.lead ? "text-accent" : "text-fg"}`}>
              {group.title}
            </h3>

            <div className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-md border border-line bg-panel-2 px-2.5 py-1.5 text-xs text-fg-body transition-colors hover:border-accent/40 hover:text-fg"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
