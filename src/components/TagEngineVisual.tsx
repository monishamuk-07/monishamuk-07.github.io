const quadrants = [
  { x: 20, y: 18, label: "Q1" },
  { x: 232, y: 18, label: "Q2" },
  { x: 20, y: 158, label: "Q3" },
  { x: 232, y: 158, label: "Q4" },
];

const tags = [
  { id: "TAG-01", x: 34, y: 34, path: "M104 45 L140 100" },
  { id: "TAG-02", x: 36, y: 196, path: "M106 207 L142 162" },
  { id: "TAG-03", x: 252, y: 52, path: "M252 63 L219 102" },
  { id: "TAG-04", x: 254, y: 188, path: "M254 199 L221 160" },
];

/**
 * Schematic of the tag alignment engine: detect collision, classify by quadrant,
 * reposition. Colours resolve through theme tokens so it reads in light and dark.
 */
export function TagEngineVisual() {
  return (
    <svg
      viewBox="0 0 360 260"
      role="img"
      aria-label="Schematic showing overlapping Revit tags being detected and repositioned by quadrant"
      className="h-auto w-full"
    >
      <defs>
        <linearGradient id="tagGlow" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.16" />
          <stop offset="100%" stopColor="var(--signal)" stopOpacity="0.06" />
        </linearGradient>
        <marker id="arrow" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 0 L8 4 L0 8 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="0" y="0" width="360" height="260" rx="14" fill="url(#tagGlow)" />
      <rect x="0.5" y="0.5" width="359" height="259" rx="14" fill="none" stroke="var(--line)" />

      <line x1="180" y1="12" x2="180" y2="248" stroke="var(--line-strong)" strokeDasharray="4 6" />
      <line x1="12" y1="130" x2="348" y2="130" stroke="var(--line-strong)" strokeDasharray="4 6" />
      {quadrants.map((q) => (
        <text key={q.label} x={q.x} y={q.y} fill="var(--fg-faint)" fontSize="10" fontFamily="JetBrains Mono, monospace">
          {q.label}
        </text>
      ))}

      {/* host element */}
      <rect x="140" y="96" width="80" height="68" rx="3" fill="var(--panel-solid)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="180" y="134" textAnchor="middle" fill="var(--fg-muted)" fontSize="9" fontFamily="JetBrains Mono, monospace">
        HOST
      </text>

      {/* the collision the engine resolves */}
      <g opacity="0.5">
        <rect x="58" y="60" width="62" height="20" rx="3" fill="var(--panel-solid)" stroke="var(--signal)" strokeDasharray="3 3" />
        <rect x="76" y="70" width="62" height="20" rx="3" fill="var(--panel-solid)" stroke="var(--signal)" strokeDasharray="3 3" />
        <text x="150" y="60" fill="var(--signal)" fontSize="9" fontFamily="JetBrains Mono, monospace">
          collision
        </text>
      </g>

      {tags.map((tag) => (
        <g key={tag.id}>
          <rect x={tag.x} y={tag.y} width="70" height="22" rx="3" fill="var(--panel-solid)" stroke="var(--accent)" />
          <text
            x={tag.x + 35}
            y={tag.y + 15}
            textAnchor="middle"
            fill="var(--fg-body)"
            fontSize="9"
            fontFamily="JetBrains Mono, monospace"
          >
            {tag.id}
          </text>
          <path
            d={tag.path}
            stroke="var(--accent)"
            strokeWidth="1"
            fill="none"
            strokeDasharray="5 4"
            className="dash-flow"
            markerEnd="url(#arrow)"
          />
        </g>
      ))}

      <text x="18" y="248" fill="var(--fg-faint)" fontSize="9" fontFamily="JetBrains Mono, monospace">
        detect → classify → optimise → place
      </text>
    </svg>
  );
}
