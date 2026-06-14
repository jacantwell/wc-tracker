import { OWNERS, OWNER_IDS, ownerOf } from "../data/owners.js";

// ---------------------------------------------------------------------------
// Prize 1 — most combined GROUP-STAGE points across a player's 16 teams.
// ---------------------------------------------------------------------------
export function combinedPoints(table) {
  const totals = {};
  for (const id of OWNER_IDS) {
    totals[id] = { ...OWNERS[id], points: 0, gd: 0, gf: 0, played: 0, teams: [] };
  }
  for (const row of Object.values(table)) {
    const id = ownerOf(row.team);
    if (!id || !totals[id]) continue;
    totals[id].points += row.points;
    totals[id].gd += row.gd;
    totals[id].gf += row.gf;
    totals[id].played += row.played;
    totals[id].teams.push(row);
  }
  // Rank by points, then aggregate GD, then goals for.
  return Object.values(totals).sort(
    (a, b) => b.points - a.points || b.gd - a.gd || b.gf - a.gf
  );
}

// ---------------------------------------------------------------------------
// Prize 2 — the single team with the LOWEST goal difference (booby prize).
// Measured over the group stage. Returns the worst team(s) and who owns them.
// Only teams that have actually played are eligible.
// ---------------------------------------------------------------------------
export function lowestGoalDifference(table) {
  const rows = Object.values(table).filter((r) => r.played > 0);
  if (!rows.length) return null;
  const min = Math.min(...rows.map((r) => r.gd));
  const teams = rows
    .filter((r) => r.gd === min)
    .map((r) => ({ ...r, owner: ownerOf(r.team) }));
  return { gd: min, teams };
}

// ---------------------------------------------------------------------------
// Prize 3 — the tournament winner (whoever owns the team that wins the Final).
// ---------------------------------------------------------------------------
export function tournamentWinner(matches) {
  const final = matches.find((m) => m.round === "Final");
  if (!final) return { decided: false, reason: "no-final" };

  const team = decideMatchWinner(final);
  if (!team) {
    return { decided: false, reason: "not-played", final };
  }
  return { decided: true, team, owner: ownerOf(team), final };
}

// Resolve a knockout winner: penalties > extra time > full time.
function decideMatchWinner(m) {
  const s = m.score;
  if (!s) return null;
  for (const key of ["p", "pen", "et", "ft"]) {
    const arr = s[key];
    if (Array.isArray(arr) && arr.length === 2 && arr[0] !== arr[1]) {
      return arr[0] > arr[1] ? m.team1 : m.team2;
    }
  }
  return null;
}
