import { adminStats } from "@/lib/db";
import RevenueChart from "@/components/admin/RevenueChart";
import { TrendingUp, TrendingDown, Users, ShoppingBag, Wallet, Target, Calendar, MapPin } from "lucide-react";

export const dynamic = "force-dynamic";

export default function AdminPage() {
  const s = adminStats();
  const totalCity = Object.values(s.byCity).reduce((a, b) => a + b, 0);

  return (
    <main className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-12 pt-6 sm:pt-8 lg:pt-12">
      {/* header — scoreboard top bar */}
      <div className="bg-ink-900 border border-amber-400/30 px-4 sm:px-6 py-3 sm:py-4 mb-6 sm:mb-8 flex flex-wrap items-center justify-between gap-3 sm:gap-4">
        <div className="flex items-center gap-3 sm:gap-4">
          <span className="live-dot" />
          <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-amber-300">Operator · Live</div>
          <div className="hidden md:block scoreboard text-cream-100/70 text-xs">
            {new Date().toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" })}
          </div>
        </div>
        <div className="flex items-center gap-3 sm:gap-6 scoreboard text-[10px] sm:text-xs">
          <span className="text-cream-100/50 hidden sm:inline">v0.1 · MVP</span>
          <span className="text-amber-300">All venues · 30 days</span>
        </div>
      </div>

      <div className="flex items-baseline justify-between mb-6 sm:mb-10 gap-4">
        <div>
          <div className="eyebrow mb-2 sm:mb-3">Operator dashboard</div>
          <h1 className="display text-4xl sm:text-5xl md:text-7xl tracking-tightest leading-[0.92] text-cream-100">
            The <em className="not-italic italic font-light text-amber-400">scoreboard</em>.
          </h1>
        </div>
        <div className="text-right hidden lg:block">
          <div className="scoreboard text-amber-300 text-3xl">{s.totalAllTime.toLocaleString("en-AT")}</div>
          <div className="text-xs uppercase tracking-[0.25em] font-mono text-cream-100/50 mt-1">all-time reservations</div>
        </div>
      </div>

      {/* KPI strip */}
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-px bg-cream-100/8 border border-cream-100/10 mb-8 sm:mb-12">
        <Kpi icon={Wallet} label="Revenue · 30d" value={`€${s.revenue.toLocaleString("en-AT")}`} delta={s.revenueGrowth} />
        <Kpi icon={ShoppingBag} label="Reservations" value={s.reservations.toLocaleString("en-AT")} sub="confirmed" />
        <Kpi icon={Users} label="Active users" value={s.activeUsers.toLocaleString("en-AT")} sub="unique guests" />
        <Kpi icon={Target} label="ROI" value={`${s.roi}%`} delta={null} sub="vs ad spend" highlight />
        <Kpi icon={Calendar} label="Avg group" value={s.avgGroupSize.toString()} sub="per booking" />
        <Kpi icon={TrendingUp} label="Occupancy" value={`${s.occupancy}%`} sub="of capacity" />
      </div>

      {/* chart + city bars */}
      <div className="grid lg:grid-cols-12 gap-px bg-cream-100/8 border border-cream-100/10 mb-8 sm:mb-12">
        <div className="lg:col-span-8 bg-ink-700 p-5 sm:p-6 lg:p-8">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-5 sm:mb-6 gap-2 sm:gap-4">
            <div>
              <div className="eyebrow mb-1">Revenue · last 30 days</div>
              <div className="font-display text-2xl sm:text-3xl tracking-tightest text-cream-100">
                €{s.revenue.toLocaleString("en-AT")}
                <span className={`ml-2 sm:ml-3 text-sm sm:text-base ${s.revenueGrowth >= 0 ? "text-amber-300" : "text-ruby-500"}`}>
                  {s.revenueGrowth >= 0 ? "▲" : "▼"} {Math.abs(s.revenueGrowth)}%
                </span>
              </div>
            </div>
            <div className="text-left sm:text-right scoreboard text-[11px] sm:text-xs text-cream-100/50">
              <div>Gross margin · €{s.grossMargin.toLocaleString("en-AT")}</div>
              <div>Ad spend · €{s.adSpend.toLocaleString("en-AT")}</div>
            </div>
          </div>
          <RevenueChart days={s.days} />
        </div>

        <div className="lg:col-span-4 bg-ink-700 p-5 sm:p-6 lg:p-8">
          <div className="eyebrow mb-1">Cities · 30d revenue</div>
          <div className="font-display text-2xl sm:text-3xl tracking-tightest text-cream-100 mb-5 sm:mb-6">
            €{totalCity.toLocaleString("en-AT")}
          </div>
          <div className="space-y-5">
            {Object.entries(s.byCity)
              .sort((a, b) => b[1] - a[1])
              .map(([city, rev]) => {
                const pct = totalCity ? Math.round((rev / totalCity) * 100) : 0;
                return (
                  <div key={city}>
                    <div className="flex justify-between items-baseline mb-2">
                      <div className="flex items-center gap-2 text-cream-100/85">
                        <MapPin className="w-3 h-3 text-amber-400" />
                        <span className="text-sm">{city}</span>
                      </div>
                      <div className="scoreboard text-amber-300 text-sm">€{rev.toLocaleString("en-AT")}</div>
                    </div>
                    <div className="h-2 bg-ink-900 relative overflow-hidden">
                      <div className="absolute inset-y-0 left-0 bg-gradient-to-r from-amber-500 to-amber-400" style={{ width: `${pct}%` }} />
                    </div>
                    <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-cream-100/40 mt-1">{pct}% of mix</div>
                  </div>
                );
              })}
          </div>
        </div>
      </div>

      {/* tables */}
      <div className="grid lg:grid-cols-12 gap-px bg-cream-100/8 border border-cream-100/10 mb-8 sm:mb-12">
        {/* top venues */}
        <div className="lg:col-span-7 bg-ink-700 p-5 sm:p-6 lg:p-8">
          <div className="flex items-baseline justify-between mb-5 sm:mb-6 gap-3">
            <div>
              <div className="eyebrow mb-1">Top performing venues</div>
              <div className="font-display text-xl sm:text-2xl tracking-tightest text-cream-100">By 30-day revenue</div>
            </div>
            <span className="hidden md:inline text-xs uppercase tracking-[0.2em] font-mono text-cream-100/50">€ / reservations / guests</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-[10px] font-mono uppercase tracking-[0.2em] text-cream-100/40 border-b border-cream-100/10">
                  <th className="pb-3 font-normal">#</th>
                  <th className="pb-3 font-normal">Venue</th>
                  <th className="pb-3 font-normal">City</th>
                  <th className="pb-3 font-normal text-right">Reservations</th>
                  <th className="pb-3 font-normal text-right">Guests</th>
                  <th className="pb-3 font-normal text-right">Revenue</th>
                </tr>
              </thead>
              <tbody className="scoreboard">
                {s.topVenues.slice(0, 8).map((v, i) => (
                  <tr key={v.id} className="border-b border-cream-100/5 hover:bg-ink-600 transition-colors">
                    <td className="py-3 text-amber-400 w-8">{String(i + 1).padStart(2, "0")}</td>
                    <td className="py-3 text-cream-100 font-medium">{v.name}</td>
                    <td className="py-3 text-cream-100/60">{v.city}</td>
                    <td className="py-3 text-right text-cream-100/85">{v.reservations}</td>
                    <td className="py-3 text-right text-cream-100/85">{v.guests}</td>
                    <td className="py-3 text-right text-amber-300 font-medium">€{v.revenue.toLocaleString("en-AT")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* recent reservations */}
        <div className="lg:col-span-5 bg-ink-700 p-5 sm:p-6 lg:p-8">
          <div className="flex items-baseline justify-between mb-5 sm:mb-6 gap-3">
            <div>
              <div className="eyebrow mb-1">Recent reservations</div>
              <div className="font-display text-xl sm:text-2xl tracking-tightest text-cream-100">Live feed</div>
            </div>
            <span className="text-[11px] sm:text-xs flex items-center gap-1.5 text-amber-300 whitespace-nowrap">
              <span className="live-dot" /> auto-updating
            </span>
          </div>

          <div className="space-y-3 max-h-[440px] overflow-y-auto pr-1">
            {s.recent.map((r) => (
              <div key={r.id} className="grid grid-cols-[auto_1fr_auto] gap-3 items-center px-4 py-3 border border-cream-100/8 hover:border-amber-400/30 transition-colors">
                <div className="w-9 h-9 grid place-items-center bg-amber-400/10 text-amber-300 scoreboard text-[10px] tracking-tighter">
                  {r.id.replace("R-", "")}
                </div>
                <div className="min-w-0">
                  <div className="text-sm text-cream-100 truncate">{r.name}</div>
                  <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-cream-100/50 truncate">
                    {r.venueName} · {r.date}
                  </div>
                </div>
                <div className="text-right">
                  <div className="scoreboard text-amber-300 text-sm">€{r.total}</div>
                  <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-cream-100/40">
                    {r.groupSize} ppl
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* secondary KPI row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-cream-100/8 border border-cream-100/10 mb-24">
        <Mini label="Conversion" value="14.2%" sub="visit → reservation" delta={2.4} />
        <Mini label="Avg ticket" value={`€${Math.round(s.revenue / Math.max(s.reservations, 1))}`} sub="per reservation" delta={null} />
        <Mini label="Repeat rate" value="38%" sub="returning guests" delta={5.1} />
        <Mini label="NPS" value="72" sub="post-matchday survey" delta={null} highlight />
      </div>
    </main>
  );
}

function Kpi({ icon: Icon, label, value, delta, sub, highlight }) {
  return (
    <div className={`bg-ink-700 px-4 sm:px-5 py-5 sm:py-6 relative ${highlight ? "ring-1 ring-amber-400/30 ring-inset" : ""}`}>
      <div className="flex items-center justify-between mb-2 sm:mb-3">
        <Icon className="w-4 h-4 text-amber-400" />
        {delta !== null && delta !== undefined && (
          <div className={`flex items-center gap-1 text-[10px] font-mono uppercase tracking-[0.2em] ${delta >= 0 ? "text-amber-300" : "text-ruby-500"}`}>
            {delta >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
            {Math.abs(delta)}%
          </div>
        )}
      </div>
      <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-cream-100/50 mb-1">{label}</div>
      <div className={`font-display text-2xl sm:text-3xl lg:text-4xl tracking-tightest leading-none ${highlight ? "text-amber-400" : "text-cream-100"}`}>
        {value}
      </div>
      {sub && <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-cream-100/40 mt-2">{sub}</div>}
    </div>
  );
}

function Mini({ label, value, sub, delta, highlight }) {
  return (
    <div className="bg-ink-700 px-4 sm:px-5 py-5 sm:py-6">
      <div className="flex items-center justify-between mb-2">
        <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-cream-100/50">{label}</div>
        {delta !== null && (
          <span className="text-[10px] font-mono text-amber-300">▲ {delta}%</span>
        )}
      </div>
      <div className={`font-display text-2xl sm:text-3xl tracking-tightest ${highlight ? "text-amber-400" : "text-cream-100"}`}>
        {value}
      </div>
      <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-cream-100/40 mt-1">{sub}</div>
    </div>
  );
}
