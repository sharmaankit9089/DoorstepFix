import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "./ui/button";

export const BrandModels = () => {
  return (
    <section id="pricing" className="relative py-20 md:py-32 bg-brand-paper border-t border-brand-border">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="text-xs font-bold tracking-[0.2em] uppercase text-brand-orange mb-3">
              02 — We Repair Every Model
            </div>
            <h2 className="font-display font-black text-3xl md:text-5xl leading-tight max-w-2xl">
              250+ models supported.
              <br />
              <span className="text-brand-orange">Yours is on the list.</span>
            </h2>
          </div>
          <div className="max-w-md">
            <p className="text-brand-muted mb-8">
              We provide doorstep mobile repair services for all major brands. Select your model to see pricing.
            </p>
            <Link to="/select-model">
              <Button className="h-14 px-8 rounded-sm bg-brand-orange hover:bg-brand-orangeHover text-white font-bold group">
                Choose your Model
                <ArrowRight className="ml-2 transition-transform group-hover:translate-x-1" size={18} />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
