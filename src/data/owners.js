// Sweepstake players. Colours are used for badges/dots throughout the UI.
export const OWNERS = {
  J:     { id: "J",     name: "Jasper", color: "#3b82f6" },
  Micla: { id: "Micla", name: "Micla",  color: "#10b981" },
  Joe:   { id: "Joe",   name: "Joe",    color: "#f59e0b" },
};

export const OWNER_IDS = Object.keys(OWNERS);

// Team -> owner. Keys MUST match the canonical names used by
// openfootball/worldcup.json (2026). The friend's shorthand is noted alongside.
export const TEAM_OWNER = {
  // ---- Jasper ----
  "South Korea": "J",       // "Korea"
  "Czech Republic": "J",    // "Czechia"
  "Qatar": "J",
  "Scotland": "J",
  "USA": "J",
  "Australia": "J",
  "Paraguay": "J",
  "Curaçao": "J",
  "Senegal": "J",
  "Iraq": "J",
  "Jordan": "J",
  "Portugal": "J",
  "Colombia": "J",
  "Spain": "J",
  "Uruguay": "J",
  "Cape Verde": "J",

  // ---- Micla ----
  "South Africa": "Micla",
  "Canada": "Micla",
  "Switzerland": "Micla",
  "Brazil": "Micla",
  "Belgium": "Micla",
  "Egypt": "Micla",
  "Ivory Coast": "Micla",
  "Ecuador": "Micla",
  "Netherlands": "Micla",
  "Tunisia": "Micla",
  "Norway": "Micla",
  "Algeria": "Micla",
  "DR Congo": "Micla",      // "Congo"
  "England": "Micla",
  "Panama": "Micla",
  "Saudi Arabia": "Micla",

  // ---- Joe ----
  "Mexico": "Joe",
  "Bosnia & Herzegovina": "Joe", // "Bosnia"
  "Morocco": "Joe",
  "Haiti": "Joe",
  "Iran": "Joe",
  "New Zealand": "Joe",
  "Turkey": "Joe",
  "Germany": "Joe",
  "Japan": "Joe",
  "Sweden": "Joe",
  "France": "Joe",
  "Argentina": "Joe",
  "Austria": "Joe",
  "Uzbekistan": "Joe",
  "Croatia": "Joe",
  "Ghana": "Joe",
};

export function ownerOf(team) {
  return TEAM_OWNER[team] || null;
}
