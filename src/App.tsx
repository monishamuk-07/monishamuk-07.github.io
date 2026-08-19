import { Backdrop } from "./components/Backdrop";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { ExperienceSection } from "./components/ExperienceSection";
import { Work } from "./components/Work";
import { Skills } from "./components/Skills";
import { Contact } from "./components/Contact";
import { profile } from "./data/content";

export default function App() {
  return (
    <div className="min-h-screen">
      <Backdrop />
      <Nav />

      <main>
        <Hero />
        <About />
        <ExperienceSection />
        <Work />
        <Skills />
        <Contact />
      </main>

      <footer className="relative py-8">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px rule-out" />
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-3 px-5 text-xs text-fg-faint sm:flex-row sm:px-8">
          <p>
            © {new Date().getFullYear()} {profile.name}
          </p>
          <p className="font-mono">
            {profile.role} | {profile.roleSecondary}
          </p>
        </div>
      </footer>
    </div>
  );
}
