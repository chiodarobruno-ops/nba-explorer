import Link from "next/link";
import { getTeamColors } from "@/lib/teamColors";
import { PlayerStatsPanel } from "@/components/PlayerStatsPanel";
import type { Player } from "@/lib/types";

async function getPlayer(id: string): Promise<Player | null> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
  const res = await fetch(`${baseUrl}/api/players/${id}`, { cache: "no-store" });
  if (!res.ok) return null;
  const data = await res.json();
  return data.data ?? null;
}

function Field({ label, value }: { label: string; value: string | number | null | undefined }) {
  return (
    <div>
      <div className="text-[11px] uppercase tracking-wide text-textMuted">{label}</div>
      <div className="text-sm text-textPrimary mt-0.5">{value ?? "—"}</div>
    </div>
  );
}

export default async function PlayerPage({ params }: { params: { id: string } }) {
  const player = await getPlayer(params.id);

  if (!player) {
    return <p className="text-sm text-textMuted">Player not found.</p>;
  }

  const colors = player.team ? getTeamColors(player.team.abbreviation) : null;

  return (
    <div>
      {colors && (
        <div
          className="h-2 rounded-full mb-4"
          style={{ background: `linear-gradient(90deg, ${colors.primary}, ${colors.secondary})` }}
        />
      )}
      <h1 className="text-2xl font-medium text-textPrimary">
        {player.first_name} {player.last_name}
      </h1>
      {player.team && (
        <Link href={`/teams/${player.team.id}`} className="text-sm text-textSecondary hover:underline">
          {player.team.full_name}
        </Link>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-5 mt-6 rounded-card border border-border bg-surface1 p-5">
        <Field label="Position" value={player.position} />
        <Field label="Jersey #" value={player.jersey_number} />
        <Field label="Height" value={player.height} />
        <Field label="Weight" value={player.weight ? `${player.weight} lb` : null} />
        <Field label="College" value={player.college} />
        <Field label="Country" value={player.country} />
        <Field
          label="Draft"
          value={
            player.draft_year
              ? `${player.draft_year} · Round ${player.draft_round ?? "—"}, Pick ${
                  player.draft_number ?? "—"
                }`
              : "Undrafted / unknown"
          }
        />
      </div>

      <PlayerStatsPanel />
    </div>
  );
}
