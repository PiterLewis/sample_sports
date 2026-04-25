import Link from "next/link";
import { venues } from "@/lib/venues";
import VenueCard from "@/components/VenueCard";
import MatchTicker from "@/components/MatchTicker";
import ScheduledMatchesStrip from "@/components/ScheduledMatchesStrip";
import { ArrowRight, Calendar, MapPin, Sparkles, Users, TrendingUp, Award, Mountain } from "lucide-react";

export const revalidate = 1800;

export default async function Home() {
  const featured = venues.slice(0, 6);

  return (
    <main className="relative">
      {/* HERO */}
      <section className="relative overflow-hidden grain">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-12 pt-8 sm:pt-12 lg:pt-20 pb-10 lg:pb-12 relative">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            {/* left: editorial type */}
            <div className="lg:col-span-7 stagger relative z-20">
              <div className="flex items-center gap-3 mb-6 sm:mb-8">
                <span className="eyebrow">Issue №01 · Spring 2026</span>
                <span className="h-px flex-1 bg-cream-100/15 max-w-[200px]" />
                <span className="hidden sm:inline font-mono text-[10px] tracking-[0.3em] text-cream-100/50 uppercase">Wien · Graz · Salzburg · Innsbruck</span>
              </div>

              <h1 className="display text-[clamp(2.75rem,11vw,8.5rem)] leading-[0.88] text-cream-100">
                Reserve your
                <br />
                <span className="italic font-light text-amber-400">perfect</span>
                <br />
                <span className="relative">
                  matchday<span className="text-amber-400">.</span>
                </span>
              </h1>

              <p className="mt-6 sm:mt-10 text-base sm:text-lg lg:text-xl text-cream-100/70 max-w-xl leading-relaxed text-pretty">
                Austria's first curated reservation platform for premium sports viewing. From hidden Innere Stadt lounges to alpine projection halls — your seat, your match, your night.
              </p>

              <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-3 sm:gap-4">
                <Link href="/venues" className="btn-primary group">
                  Find a venue
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link href="#why-austria" className="btn-ghost">
                  Why Austria
                </Link>
              </div>

              <div className="mt-10 sm:mt-12 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-x-8 sm:gap-x-10 gap-y-4 scoreboard">
                <Stat n="58" label="curated venues" />
                <Stat n="4" label="cities" />
                <Stat n="12k+" label="seats reserved" />
                <Stat n="4.7★" label="median rating" />
              </div>
            </div>

            {/* right: image collage */}
            <div className="lg:col-span-5 relative h-[440px] sm:h-[520px] lg:h-[640px]">
              <div className="absolute right-0 top-0 w-[72%] sm:w-[75%] aspect-[3/4] overflow-hidden border border-cream-100/10 shadow-2xl shadow-ink-900/50">
                <img src={venues[0].images[0]} alt={venues[0].name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 sm:bottom-5 left-4 sm:left-5 right-4 sm:right-5">
                  <div className="text-[9px] sm:text-[10px] font-mono uppercase tracking-[0.25em] text-amber-300 mb-1.5 sm:mb-2">
                    {venues[0].city} · {venues[0].neighborhood}
                  </div>
                  <div className="font-display text-2xl sm:text-3xl tracking-tightest text-cream-100">{venues[0].name}</div>
                </div>
              </div>

              <div className="absolute left-0 bottom-10 sm:bottom-12 w-[55%] sm:w-[58%] aspect-[4/5] overflow-hidden border border-cream-100/10 shadow-2xl shadow-ink-900/60 z-10">
                <img src={venues[2].images[0]} alt={venues[2].name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900/70 via-transparent to-transparent" />
                <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4">
                  <div className="text-[9px] sm:text-[10px] font-mono uppercase tracking-[0.25em] text-amber-300 mb-1">
                    {venues[2].city}
                  </div>
                  <div className="font-display text-lg sm:text-2xl tracking-tightest text-cream-100">{venues[2].name}</div>
                </div>
              </div>

              {/* floating ticket */}
              <div className="absolute right-2 sm:right-6 bottom-0 z-20 bg-cream-100 text-ink-900 p-4 sm:p-5 w-[230px] sm:w-[280px] shadow-2xl shadow-ink-900/60 ticket">
                <div className="flex justify-between items-start mb-3 sm:mb-4">
                  <div>
                    <div className="text-[9px] font-mono uppercase tracking-[0.3em] text-ink-700/60">Confirmed</div>
                    <div className="font-display text-lg sm:text-xl tracking-tightest mt-1">2 seats</div>
                  </div>
                  <div className="text-right scoreboard">
                    <div className="text-[9px] uppercase tracking-[0.3em] text-ink-700/60">Block</div>
                    <div className="text-xl sm:text-2xl font-bold">A·14</div>
                  </div>
                </div>
                <div className="bg-[repeating-linear-gradient(to_right,#0A1628_0,#0A1628_3px,transparent_3px,transparent_6px)] h-px my-2 sm:my-3" />
                <div className="text-[11px] sm:text-xs uppercase tracking-wider text-ink-700/70">Austria Wien — Rapid</div>
                <div className="font-display text-base sm:text-lg tracking-tightest">28 April · 20:45</div>
                <div className="text-[11px] sm:text-xs mt-1.5 sm:mt-2 text-ink-700/60">Das Goldene Tor, Vienna</div>
              </div>
            </div>
          </div>
        </div>

        {/* live ticker */}
        <MatchTicker />
      </section>

      {/* SCHEDULED MATCHES — pulled live from ESPN */}
      <ScheduledMatchesStrip />

      {/* FEATURED VENUES — horizontal carousel */}
      <section className="relative max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-12 pt-16 sm:pt-20 lg:pt-24">
        <div className="flex items-end justify-between mb-6 sm:mb-10 gap-4">
          <div>
            <div className="eyebrow mb-2 sm:mb-3">Editor's pick</div>
            <h2 className="display text-4xl sm:text-5xl md:text-6xl text-cream-100 tracking-tightest leading-[0.95]">
              Where Austria <em className="text-amber-400 not-italic font-light">watches.</em>
            </h2>
          </div>
          <Link href="/venues" className="hidden sm:inline-flex items-center gap-2 text-sm uppercase tracking-wider text-amber-300 hover:text-amber-200 transition-colors whitespace-nowrap">
            All 58 venues <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="overflow-x-auto hide-scrollbar -mx-5 sm:-mx-6 px-5 sm:px-6 lg:-mx-12 lg:px-12 pb-4">
          <div className="flex gap-4 sm:gap-6 min-w-max stagger">
            {featured.map((v, i) => (
              <div key={v.id} className="w-[280px] sm:w-[340px] lg:w-[380px] shrink-0">
                <VenueCard venue={v} index={i} />
              </div>
            ))}
          </div>
        </div>

        <div className="sm:hidden mt-4 text-center">
          <Link href="/venues" className="text-sm uppercase tracking-wider text-amber-300">
            All 58 venues →
          </Link>
        </div>
      </section>

      {/* HOW IT WORKS — three-column editorial */}
      <section className="relative max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-12 pt-20 sm:pt-24 lg:pt-32">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
            <div className="eyebrow mb-2 sm:mb-3">Three steps</div>
            <h2 className="display text-4xl sm:text-5xl md:text-6xl tracking-tightest leading-[0.95] text-cream-100">
              From kickoff <em className="not-italic italic font-light text-amber-400">curiosity</em> to a confirmed seat in 60 seconds.
            </h2>
          </div>
          <div className="lg:col-span-8 grid sm:grid-cols-3 gap-px bg-cream-100/10">
            {[
              { n: "01", icon: MapPin, title: "Find your venue", body: "Filter by sport, city, group size and matchday. Browse curated venues with real spot availability." },
              { n: "02", icon: Calendar, title: "Reserve your block", body: "Pick a time slot, drop your details, confirm. No phone tag. No deposit dance." },
              { n: "03", icon: Sparkles, title: "Just show up", body: "Your block is held. Walk in, hand them your name, and the kickoff finds you mid-pour." },
            ].map((s, i) => (
              <div key={i} className="bg-ink-700 p-6 sm:p-7 lg:p-8 hover:bg-ink-600 transition-colors duration-500 group relative overflow-hidden">
                <div className="font-display text-6xl sm:text-7xl tracking-tightest text-amber-400/20 group-hover:text-amber-400/40 transition-colors absolute -top-2 -right-2">
                  {s.n}
                </div>
                <s.icon className="w-6 h-6 text-amber-400 mb-4 sm:mb-6 relative" />
                <div className="font-display text-xl sm:text-2xl tracking-tightest text-cream-100 mb-2 sm:mb-3 relative">{s.title}</div>
                <p className="text-cream-100/60 text-sm leading-relaxed relative">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY AUSTRIA */}
      <section id="why-austria" className="relative max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-12 pt-20 sm:pt-24 lg:pt-32">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <div className="eyebrow mb-2 sm:mb-3">Market dossier</div>
            <h2 className="display text-4xl sm:text-5xl md:text-6xl text-cream-100 tracking-tightest leading-[0.92]">
              Why <em className="text-amber-400 not-italic">Austria</em>?
            </h2>
            <p className="mt-4 sm:mt-6 text-cream-100/70 text-base sm:text-lg leading-relaxed text-pretty">
              A country of nine million obsessed with five sports. A hospitality industry built on craftsmanship. A FANZO-shaped gap waiting in plain sight.
            </p>

            <div className="mt-8 sm:mt-10 space-y-4">
              {[
                { icon: TrendingUp, k: "Football", v: "60% of Austrians follow the Bundesliga; 84% of 18–34 watch Champions League weekly." },
                { icon: Mountain, k: "Ski culture", v: "World Cup ski weekends draw 1.4M+ Austrian viewers — most still watch alone or in living rooms." },
                { icon: Award, k: "F1 fever", v: "Spielberg Grand Prix sells out in 11 minutes. Year-round demand for matchday hospitality is structural, not seasonal." },
                { icon: Users, k: "Hospitality DNA", v: "26,000 licensed venues. Less than 1% market themselves around live sport. The category is still unbundled." },
              ].map((row, i) => (
                <div key={i} className="flex gap-5 group">
                  <div className="w-10 h-10 shrink-0 grid place-items-center border border-amber-400/30 bg-amber-400/5 group-hover:bg-amber-400/15 transition-colors">
                    <row.icon className="w-4 h-4 text-amber-300" />
                  </div>
                  <div>
                    <div className="font-display text-xl tracking-tightest text-cream-100">{row.k}</div>
                    <p className="text-sm text-cream-100/65 mt-1 leading-relaxed">{row.v}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 relative">
            {/* stylised map / city panel */}
            <div className="relative aspect-[4/5] sm:aspect-[5/6] lg:aspect-[4/5] bg-gradient-to-br from-ink-700 to-ink-900 border border-cream-100/10 overflow-hidden">
              <div className="absolute inset-0 opacity-40" style={{
                backgroundImage: "radial-gradient(circle at 1px 1px, rgba(245,240,232,0.18) 1px, transparent 0)",
                backgroundSize: "24px 24px",
              }} />

              {/* city pins — labelSide picked so labels stay inside the panel on mobile */}
              {[
                { name: "Vienna", x: 78, y: 38, count: "16 venues", primary: true, labelSide: "left" },
                { name: "Graz", x: 65, y: 72, count: "9 venues", labelSide: "left" },
                { name: "Salzburg", x: 36, y: 38, count: "12 venues", labelSide: "right" },
                { name: "Innsbruck", x: 18, y: 52, count: "8 venues", labelSide: "right" },
              ].map((c) => (
                <div key={c.name} className="absolute" style={{ left: `${c.x}%`, top: `${c.y}%`, transform: "translate(-50%, -50%)" }}>
                  <div className="relative">
                    <div className={`w-3 h-3 rounded-full ${c.primary ? "bg-amber-400" : "bg-cream-100"}`} />
                    <div className={`absolute inset-0 rounded-full ${c.primary ? "bg-amber-400" : "bg-cream-100"} animate-pulse-slow`} />
                    <div
                      className={`absolute top-[-2px] whitespace-nowrap ${
                        c.labelSide === "left" ? "right-5 text-right" : "left-5 text-left"
                      }`}
                    >
                      <div className="font-display text-lg sm:text-xl lg:text-2xl tracking-tightest text-cream-100">{c.name}</div>
                      <div className="text-[9px] sm:text-[10px] font-mono uppercase tracking-[0.25em] text-amber-300">{c.count}</div>
                    </div>
                  </div>
                </div>
              ))}

              {/* map title */}
              <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6">
                <div className="text-[9px] sm:text-[10px] font-mono uppercase tracking-[0.3em] text-cream-100/50 mb-2">A national footprint</div>
                <div className="editorial-rule" />
                <div className="mt-3 flex justify-between items-end gap-3">
                  <div className="font-display text-lg sm:text-xl lg:text-2xl tracking-tightest text-cream-100 leading-tight">Republic of Austria</div>
                  <div className="scoreboard text-amber-300 text-[11px] sm:text-sm whitespace-nowrap">N 47.5° E 14.5°</div>
                </div>
              </div>

              {/* corner stamp */}
              <div className="absolute top-4 sm:top-6 right-4 sm:right-6 border border-amber-400/40 px-2.5 sm:px-3 py-1.5 sm:py-2 text-amber-300 scoreboard text-xs">
                <div className="text-[9px] uppercase tracking-[0.3em] text-amber-400/70">Mvp dossier</div>
                <div className="text-sm sm:text-base">2026</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA STRIP */}
      <section className="relative max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-12 pt-20 sm:pt-24 lg:pt-32">
        <div className="relative overflow-hidden bg-gradient-to-br from-ink-700 via-ink-700 to-ink-600 border border-cream-100/10 px-6 sm:px-8 lg:px-16 py-12 sm:py-16 lg:py-24">
          <div className="absolute -right-20 -top-20 w-96 h-96 rounded-full bg-amber-400/10 blur-3xl" />
          <div className="absolute left-0 bottom-0 w-72 h-72 rounded-full bg-ruby-600/15 blur-3xl" />
          <div className="relative grid lg:grid-cols-12 gap-6 sm:gap-8 items-center">
            <div className="lg:col-span-8">
              <div className="eyebrow mb-2 sm:mb-3">Tonight at 20:45</div>
              <h3 className="display text-3xl sm:text-4xl md:text-6xl text-cream-100 tracking-tightest leading-[0.95]">
                Three derby tickets left at <em className="not-italic text-amber-400">Stadtkellerei</em>.
              </h3>
              <p className="mt-3 sm:mt-4 text-cream-100/60 max-w-xl text-sm sm:text-base">
                Vienna's loudest cellar holds the Sturm Graz vs LASK kickoff in two hours. After that, the doors close.
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <Link href="/venues/stadtkellerei" className="btn-primary group">
                Take the seat
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function Stat({ n, label }) {
  return (
    <div>
      <div className="font-display text-3xl text-amber-400 tracking-tightest leading-none">{n}</div>
      <div className="text-[10px] uppercase tracking-[0.25em] text-cream-100/50 font-mono mt-1">{label}</div>
    </div>
  );
}
