import { cache, DEFAULT_TTL_MS } from "./cache";

const BASE_URL = "https://api.balldontlie.io/nba/v1";
const MAX_REQUESTS_PER_MINUTE = 5;
const WINDOW_MS = 60 * 1000;

// Free-tier endpoints only. Anything else (stats, season_averages, standings,
// injuries, advanced_stats, odds) requires a paid key and is intentionally
// not implemented here.
export type FreeTierResource = "teams" | "players" | "games";

// Tracks recent outgoing request timestamps in-process so we stay under the
// free tier's 5 requests/minute limit even across multiple users hitting
// this server concurrently.
const requestTimestamps: number[] = [];

function pruneOldTimestamps() {
  const cutoff = Date.now() - WINDOW_MS;
  while (requestTimestamps.length && requestTimestamps[0] < cutoff) {
    requestTimestamps.shift();
  }
}

async function waitForRateLimitSlot(): Promise<void> {
  pruneOldTimestamps();
  if (requestTimestamps.length < MAX_REQUESTS_PER_MINUTE) {
    return;
  }
  const oldest = requestTimestamps[0];
  const waitMs = Math.max(0, WINDOW_MS - (Date.now() - oldest)) + 50;
  await new Promise((resolve) => setTimeout(resolve, waitMs));
  return waitForRateLimitSlot();
}

export class RateLimitedError extends Error {
  constructor() {
    super("BallDontLie rate limit hit (5 req/min on the free tier).");
    this.name = "RateLimitedError";
  }
}

export class UpstreamApiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.name = "UpstreamApiError";
    this.status = status;
  }
}

/**
 * Fetches from BallDontLie's free-tier endpoints only, with server-side
 * caching and rate-limit-aware throttling. Never call this from client code
 * — it reads the API key from the server environment.
 */
export async function fetchFromBallDontLie<T>(
  resource: FreeTierResource,
  path: string,
  searchParams?: Record<string, string | number | undefined>,
  ttlMs: number = DEFAULT_TTL_MS
): Promise<T> {
  const apiKey = process.env.BALLDONTLIE_API_KEY;
  if (!apiKey) {
    throw new Error(
      "BALLDONTLIE_API_KEY is not set. Copy .env.local.example to .env.local and add your free API key."
    );
  }

  const url = new URL(`${BASE_URL}/${resource}${path}`);
  if (searchParams) {
    for (const [key, value] of Object.entries(searchParams)) {
      if (value !== undefined) url.searchParams.set(key, String(value));
    }
  }

  const cacheKey = url.toString();
  const cached = cache.get<T>(cacheKey);
  if (cached !== undefined) return cached;

  await waitForRateLimitSlot();
  requestTimestamps.push(Date.now());

  const res = await fetch(url.toString(), {
    headers: { Authorization: apiKey },
    // BallDontLie responses change infrequently; let Next.js cache too.
    next: { revalidate: 60 },
  });

  if (res.status === 429) {
    throw new RateLimitedError();
  }
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new UpstreamApiError(res.status, body || `Request failed with status ${res.status}`);
  }

  const data = (await res.json()) as T;
  cache.set(cacheKey, data, ttlMs);
  return data;
}
