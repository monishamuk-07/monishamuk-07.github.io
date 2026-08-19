# Monisha Mukherjee — Portfolio

Personal portfolio site, rebuilt from the `MonishaMukherjee_BIM_Automation_Engineer` résumé.
Heading is **AI Engineer | BIM Automation Engineer**, with the AI/ML track kept as prominent as the BIM one.

Stack: Vite + React 19 + TypeScript + Tailwind CSS v4 + lucide-react.

## Theming

Light and dark are driven by a `data-theme` attribute on `<html>`. An inline script in
`index.html` resolves the theme before first paint (saved choice → OS preference → dark), so there
is no flash. `src/hooks/useTheme.ts` owns the toggle and writes `localStorage.theme`; until the user
toggles explicitly, the OS preference stays in charge and live `prefers-color-scheme` changes follow.

All colour lives in semantic tokens at the top of `src/index.css` (`--bg`, `--panel`, `--fg`,
`--fg-muted`, `--accent`, `--signal`, `--ok`, …), exposed to Tailwind through `@theme inline` as
`bg-bg`, `text-fg-muted`, `border-line` and friends. **No component uses a raw hex or a `dark:`
variant** — retheming means editing those two token blocks and nothing else. Both palettes are
tuned so every text/background pair clears WCAG AA (4.5:1).

## Run locally

```bash
npm install
npm run dev
```

```bash
npm run build
```

## Where the content lives

Everything text-based is in one file — **`src/data/content.ts`**. Editing that file updates the whole
site; no component needs touching.

| Export | Drives |
| --- | --- |
| `profile` | Name, role, tagline, contact details, résumé path |
| `heroStats` | The three cards under the hero diagram |
| `about` | About paragraphs + focus-area chips |
| `experience` | Experience timeline (4 roles) |
| `featuredProjects` | The 3 featured project cards |
| `archiveProjects` | The 8-card "Archive" grid of earlier AI/ML work |
| `skillGroups` | Skills section (first two groups are highlighted) |
| `education`, `highlights` | Sidebar cards in About |
| `navLinks` | Nav items |

## Updating the résumé

Drop the new PDF into `public/` and point `profile.resumeFile` at it, e.g.
`"/MonishaMukherjee_BIM_Automation_Engineer.pdf"`. All four download buttons read that one value.

## Components

- `Nav` — sticky header, blurs on scroll, scroll-progress bar, theme toggle, mobile menu
- `Hero` — headline, portrait with HUD frame, open-to-work badges
- `TagEngineVisual` — SVG schematic of the tag alignment engine (detect → classify → optimise → place)
- `About`, `ExperienceSection`, `Work`, `Skills`, `Contact`
- `Backdrop` — fixed atmosphere layer: drifting aurora, blueprint grid, scanline, film grain
- `Section` — shared section shell (numbered `[01]` eyebrow) + `useReveal` scroll-in animation
- `Corners` — HUD corner brackets that fade in on card hover
- `BrandIcons` — GitHub/LinkedIn marks (lucide-react v1 dropped brand icons)

Motion respects `prefers-reduced-motion` — every animation and transition collapses to ~0s.

## Deploy

**Vercel / Netlify** — push this folder to a GitHub repo and import it. Build command `npm run build`,
output directory `dist`. Both auto-detect Vite.

**Any static host** — run `npm run build` and upload `dist/`.
