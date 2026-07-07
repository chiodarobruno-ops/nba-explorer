import Link from "next/link";
import { getTeamColors } from "@/lib/teamColors";
import type { Team } from "@/lib/types";

export function TeamCard({ team }: { team: Team }) {
  const colors = getTeamColors(team.abbreviation);

  return (
    <Link
      href={`/teams/${team.id}`}
      className="block rounded-card overflow-hidden border border-border bg-surface1 hover:opacity-90 transition-opacity"
    >
      <div
        className="h-1.5"
        style={{ background: `linear-gradient(90deg, ${colors.primary}, ${colors.secondary})` }}
      />
      <div className="p-3.5">
        <div className="text-[15px] font-medium text-textPrimary">{team.name}</div>
        <div className="text-xs text-textSecondary mt-0.5">{team.city}</div>
        <span className="inline-block mt-2.5 text-[11px] px-2 py-0.5 rounded bg-surface2 text-textMuted">
          {team.division}
        </span>
      </div>
    </Link>
  );
}
