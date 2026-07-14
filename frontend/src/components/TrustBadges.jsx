import React from "react";
import { TRUST_BADGES } from "../data/constants";
import { ShieldCheck, Award, Home, Timer, BadgeCheck, CreditCard } from "lucide-react";
import { Button } from "./ui/button";
import { useBooking } from "../context/BookingContext";

const ICONS = [ShieldCheck, Award, Home, Timer, BadgeCheck, CreditCard];
const BG =
  "https://static.prod-images.emergentagent.com/jobs/cc794ad0-468e-4f2c-8813-443773bb4dca/images/1fd8f4dbc5c7a5d148b02db2bee588189cbe8e5ef519f419bdcefa15d3bcb8b4.png";

export const TrustBadges = () => {
  const { openBooking } = useBooking();

  return (
    <section id="warranty" className="relative py-20 md:py-32 bg-brand-black border-t border-brand-border overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage: `url(${BG})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-brand-black via-brand-black/80 to-brand-black" />

      <div className="relative mx-auto max-w-7xl px-4 md:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center mb-16">
          <div className="lg:col-span-7">
            <div className="text-xs font-bold tracking-[0.2em] uppercase text-brand-orange mb-3">
              05 — Why Doorstepscreens
            </div>
            <h2 className="font-display font-black text-3xl md:text-5xl lg:text-6xl leading-[1.05]">
              <span className="text-brand-orange">365 Days</span> warranty.
              <br />
              Zero compromise.
            </h2>
            <p className="text-brand-muted text-base md:text-lg mt-6 max-w-2xl">
              We stake our reputation on every repair. One full year of warranty on
              parts <em>and</em> service — the longest in the Indian doorstep mobile
              repair industry.
            </p>
          </div>
          <div className="lg:col-span-5 flex lg:justify-end">
            <div className="relative w-full max-w-sm">
              <div className="absolute -inset-2 border border-brand-orange/30" />
              <div className="relative bg-brand-paper border border-brand-orange p-8">
                <div className="text-[10px] font-bold tracking-[0.3em] uppercase text-brand-orange mb-2">
                  Warranty Promise
                </div>
                <div className="font-display font-black text-6xl md:text-7xl leading-none text-white">
                  365
                </div>
                <div className="font-display font-extrabold text-xl text-white mt-1">
                  Days Warranty
                </div>
                <div className="text-sm text-brand-muted mt-3">
                  Parts + Service • Free re-repair at doorstep if any issue.
                </div>
                <Button
                  data-testid="trust-book-btn"
                  onClick={() => openBooking()}
                  className="mt-6 w-full rounded-sm bg-brand-orange hover:bg-brand-orangeHover text-white font-bold h-12"
                >
                  Book with Warranty
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-0 border-l border-t border-brand-border">
          {TRUST_BADGES.map((b, i) => {
            const Icon = ICONS[i];
            return (
              <div
                key={b.label}
                className="border-r border-b border-brand-border p-6 bg-brand-paper/50 backdrop-blur-sm hover:bg-brand-paper transition-colors"
              >
                <Icon className="text-brand-orange mb-3" size={22} />
                <div className="font-display font-extrabold text-base md:text-lg leading-tight mb-1">
                  {b.label}
                </div>
                <div className="text-xs text-brand-muted">{b.sub}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
