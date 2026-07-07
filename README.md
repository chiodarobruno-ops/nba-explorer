# NBA Explorer

Browse NBA teams, player bios, rosters, and game schedules — built on the
[BallDontLie](https://www.balldontlie.io) API's **free tier**.

## Important: what this app can and can't show

The free BallDontLie API key only gives access to `/teams`, `/players`, and
`/games`. It does **not** include:

- Player stats (points, rebounds, minutes, steals, blocks) — requires the
  ALL-STAR plan ($9.99/mo)
- Season averages, standings, injuries, advanced stats — requires ALL-STAR
  or GOAT plans

So this app shows team info & rosters, player bios (position, height,
weight, college, draft info), a bio-based player comparison tool, and game
schedules/scores — not performance stats. Player profile pages have a
locked "Stats" panel explaining this, in `components/PlayerStatsPanel.tsx`.
If you upgrade your API key later, that's the only component you'd need to
build out — nothing else in the app needs to change.

## Getting your API key

1. Sign up for free at https://app.balldontlie.io
2. Find your API key in your account dashboard
3. Copy `.env.local.example` to `.env.local` and paste your key in:

   ```
   BALLDONTLIE_API_KEY=your_key_here
   ```

`.env.local` is gitignored — your key never gets committed or shown in code.

## Running locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Notes on the free tier's rate limit

The free tier allows 5 requests/minute. This app throttles outgoing
requests server-side and caches responses briefly (8 min for players/games,
1 hour for teams) so normal browsing shouldn't hit the limit. If you do see
a "rate limit reached" message, just wait a few seconds and try again.

## Project structure

- `app/` — pages (App Router) and API routes
- `app/api/**` — server-side proxy to BallDontLie; the API key never
  reaches the browser
- `lib/balldontlie.ts` — the API client: auth, caching, rate-limit throttling
- `lib/teamColors.ts` — team brand colors (not provided by the API itself),
  used for accent bars across team cards, team pages, and player profiles
- `components/ThemeToggle.tsx` — light/dark toggle, persisted locally,
  defaults to OS preference
