export type TeamColorEntry = {
  primary: string;
  secondary: string;
  conference: "East" | "West";
  division: string;
};

// Keyed by BallDontLie team abbreviation.
export const teamColors: Record<string, TeamColorEntry> = {
  BOS: { primary: "#007A33", secondary: "#BA9653", conference: "East", division: "Atlantic" },
  BKN: { primary: "#000000", secondary: "#FFFFFF", conference: "East", division: "Atlantic" },
  NYK: { primary: "#006BB6", secondary: "#F58426", conference: "East", division: "Atlantic" },
  PHI: { primary: "#006BB6", secondary: "#ED174C", conference: "East", division: "Atlantic" },
  TOR: { primary: "#CE1141", secondary: "#000000", conference: "East", division: "Atlantic" },
  CHI: { primary: "#CE1141", secondary: "#000000", conference: "East", division: "Central" },
  CLE: { primary: "#860038", secondary: "#FDBB30", conference: "East", division: "Central" },
  DET: { primary: "#C8102E", secondary: "#1D42BA", conference: "East", division: "Central" },
  IND: { primary: "#002D62", secondary: "#FDBB30", conference: "East", division: "Central" },
  MIL: { primary: "#00471B", secondary: "#EEE1C6", conference: "East", division: "Central" },
  ATL: { primary: "#E03A3E", secondary: "#C1D32F", conference: "East", division: "Southeast" },
  CHA: { primary: "#1D1160", secondary: "#00788C", conference: "East", division: "Southeast" },
  MIA: { primary: "#98002E", secondary: "#F9A01B", conference: "East", division: "Southeast" },
  ORL: { primary: "#0077C0", secondary: "#C4CED4", conference: "East", division: "Southeast" },
  WAS: { primary: "#002B5C", secondary: "#E31837", conference: "East", division: "Southeast" },
  DEN: { primary: "#0E2240", secondary: "#FEC524", conference: "West", division: "Northwest" },
  MIN: { primary: "#0C2340", secondary: "#78BE20", conference: "West", division: "Northwest" },
  OKC: { primary: "#007AC1", secondary: "#EF3B24", conference: "West", division: "Northwest" },
  POR: { primary: "#E03A3E", secondary: "#000000", conference: "West", division: "Northwest" },
  UTA: { primary: "#002B5C", secondary: "#F9A01B", conference: "West", division: "Northwest" },
  GSW: { primary: "#1D428A", secondary: "#FFC72C", conference: "West", division: "Pacific" },
  LAC: { primary: "#C8102E", secondary: "#1D428A", conference: "West", division: "Pacific" },
  LAL: { primary: "#552583", secondary: "#FDB927", conference: "West", division: "Pacific" },
  PHX: { primary: "#1D1160", secondary: "#E56020", conference: "West", division: "Pacific" },
  SAC: { primary: "#5A2D81", secondary: "#63727A", conference: "West", division: "Pacific" },
  DAL: { primary: "#00538C", secondary: "#002B5E", conference: "West", division: "Southwest" },
  HOU: { primary: "#CE1141", secondary: "#000000", conference: "West", division: "Southwest" },
  MEM: { primary: "#5D76A9", secondary: "#12173F", conference: "West", division: "Southwest" },
  NOP: { primary: "#0C2340", secondary: "#C8102E", conference: "West", division: "Southwest" },
  SAS: { primary: "#C4CED4", secondary: "#000000", conference: "West", division: "Southwest" },
};

export function getTeamColors(abbreviation: string): TeamColorEntry {
  return (
    teamColors[abbreviation] ?? {
      primary: "#334155",
      secondary: "#64748b",
      conference: "East",
      division: "—",
    }
  );
}
