import Link from "next/link";
import { getUpcomingMatches, groupByDay, fmtDay, LEAGUES } from "@/lib/espn";
import { venuesAiring } from "@/lib/venues";
import MatchCard from "@/components/MatchCard";
import { Calendar, Tv, Trophy, AlertCircle } from "lucide-react";

export const revalidate = 1800;

export default async function MatchesPage() {
  const matches = await getUpcomingMatches({ daysAhead: 21 });
  const grouped = groupByDay(matches);

  // Per-league counts
  const counts = {};
  for (const m of matches) counts[m.leagueSlug] = (counts[m.leagueSlug] || 0) + 1;

  const apiOk = matches.length > 0;

  return (
    <main className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-12 pt-8 sm:pt-12 lg:pt-16">
      {/* header */}
      <div className="grid lg:grid-cols-12 gap-4 sm:gap-8 items-end pb-6 sm:pb-10">
        <div className="lg:col-span-8">
          <div className="eyebrow mb-2 sm:mb-3">Live schedule · ESPN public feed</div>
          <h1 className="display text-4xl sm:text-5xl md:text-7xl tracking-tightest leading-[0.92] text-cream-100">
            The next <em className="not-italic italic font-light text-amber-400">three weeks</em> of Austrian sport.
          </h1>
          <p className="mt-4 sm:mt-5 text-sm sm:text-base text-cream-100/65 max-w-xl text-pretty">
            Live fixtures pulled from ESPN's public scoreboard. Each match shows which Matchday venues will be airing it tonight.
          </p>
        </div>
        <div className="lg:col-span-4 lg:text-right">
          <div className="scoreboard text-amber-300 text-2xl sm:text-3xl">{matches.length}</div>
          <div className="text-[11px] sm:text-xs uppercase tracking-[0.25em] font-mono text-cream-100/50 mt-1">fixtures · next 21 days</div>
        </div>
      </div>

      {/* league filters */}
      <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-8 sm:mb-12 pb-5 sm:pb-6 border-b border-cream-100/10">
        <span className="eyebrow mr-1 sm:mr-2 w-full sm:w-auto">Leagues</span>
        {LEAGUES.map((l) => {
          const c = counts[l.slug] || 0;
          return (
            <a
              key={l.slug}
              href={`#${l.slug}`}
              className={`group flex items-center gap-2 px-2.5 sm:px-3 py-1.5 sm:py-2 border text-xs sm:text-sm transition-colors ${
                c > 0
                  ? "border-cream-100/15 text-cream-100 hover:border-amber-400/50 hover:bg-amber-400/5"
                  : "border-cream-100/8 text-cream-100/30"
              }`}
            >
              <span className="font-display text-sm sm:text-base tracking-tightest">{l.short}</span>
              <span className="scoreboard text-xs text-amber-300">{c}</span>
            </a>
          );
        })}
      </div>

      {!apiOk && (
        <div className="flex items-start gap-4 bg-ruby-700/30 border border-ruby-500/40 p-5 mb-12">
          <AlertCircle className="w-5 h-5 text-ruby-500 mt-0.5 shrink-0" />
          <div>
            <div className="font-display text-xl tracking-tightest text-cream-100">ESPN feed temporarily unavailable</div>
            <div className="text-sm text-cream-100/60 mt-1">
              The public schedule API didn't respond. Refresh in a few minutes — meanwhile, browse the curated{" "}
              <Link href="/venues" className="text-amber-300 underline">venue directory</Link>.
            </div>
          </div>
        </div>
      )}

      {/* grouped by day */}
      <div className="space-y-10 sm:space-y-16 pb-16 sm:pb-24">
        {grouped.map(({ date, items }) => (
          <section key={date} id={`day-${date}`}>
            <div className="grid lg:grid-cols-12 gap-3 sm:gap-6 mb-4 sm:mb-6 items-end">
              <div className="lg:col-span-4">
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-5xl sm:text-6xl lg:text-7xl text-amber-400 tracking-tightest leading-none">
                    {new Date(date).getDate()}
                  </span>
                  <div>
                    <div className="font-display text-xl sm:text-2xl text-cream-100 tracking-tightest leading-tight">
                      {new Date(date).toLocaleDateString("en-GB", { month: "long" })}
                    </div>
                    <div className="text-[10px] font-mono uppercase tracking-[0.3em] text-cream-100/50">
                      {new Date(date).toLocaleDateString("en-GB", { weekday: "long" })}
                    </div>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-8 flex items-center gap-4">
                <div className="editorial-rule flex-1" />
                <div className="scoreboard text-[11px] sm:text-xs text-amber-300 whitespace-nowrap">
                  {items.length} {items.length === 1 ? "fixture" : "fixtures"}
                </div>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {items.map((m) => (
                <MatchCard key={m.id} match={m} airing={venuesAiring(m.leagueSlug)} />
              ))}
            </div>
          </section>
        ))}

        {apiOk && grouped.length === 0 && (
          <div className="text-center py-24 text-cream-100/50">
            <Calendar className="w-8 h-8 mx-auto mb-4 text-amber-400/50" />
            No fixtures found in the next 21 days.
          </div>
        )}
      </div>

      {/* footnote */}
      <div className="border-t border-cream-100/10 pt-8 mb-24 text-xs text-cream-100/40 font-mono uppercase tracking-[0.2em]">
        Schedule refreshes every 30 minutes · Source: ESPN public scoreboard · Times CET (Vienna)
      </div>
    </main>
  );
}
