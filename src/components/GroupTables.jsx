import { standingsByGroup } from "../lib/standings.js";
import { TeamLabel } from "./bits.jsx";

function GroupTable({ group }) {
  return (
    <div className="group">
      <h3 className="group__name">{group.name}</h3>
      <table className="group-table">
        <thead>
          <tr>
            <th className="l">#</th>
            <th className="l">Team</th>
            <th>P</th>
            <th>W</th>
            <th>D</th>
            <th>L</th>
            <th>GF</th>
            <th>GA</th>
            <th>GD</th>
            <th>Pts</th>
          </tr>
        </thead>
        <tbody>
          {group.rows.map((r, i) => (
            <tr key={r.team} className={i < 2 ? "qualify" : ""}>
              <td className="l muted">{i + 1}</td>
              <td className="l"><TeamLabel team={r.team} /></td>
              <td>{r.played}</td>
              <td>{r.win}</td>
              <td>{r.draw}</td>
              <td>{r.loss}</td>
              <td>{r.gf}</td>
              <td>{r.ga}</td>
              <td>{r.gd > 0 ? `+${r.gd}` : r.gd}</td>
              <td><strong>{r.points}</strong></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function GroupTables({ table, groups }) {
  const data = standingsByGroup(table, groups);
  return (
    <div className="groups-grid">
      {data.map((g) => (
        <GroupTable key={g.name} group={g} />
      ))}
    </div>
  );
}
