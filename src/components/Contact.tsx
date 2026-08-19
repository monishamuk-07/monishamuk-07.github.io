import { FileText, Mail, MapPin, Phone } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { profile } from "../data/content";
import { Corners, Section } from "./Section";

const channels = [
  { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { icon: Phone, label: "Phone", value: profile.phone, href: `tel:${profile.phoneHref}` },
  { icon: LinkedinIcon, label: "LinkedIn", value: profile.linkedinLabel, href: profile.linkedin },
  { icon: GithubIcon, label: "GitHub", value: profile.githubLabel, href: profile.github },
];

export function Contact() {
  return (
    <Section
      id="contact"
      index="05"
      eyebrow="Contact"
      title="Have a Revit workflow that still runs on manual review?"
      lead="Currently open to work. Happy to talk about pyRevit tooling, BIM compliance automation, or AI agents in a production pipeline."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {channels.map((channel) => (
          <a
            key={channel.label}
            href={channel.href}
            {...(channel.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
            className="reveal group relative flex items-center gap-4 rounded-xl border border-line bg-panel p-5 backdrop-blur transition-all hover:-translate-y-0.5 hover:border-accent/45"
          >
            <Corners />

            <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-line bg-panel-2 text-accent transition-shadow group-hover:shadow-[0_0_18px_-4px_var(--accent)]">
              <channel.icon className="size-4" />
            </span>
            <span className="min-w-0">
              <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-fg-faint">
                {channel.label}
              </span>
              <span className="mt-1 block truncate text-sm text-fg-body group-hover:text-fg">{channel.value}</span>
            </span>
          </a>
        ))}
      </div>

      <div className="reveal mt-6 flex flex-col items-start justify-between gap-5 rounded-xl border border-accent/30 bg-accent/[0.05] p-6 backdrop-blur sm:flex-row sm:items-center">
        <div>
          <p className="flex items-center gap-2 text-sm text-fg-body">
            <MapPin className="size-4 text-accent" />
            {profile.location}
          </p>
          <p className="mt-2 text-sm text-fg-muted">Full experience, projects and stack are in the résumé.</p>
        </div>
        <a
          href={profile.resumeFile}
          target="_blank"
          rel="noreferrer"
          className="group relative inline-flex shrink-0 items-center gap-2 overflow-hidden rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-accent-contrast shadow-[0_0_24px_-6px_var(--accent)] transition-shadow hover:shadow-[0_0_32px_-4px_var(--accent)]"
        >
          <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
          <FileText className="relative size-4" />
          <span className="relative">Download résumé</span>
        </a>
      </div>
    </Section>
  );
}
