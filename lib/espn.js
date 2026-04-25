// ESPN public scoreboard API integration. No auth required.
// Returns a normalized list of upcoming matches with team crests.

export const LEAGUES = [
  { slug: "aut.1", sport: "soccer", label: "Austrian Bundesliga", short: "ÖFB", country: "Austria", priority: 1 },
  { slug: "uefa.champions", sport: "soccer", label: "UEFA Champions League", short: "UCL", country: "Europe", priority: 2 },
  { slug: "eng.1", sport: "soccer", label: "Premier League", short: "EPL", country: "England", priority: 3 },
  { slug: "ger.1", sport: "soccer", label: "Bundesliga", short: "BL", country: "Germany", priority: 4 },
  { slug: "f1", sport: "racing", label: "Formula 1", short: "F1", country: "World", priority: 5 },
];

const REVALIDATE = 1800; // 30 minutes

function fmtDateRange(daysAhead = 14) {
  const start = new Date("2026-04-25");
  const end = new Date(start);
  end.setDate(end.getDate() + daysAhead);
  const fmt = (d) =>
    d.getUTCFullYear().toString() +
    String(d.getUTCMonth() + 1).padStart(2, "0") +
    String(d.getUTCDate()).padStart(2, "0");
  return `${fmt(start)}-${fmt(end)}`;
}

async function fetchLeague(league, daysAhead) {
  const range = fmtDateRange(daysAhead);
  const url = `https://site.api.espn.com/apis/site/v2/sports/${league.sport}/${league.slug}/scoreboard?dates=${range}`;
  try {
    const res = await fetch(url, { next: { revalidate: REVALIDATE } });
    if (!res.ok) return [];
    const data = await res.json();
    const events = data?.events || [];
    return events.map((ev) => normalize(ev, league)).filter(Boolean);
  } catch {
    return [];
  }
}

function normalize(ev, league) {
  const comp = ev?.competitions?.[0];
  if (!comp) return null;
  const competitors = comp.competitors || [];
  const home = competitors.find((c) => c.homeAway === "home") || competitors[0];
  const away = competitors.find((c) => c.homeAway === "away") || competitors[1];
  if (!home || !away) {
    // Racing/F1 events have a different shape — single competitor list of drivers.
    return {
      id: ev.id,
      kind: "race",
      league: league.label,
      leagueSlug: league.slug,
      sport: league.sport,
      shortLabel: league.short,
      date: ev.date,
      name: ev.name,
      shortName: ev.shortName,
      venue: comp.venue?.fullName || ev.name,
      city: comp.venue?.address?.city,
      country: comp.venue?.address?.country,
    };
  }
  return {
    id: ev.id,
    kind: "match",
    league: league.label,
    leagueSlug: league.slug,
    sport: league.sport,
    shortLabel: league.short,
    date: ev.date,
    home: {
      name: home.team?.displayName || home.team?.name,
      short: home.team?.shortDisplayName || home.team?.abbreviation,
      logo: home.team?.logo || `https://a.espncdn.com/i/teamlogos/soccer/500/${home.team?.id}.png`,
      score: home.score,
    },
    away: {
      name: away.team?.displayName || away.team?.name,
      short: away.team?.shortDisplayName || away.team?.abbreviation,
      logo: away.team?.logo || `https://a.espncdn.com/i/teamlogos/soccer/500/${away.team?.id}.png`,
      score: away.score,
    },
    venue: comp.venue?.fullName,
    state: ev.status?.type?.state,
  };
}

export async function getUpcomingMatches({ daysAhead = 14, leagues = LEAGUES } = {}) {
  const results = await Promise.all(leagues.map((l) => fetchLeague(l, daysAhead)));
  const flat = results.flat();
  flat.sort((a, b) => new Date(a.date) - new Date(b.date));
  return flat;
}

export async function getMatchesForLeagues(slugs, daysAhead = 14) {
  const target = LEAGUES.filter((l) => slugs.includes(l.slug));
  return getUpcomingMatches({ daysAhead, leagues: target });
}

export function groupByDay(matches) {
  const byDay = {};
  for (const m of matches) {
    const key = (m.date || "").slice(0, 10);
    if (!key) continue;
    (byDay[key] ||= []).push(m);
  }
  return Object.entries(byDay)
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([date, items]) => ({ date, items }));
}

export function fmtKickoff(iso) {
  if (!iso) return "—";
  const d = new Date(iso);
  return d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Vienna" });
}

export function fmtDay(iso) {
  if (!iso) return "—";
  const d = new Date(iso);
  return d.toLocaleDateString("en-GB", { weekday: "short", day: "2-digit", month: "short", timeZone: "Europe/Vienna" });
}
