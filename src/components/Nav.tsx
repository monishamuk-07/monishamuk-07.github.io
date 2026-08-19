import { useEffect, useState } from "react";
import { Menu, X, FileText, Sun, Moon } from "lucide-react";
import { navLinks, profile } from "../data/content";
import { useTheme } from "../hooks/useTheme";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);
  const { theme, toggle } = useTheme();

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(window.scrollY > 24);
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "border-b border-line bg-bg/80 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="relative flex size-8 items-center justify-center rounded-md border border-accent/40 bg-accent/10 font-mono text-sm font-semibold text-accent">
            M
            <span className="absolute inset-0 rounded-md bg-accent/25 blur-md" aria-hidden="true" />
          </span>
          <span className="font-display text-sm font-semibold tracking-tight text-fg">
            Monisha<span className="text-fg-faint"> / AI &amp; BIM Automation</span>
          </span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-2 text-sm text-fg-muted transition-colors hover:bg-panel hover:text-fg"
            >
              {link.label}
            </a>
          ))}

          <ThemeToggle theme={theme} onToggle={toggle} />

          <a
            href={profile.resumeFile}
            target="_blank"
            rel="noreferrer"
            className="ml-1 inline-flex items-center gap-2 rounded-md border border-accent/40 bg-accent/10 px-3.5 py-2 text-sm font-medium text-accent transition-colors hover:bg-accent/20"
          >
            <FileText className="size-4" />
            Résumé
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle theme={theme} onToggle={toggle} />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="rounded-md border border-line p-2 text-fg-body"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {open ? (
        <div className="border-t border-line bg-bg/95 px-5 pb-5 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-1 pt-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2.5 text-sm text-fg-body transition-colors hover:bg-panel hover:text-fg"
              >
                {link.label}
              </a>
            ))}
            <a
              href={profile.resumeFile}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex items-center gap-2 rounded-md border border-accent/40 bg-accent/10 px-3 py-2.5 text-sm font-medium text-accent"
            >
              <FileText className="size-4" />
              Résumé
            </a>
          </div>
        </div>
      ) : null}

      <div
        className="h-px origin-left bg-gradient-to-r from-accent to-signal transition-transform duration-150 ease-out"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />
    </header>
  );
}

function ThemeToggle({ theme, onToggle }: { theme: string; onToggle: () => void }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
      title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
      className="group relative flex size-9 items-center justify-center overflow-hidden rounded-md border border-line bg-panel text-fg-muted transition-colors hover:border-accent/50 hover:text-accent"
    >
      <Sun
        className={`absolute size-4 transition-all duration-400 ${
          theme === "dark" ? "translate-y-0 rotate-0 opacity-100" : "-translate-y-6 rotate-90 opacity-0"
        }`}
      />
      <Moon
        className={`absolute size-4 transition-all duration-400 ${
          theme === "light" ? "translate-y-0 rotate-0 opacity-100" : "translate-y-6 -rotate-90 opacity-0"
        }`}
      />
    </button>
  );
}
