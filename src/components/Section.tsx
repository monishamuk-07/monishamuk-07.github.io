import { useEffect, useRef, type ReactNode } from "react";

export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const targets = node.querySelectorAll<HTMLElement>(".reveal");
    if (!targets.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.05 },
    );

    targets.forEach((target, index) => {
      target.style.animationDelay = `${Math.min(index, 6) * 70}ms`;
      observer.observe(target);
    });

    return () => observer.disconnect();
  }, []);

  return ref;
}

type SectionProps = {
  id: string;
  index: string;
  eyebrow: string;
  title: ReactNode;
  lead?: string;
  children: ReactNode;
};

export function Section({ id, index, eyebrow, title, lead, children }: SectionProps) {
  const ref = useReveal<HTMLElement>();

  return (
    <section id={id} ref={ref} className="relative py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px rule-out" />

      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="reveal max-w-3xl">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[11px] font-medium tracking-[0.2em] text-accent">[{index}]</span>
            <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-fg-muted">{eyebrow}</span>
            <span className="h-px flex-1 rule-out" />
          </div>

          <h2 className="mt-5 font-display text-3xl font-bold leading-[1.15] tracking-tight text-fg sm:text-4xl">
            {title}
          </h2>
          {lead ? <p className="mt-4 text-base leading-relaxed text-fg-muted sm:text-lg">{lead}</p> : null}
        </div>

        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full border border-line bg-panel-2 px-3 py-1 font-mono text-[11px] tracking-wide text-fg-body">
      {children}
    </span>
  );
}

/** Thin corner brackets — the HUD detail that reads as "instrument panel". */
export function Corners({ className = "" }: { className?: string }) {
  const base = "pointer-events-none absolute size-3 border-accent/45 opacity-0 transition-opacity duration-300 group-hover:opacity-100";
  return (
    <span className={className} aria-hidden="true">
      <span className={`${base} left-2 top-2 border-l border-t`} />
      <span className={`${base} right-2 top-2 border-r border-t`} />
      <span className={`${base} bottom-2 left-2 border-b border-l`} />
      <span className={`${base} bottom-2 right-2 border-b border-r`} />
    </span>
  );
}
