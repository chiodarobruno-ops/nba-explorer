import { TeamCard } from "@/components/TeamCard";
import type { ListResponse, Team } from "@/lib/types";

async function getTeams(): Promise<Team[]> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
  const res = await fetch(`${baseUrl}/api/teams`, { cache: "no-store" });
  if (!res.ok) return [];
  const data: ListResponse<Team> = await res.json();
  return data.data ?? [];
}

export default async function HomePage() {
  const teams = await getTeams();
  const east = teams.filter((t) => t.conference === "East");
  const west = teams.filter((t) => t.conference === "West");

  return (
    <div>
      <div className="text-center py-8 mb-4">
        <h1 className="text-[34px] font-medium leading-tight text-textPrimary tracking-tight">
          Every team.
          <br />
          One place to explore.
        </h1>
        <p className="text-sm text-textSecondary max-w-md mx-auto mt-3">
          Rosters, player profiles, and schedules for all 30 teams. Stats unlock with an
          ALL-STAR key.
        </p>
      </div>

      {teams.length === 0 && (
        <p className="text-center text-sm text-textMuted py-12">
          Couldn&apos;t load teams. Check that BALLDONTLIE_API_KEY is set in .env.local.
        </p>
      )}

      {east.length > 0 && (
        <>
          <div className="text-[13px] font-medium text-textSecondary mb-2">Eastern conference</div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
            {east.map((t) => (
              <TeamCard key={t.id} team={t} />
            ))}
          </div>
        </>
      )}

      {west.length > 0 && (
        <>
          <div className="text-[13px] font-medium text-textSecondary mb-2">Western conference</div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {west.map((t) => (
              <TeamCard key={t.id} team={t} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
