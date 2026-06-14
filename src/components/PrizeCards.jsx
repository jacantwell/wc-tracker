import { OWNERS } from "../data/owners.js";
import { flagOf } from "../data/flags.js";
import { OwnerDot } from "./bits.jsx";

function Card({ title, subtitle, children }) {
  return (
    <div className="prize-card">
      <div className="prize-card__title">{title}</div>
      <div className="prize-card__body">{children}</div>
      {subtitle && <div className="prize-card__subtitle">{subtitle}</div>}
    </div>
  );
}

export default function PrizeCards({ combined, lowestGd, winner }) {
  const leader = combined[0];
  const leaderTied =
    combined.filter((c) => c.points === leader.points).length > 1;

  return (
    <section className="prize-cards">
      {/* Prize 1 — combined group-stage points */}
      <Card
        title="🏆 Most combined points"
        subtitle="Sum of all 16 teams' group-stage points"
      >
        <div className="prize-card__hero">
          <OwnerDot owner={leader.id} />
          <span className="prize-card__name">{leader.name}</span>
          <span className="prize-card__metric">{leader.points} pts</span>
        </div>
        <div className="prize-card__rank">
          {combined.map((c, i) => (
            <span key={c.id} className="prize-card__rankrow">
              <span className="muted">{i + 1}.</span> {c.name}{" "}
              <strong>{c.points}</strong>
            </span>
          ))}
        </div>
        {leaderTied && <div className="prize-card__note">Currently tied at the top</div>}
      </Card>

      {/* Prize 2 — lowest goal difference (booby) */}
      <Card
        title="🥄 Lowest goal difference"
        subtitle="Worst single team, group stage"
      >
        {lowestGd ? (
          <div className="prize-card__hero prize-card__hero--col">
            {lowestGd.teams.map((t) => (
              <div key={t.team} className="prize-card__teamline">
                <span className="prize-card__name">
                  {flagOf(t.team)} {t.team}
                </span>
                <span className="prize-card__metric prize-card__metric--bad">
                  {t.gd > 0 ? `+${t.gd}` : t.gd}
                </span>
                <OwnerDot owner={t.owner} showName />
              </div>
            ))}
          </div>
        ) : (
          <div className="muted">No games played yet</div>
        )}
      </Card>

      {/* Prize 3 — tournament winner */}
      <Card title="👑 Tournament winner" subtitle="Whoever owns the champions">
        {winner.decided ? (
          <div className="prize-card__hero prize-card__hero--col">
            <span className="prize-card__name">
              {flagOf(winner.team)} {winner.team}
            </span>
            <OwnerDot owner={winner.owner} showName />
          </div>
        ) : (
          <div className="muted">
            To be decided — Final is {winner.final?.date || "19 Jul 2026"}
          </div>
        )}
      </Card>
    </section>
  );
}
