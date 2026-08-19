/** Page-wide atmosphere: drifting aurora, blueprint grid, film grain. */
export function Backdrop() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-bg" />

      <div
        className="aurora-a absolute -top-1/4 left-[8%] h-[55vmax] w-[55vmax] rounded-full blur-[110px]"
        style={{ background: "radial-gradient(circle, var(--aurora-1), transparent 68%)" }}
      />
      <div
        className="aurora-b absolute -right-[12%] top-[18%] h-[48vmax] w-[48vmax] rounded-full blur-[120px]"
        style={{ background: "radial-gradient(circle, var(--aurora-3), transparent 68%)" }}
      />
      <div
        className="aurora-a absolute bottom-[-15%] left-[28%] h-[42vmax] w-[42vmax] rounded-full blur-[130px]"
        style={{ background: "radial-gradient(circle, var(--aurora-2), transparent 70%)" }}
      />

      <div className="grid-lines absolute inset-0 [mask-image:radial-gradient(ellipse_85%_75%_at_50%_35%,black,transparent)]" />

      <div className="absolute inset-x-0 top-0 h-[6vh] overflow-hidden">
        <div
          className="scanline h-px w-full"
          style={{ background: "linear-gradient(to right, transparent, var(--accent), transparent)", opacity: 0.35 }}
        />
      </div>

      <div className="noise absolute inset-0" />
    </div>
  );
}
