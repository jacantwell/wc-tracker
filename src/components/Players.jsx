import { OWNERS } from "../data/owners.js";
import { compareRows } from "../lib/standings.js";
import { flagOf } from "../data/flags.js";

function Form({ form }) {
  if (!form.length) return <span className="muted">—</span>;
  return (
    <span className="form">
      {form.map((r, i) => (
        <span key={i} className={`form__dot form__dot--${r}`}>{r}</span>
      ))}
    </span>
  );
}

function PlayerCard({ player }) {
  const o = OWNERS[player.id];
  const teams = player.teams.slice().sort(compareRows);
  return (
    <div className="player-card" style={{ "--owner": o.color }}>
      <header className="player-card__header">
        <div className="player-card__name">
          <span className="owner-dot" />
          {o.name}
        </div>
        <div className="player-card__totals">
          <span><strong>{player.points}</strong> pts</span>
          <span className="muted">GD {player.gd > 0 ? `+${player.gd}` : player.gd}</span>
        </div>
      </header>
      <table className="mini-table">
        <thead>
          <tr>
            <th className="l">Team</th>
            <th>P</th>
            <th>GD</th>
            <th>Pts</th>
            <th className="l">Form</th>
          </tr>
        </thead>
        <tbody>
          {teams.map((t) => (
            <tr key={t.team}>
              <td className="l">
                <span className="flag">{flagOf(t.team)}</span> {t.team}
              </td>
              <td>{t.played}</td>
              <td>{t.gd > 0 ? `+${t.gd}` : t.gd}</td>
              <td><strong>{t.points}</strong></td>
              <td className="l"><Form form={t.form} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function Players({ combined }) {
  return (
    <div className="players-grid">
      {combined.map((p) => (
        <PlayerCard key={p.id} player={p} />
      ))}
    </div>
  );
}
