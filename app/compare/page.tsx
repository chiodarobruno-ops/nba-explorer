"use client";

import { useState } from "react";
import type { ListResponse, Player } from "@/lib/types";

export default function ComparePage() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Player[]>([]);
  const [selected, setSelected] = useState<Player[]>([]);
  const [error, setError] = useState<string | null>(null);

  async function search() {
    if (!query) return;
    const res = await fetch(`/api/players?search=${encodeURIComponent(query)}`);
    const data = await res.json();
    if (!res.ok) {
      setError(res.status === 429 ? "Rate limit reached — please wait a moment." : "Search failed.");
      return;
    }
    setError(null);
    const list: ListResponse<Player> = data;
    setResults(list.data ?? []);
  }

  function addPlayer(p: Player) {
    if (selected.length >= 3 || selected.some((s) => s.id === p.id)) return;
    setSelected([...selected, p]);
  }

  function removePlayer(id: number) {
    setSelected(selected.filter((s) => s.id !== id));
  }

  const rows: Array<{ label: string; get: (p: Player) => string }> = [
    { label: "Team", get: (p) => p.team?.full_name ?? "—" },
    { label: "Position", get: (p) => p.position ?? "—" },
    { label: "Height", get: (p) => p.height ?? "—" },
    { label: "Weight", get: (p) => (p.weight ? `${p.weight} lb` : "—") },
    { label: "College", get: (p) => p.college ?? "—" },
    { label: "Country", get: (p) => p.country ?? "—" },
    {
      label: "Draft",
      get: (p) => (p.draft_year ? `${p.draft_year}, Rd ${p.draft_round ?? "—"}` : "Undrafted"),
    },
  ];

  return (
    <div>
      <h1 className="text-xl font-medium text-textPrimary mb-1">Compare players</h1>
      <p className="text-sm text-textMuted mb-5">
        Bio &amp; attribute comparison — not stats, which require an ALL-STAR key.
      </p>

      <div className="flex gap-2 mb-3">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && search()}
          placeholder="Search a player to add..."
          className="flex-1 rounded-card border border-border bg-surface1 px-3 py-2 text-sm text-textPrimary placeholder:text-textMuted focus:outline-none focus:ring-1 focus:ring-accent"
        />
        <button
          onClick={search}
          className="px-4 py-2 rounded-card bg-accent text-white text-sm font-medium"
        >
          Search
        </button>
      </div>

      {error && <p className="text-sm text-textMuted mb-3">{error}</p>}

      {results.length > 0 && selected.length < 3 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
          {results.map((p) => (
            <button
              key={p.id}
              onClick={() => addPlayer(p)}
              className="text-left p-3 rounded-card border border-border bg-surface1 hover:opacity-90 transition-opacity text-sm text-textPrimary"
            >
              {p.first_name} {p.last_name}{" "}
              <span className="text-xs text-textMuted">{p.team?.abbreviation ?? ""}</span>
            </button>
          ))}
        </div>
      )}

      {selected.length === 0 ? (
        <p className="text-sm text-textMuted">Add 2–3 players above to compare them.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr>
                <th className="text-left text-textMuted font-normal py-2 pr-4">&nbsp;</th>
                {selected.map((p) => (
                  <th key={p.id} className="text-left py-2 pr-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-medium text-textPrimary">
                        {p.first_name} {p.last_name}
                      </span>
                      <button
                        onClick={() => removePlayer(p.id)}
                        className="text-textMuted hover:text-textPrimary text-xs"
                        aria-label={`Remove ${p.first_name} ${p.last_name}`}
                      >
                        ✕
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.label} className="border-t border-border">
                  <td className="py-2 pr-4 text-textMuted">{row.label}</td>
                  {selected.map((p) => (
                    <td key={p.id} className="py-2 pr-4 text-textPrimary">
                      {row.get(p)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
