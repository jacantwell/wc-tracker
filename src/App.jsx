import { useMemo, useState } from "react";
import { useWorldCup } from "./lib/useWorldCup.js";
import { computeStandings } from "./lib/standings.js";
import { combinedPoints, lowestGoalDifference, tournamentWinner } from "./lib/prizes.js";
import PrizeCards from "./components/PrizeCards.jsx";
import Players from "./components/Players.jsx";
import GroupTables from "./components/GroupTables.jsx";
import Fixtures from "./components/Fixtures.jsx";

const TABS = [
  { id: "players", label: "Players" },
  { id: "groups", label: "Groups" },
  { id: "fixtures", label: "Fixtures" },
];

export default function App() {
  const { groups, matches, status, error, updatedAt, reload } = useWorldCup();
  const [tab, setTab] = useState("players");

  const model = useMemo(() => {
    if (!groups || !matches) return null;
    const table = computeStandings(matches, groups);
    return {
      table,
      combined: combinedPoints(table),
      lowestGd: lowestGoalDifference(table),
      winner: tournamentWinner(matches),
      playedCount: matches.filter((m) => m.score && m.score.ft).length,
    };
  }, [groups, matches]);

  return (
    <div className="app">
      <header className="topbar">
        <div className="topbar__title">
          <span className="topbar__emoji">⚽</span>
          <div>
            <h1>World Cup 2026 Sweepstake</h1>
            <p className="topbar__sub">Jasper · Micla · Joe</p>
          </div>
        </div>
        <div className="topbar__status">
          {updatedAt && (
            <span className="muted">
              Updated {updatedAt.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
            </span>
          )}
          <button className="refresh" onClick={reload} disabled={status === "loading"}>
            {status === "loading" ? "Loading…" : "↻ Refresh"}
          </button>
        </div>
      </header>

      {status === "error" && (
        <div className="banner banner--error">
          Couldn't load data: {error}.{" "}
          <button className="link" onClick={reload}>Try again</button>
        </div>
      )}

      {status === "loading" && !model && (
        <div className="banner">Loading World Cup data…</div>
      )}

      {model && (
        <>
          <PrizeCards
            combined={model.combined}
            lowestGd={model.lowestGd}
            winner={model.winner}
          />

          <nav className="tabs">
            {TABS.map((t) => (
              <button
                key={t.id}
                className={`tab${tab === t.id ? " tab--active" : ""}`}
                onClick={() => setTab(t.id)}
              >
                {t.label}
              </button>
            ))}
            <span className="tabs__count muted">{model.playedCount} of {matches.length} matches played</span>
          </nav>

          <main className="content">
            {tab === "players" && <Players combined={model.combined} />}
            {tab === "groups" && <GroupTables table={model.table} groups={groups} />}
            {tab === "fixtures" && <Fixtures matches={matches} />}
          </main>
        </>
      )}

      <footer className="footer muted">
        Data:{" "}
        <a href="https://github.com/openfootball/worldcup.json" target="_blank" rel="noreferrer">
          openfootball/worldcup.json
        </a>{" "}
        · hand-updated ~daily, no live in-match scores
      </footer>
    </div>
  );
}
