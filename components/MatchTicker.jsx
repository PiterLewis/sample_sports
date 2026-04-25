import { venues } from "@/lib/venues";

function fmtDate(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short" }).toUpperCase();
}

export default function MatchTicker() {
  const matches = venues
    .flatMap((v) => v.matches.map((m) => ({ ...m, venue: v.name, city: v.city })))
    .sort((a, b) => a.date.localeCompare(b.date));

  // duplicate for seamless loop
  const loop = [...matches, ...matches];

  return (
    <div className="relative overflow-hidden border-y border-cream-100/10 bg-ink-900/60 py-3">
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-ink-900 to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-ink-900 to-transparent z-10 pointer-events-none" />
      <div className="flex gap-12 whitespace-nowrap animate-ticker scoreboard text-cream-100/80 text-sm">
        {loop.map((m, i) => (
          <span key={i} className="flex items-center gap-3">
            <span className="live-dot" />
            <span className="text-amber-400 font-medium">{fmtDate(m.date)}</span>
            <span>{m.time}</span>
            <span className="text-cream-100/40">·</span>
            <span className="font-medium">{m.home}</span>
            <span className="text-cream-100/40">vs</span>
            <span className="font-medium">{m.away}</span>
            <span className="text-cream-100/40">·</span>
            <span className="text-cream-100/60">{m.venue}, {m.city}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
