import { ArrowRight, FileText, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { heroStats, profile } from "../data/content";
import { useReveal } from "./Section";

export function Hero() {
  const ref = useReveal<HTMLElement>();

  return (
    <section id="top" ref={ref} className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <div className="reveal flex flex-wrap items-center gap-2.5">
            {profile.openToWork ? (
              <span className="relative inline-flex items-center gap-2 rounded-full border border-ok/40 bg-ok/10 px-3 py-1.5 font-mono text-[11px] font-medium tracking-wide text-ok">
                <span className="relative flex size-1.5">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-ok opacity-75" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-ok" />
                </span>
                Open to work
              </span>
            ) : null}
            <span className="inline-flex items-center rounded-full border border-line bg-panel px-3 py-1.5 font-mono text-[11px] tracking-wide text-fg-muted">
              AI Developer @ Ecliptiko · {profile.location}
            </span>
          </div>

          <h1 className="reveal mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight text-fg sm:text-5xl lg:text-6xl">
            {profile.name}
          </h1>

          <p className="reveal mt-3 font-display text-2xl font-bold leading-tight tracking-tight sm:text-3xl lg:text-[2.1rem]">
            <span className="text-glow">{profile.role}</span>
            <span className="mx-2.5 font-light text-line-strong">|</span>
            <span className="text-glow">{profile.roleSecondary}</span>
          </p>

          <p className="reveal mt-4 font-mono text-sm tracking-wide text-accent sm:text-base">{profile.tagline}</p>

          <p className="reveal mt-6 max-w-xl text-base leading-relaxed text-fg-muted sm:text-lg">{profile.intro}</p>

          <div className="reveal mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-accent-contrast shadow-[0_0_24px_-6px_var(--accent)] transition-all hover:shadow-[0_0_32px_-4px_var(--accent)]"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              <span className="relative">See the work</span>
              <ArrowRight className="relative size-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href={profile.resumeFile}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-line bg-panel px-5 py-3 text-sm font-semibold text-fg-body backdrop-blur transition-colors hover:border-accent/50 hover:text-fg"
            >
              <FileText className="size-4" />
              Download résumé
            </a>
          </div>

          <div className="reveal mt-8 flex items-center gap-4 text-fg-faint">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="transition-colors hover:text-accent">
              <GithubIcon className="size-5" />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="transition-colors hover:text-accent">
              <LinkedinIcon className="size-5" />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Email" className="transition-colors hover:text-accent">
              <Mail className="size-5" />
            </a>
          </div>
        </div>

        <div className="reveal">
          <div className="group relative mx-auto w-full max-w-[320px] sm:max-w-[380px]">
            <div
              className="pointer-events-none absolute -inset-4 rounded-[32px] opacity-70 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
              style={{ background: "conic-gradient(from 140deg, var(--aurora-1), var(--aurora-3), var(--aurora-2), var(--aurora-1))" }}
            />

            <div className="relative overflow-hidden rounded-2xl border border-line bg-panel-solid">
              <img
                src={profile.photo}
                alt={profile.photoAlt}
                width={694}
                height={901}
                className="aspect-3/4 w-full object-cover object-top"
              />

              {/* HUD overlay — reads as a viewport onto the subject, not a frame around it */}
              <div className="pointer-events-none absolute inset-0">
                <div
                  className="absolute inset-x-0 bottom-0 h-32"
                  style={{ background: "linear-gradient(to top, var(--bg), transparent)" }}
                />
                <span className="absolute left-3 top-3 size-4 border-l border-t border-accent/60" />
                <span className="absolute right-3 top-3 size-4 border-r border-t border-accent/60" />
                <span className="absolute bottom-3 left-3 size-4 border-b border-l border-accent/60" />
                <span className="absolute bottom-3 right-3 size-4 border-b border-r border-accent/60" />
              </div>

              {profile.openToWork ? (
                <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full border border-ok/45 bg-bg/85 px-3 py-1.5 font-mono text-[11px] font-medium text-ok backdrop-blur">
                  <span className="size-1.5 rounded-full bg-ok" />
                  Open to work
                </span>
              ) : null}
            </div>
          </div>

          <dl className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {heroStats.map((stat) => (
              <div
                key={stat.value}
                className="reveal rounded-xl border border-line bg-panel px-4 py-3 backdrop-blur transition-colors hover:border-accent/40"
              >
                <dt className="font-mono text-sm font-semibold text-fg">{stat.value}</dt>
                <dd className="mt-1 text-xs leading-snug text-fg-faint">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
