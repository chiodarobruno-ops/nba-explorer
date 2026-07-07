"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { ListResponse, Player } from "@/lib/types";

export default function PlayersPage() {
  const [players, setPlayers] = useState<Player[]>([]);
  const [search, setSearch] = useState("");
  const [cursor, setCursor] = useState<number | null | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function load(reset: boolean) {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (search) params.set("search", search);
      if (!reset && cursor) params.set("cursor", String(cursor));

      const res = await fetch(`/api/players?${params.toString()}`);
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

      const list: ListResponse<Player> = data;
      setPlayers((prev) => (reset ? list.data : [...prev, ...list.data]));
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
      <h1 className="text-xl font-medium text-textPrimary mb-4">Players</h1>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setCursor(undefined);
          load(true);
        }}
        className="flex gap-2 mb-5"
      >
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search player name..."
          className="flex-1 rounded-card border border-border bg-surface1 px-3 py-2 text-sm text-textPrimary placeholder:text-textMuted focus:outline-none focus:ring-1 focus:ring-accent"
        />
        <button
          type="submit"
          className="px-4 py-2 rounded-card bg-accent text-white text-sm font-medium"
        >
          Search
        </button>
      </form>

      {error && <p className="text-sm text-textMuted mb-4">{error}</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {players.map((p) => (
          <Link
            key={p.id}
            href={`/players/${p.id}`}
            className="flex items-center justify-between p-3 rounded-card border border-border bg-surface1 hover:opacity-90 transition-opacity"
          >
            <span className="text-sm text-textPrimary">
              {p.first_name} {p.last_name}
            </span>
            <span className="text-xs text-textMuted">{p.team?.abbreviation ?? "—"}</span>
          </Link>
        ))}
      </div>

      {cursor !== null && (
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
