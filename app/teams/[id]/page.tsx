import Link from "next/link";
import { getTeamColors } from "@/lib/teamColors";
import type { ListResponse, Player, Team } from "@/lib/types";

async function getTeam(id: string): Promise<Team | null> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
  const res = await fetch(`${baseUrl}/api/teams/${id}`, { cache: "no-store" });
  if (!res.ok) return null;
  const data = await res.json();
  return data.data ?? null;
}

async function getRoster(id: string): Promise<Player[]> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
  const res = await fetch(`${baseUrl}/api/players?team_id=${id}`, { cache: "no-store" });
  if (!res.ok) return [];
  const data: ListResponse<Player> = await res.json();
  return data.data ?? [];
}

export default async function TeamPage({ params }: { params: { id: string } }) {
  const team = await getTeam(params.id);
  const roster = team ? await getRoster(params.id) : [];

  if (!team) {
    return <p className="text-sm text-textMuted">Team not found.</p>;
  }

  const colors = getTeamColors(team.abbreviation);

  return (
    <div>
      <div
        className="h-2 rounded-full mb-4"
        style={{ background: `linear-gradient(90deg, ${colors.primary}, ${colors.secondary})` }}
      />
      <h1 className="text-2xl font-medium text-textPrimary">{team.full_name}</h1>
      <p className="text-sm text-textSecondary mt-1">
        {team.conference}ern Conference &middot; {team.division} Division
      </p>

      <h2 className="text-sm font-medium text-textSecondary mt-8 mb-3">Roster</h2>
      {roster.length === 0 ? (
        <p className="text-sm text-textMuted">No roster data available right now.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {roster.map((p) => (
            <Link
              key={p.id}
              href={`/players/${p.id}`}
              className="flex items-center justify-between p-3 rounded-card border border-border bg-surface1 hover:opacity-90 transition-opacity"
            >
              <span className="text-sm text-textPrimary">
                {p.first_name} {p.last_name}
              </span>
              <span className="text-xs text-textMuted">{p.position || "—"}</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
