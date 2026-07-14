import React from "react";
import { BRANDS } from "../data/constants";
import { useBooking } from "../context/BookingContext";

export const BrandGrid = () => {
  const { openBooking } = useBooking();

  return (
    <section id="brands" className="relative py-20 md:py-32 bg-brand-black border-t border-brand-border">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="text-xs font-bold tracking-[0.2em] uppercase text-brand-orange mb-3">
              01 — Brands We Repair
            </div>
            <h2 className="font-display font-black text-3xl md:text-5xl leading-tight max-w-2xl">
              Every major brand. Every model. One doorstep.
            </h2>
          </div>
          <p className="text-brand-muted max-w-md">
            From the latest phone models we have genuine parts and 
            experienced technicians for every flagship.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-0 border-l border-t border-brand-border">
          {BRANDS.map((b, i) => (
            <button
              key={b.id}
              data-testid={`brand-card-${b.id}`}
              onClick={() => openBooking({ brand: b.name })}
              className="group relative border-r border-b border-brand-border bg-brand-black hover:bg-brand-paper p-8 md:p-10 text-left transition-colors"
            >
              <div className="h-32 md:h-22 flex items-center mb-2">
                <img
                  src={b.logo}
                  alt={b.name}
                  className="h-full w-auto object-contain brightness-100 group-hover:scale-105 transition-all duration-300"
                />
              </div>
              <div className="text-sm text-brand-muted">{b.tagline}</div>

              <div className="mt-6 flex items-center gap-2 text-xs font-bold tracking-[0.15em] uppercase text-white/60 group-hover:text-brand-orange">
                Book Repair
                <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
