import { useCallback, useEffect, useState } from "react";

const BASE =
  "https://raw.githubusercontent.com/openfootball/worldcup.json/master/2026";

async function getJson(url) {
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
  return res.json();
}

// Fetches the openfootball groups + matches feeds. The dataset is hand-updated
// roughly once a day, so we just fetch on load and on manual refresh.
export function useWorldCup() {
  const [groups, setGroups] = useState(null);
  const [matches, setMatches] = useState(null);
  const [status, setStatus] = useState("loading"); // loading | ready | error
  const [error, setError] = useState(null);
  const [updatedAt, setUpdatedAt] = useState(null);

  const load = useCallback(async () => {
    setStatus("loading");
    setError(null);
    try {
      const bust = `?t=${Date.now()}`;
      const [g, m] = await Promise.all([
        getJson(`${BASE}/worldcup.groups.json${bust}`),
        getJson(`${BASE}/worldcup.json${bust}`),
      ]);
      setGroups(g.groups || []);
      setMatches(m.matches || []);
      setUpdatedAt(new Date());
      setStatus("ready");
    } catch (e) {
      setError(e.message || String(e));
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return { groups, matches, status, error, updatedAt, reload: load };
}
