import { OWNERS, ownerOf } from "../data/owners.js";
import { flagOf } from "../data/flags.js";

// Small coloured dot + (optional) name for a team's owner.
export function OwnerDot({ owner, showName = false }) {
  const o = owner && OWNERS[owner];
  if (!o) return <span className="owner-dot owner-dot--none" title="Unassigned" />;
  return (
    <span className="owner-tag" style={{ "--owner": o.color }}>
      <span className="owner-dot" />
      {showName && <span className="owner-tag__name">{o.name}</span>}
    </span>
  );
}

// Flag + team name + owner dot. Handles knockout placeholders (e.g. "2A").
export function TeamLabel({ team, bold = false }) {
  const owner = ownerOf(team);
  const isPlaceholder = /^[0-9]/.test(team) || team?.length <= 3;
  return (
    <span className={`team-label${bold ? " team-label--bold" : ""}`}>
      <span className="team-label__flag">{isPlaceholder ? "❔" : flagOf(team)}</span>
      <span className="team-label__name">{team}</span>
      {!isPlaceholder && <OwnerDot owner={owner} />}
    </span>
  );
}

export function Pill({ children, tone = "default" }) {
  return <span className={`pill pill--${tone}`}>{children}</span>;
}
