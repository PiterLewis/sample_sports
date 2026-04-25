import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Star, MapPin, Users, Trophy, Tv } from "lucide-react";
import { getVenue, venues } from "@/lib/venues";
import { getMatchesForLeagues, fmtKickoff, LEAGUES } from "@/lib/espn";
import PhotoCarousel from "@/components/PhotoCarousel";
import ReservationForm from "@/components/ReservationForm";
import MatchCard from "@/components/MatchCard";

export const revalidate = 1800;

export function generateStaticParams() {
  return venues.map((v) => ({ id: v.id }));
}

export default async function VenueDetail({ params }) {
  const venue = getVenue(params.id);
  if (!venue) notFound();

  const apiMatches = venue.broadcasts?.length
    ? await getMatchesForLeagues(venue.broadcasts, 14)
    : [];
  const liveMatches = apiMatches.slice(0, 9);

  return (
    <main className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-12 pt-6 sm:pt-8">
      {/* breadcrumb */}
      <Link href="/venues" className="inline-flex items-center gap-2 text-sm text-cream-100/60 hover:text-amber-300 transition-colors mb-4 sm:mb-6">
        <ArrowLeft className="w-4 h-4" /> Back to venues
      </Link>

      {/* carousel */}
      <PhotoCarousel images={venue.images} name={venue.name} />

      {/* header below carousel */}
      <div className="grid lg:grid-cols-12 gap-6 sm:gap-8 mt-6 sm:mt-10">
        <div className="lg:col-span-8">
          <div className="flex items-start justify-between gap-4 sm:gap-6 mb-4 sm:mb-6">
            <div className="min-w-0">
              <div className="eyebrow mb-1.5 sm:mb-2">{venue.city} · {venue.neighborhood}</div>
              <h1 className="display text-4xl sm:text-5xl md:text-7xl tracking-tightest leading-[0.92] text-cream-100">
                {venue.name}
              </h1>
              <p className="mt-3 sm:mt-4 text-amber-300 italic font-display text-base sm:text-xl tracking-tightest">"{venue.tagline}"</p>
            </div>
            <div className="text-right shrink-0">
              <div className="flex items-center gap-1 justify-end text-amber-400">
                <Star className="w-4 h-4 fill-amber-400" />
                <span className="font-display text-2xl sm:text-3xl tracking-tightest">{venue.rating}</span>
              </div>
              <div className="text-[10px] sm:text-xs text-cream-100/50 font-mono uppercase tracking-[0.2em] mt-0.5 sm:mt-1">
                {venue.reviews} reviews
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-6 sm:mb-8">
            {venue.sports.map((s) => (
              <span key={s} className="chip">{s}</span>
            ))}
            <span className="chip flex items-center gap-1.5"><Users className="w-3 h-3" /> Capacity {venue.capacity}</span>
            <span className="chip flex items-center gap-1.5"><MapPin className="w-3 h-3" /> {venue.neighborhood}</span>
          </div>

          <div className="editorial-rule mb-6 sm:mb-8" />

          <p className="text-base sm:text-lg text-cream-100/80 leading-relaxed text-pretty max-w-2xl">
            {venue.description}
          </p>

          {/* WHAT'S ON — live ESPN feed */}
          {liveMatches.length > 0 && (
            <section className="mt-10 sm:mt-14">
              <div className="flex items-baseline justify-between mb-5 sm:mb-6 gap-4 flex-wrap">
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl tracking-tightest text-cream-100 flex items-center gap-2 sm:gap-3">
                    <Tv className="w-5 h-5 sm:w-6 sm:h-6 text-amber-400" /> What's on the screens
                  </h2>
                  <p className="text-xs sm:text-sm text-cream-100/55 mt-1">
                    Live from ESPN — fixtures from the leagues this venue broadcasts.
                  </p>
                </div>
                <span className="eyebrow">{liveMatches.length} fixtures · 14 days</span>
              </div>

              <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
                {liveMatches.map((m) => (
                  <MatchCard key={m.id} match={m} compact />
                ))}
              </div>

              <div className="flex flex-wrap gap-1.5 sm:gap-2 mt-4 sm:mt-5">
                {venue.broadcasts.map((b) => (
                  <span key={b} className="chip">📺 {leagueLabel(b)}</span>
                ))}
              </div>
            </section>
          )}

          {/* CURATED schedule (in-house events / table reservations) */}
          <section className="mt-10 sm:mt-14">
            <div className="flex items-baseline justify-between mb-5 sm:mb-6 gap-3 flex-wrap">
              <h2 className="font-display text-2xl sm:text-3xl tracking-tightest text-cream-100">House programme</h2>
              <span className="eyebrow">Curated by the venue</span>
            </div>
            <div className="border border-cream-100/10">
              {venue.matches.map((m, i) => (
                <div
                  key={i}
                  className={`grid grid-cols-[auto_1fr_auto] gap-3 sm:gap-4 lg:gap-8 px-4 sm:px-5 lg:px-8 py-4 sm:py-5 items-center ${
                    i !== venue.matches.length - 1 ? "border-b border-cream-100/8" : ""
                  } hover:bg-ink-700/50 transition-colors`}
                >
                  <div className="scoreboard text-center w-12 sm:w-16">
                    <div className="text-[9px] sm:text-[10px] font-mono uppercase text-amber-300 tracking-[0.25em]">
                      {new Date(m.date).toLocaleDateString("en-GB", { month: "short" }).toUpperCase()}
                    </div>
                    <div className="font-display text-2xl sm:text-3xl tracking-tightest text-cream-100 leading-none">
                      {new Date(m.date).getDate()}
                    </div>
                    <div className="text-[11px] sm:text-xs text-cream-100/50 mt-0.5 sm:mt-1">{m.time}</div>
                  </div>
                  <div className="min-w-0">
                    <div className="font-display text-base sm:text-xl tracking-tightest text-cream-100 truncate">
                      {m.home} <span className="text-cream-100/40 font-light italic">vs</span> {m.away}
                    </div>
                    <div className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.2em] text-cream-100/50 mt-1 flex items-center gap-1.5">
                      <Trophy className="w-3 h-3 text-amber-400 shrink-0" />
                      <span className="truncate">{m.competition}</span>
                    </div>
                  </div>
                  <div className="hidden md:block text-xs uppercase tracking-wider text-amber-300">Held →</div>
                </div>
              ))}
            </div>
          </section>

          {/* amenities */}
          <section className="mt-10 sm:mt-14">
            <h2 className="font-display text-2xl sm:text-3xl tracking-tightest text-cream-100 mb-4 sm:mb-6">What's included</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3">
              {venue.amenities.map((a) => (
                <div key={a} className="flex items-center gap-3 px-3 sm:px-4 py-2.5 sm:py-3 bg-ink-700 border border-cream-100/10 hover:border-amber-400/30 transition-colors">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                  <span className="text-sm text-cream-100/85">{a}</span>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* reservation column */}
        <div className="lg:col-span-4">
          <ReservationForm venue={venue} />
        </div>
      </div>

      <div className="h-16 sm:h-24" />
    </main>
  );
}

function leagueLabel(slug) {
  return LEAGUES.find((l) => l.slug === slug)?.label || slug;
}
