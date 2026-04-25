// Hybrid backend: JSON file in dev, in-memory module store on serverless (Vercel).
// Seeds with 60 days of historical reservations so the dashboard always renders
// populated, even on a cold serverless instance with a read-only filesystem.

import fs from "node:fs";
import path from "node:path";
import { venues } from "./venues.js";

const DATA_DIR = path.join(process.cwd(), "data");
const FILE = path.join(DATA_DIR, "reservations.json");

// Module-level cache. Survives across requests within one server instance.
// On Vercel each cold-started lambda re-seeds; that's intended.
let cache = null;

function load() {
  if (cache) return cache;
  // Try filesystem first (dev). Fall back to memory if unavailable (serverless).
  try {
    if (fs.existsSync(FILE)) {
      cache = JSON.parse(fs.readFileSync(FILE, "utf8"));
      return cache;
    }
  } catch {
    /* fall through */
  }
  cache = seed();
  // Best-effort persist; ignore EROFS / EACCES on serverless.
  try {
    if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.writeFileSync(FILE, JSON.stringify(cache, null, 2));
  } catch {
    /* read-only fs — fine, cache lives in memory */
  }
  return cache;
}

function persist() {
  try {
    fs.writeFileSync(FILE, JSON.stringify(cache, null, 2));
  } catch {
    /* ephemeral on serverless */
  }
}

function seed() {
  const today = new Date("2026-04-25T00:00:00Z");
  const out = [];
  let id = 1000;
  // Generate 60 days of historical reservations with realistic spread
  for (let dayOffset = -60; dayOffset <= 0; dayOffset++) {
    const d = new Date(today);
    d.setDate(d.getDate() + dayOffset);
    // 2-9 reservations per day, weekend bias
    const dow = d.getDay();
    const isWeekend = dow === 0 || dow === 6 || dow === 5;
    const count = (isWeekend ? 5 : 2) + Math.floor(seededRandom(dayOffset) * 4);
    for (let i = 0; i < count; i++) {
      const v = venues[Math.floor(seededRandom(dayOffset * 100 + i) * venues.length)];
      const groupSize = 2 + Math.floor(seededRandom(dayOffset * 10 + i) * 8);
      out.push({
        id: `R-${id++}`,
        venueId: v.id,
        venueName: v.name,
        city: v.city,
        date: d.toISOString().slice(0, 10),
        time: ["18:00", "19:30", "20:45", "21:00"][i % 4],
        groupSize,
        pricePerPerson: v.price_per_person,
        total: groupSize * v.price_per_person,
        name: pickName(dayOffset * 7 + i),
        email: `guest${id}@matchday.at`,
        sport: v.sports[0],
        match: v.headline_match,
        status: "confirmed",
        createdAt: d.toISOString(),
      });
    }
  }
  return out;
}

function seededRandom(n) {
  const x = Math.sin(n * 9999) * 43758.5453;
  return x - Math.floor(x);
}

const FIRST = ["Lukas", "Anna", "Maximilian", "Sophie", "Felix", "Marie", "Tobias", "Lena", "Jakob", "Hannah", "Florian", "Emma", "David", "Lara", "Noah", "Mia"];
const LAST = ["Huber", "Gruber", "Wagner", "Bauer", "Müller", "Pichler", "Steiner", "Moser", "Mayer", "Hofer", "Leitner", "Berger", "Fuchs", "Eder"];
function pickName(seed) {
  const f = FIRST[Math.floor(seededRandom(seed) * FIRST.length)];
  const l = LAST[Math.floor(seededRandom(seed + 1) * LAST.length)];
  return `${f} ${l}`;
}

export function listReservations() {
  return load();
}

export function createReservation(input) {
  const all = load();
  const v = venues.find((x) => x.id === input.venueId);
  if (!v) throw new Error("Unknown venue");
  const reservation = {
    id: `R-${Date.now().toString().slice(-6)}`,
    venueId: v.id,
    venueName: v.name,
    city: v.city,
    sport: v.sports[0],
    match: v.headline_match,
    pricePerPerson: v.price_per_person,
    total: (input.groupSize || 2) * v.price_per_person,
    status: "confirmed",
    createdAt: new Date().toISOString(),
    ...input,
  };
  all.unshift(reservation);
  cache = all;
  persist();
  return reservation;
}

export function adminStats() {
  const all = listReservations();
  const today = new Date("2026-04-25T00:00:00Z");
  const last30 = all.filter((r) => {
    const d = new Date(r.createdAt);
    return today - d <= 30 * 86400000 && today - d >= 0;
  });
  const prev30 = all.filter((r) => {
    const d = new Date(r.createdAt);
    return today - d <= 60 * 86400000 && today - d > 30 * 86400000;
  });

  const sum = (xs) => xs.reduce((a, b) => a + b, 0);
  const revenue = sum(last30.map((r) => r.total));
  const prevRevenue = sum(prev30.map((r) => r.total));
  const guests = sum(last30.map((r) => r.groupSize));
  const prevGuests = sum(prev30.map((r) => r.groupSize));

  // Daily series (last 30 days)
  const days = [];
  for (let i = 29; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const key = d.toISOString().slice(0, 10);
    const dayRev = sum(all.filter((r) => r.createdAt.slice(0, 10) === key).map((r) => r.total));
    days.push({ date: key, revenue: dayRev });
  }

  // Top venues
  const byVenue = {};
  for (const r of last30) {
    if (!byVenue[r.venueId]) byVenue[r.venueId] = { id: r.venueId, name: r.venueName, city: r.city, reservations: 0, revenue: 0, guests: 0 };
    byVenue[r.venueId].reservations += 1;
    byVenue[r.venueId].revenue += r.total;
    byVenue[r.venueId].guests += r.groupSize;
  }
  const topVenues = Object.values(byVenue).sort((a, b) => b.revenue - a.revenue);

  // By city
  const byCity = {};
  for (const r of last30) {
    byCity[r.city] = (byCity[r.city] || 0) + r.total;
  }

  // ROI: assume ad-spend of 18% of revenue (industry-style mock metric)
  const adSpend = Math.round(revenue * 0.18);
  const grossMargin = Math.round(revenue * 0.62);
  const roi = adSpend > 0 ? Math.round(((grossMargin - adSpend) / adSpend) * 100) : 0;

  return {
    revenue,
    revenueGrowth: prevRevenue ? Math.round(((revenue - prevRevenue) / prevRevenue) * 100) : 0,
    reservations: last30.length,
    activeUsers: new Set(last30.map((r) => r.email)).size,
    guests,
    guestsGrowth: prevGuests ? Math.round(((guests - prevGuests) / prevGuests) * 100) : 0,
    avgGroupSize: last30.length ? +(guests / last30.length).toFixed(1) : 0,
    occupancy: Math.min(94, Math.round((guests / (venues.reduce((a, v) => a + v.capacity, 0) * 30)) * 100 * 6)),
    adSpend,
    grossMargin,
    roi,
    days,
    topVenues,
    byCity,
    recent: all.slice(0, 12),
    totalAllTime: all.length,
  };
}
