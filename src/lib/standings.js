// Compute group-stage standings from the openfootball matches array.
// Only matches that carry a `group` field count toward the group tables
// (knockout matches have no `group`). A match without `score.ft` is upcoming.

function emptyRow(team, group) {
  return {
    team,
    group,
    played: 0,
    win: 0,
    draw: 0,
    loss: 0,
    gf: 0,
    ga: 0,
    gd: 0,
    points: 0,
    form: [], // chronological list of "W" | "D" | "L"
  };
}

export function computeStandings(matches, groups) {
  const table = {};

  // Seed every team from the groups file so unplayed teams still show up.
  for (const g of groups) {
    for (const team of g.teams) table[team] = emptyRow(team, g.name);
  }

  // Sort group matches by date so `form` is chronological.
  const groupMatches = matches
    .filter((m) => m.group && m.score && m.score.ft)
    .slice()
    .sort((a, b) => (a.date || "").localeCompare(b.date || ""));

  for (const m of groupMatches) {
    const r1 = table[m.team1] || (table[m.team1] = emptyRow(m.team1, m.group));
    const r2 = table[m.team2] || (table[m.team2] = emptyRow(m.team2, m.group));
    const [a, b] = m.score.ft;

    r1.played++; r2.played++;
    r1.gf += a; r1.ga += b;
    r2.gf += b; r2.ga += a;

    if (a > b) {
      r1.win++; r2.loss++; r1.points += 3;
      r1.form.push("W"); r2.form.push("L");
    } else if (a < b) {
      r2.win++; r1.loss++; r2.points += 3;
      r2.form.push("W"); r1.form.push("L");
    } else {
      r1.draw++; r2.draw++; r1.points += 1; r2.points += 1;
      r1.form.push("D"); r2.form.push("D");
    }
  }

  for (const r of Object.values(table)) r.gd = r.gf - r.ga;
  return table;
}

// Standard ordering: points, then goal difference, then goals for, then name.
// (FIFA's full tiebreakers include head-to-head & fair play; this is the
// common simplified ordering and is fine for a sweepstake.)
export function compareRows(a, b) {
  return (
    b.points - a.points ||
    b.gd - a.gd ||
    b.gf - a.gf ||
    a.team.localeCompare(b.team)
  );
}

export function standingsByGroup(table, groups) {
  return groups.map((g) => ({
    name: g.name,
    rows: g.teams.map((t) => table[t]).filter(Boolean).sort(compareRows),
  }));
}
