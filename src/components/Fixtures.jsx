import { useMemo, useState } from "react";
import { TeamLabel } from "./bits.jsx";

function formatDate(iso) {
  if (!iso) return "";
  const [y, m, d] = iso.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return date.toLocaleDateString(undefined, {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

function MatchRow({ m }) {
  const played = m.score && m.score.ft;
  const [a, b] = played ? m.score.ft : [null, null];
  const win1 = played && a > b;
  const win2 = played && b > a;
  return (
    <div className="match">
      <div className={`match__team match__team--home${win1 ? " win" : ""}`}>
        <TeamLabel team={m.team1} />
      </div>
      <div className="match__score">
        {played ? (
          <span className="score">{a}<span className="score__sep">–</span>{b}</span>
        ) : (
          <span className="kickoff">{(m.time || "").replace(/ UTC.*/, "")}</span>
        )}
      </div>
      <div className={`match__team match__team--away${win2 ? " win" : ""}`}>
        <TeamLabel team={m.team2} />
      </div>
      <div className="match__meta">
        {m.group ? m.group.replace("Group ", "Grp ") : m.round}
        {m.ground ? ` · ${m.ground}` : ""}
      </div>
    </div>
  );
}

export default function Fixtures({ matches }) {
  const [filter, setFilter] = useState("all"); // all | played | upcoming

  const byDate = useMemo(() => {
    const filtered = matches.filter((m) => {
      const played = m.score && m.score.ft;
      if (filter === "played") return played;
      if (filter === "upcoming") return !played;
      return true;
    });
    const sorted = filtered
      .slice()
      .sort((x, y) => (x.date || "").localeCompare(y.date || "") || (x.time || "").localeCompare(y.time || ""));
    const groups = [];
    let current = null;
    for (const m of sorted) {
      if (!current || current.date !== m.date) {
        current = { date: m.date, matches: [] };
        groups.push(current);
      }
      current.matches.push(m);
    }
    return groups;
  }, [matches, filter]);

  return (
    <div className="fixtures">
      <div className="fixtures__filters">
        {["all", "played", "upcoming"].map((f) => (
          <button
            key={f}
            className={`chip${filter === f ? " chip--active" : ""}`}
            onClick={() => setFilter(f)}
          >
            {f[0].toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>
      {byDate.map((day) => (
        <div key={day.date} className="fixtures__day">
          <h3 className="fixtures__date">{formatDate(day.date)}</h3>
          <div className="fixtures__list">
            {day.matches.map((m, i) => (
              <MatchRow key={`${m.date}-${m.team1}-${m.team2}-${i}`} m={m} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
