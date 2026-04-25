import Link from "next/link";
import { Star, Users, MapPin } from "lucide-react";

const accentMap = {
  amber: "text-amber-300",
  ruby: "text-ruby-500",
  moss: "text-moss-500",
};

export default function VenueCard({ venue, index = 0 }) {
  const accent = accentMap[venue.accent] || "text-amber-300";
  const scarcity = venue.spots_left <= 8;

  return (
    <Link
      href={`/venues/${venue.id}`}
      className="group relative block bg-ink-700 border border-cream-100/10 hover:border-amber-400/40 transition-all duration-500"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      {/* image */}
      <div className="relative aspect-[5/4] overflow-hidden bg-ink-900">
        <img
          src={venue.images[0]}
          alt={venue.name}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/40 to-transparent" />

        <div className="absolute top-4 left-4 flex gap-2">
          {venue.sports.slice(0, 2).map((s) => (
            <span key={s} className="text-[10px] font-mono uppercase tracking-[0.2em] text-cream-100 bg-ink-900/70 backdrop-blur px-2.5 py-1 border border-cream-100/15">
              {s}
            </span>
          ))}
        </div>

        {scarcity && (
          <div className="absolute top-4 right-4 flex items-center gap-2 bg-ruby-600/90 backdrop-blur px-2.5 py-1 text-[10px] font-mono uppercase tracking-[0.2em] text-cream-100">
            <span className="live-dot" />
            {venue.spots_left} left
          </div>
        )}

        <div className="absolute bottom-4 left-4 right-4">
          <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-amber-300 mb-1">
            Tonight · {venue.headline_match}
          </div>
        </div>
      </div>

      {/* perforation */}
      <div className="relative">
        <div className="perforated absolute inset-x-4 top-0" />
      </div>

      {/* body */}
      <div className="p-4 sm:p-5 lg:p-6">
        <div className="flex items-start justify-between gap-3 sm:gap-4 mb-2">
          <h3 className="font-display text-xl sm:text-2xl tracking-tightest leading-[1] text-cream-100">
            {venue.name}
          </h3>
          <div className="scoreboard text-xs flex items-center gap-1 text-amber-300 shrink-0 mt-1">
            <Star className="w-3 h-3 fill-amber-400 stroke-amber-400" />
            {venue.rating}
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 text-[11px] sm:text-xs text-cream-100/60 font-mono uppercase tracking-wider mb-4 sm:mb-5">
          <span className="flex items-center gap-1 truncate"><MapPin className="w-3 h-3 shrink-0" /> {venue.neighborhood}, {venue.city}</span>
          <span className="text-cream-100/30">·</span>
          <span className="flex items-center gap-1 shrink-0"><Users className="w-3 h-3" /> {venue.capacity}</span>
        </div>

        <div className="flex items-end justify-between">
          <div>
            <div className="eyebrow">From</div>
            <div className="font-display text-2xl sm:text-3xl tracking-tightest text-amber-400 leading-none">
              €{venue.price_per_person}<span className="text-sm text-cream-100/50 font-sans">/pers</span>
            </div>
          </div>
          <div className={`text-xs sm:text-sm font-medium uppercase tracking-wider ${accent} group-hover:translate-x-1 transition-transform duration-300`}>
            Reserve →
          </div>
        </div>
      </div>
    </Link>
  );
}
