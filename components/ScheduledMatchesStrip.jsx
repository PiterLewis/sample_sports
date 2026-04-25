import Link from "next/link";
import { getUpcomingMatches, fmtKickoff } from "@/lib/espn";
import { venuesAiring } from "@/lib/venues";
import { ArrowRight } from "lucide-react";

export default async function ScheduledMatchesStrip() {
  const all = await getUpcomingMatches({ daysAhead: 10 });
  const top = all.slice(0, 10);

  if (top.length === 0) return null;

  return (
    <section className="relative max-w-[1400px] mx-auto px-6 lg:px-12 pt-24">
      <div className="flex items-end justify-between mb-8 gap-6">
        <div>
          <div className="eyebrow mb-3">Live schedule · ESPN feed</div>
          <h2 className="display text-5xl md:text-6xl text-cream-100 tracking-tightest leading-[0.95]">
            Upcoming <em className="not-italic italic font-light text-amber-400">kickoffs</em>.
          </h2>
          <p className="mt-3 text-cream-100/60 max-w-md text-sm">
            Pulled live from ESPN. Each card shows the venues airing the match — tap to reserve.
          </p>
        </div>
        <Link href="/matches" className="hidden md:inline-flex items-center gap-2 text-sm uppercase tracking-wider text-amber-300 hover:text-amber-200 transition-colors whitespace-nowrap">
          Full schedule <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="overflow-x-auto hide-scrollbar -mx-6 px-6 lg:-mx-12 lg:px-12 pb-4">
        <div className="flex gap-4 min-w-max stagger">
          {top.map((m) => (
            <ScheduleStripCard key={m.id} match={m} airing={venuesAiring(m.leagueSlug)} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ScheduleStripCard({ match, airing }) {
  if (match.kind === "race") {
    return (
      <article className="w-[300px] shrink-0 bg-ink-700 border border-cream-100/10 hover:border-amber-400/40 transition-colors p-5">
        <Header match={match} />
        <div className="mt-4 font-display text-2xl tracking-tightest text-cream-100 leading-[1.05]">
          {match.shortName || match.name}
        </div>
        <Airing airing={airing} />
      </article>
    );
  }

  return (
    <article className="w-[320px] shrink-0 bg-ink-700 border border-cream-100/10 hover:border-amber-400/40 transition-colors p-5 group">
      <Header match={match} />
      <div className="mt-5 grid grid-cols-[1fr_auto_1fr] items-center gap-2">
        <Side team={match.home} />
        <div className="font-display italic text-cream-100/30 text-xl">vs</div>
        <Side team={match.away} />
      </div>
      <Airing airing={airing} />
    </article>
  );
}

function Header({ match }) {
  return (
    <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.25em]">
      <div className="flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
        <span className="text-amber-300">{match.shortLabel}</span>
      </div>
      <div className="scoreboard text-cream-100/70">
        {new Date(match.date).toLocaleDateString("en-GB", { day: "2-digit", month: "short" })} · {fmtKickoff(match.date)}
      </div>
    </div>
  );
}

function Side({ team }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="w-12 h-12 grid place-items-center bg-ink-800 border border-cream-100/8 rounded-full p-1.5">
        {team.logo && (
          <img
            src={team.logo}
            alt={team.name || team.short || ""}
            loading="lazy"
            className="w-full h-full object-contain"
          />
        )}
      </div>
      <div className="text-xs text-cream-100 font-medium text-center truncate w-full">
        {team.short || team.name}
      </div>
    </div>
  );
}

function Airing({ airing }) {
  if (airing.length === 0) {
    return (
      <div className="mt-5 pt-3 border-t border-cream-100/8 text-[10px] font-mono uppercase tracking-[0.25em] text-cream-100/30">
        No partnered venue airing
      </div>
    );
  }
  return (
    <div className="mt-5 pt-3 border-t border-cream-100/8">
      <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-amber-300 mb-1.5">
        {airing.length} {airing.length === 1 ? "venue airing" : "venues airing"}
      </div>
      <Link
        href={`/venues/${airing[0].id}`}
        className="text-sm text-cream-100 hover:text-amber-300 transition-colors flex items-center gap-1"
      >
        {airing[0].name} <ArrowRight className="w-3 h-3" />
      </Link>
    </div>
  );
}
