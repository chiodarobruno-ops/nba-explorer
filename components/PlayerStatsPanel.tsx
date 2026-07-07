// This component intentionally shows a locked state. Free-tier BallDontLie
// keys have no access to per-game stats or season averages. If you upgrade
// to an ALL-STAR key later, this is the only component that needs real
// data-fetching logic added — nothing else in the app needs to change.
export function PlayerStatsPanel() {
  return (
    <div className="mt-6 rounded-card border border-dashed border-border p-5 bg-surface2 opacity-70">
      <div className="flex items-center gap-2 text-sm font-medium text-textSecondary">
        <span aria-hidden>🔒</span>
        <span>Stats — requires ALL-STAR plan</span>
      </div>
      <p className="text-xs text-textMuted mt-2 max-w-sm">
        Points, rebounds, minutes, steals, and blocks aren&apos;t included on the free
        BallDontLie tier used here. Upgrading your API key unlocks this section.
      </p>
      <a
        href="https://app.balldontlie.io"
        target="_blank"
        rel="noreferrer"
        className="inline-block mt-3 text-xs text-accent hover:underline"
      >
        View plans →
      </a>
    </div>
  );
}
