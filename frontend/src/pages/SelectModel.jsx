import React, { useState, useEffect } from "react";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { FloatingCTA } from "../components/FloatingCTA";
import { BRANDS, MODELS_BY_BRAND, SERVICES } from "../data/constants";
import { useBooking } from "../context/BookingContext";
import { ChevronRight, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export default function SelectModel() {
  const [activeBrand, setActiveBrand] = useState(BRANDS[0].id);
  const { openBooking } = useBooking();
  const models = MODELS_BY_BRAND[activeBrand] || [];
  const brand = BRANDS.find((b) => b.id === activeBrand);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "Choose Your Model | Doorstepscreens";
  }, []);

  return (
    <div className="min-h-screen bg-brand-black text-white">
      <Header />
      <main className="pt-28 md:pt-36 pb-20">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <Link to="/" className="inline-flex items-center gap-2 text-brand-orange hover:text-white transition mb-8 text-sm font-bold uppercase tracking-wider">
            <ArrowLeft size={16} /> Back to Home
          </Link>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="text-xs font-bold tracking-[0.2em] uppercase text-brand-orange mb-3">
                Select Your Device
              </div>
              <h1 className="font-display font-black text-4xl md:text-6xl leading-tight max-w-3xl">
                Choose your model.
                <br />
                <span className="text-brand-orange">Get a quote.</span>
              </h1>
            </div>
            <p className="text-brand-muted max-w-md text-lg">
              Pick your brand and select your specific model to see instant pricing for all repair services at your doorstep.
            </p>
          </div>

          {/* Service starting prices strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-0 border-l border-t border-brand-border mb-12">
            {SERVICES.map((s) => (
              <div key={s.id} className="border-r border-b border-brand-border bg-brand-paper p-6">
                <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-brand-orange mb-1">
                  {s.title}
                </div>
                <div className="font-display font-black text-2xl md:text-3xl">
                  From ₹{s.from.toLocaleString("en-IN")}
                </div>
                <div className="text-xs text-brand-muted mt-1">+ 365 days warranty</div>
              </div>
            ))}
          </div>

          {/* Brand selector tabs */}
          <div className="flex flex-wrap gap-2 mb-10 border-b border-brand-border pb-6">
            {BRANDS.map((b) => (
              <button
                key={b.id}
                onClick={() => setActiveBrand(b.id)}
                className={`px-6 py-3 text-sm font-bold uppercase tracking-[0.1em] border transition ${
                  activeBrand === b.id
                    ? "bg-brand-orange border-brand-orange text-white shadow-lg shadow-brand-orange/20"
                    : "bg-transparent border-brand-border text-white/70 hover:border-white hover:text-white"
                }`}
              >
                {b.name}
              </button>
            ))}
          </div>

          {/* Models grid */}
          <div className="border-l border-t border-brand-border mb-12">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {models.map((m) => (
                <button
                  key={m}
                  onClick={() => openBooking({ brand: brand.name, model: m })}
                  className="group flex items-center justify-between border-r border-b border-brand-border bg-brand-paper hover:bg-brand-orange p-5 text-left transition-all duration-300"
                >
                  <span className="font-bold text-sm md:text-base text-white leading-tight pr-2 group-hover:translate-x-1 transition-transform">
                    {m}
                  </span>
                  <ChevronRight
                    size={16}
                    className="text-brand-orange group-hover:text-white shrink-0 group-hover:translate-x-1 transition-transform"
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="bg-brand-paper border border-brand-border p-8 text-center max-w-3xl mx-auto">
            <h3 className="font-display font-bold text-2xl mb-2">Can't find your model?</h3>
            <p className="text-brand-muted mb-6">
              We repair almost every smartphone. If your model isn't listed, just let us know and we'll provide a custom quote.
            </p>
            <button 
              onClick={() => openBooking({ brand: brand.name })} 
              className="bg-brand-orange hover:bg-brand-orangeHover text-white font-bold py-3 px-8 rounded-sm transition shadow-lg shadow-brand-orange/20"
            >
              Request Custom Quote
            </button>
          </div>
        </div>
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  );
}
