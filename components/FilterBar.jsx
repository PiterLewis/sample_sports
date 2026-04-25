"use client";

import { Search, X, SlidersHorizontal } from "lucide-react";
import { useState } from "react";
import { SPORTS, CITIES } from "@/lib/venues";

export default function FilterBar({ filters, setFilters }) {
  const [expanded, setExpanded] = useState(false);
  const update = (k, v) => setFilters((f) => ({ ...f, [k]: v }));

  const reset = () => setFilters({ sport: "", city: "", date: "", group: "", q: "" });
  const active = !!(filters.sport || filters.city || filters.date || filters.group || filters.q);
  const activeCount = [filters.sport, filters.city, filters.date, filters.group, filters.q].filter(Boolean).length;

  return (
    <div className="bg-ink-700 border border-cream-100/10">
      {/* Always visible: search + toggle (mobile) */}
      <div className="grid grid-cols-[1fr_auto] lg:grid-cols-[1.4fr_1fr_1fr_1fr_0.8fr_auto] gap-px bg-cream-100/8">
        <Field label="Search">
          <div className="flex items-center gap-2">
            <Search className="w-4 h-4 text-amber-300/70 shrink-0" />
            <input
              value={filters.q}
              onChange={(e) => update("q", e.target.value)}
              placeholder="Goldenes Tor, Mozart's Box…"
              className="bg-transparent outline-none text-cream-100 placeholder-cream-100/30 w-full text-sm min-w-0"
            />
          </div>
        </Field>

        {/* Mobile: filter toggle */}
        <button
          onClick={() => setExpanded((v) => !v)}
          className="lg:hidden bg-ink-700 hover:bg-ink-600 px-4 flex items-center gap-2 text-cream-100/85 text-xs uppercase tracking-[0.2em] font-mono transition-colors"
        >
          <SlidersHorizontal className="w-4 h-4 text-amber-300" />
          Filters
          {activeCount > 0 && (
            <span className="bg-amber-400 text-ink-900 text-[10px] font-bold px-1.5 py-0.5 rounded-full leading-none scoreboard">
              {activeCount}
            </span>
          )}
        </button>

        {/* Desktop: inline */}
        <div className="hidden lg:contents">
          <Select label="Sport" value={filters.sport} onChange={(v) => update("sport", v)} options={SPORTS} />
          <Select label="City" value={filters.city} onChange={(v) => update("city", v)} options={CITIES} />
          <Field label="Date">
            <input
              type="date"
              value={filters.date}
              onChange={(e) => update("date", e.target.value)}
              className="bg-transparent outline-none text-cream-100 w-full text-sm scoreboard"
              style={{ colorScheme: "dark" }}
            />
          </Field>
          <Select label="Group" value={filters.group} onChange={(v) => update("group", v)}
            options={["1-2", "3-4", "5-8", "9+"]} />
          <button
            onClick={reset}
            disabled={!active}
            className={`px-5 py-3 text-xs uppercase tracking-[0.2em] font-mono transition ${
              active
                ? "bg-ruby-600 text-cream-100 hover:bg-ruby-500"
                : "bg-ink-600 text-cream-100/30 cursor-not-allowed"
            }`}
          >
            {active ? <span className="flex items-center gap-2"><X className="w-3 h-3" /> clear</span> : "—"}
          </button>
        </div>
      </div>

      {/* Mobile: expanded filter drawer */}
      {expanded && (
        <div className="lg:hidden border-t border-cream-100/8 grid grid-cols-2 gap-px bg-cream-100/8">
          <Select label="Sport" value={filters.sport} onChange={(v) => update("sport", v)} options={SPORTS} />
          <Select label="City" value={filters.city} onChange={(v) => update("city", v)} options={CITIES} />
          <Field label="Date">
            <input
              type="date"
              value={filters.date}
              onChange={(e) => update("date", e.target.value)}
              className="bg-transparent outline-none text-cream-100 w-full text-sm scoreboard"
              style={{ colorScheme: "dark" }}
            />
          </Field>
          <Select label="Group" value={filters.group} onChange={(v) => update("group", v)}
            options={["1-2", "3-4", "5-8", "9+"]} />
          {active && (
            <button
              onClick={reset}
              className="col-span-2 bg-ruby-600 text-cream-100 hover:bg-ruby-500 px-5 py-3 text-xs uppercase tracking-[0.2em] font-mono flex items-center justify-center gap-2"
            >
              <X className="w-3 h-3" /> clear all filters
            </button>
          )}
        </div>
      )}
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div className="bg-ink-700 px-4 py-3 hover:bg-ink-600 transition-colors min-w-0">
      <div className="text-[9px] uppercase tracking-[0.3em] text-cream-100/40 font-mono mb-1">{label}</div>
      {children}
    </div>
  );
}

function Select({ label, value, onChange, options }) {
  return (
    <Field label={label}>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="bg-transparent outline-none text-cream-100 w-full text-sm appearance-none cursor-pointer"
      >
        <option value="" className="bg-ink-700">All</option>
        {options.map((o) => (
          <option key={o} value={o} className="bg-ink-700">{o}</option>
        ))}
      </select>
    </Field>
  );
}
