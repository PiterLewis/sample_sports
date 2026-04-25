# Matchday — Austrian Sports Hospitality MVP

A premium reservation platform for sports viewing across Austria — Vienna, Graz, Salzburg, Innsbruck. Built as a thesis MVP to demonstrate the FANZO opportunity for the Austrian market.

## Stack

- **Next.js 14** (App Router) + JavaScript
- **Tailwind CSS** with a custom editorial design system
- **JSON-file persistence** in `data/reservations.json` (light backend, no database)
- **Google Fonts** — Fraunces (display) + DM Sans (body) + JetBrains Mono (scoreboard)
- **lucide-react** for iconography

## Run it

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

The first request will auto-seed `data/reservations.json` with ~250 historical reservations spread across 60 days, so the admin dashboard renders meaningful data immediately. Delete the file to re-seed.

## Pages

| Route | Purpose |
|---|---|
| `/` | Landing — editorial hero, live match ticker, **upcoming-fixtures strip pulled live from ESPN with team crests**, featured carousel, "Why Austria" dossier, CTA strip. |
| `/venues` | Search & directory — sport, city, date, group-size filters; sortable. |
| `/venues/[id]` | Venue detail — photo carousel, **"What's on the screens" live ESPN feed** filtered by the leagues this venue broadcasts, curated house programme, amenities, sticky reservation form. |
| `/matches` | **Live schedule** — three-week fixture list pulled from ESPN, grouped by day, with team crests and per-match list of partnered venues airing it. |
| `/admin` | Operator console — KPIs (revenue, reservations, active users, ROI), revenue chart, city breakdown, top venues, live reservations feed. |

## Live data integrations

- **ESPN public scoreboard API** (`site.api.espn.com`) — no auth required. Pulls upcoming fixtures for Austrian Bundesliga, UEFA Champions League, English Premier League, German Bundesliga, and Formula 1. Each match comes with team crests served from `a.espncdn.com`.
- Cached server-side via Next.js ISR (`revalidate: 1800` — 30-minute freshness window).
- Each venue in `lib/venues.js` declares a `broadcasts: [...]` array of ESPN league slugs (e.g. `["aut.1", "uefa.champions"]`). The detail page filters API matches by this list, and the `/matches` page reverse-maps each fixture to the venues that would air it.

## API

| Endpoint | Method | Body | Returns |
|---|---|---|---|
| `/api/reservations` | `GET` | — | `{ reservations: [...] }` |
| `/api/reservations` | `POST` | `{ venueId, date, time, groupSize, name, email }` | `{ reservation }` |
| `/api/admin/stats` | `GET` | — | aggregated dashboard stats |

The "Pay & confirm" button on a venue page sends a POST and immediately renders a confirmation ticket — there is no real payment integration (per spec).

## Design system

- **Palette** — deep navy (`#0A1628`), amber gold (`#D4A24C`), warm cream (`#F5F0E8`), with ruby and moss accents.
- **Typography** — Fraunces variable serif for display (used italic for emphasis), DM Sans for body, JetBrains Mono for "scoreboard" data.
- **Motifs** — perforated ticket stubs (`.ticket` mask), live-dot pulse, scrolling match ticker, scoreboard typography on numerics.
- **Motion** — staggered `fade-up` on page load, `ticker` infinite marquee, photo crossfades in carousel.

## File map

```
sports_reservation_mvp/
├── app/
│   ├── layout.jsx                # Root layout, fonts, navbar/footer
│   ├── globals.css               # Tailwind + editorial design system
│   ├── page.jsx                  # Landing (async — fetches ESPN strip)
│   ├── venues/page.jsx           # Listing
│   ├── venues/[id]/page.jsx      # Venue detail (async — fetches venue's airing matches)
│   ├── matches/page.jsx          # Live schedule (async — full ESPN feed, grouped by day)
│   ├── admin/page.jsx            # Dashboard
│   └── api/
│       ├── reservations/route.js
│       └── admin/stats/route.js
├── components/
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── MatchTicker.jsx
│   ├── ScheduledMatchesStrip.jsx # Landing strip — live ESPN fixtures with crests
│   ├── MatchCard.jsx             # Reusable match card with team logos + airing venues
│   ├── VenueCard.jsx
│   ├── PhotoCarousel.jsx
│   ├── FilterBar.jsx
│   ├── ReservationForm.jsx
│   └── admin/RevenueChart.jsx
├── lib/
│   ├── venues.js                 # Mock catalogue + broadcasts mapping + venuesAiring()
│   ├── espn.js                   # ESPN scoreboard fetcher with ISR cache
│   └── db.js                     # JSON persistence + admin aggregations + seed
├── data/
│   └── reservations.json         # Auto-seeded on first request
├── tailwind.config.js
├── next.config.mjs
├── postcss.config.js
├── jsconfig.json
└── package.json
```

## Customisation pointers

- Add or edit venues in `lib/venues.js` (one array, one object each).
- Change the seed date in `lib/db.js` (`today` constant) to shift the historical timeline.
- Tweak the design palette in `tailwind.config.js` under `theme.extend.colors`.
- All photo URLs use Unsplash CDN — replace with your own as needed.

## WordPress note

The original brief mentioned WordPress embeddability (HTML/CSS/JS). This Next.js implementation goes beyond that — for embedding, run `next build && next start` and reverse-proxy from your WP host, or export each page through a custom plugin. The lighter HTML/CSS variant is left as a follow-up.
