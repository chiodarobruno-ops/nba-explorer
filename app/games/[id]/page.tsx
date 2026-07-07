import Link from "next/link";
import { getTeamColors } from "@/lib/teamColors";
import type { Game } from "@/lib/types";

async function getGame(id: string): Promise<Game | null> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
  const res = await fetch(`${baseUrl}/api/games/${id}`, { cache: "no-store" });
  if (!res.ok) return null;
  const data = await res.json();
  return data.data ?? null;
}

export default async function GamePage({ params }: { params: { id: string } }) {
  const game = await getGame(params.id);

  if (!game) {
    return <p className="text-sm text-textMuted">Game not found.</p>;
  }

  const home = getTeamColors(game.home_team.abbreviation);
  const away = getTeamColors(game.visitor_team.abbreviation);

  return (
    <div>
      <p className="text-xs text-textMuted mb-4">
        {game.date} &middot; {game.status}
      </p>

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-card border border-border bg-surface1 p-5 text-center">
          <div
            className="h-1.5 rounded-full mb-3"
            style={{ background: `linear-gradient(90deg, ${away.primary}, ${away.secondary})` }}
          />
          <Link
            href={`/teams/${game.visitor_team.id}`}
            className="text-sm font-medium text-textPrimary hover:underline"
          >
            {game.visitor_team.full_name}
          </Link>
          <div className="text-3xl font-medium text-textPrimary mt-2">
            {game.visitor_team_score}
          </div>
          <div className="text-xs text-textMuted mt-1">Away</div>
        </div>

        <div className="rounded-card border border-border bg-surface1 p-5 text-center">
          <div
            className="h-1.5 rounded-full mb-3"
            style={{ background: `linear-gradient(90deg, ${home.primary}, ${home.secondary})` }}
          />
          <Link
            href={`/teams/${game.home_team.id}`}
            className="text-sm font-medium text-textPrimary hover:underline"
          >
            {game.home_team.full_name}
          </Link>
          <div className="text-3xl font-medium text-textPrimary mt-2">
            {game.home_team_score}
          </div>
          <div className="text-xs text-textMuted mt-1">Home</div>
        </div>
      </div>
    </div>
  );
}
