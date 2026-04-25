import Link from "next/link";
import { fmtKickoff } from "@/lib/espn";

const leagueColor = {
  "aut.1": "amber",
  "uefa.champions": "ruby",
  "eng.1": "amber",
  "ger.1": "moss",
  "f1": "ruby",
};

const colorMap = {
  amber: { dot: "bg-amber-400", text: "text-amber-300", border: "border-amber-400/40" },
  ruby: { dot: "bg-ruby-500", text: "text-ruby-500", border: "border-ruby-500/40" },
  moss: { dot: "bg-moss-500", text: "text-moss-500", border: "border-moss-500/40" },
};

export default function MatchCard({ match, airing = [], compact = false }) {
  const color = colorMap[leagueColor[match.leagueSlug] || "amber"];

  if (match.kind === "race") {
    return (
      <article className={`bg-ink-700 border border-cream-100/10 hover:${color.border} transition-colors p-5 ${compact ? "" : "lg:p-6"}`}>
        <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.25em] mb-4">
          <span className={`w-1.5 h-1.5 rounded-full ${color.dot}`} />
          <span className={color.text}>{match.shortLabel}</span>
          <span className="text-cream-100/40">·</span>
          <span className="text-cream-100/50">{fmtKickoff(match.date)} CET</span>
        </div>
        <div className="font-display text-2xl tracking-tightest text-cream-100 leading-[1.05]">
          {match.shortName || match.name}
        </div>
        {match.city && (
          <div className="text-xs text-cream-100/55 mt-2">{match.city}{match.country ? `, ${match.country}` : ""}</div>
        )}
        {airing.length > 0 && <AiringStrip airing={airing} />}
      </article>
    );
  }

  return (
    <article className={`relative bg-ink-700 border border-cream-100/10 hover:${color.border} transition-all duration-300 p-5 ${compact ? "" : "lg:p-6"} group`}>
      <div className="flex items-center justify-between gap-2 mb-5">
        <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.25em]">
          <span className={`w-1.5 h-1.5 rounded-full ${color.dot}`} />
          <span className={color.text}>{match.shortLabel}</span>
        </div>
        <div className="scoreboard text-xs text-cream-100/70">{fmtKickoff(match.date)} CET</div>
      </div>

      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
        <TeamSide team={match.home} side="home" />
        <div className="font-display italic text-cream-100/30 text-2xl">vs</div>
        <TeamSide team={match.away} side="away" />
      </div>

      {!compact && match.venue && (
        <div className="mt-5 pt-4 border-t border-cream-100/8 text-[10px] font-mono uppercase tracking-[0.25em] text-cream-100/40">
          {match.venue}
        </div>
      )}

      {airing.length > 0 && <AiringStrip airing={airing} />}
    </article>
  );
}

function TeamSide({ team, side }) {
  return (
    <div className={`flex flex-col items-center gap-2 ${side === "away" ? "" : ""}`}>
      <div className="w-14 h-14 lg:w-16 lg:h-16 grid place-items-center bg-ink-800 border border-cream-100/8 rounded-full p-2">
        {team.logo ? (
          <img
            src={team.logo}
            alt={team.name || team.short || ""}
            className="w-full h-full object-contain"
            loading="lazy"
          />
        ) : null}
      </div>
      <div className="text-center min-w-0 w-full">
        <div className="text-sm text-cream-100 font-medium truncate">{team.short || team.name}</div>
      </div>
    </div>
  );
}

function AiringStrip({ airing }) {
  return (
    <div className="mt-5 pt-4 border-t border-cream-100/8">
      <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-amber-300 mb-2 flex items-center gap-2">
        <span className="w-1 h-1 rounded-full bg-amber-400 animate-pulse-slow" />
        Airing at {airing.length} {airing.length === 1 ? "venue" : "venues"}
      </div>
      <div className="flex flex-wrap gap-1.5">
        {airing.slice(0, 4).map((v) => (
          <Link
            key={v.id}
            href={`/venues/${v.id}`}
            className="text-[11px] font-medium px-2.5 py-1 bg-ink-800 border border-cream-100/10 text-cream-100/85 hover:text-amber-300 hover:border-amber-400/40 transition-colors"
          >
            {v.name} <span className="text-cream-100/40 ml-1">{v.city}</span>
          </Link>
        ))}
        {airing.length > 4 && (
          <span className="text-[11px] px-2.5 py-1 text-cream-100/50">+{airing.length - 4}</span>
        )}
      </div>
    </div>
  );
}
