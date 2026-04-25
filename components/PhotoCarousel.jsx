"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function PhotoCarousel({ images, name }) {
  const [i, setI] = useState(0);
  const next = () => setI((p) => (p + 1) % images.length);
  const prev = () => setI((p) => (p - 1 + images.length) % images.length);

  return (
    <div className="relative aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9] overflow-hidden bg-ink-900 group">
      {images.map((src, idx) => (
        <img
          key={src}
          src={src}
          alt={`${name} — view ${idx + 1}`}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
            idx === i ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      <div className="absolute inset-0 bg-gradient-to-t from-ink-900/90 via-ink-900/20 to-ink-900/40" />

      {/* arrows */}
      <button
        onClick={prev}
        aria-label="Previous photo"
        className="absolute left-3 sm:left-4 lg:left-8 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 grid place-items-center bg-ink-900/60 backdrop-blur border border-cream-100/15 text-cream-100 hover:bg-amber-400 hover:text-ink-900 transition-colors"
      >
        <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
      </button>
      <button
        onClick={next}
        aria-label="Next photo"
        className="absolute right-3 sm:right-4 lg:right-8 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 grid place-items-center bg-ink-900/60 backdrop-blur border border-cream-100/15 text-cream-100 hover:bg-amber-400 hover:text-ink-900 transition-colors"
      >
        <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
      </button>

      {/* dots */}
      <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 flex gap-1.5 sm:gap-2">
        {images.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setI(idx)}
            aria-label={`View photo ${idx + 1}`}
            className={`h-1 transition-all duration-300 ${
              idx === i ? "w-8 sm:w-10 bg-amber-400" : "w-5 sm:w-6 bg-cream-100/30 hover:bg-cream-100/60"
            }`}
          />
        ))}
      </div>

      {/* counter */}
      <div className="absolute top-3 right-3 sm:top-6 sm:right-6 scoreboard text-cream-100 bg-ink-900/60 backdrop-blur border border-cream-100/15 px-2.5 sm:px-3 py-1 sm:py-1.5 text-[11px] sm:text-xs">
        {String(i + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
      </div>
    </div>
  );
}
