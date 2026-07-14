import React from "react";
import { Link } from "react-router-dom";
import { CITIES } from "../data/constants";
import { MapPin, ArrowUpRight } from "lucide-react";
import { useBooking } from "../context/BookingContext";

export const CitiesServed = () => {
  const { openBooking } = useBooking();

  return (
    <section id="cities" className="relative py-20 md:py-32 bg-brand-paper border-t border-brand-border">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="text-xs font-bold tracking-[0.2em] uppercase text-brand-orange mb-3">
              06 — Service Cities
            </div>
            <h2 className="font-display font-black text-3xl md:text-5xl leading-tight max-w-2xl">
              Delhi NCR. South India.
              <br />
              <span className="text-brand-orange">All at your doorstep.</span>
            </h2>
          </div>
          <p className="text-brand-muted max-w-md">
            Certified doorstep mobile repair across 9 major Indian cities.
            Typical technician arrival: under 90 minutes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-l border-t border-brand-border">
          {CITIES.map((c, i) => (
            <div
              key={c.slug}
              data-testid={`city-card-${c.slug}`}
              className="group text-left border-r border-b border-brand-border bg-brand-black hover:bg-brand-orange transition-colors relative flex flex-col"
            >
              <Link
                to={`/repair/${c.slug}`}
                className="p-8 md:p-10 flex-1"
                data-testid={`city-link-${c.slug}`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-[10px] font-mono text-brand-muted group-hover:text-white/70 mb-2">
                      / {String(i + 1).padStart(2, "0")} · {c.region}
                    </div>
                    <div className="font-display font-black text-2xl md:text-4xl leading-tight">
                      {c.name}
                    </div>
                    <div className="text-xs text-brand-muted group-hover:text-white/80 mt-3 leading-relaxed">
                      {c.tagline}
                    </div>
                  </div>
                  <MapPin className="text-brand-muted group-hover:text-white transition" size={20} />
                </div>
                <div className="mt-6 flex items-center gap-2 text-xs font-bold tracking-[0.15em] uppercase text-brand-orange group-hover:text-white">
                  Explore {c.name} <ArrowUpRight size={14} />
                </div>
              </Link>
              <button
                onClick={() => openBooking({ city: c.name })}
                data-testid={`city-book-${c.slug}`}
                className="border-t border-brand-border group-hover:border-white/30 px-6 py-3 text-left text-xs font-bold tracking-[0.15em] uppercase text-white/70 group-hover:text-white hover:bg-black/30"
              >
                Book in {c.name} →
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
