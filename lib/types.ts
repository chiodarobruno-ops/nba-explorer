export type Team = {
  id: number;
  abbreviation: string;
  full_name: string;
  name: string;
  city: string;
  conference: string;
  division: string;
};

export type Player = {
  id: number;
  first_name: string;
  last_name: string;
  position: string | null;
  height: string | null;
  weight: string | null;
  jersey_number: string | null;
  college: string | null;
  country: string | null;
  draft_year: number | null;
  draft_round: number | null;
  draft_number: number | null;
  team: Team;
};

export type Game = {
  id: number;
  date: string;
  season: number;
  status: string;
  period: number;
  time: string | null;
  home_team: Team;
  visitor_team: Team;
  home_team_score: number;
  visitor_team_score: number;
};

export type PaginationMeta = {
  next_cursor?: number | null;
  per_page?: number;
};

export type ListResponse<T> = {
  data: T[];
  meta: PaginationMeta;
};
