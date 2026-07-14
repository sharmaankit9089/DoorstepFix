import React from "react";
import { ArrowRight, ShieldCheck, Clock, Wrench } from "lucide-react";
import { Button } from "./ui/button";
import { useBooking } from "../context/BookingContext";

const HERO_IMG =
  "https://static.prod-images.emergentagent.com/jobs/cc794ad0-468e-4f2c-8813-443773bb4dca/images/c9cc5a5892d53f347eb38398eeb9d3804395f9207042be7fa99373a928886edd.png";

export const Hero = () => {
  const { openBooking } = useBooking();

  return (
    <section className="relative pt-28 md:pt-36 pb-16 md:pb-24 overflow-hidden bg-brand-black">
      {/* Background grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute top-20 -right-20 h-[500px] w-[500px] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(255,90,0,0.25), transparent 65%)" }}
      />

      <div className="relative mx-auto max-w-7xl px-4 md:px-8 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 fade-up">
          <div className="inline-flex items-center gap-2 border border-brand-border bg-brand-paper px-3 py-1.5 mb-6">
            <span className="h-1.5 w-1.5 bg-brand-orange rounded-full animate-pulse" />
            <span className="text-xs font-bold tracking-[0.2em] uppercase text-white/80">
              Fastest Doorstep Phone Repair • 9 Cities
            </span>
          </div>

          <h1
            data-testid="hero-heading"
            className="font-display font-black text-4xl sm:text-5xl lg:text-7xl leading-[1.02] tracking-tight mb-6"
          >
            Cracked screen?
            <br />
            <span className="text-brand-orange">We come to you.</span>
          </h1>

          <p className="text-base md:text-lg text-brand-muted max-w-xl mb-8 leading-relaxed">
            Expert doorstep mobile repair for{" "}
            <span className="text-white font-semibold">
              Screen replacement, battery replacement, back glass replacement, charging port replacement &amp; speaker replacement
            </span>{" "}
            — repaired in front of you with <span className="text-brand-orange font-bold">365 Days Warranty</span>.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 mb-10">
            <Button
              data-testid="hero-book-now-btn"
              onClick={() => openBooking()}
              className="h-14 px-8 rounded-sm bg-brand-orange hover:bg-brand-orangeHover text-white font-bold text-base group"
            >
              Book Repair Now
              <ArrowRight className="ml-2 transition-transform group-hover:translate-x-1" size={18} />
            </Button>
            <a href="tel:+918305414198" data-testid="hero-call-now-btn">
              <Button
                variant="outline"
                className="h-14 px-8 rounded-sm border-brand-border bg-transparent hover:bg-brand-paper hover:border-brand-orange text-white font-bold w-full sm:w-auto"
              >
                📞 +91 83054 14198
              </Button>
            </a>
          </div>

          {/* Trust row */}
          <div className="grid grid-cols-3 gap-4 max-w-lg">
            {[
              { icon: ShieldCheck, label: "365 Days", sub: "Warranty" },
              { icon: Clock, label: "90 Mins", sub: "Response" },
              { icon: Wrench, label: "Genuine", sub: "Parts" },
            ].map((t) => (
              <div key={t.label} className="border border-brand-border bg-brand-paper p-4">
                <t.icon className="text-brand-orange mb-2" size={20} />
                <div className="font-display font-extrabold text-lg leading-tight">{t.label}</div>
                <div className="text-xs text-brand-muted">{t.sub}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right visual */}
        <div className="lg:col-span-5 relative fade-up hidden lg:block" style={{ animationDelay: "0.15s" }}>
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-4 border border-brand-border"
            />
            <img
              src={HERO_IMG}
              alt="Cracked smartphone screen repair"
              className="relative w-full h-[520px] object-cover"
            />
            {/* Floating price card */}
            <div className="absolute -left-8 bottom-12 bg-brand-paper border border-brand-border p-5 w-64 shadow-2xl">
              <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-brand-orange mb-2">
                Starting from
              </div>
              <div className="font-display font-black text-4xl">₹999</div>
              <div className="text-xs text-brand-muted mt-1">
                Battery replacement • 365 day warranty
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
