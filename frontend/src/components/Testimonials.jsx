import React from "react";
import { Star, Quote } from "lucide-react";
import { TESTIMONIALS } from "../data/constants";

export const Testimonials = () => {
  return (
    <section id="testimonials" className="relative py-20 md:py-32 bg-brand-black border-t border-brand-border">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="text-xs font-bold tracking-[0.2em] uppercase text-brand-orange mb-3">
              07 — Customer Stories
            </div>
            <h2 className="font-display font-black text-3xl md:text-5xl leading-tight max-w-2xl">
              20,000+ phones saved.
              <br />
              <span className="text-brand-orange">Zero regrets.</span>
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} size={22} className="fill-brand-orange text-brand-orange" />
              ))}
            </div>
            <div>
              <div className="font-display font-black text-lg leading-tight">4.9 / 5.0</div>
              <div className="text-xs text-brand-muted">12,400+ verified reviews</div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-0 border-l border-t border-brand-border">
          {TESTIMONIALS.map((t, i) => (
            <div
              key={i}
              className="relative border-r border-b border-brand-border p-8 bg-brand-black hover:bg-brand-paper transition-colors"
            >
              <Quote className="text-brand-orange mb-4" size={24} />
              <div className="flex mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} size={14} className="fill-brand-orange text-brand-orange" />
                ))}
              </div>
              <p className="text-white/90 text-sm md:text-base leading-relaxed mb-6">
                "{t.text}"
              </p>
              <div className="pt-4 border-t border-brand-border">
                <div className="font-display font-bold">{t.name}</div>
                <div className="text-xs text-brand-muted">
                  {t.phone} • {t.city}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
