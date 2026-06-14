# World Cup 2026 Sweepstake Tracker

A small React app that tracks our World Cup 2026 sweepstake (Jasper · Micla · Joe),
showing live(ish) scores, group tables, and the three prize standings.

## The prizes

1. **🏆 Most combined points** — each player's 16 teams' **group-stage** points, summed.
2. **🥄 Lowest goal difference** — the single team with the worst goal difference
   (group stage). A booby prize; the card shows which player owns that team.
3. **👑 Tournament winner** — whoever owns the team that wins the Final.

## Data source

[`openfootball/worldcup.json`](https://github.com/openfootball/worldcup.json) — free,
public-domain JSON, fetched straight from GitHub in the browser (CORS-enabled).
It is **hand-updated roughly once a day** — there are **no live in-match scores**.
Hit **Refresh** to re-pull the latest.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build into dist/
```

## Where things live

- `src/data/owners.js` — team → player assignments (canonical team spellings).
- `src/data/flags.js` — emoji flags.
- `src/lib/standings.js` — builds group tables from match results.
- `src/lib/prizes.js` — the three prize calculations.
- `src/lib/useWorldCup.js` — fetches the two openfootball feeds.
- `src/components/*` — UI (prize cards, players, group tables, fixtures).

## Notes / things you might want to tweak

- **"Lowest GD"** is currently measured over the **group stage** and picks the single
  worst team. If you meant whole-tournament GD, change `lowestGoalDifference` in
  `src/lib/prizes.js`.
- Group-table tiebreakers use points → GD → goals-for (the common simplified order),
  not FIFA's full head-to-head rules.
