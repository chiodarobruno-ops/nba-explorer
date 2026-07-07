"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getTeamColors } from "@/lib/teamColors";
import type { Game, ListResponse } from "@/lib/types";

export default function GamesPage() {
  const [games, setGames] = useState<Game[]>([]);
  const [date, setDate] = useState("");
  const [cursor, setCursor] = useState<number | null | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function load(reset: boolean) {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (date) params.set("date", date);
      if (!reset && cursor) params.set("cursor", String(cursor));

      const res = await fetch(`/api/games?${params.toString()}`);
      const data = await res.json();

      if (!res.ok) {
        setError(
          res.status === 429
            ? "Rate limit reached — please wait a moment and try again."
            : data.message || "Something went wrong."
        );
        setLoading(false);
        return;
      }

      const list: ListResponse<Game> = data;
      setGames((prev) => (reset ? list.data : [...prev, ...list.data]));
      setCursor(list.meta?.next_cursor ?? null);
    } catch {
      setError("Something went wrong.");
    }
    setLoading(false);
  }

  useEffect(() => {
    load(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div>
      <h1 className="text-xl font-medium text-textPrimary mb-4">Games</h1>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          setCursor(undefined);
          load(true);
        }}
        className="flex gap-2 mb-5"
      >
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="rounded-card border border-border bg-surface1 px-3 py-2 text-sm text-textPrimary focus:outline-none focus:ring-1 focus:ring-accent"
        />
        <button
          type="submit"
          className="px-4 py-2 rounded-card bg-accent text-white text-sm font-medium"
        >
          Filter
        </button>
        {date && (
          <button
            type="button"
            onClick={() => {
              setDate("");
              setCursor(undefined);
              load(true);
            }}
            className="px-3 py-2 text-sm text-textSecondary hover:text-textPrimary"
          >
            Clear
          </button>
        )}
      </form>

      {error && <p className="text-sm text-textMuted mb-4">{error}</p>}

      <div className="flex flex-col gap-2">
        {games.map((g) => {
          const home = getTeamColors(g.home_team.abbreviation);
          const away = getTeamColors(g.visitor_team.abbreviation);
          return (
            <Link
              key={g.id}
              href={`/games/${g.id}`}
              className="rounded-card border border-border bg-surface1 p-3.5 hover:opacity-90 transition-opacity"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ background: away.primary }}
                    aria-hidden
                  />
                  <span className="text-sm text-textPrimary">
                    {g.visitor_team.full_name}
                  </span>
                  <span className="text-sm text-textMuted">{g.visitor_team_score}</span>
                </div>
                <span className="text-xs text-textMuted">@</span>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-textMuted">{g.home_team_score}</span>
                  <span className="text-sm text-textPrimary">{g.home_team.full_name}</span>
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ background: home.primary }}
                    aria-hidden
                  />
                </div>
              </div>
              <div className="text-xs text-textMuted mt-1.5">
                {g.date} &middot; {g.status}
              </div>
            </Link>
          );
        })}
      </div>

      {games.length === 0 && !loading && (
        <p className="text-sm text-textMuted py-8 text-center">No games found for this filter.</p>
      )}

      {cursor !== null && games.length > 0 && (
        <button
          onClick={() => load(false)}
          disabled={loading}
          className="mt-5 w-full text-sm text-textSecondary border border-border rounded-card py-2 hover:text-textPrimary transition-colors disabled:opacity-50"
        >
          {loading ? "Loading..." : "Load more"}
        </button>
      )}
    </div>
  );
}
