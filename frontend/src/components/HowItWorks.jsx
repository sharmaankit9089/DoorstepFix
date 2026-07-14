import React from "react";
import { HOW_IT_WORKS } from "../data/constants";

const TECH_IMG =
  "https://static.prod-images.emergentagent.com/jobs/cc794ad0-468e-4f2c-8813-443773bb4dca/images/16196ccc81339a7923cc4a7238503cdd63f2f9a07fd5b97e22e2bc7ddfdfc023.png";

export const HowItWorks = () => {
  return (
    <section id="how" className="relative py-20 md:py-32 bg-brand-paper border-t border-brand-border">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 lg:sticky lg:top-28 self-start">
            <div className="text-xs font-bold tracking-[0.2em] uppercase text-brand-orange mb-3">
              04 — The Process
            </div>
            <h2 className="font-display font-black text-3xl md:text-5xl leading-tight mb-6">
              Four steps.
              <br />
              Zero hassle.
            </h2>
            <p className="text-brand-muted mb-8 max-w-md">
              From booking to a fully repaired phone back in your hand —
              typical turnaround under 90 minutes across our 9 cities.
            </p>

            <div className="relative border border-brand-border overflow-hidden">
              <img
                src={TECH_IMG}
                alt="Technician repairing phone"
                className="w-full h-80 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/30 to-transparent" />
              <div className="absolute bottom-5 left-5">
                <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-brand-orange mb-1">
                  Certified Technicians
                </div>
                <div className="font-display font-black text-xl">
                  5+ years experience<br />per technician
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="grid gap-4">
              {HOW_IT_WORKS.map((h, i) => (
                <div
                  key={h.step}
                  data-testid={`how-step-${h.step}`}
                  className="group bg-brand-black border border-brand-border p-8 md:p-10 hover:border-brand-orange transition-all relative overflow-hidden"
                >
                  <div className="flex items-start gap-6 md:gap-10">
                    <div className="font-display font-black text-5xl md:text-7xl text-brand-orange leading-none shrink-0">
                      {h.step}
                    </div>
                    <div className="flex-1 pt-1">
                      <h3 className="font-display font-black text-xl md:text-2xl mb-2">
                        {h.title}
                      </h3>
                      <p className="text-sm md:text-base text-brand-muted leading-relaxed">
                        {h.desc}
                      </p>
                    </div>
                  </div>
                  {i < HOW_IT_WORKS.length - 1 && (
                    <div className="absolute left-[72px] md:left-[88px] -bottom-4 h-8 w-px bg-brand-border" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
