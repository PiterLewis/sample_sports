export default function Footer() {
  return (
    <footer className="relative mt-20 sm:mt-28 lg:mt-32 border-t border-cream-100/10 bg-ink-900">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-12 py-12 sm:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="sm:col-span-2 lg:col-span-5">
            <div className="font-display text-3xl sm:text-4xl md:text-5xl tracking-tightest text-cream-100 leading-[0.95]">
              The matchday <em className="text-amber-400 not-italic">deserves</em>
              <br />a place worth <em className="not-italic italic font-light">remembering</em>.
            </div>
            <p className="mt-4 sm:mt-6 text-sm sm:text-base text-cream-100/60 max-w-md text-pretty">
              Matchday is a reservation platform for premium sports viewing across Austria. A thesis MVP exploring how Austrian hospitality can capture the FANZO opportunity.
            </p>
          </div>
          <div className="lg:col-span-2">
            <div className="eyebrow mb-3 sm:mb-4">Cities</div>
            <ul className="space-y-2 text-cream-100/70 text-sm sm:text-base">
              <li>Vienna</li>
              <li>Graz</li>
              <li>Salzburg</li>
              <li>Innsbruck</li>
            </ul>
          </div>
          <div className="lg:col-span-2">
            <div className="eyebrow mb-3 sm:mb-4">Sports</div>
            <ul className="space-y-2 text-cream-100/70 text-sm sm:text-base">
              <li>Football</li>
              <li>Formula 1</li>
              <li>Ski</li>
              <li>Tennis</li>
              <li>Basketball</li>
            </ul>
          </div>
          <div className="sm:col-span-2 lg:col-span-3">
            <div className="eyebrow mb-3 sm:mb-4">Operator</div>
            <p className="text-cream-100/70 text-sm">
              List your venue. Fill your seats. <br />
              <span className="text-amber-300">partners@matchday.at</span>
            </p>
          </div>
        </div>
        <div className="editorial-rule my-8 sm:my-10" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4 text-[11px] sm:text-xs font-mono uppercase tracking-[0.2em] text-cream-100/40">
          <div>© 2026 Matchday Austria · Thesis MVP</div>
          <div className="flex flex-wrap gap-3 sm:gap-6">
            <span className="hidden sm:inline">Vienna · Graz · Salzburg · Innsbruck</span>
            <span className="text-amber-400">v0.1 — preview</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
