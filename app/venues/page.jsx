"use client";

import { useMemo, useState } from "react";
import VenueCard from "@/components/VenueCard";
import FilterBar from "@/components/FilterBar";
import { venues } from "@/lib/venues";

export default function VenuesPage() {
  const [filters, setFilters] = useState({ sport: "", city: "", date: "", group: "", q: "" });
  const [sort, setSort] = useState("editor");

  const result = useMemo(() => {
    let list = venues.slice();
    if (filters.sport) list = list.filter((v) => v.sports.includes(filters.sport));
    if (filters.city) list = list.filter((v) => v.city === filters.city);
    if (filters.q) {
      const q = filters.q.toLowerCase();
      list = list.filter((v) =>
        v.name.toLowerCase().includes(q) ||
        v.neighborhood.toLowerCase().includes(q) ||
        v.description.toLowerCase().includes(q)
      );
    }
    if (filters.group) {
      const min = filters.group === "1-2" ? 1 : filters.group === "3-4" ? 3 : filters.group === "5-8" ? 5 : 9;
      list = list.filter((v) => v.spots_left >= min);
    }
    if (filters.date) {
      list = list.filter((v) => v.matches.some((m) => m.date === filters.date));
    }
    if (sort === "rating") list.sort((a, b) => b.rating - a.rating);
    if (sort === "price-asc") list.sort((a, b) => a.price_per_person - b.price_per_person);
    if (sort === "price-desc") list.sort((a, b) => b.price_per_person - a.price_per_person);
    if (sort === "spots") list.sort((a, b) => a.spots_left - b.spots_left);
    return list;
  }, [filters, sort]);

  return (
    <main className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-12 pt-8 sm:pt-12 lg:pt-16">
      {/* header */}
      <div className="grid lg:grid-cols-12 gap-4 sm:gap-8 items-end pb-6 sm:pb-10">
        <div className="lg:col-span-8">
          <div className="eyebrow mb-2 sm:mb-3">The directory · Spring 2026</div>
          <h1 className="display text-4xl sm:text-5xl md:text-7xl tracking-tightest leading-[0.92] text-cream-100">
            Every venue, <em className="not-italic italic font-light text-amber-400">every kickoff</em>.
          </h1>
        </div>
        <div className="lg:col-span-4 lg:text-right">
          <div className="scoreboard text-amber-300 text-sm">{result.length} of {venues.length} venues</div>
          <div className="text-cream-100/50 text-xs sm:text-sm mt-1">Curated weekly. Updated 25 Apr 2026.</div>
        </div>
      </div>

      {/* filters */}
      <FilterBar filters={filters} setFilters={setFilters} />

      {/* sort + summary */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mt-5 sm:mt-6 mb-6 sm:mb-8">
        <div className="text-sm text-cream-100/60">
          {result.length === 0 ? (
            <span className="text-ruby-500">No venue matches those filters. Try widening your search.</span>
          ) : (
            <>Showing <span className="text-cream-100">{result.length}</span> {result.length === 1 ? "venue" : "venues"} across Austria.</>
          )}
        </div>
        <div className="flex items-center gap-3 text-xs">
          <span className="text-cream-100/50 font-mono uppercase tracking-[0.2em]">Sort</span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="bg-ink-700 border border-cream-100/15 text-cream-100 px-3 py-2 outline-none cursor-pointer flex-1 sm:flex-none"
          >
            <option value="editor">Editor's pick</option>
            <option value="rating">Highest rated</option>
            <option value="spots">Last spots</option>
            <option value="price-asc">Price · low to high</option>
            <option value="price-desc">Price · high to low</option>
          </select>
        </div>
      </div>

      {/* grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 stagger pb-16">
        {result.map((v, i) => (
          <VenueCard key={v.id} venue={v} index={i} />
        ))}
      </div>
    </main>
  );
}
