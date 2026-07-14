import React from "react";
import { Smartphone, BatteryCharging, Zap, Volume2, ArrowUpRight } from "lucide-react";
import { SERVICES } from "../data/constants";
import { useBooking } from "../context/BookingContext";

const ICON_MAP = { Smartphone, BatteryCharging, Zap, Volume2 };

export const Services = () => {
  const { openBooking } = useBooking();

  return (
    <section id="services" className="relative py-20 md:py-32 bg-brand-black border-t border-brand-border">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="text-xs font-bold tracking-[0.2em] uppercase text-brand-orange mb-3">
              03 — Services
            </div>
            <h2 className="font-display font-black text-3xl md:text-5xl leading-tight max-w-3xl">
              Fix what's broken.
              <br />
              <span className="text-brand-orange">Keep what you love.</span>
            </h2>
          </div>
          <p className="text-brand-muted max-w-md">
            Doorstep mobile display repair, battery replacement, charging port &amp; speaker
            service — done in 30–90 minutes with 365 days warranty.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border-t border-l border-brand-border">
          {SERVICES.map((s, i) => {
            const Icon = ICON_MAP[s.icon];
            return (
              <button
                key={s.id}
                data-testid={`service-card-${s.id}`}
                onClick={() => openBooking({ issue: s.title })}
                className="group relative text-left border-r border-b border-brand-border p-8 md:p-10 bg-brand-black hover:bg-brand-paper transition-colors"
              >
                <div className="flex items-start justify-between mb-8">
                  <div className="h-14 w-14 border border-brand-border bg-brand-paper flex items-center justify-center group-hover:bg-brand-orange group-hover:border-brand-orange transition">
                    <Icon size={24} />
                  </div>
                  <ArrowUpRight
                    className="text-brand-muted group-hover:text-brand-orange group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                    size={22}
                  />
                </div>
                <div className="text-[10px] font-mono text-brand-muted mb-3">
                  / 0{i + 1}
                </div>
                <h3 className="font-display font-black text-2xl md:text-3xl mb-3">
                  {s.title}
                </h3>
                <p className="text-sm text-brand-muted mb-6 max-w-md">{s.desc}</p>
                <div className="flex items-center gap-4 pt-6 border-t border-brand-border">
                  <div>
                    <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-brand-orange">
                      Starting from
                    </div>
                    <div className="font-display font-black text-xl">
                      ₹{s.from.toLocaleString("en-IN")}
                    </div>
                  </div>
                  <div className="ml-auto text-xs font-bold tracking-[0.15em] uppercase text-white/70 group-hover:text-brand-orange">
                    Book →
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
