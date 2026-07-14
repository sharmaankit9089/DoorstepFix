import React, { useEffect } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { FloatingCTA } from "../components/FloatingCTA";
import { Button } from "../components/ui/button";
import { ShieldCheck, Clock, Wrench, ArrowRight, CheckCircle2, ChevronRight } from "lucide-react";
import { BRANDS, SERVICES, MODELS_BY_BRAND, CITIES, slugifyModel } from "../data/constants";
import { useBooking } from "../context/BookingContext";
import { applySEO } from "../lib/seo";

export default function BrandLanding() {
  const { slug: brandSlugWithSuffix } = useParams();
  const brandSlug = brandSlugWithSuffix?.replace(/-repair$/, "");
  const brand = BRANDS.find((b) => b.slug === brandSlug);
  const { openBooking } = useBooking();

  useEffect(() => {
    if (!brand) return;
    applySEO({
      title: `${brand.name} Doorstep Repair | Screen, Battery, Charging Port Replacement — 365 Days Warranty`,
      description: `Doorstep ${brand.name} repair service in Delhi, Noida, Gurgaon, Hyderabad, Bangalore, Pune & Mumbai. ${brand.name} screen replacement, battery replacement, charging port & speaker repair with 365 days warranty. Genuine parts, 90-minute response.`,
      keywords: `${brand.name} screen replacement, ${brand.name} battery replacement, ${brand.name} repair at home, ${brand.name} doorstep repair, ${brand.name} charging port replacement`,
      canonical: `https://doorstepscreens.com/${brand.slug}-repair`,
      schema: {
        "@context": "https://schema.org",
        "@type": "Service",
        name: `${brand.name} Doorstep Repair`,
        provider: { "@type": "LocalBusiness", name: "Doorstepscreens" },
        areaServed: CITIES.map((c) => ({ "@type": "City", name: c.name })),
      },
    });
  }, [brand]);

  if (!brand) return <Navigate to="/" replace />;

  const models = MODELS_BY_BRAND[brand.id] || [];

  return (
    <div className="min-h-screen bg-brand-black text-white">
      <Header />
      <main>
        <section className="relative pt-28 md:pt-36 pb-16 md:pb-24 bg-brand-black overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />
          <div className="relative mx-auto max-w-7xl px-4 md:px-8">
            <div className="text-xs font-mono text-brand-muted mb-4">
              <Link to="/" className="hover:text-white">Home</Link> / <span className="text-white">{brand.name} Repair</span>
            </div>

            <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-7xl leading-[1.02] tracking-tight mb-6 max-w-4xl">
              {brand.name} repair.
              <br />
              <span className="text-brand-orange">At your doorstep.</span>
            </h1>

            <p className="text-base md:text-lg text-brand-muted max-w-2xl mb-8">
              Expert {brand.name} ({brand.tagline}) repair — screen replacement,
              battery replacement, charging port &amp; speaker repair with 365 days warranty.
              Available across 9 cities in India with 90-minute technician arrival.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mb-10">
              <Button
                data-testid={`brand-hero-book-${brand.slug}`}
                onClick={() => openBooking({ brand: brand.name })}
                className="h-14 px-8 rounded-sm bg-brand-orange hover:bg-brand-orangeHover text-white font-bold"
              >
                Book {brand.name} Repair
                <ArrowRight className="ml-2" size={18} />
              </Button>
              <a href="tel:+918305414198">
                <Button variant="outline" className="h-14 px-8 rounded-sm border-brand-border bg-transparent hover:bg-brand-paper hover:border-brand-orange text-white font-bold w-full sm:w-auto">
                  📞 +91 83054 14198
                </Button>
              </a>
            </div>

            <div className="grid grid-cols-3 gap-4 max-w-lg">
              {[
                { icon: ShieldCheck, label: "365 Days", sub: "Warranty" },
                { icon: Clock, label: "90 Mins", sub: "Arrival" },
                { icon: Wrench, label: "Genuine", sub: "Parts" },
              ].map((t) => (
                <div key={t.label} className="border border-brand-border bg-brand-paper p-4">
                  <t.icon className="text-brand-orange mb-2" size={20} />
                  <div className="font-display font-extrabold text-lg">{t.label}</div>
                  <div className="text-xs text-brand-muted">{t.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="py-20 md:py-28 border-t border-brand-border bg-brand-paper">
          <div className="mx-auto max-w-7xl px-4 md:px-8">
            <div className="text-xs font-bold tracking-[0.2em] uppercase text-brand-orange mb-3">
              {brand.name} Services
            </div>
            <h2 className="font-display font-black text-3xl md:text-5xl mb-10 max-w-3xl">
              What we fix on your {brand.name}.
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-0 border-l border-t border-brand-border">
              {SERVICES.map((s) => (
                <button
                  key={s.id}
                  data-testid={`brand-service-${brand.slug}-${s.id}`}
                  onClick={() => openBooking({ brand: brand.name, issue: s.title })}
                  className="text-left border-r border-b border-brand-border p-6 md:p-8 bg-brand-black hover:bg-brand-paper2 transition"
                >
                  <div className="font-display font-bold text-lg md:text-xl mb-2">
                    {brand.name} {s.title}
                  </div>
                  <div className="text-sm text-brand-muted mb-4">{s.desc}</div>
                  <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-brand-orange">
                    Starting ₹{s.from.toLocaleString("en-IN")}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* All Models */}
        <section className="py-20 md:py-28 border-t border-brand-border">
          <div className="mx-auto max-w-7xl px-4 md:px-8">
            <div className="text-xs font-bold tracking-[0.2em] uppercase text-brand-orange mb-3">
              {models.length} Models Supported
            </div>
            <h2 className="font-display font-black text-3xl md:text-5xl mb-10 max-w-3xl">
              Every {brand.name} model. One doorstep.
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-0 border-l border-t border-brand-border">
              {models.map((m) => (
                <Link
                  key={m}
                  to={`/${brand.slug}-${slugifyModel(m)}-screen-replacement`}
                  data-testid={`brand-model-${slugifyModel(m)}`}
                  className="group flex items-center justify-between border-r border-b border-brand-border bg-brand-black hover:bg-brand-orange p-4 transition"
                >
                  <span className="font-medium text-sm text-white pr-2">{m}</span>
                  <ChevronRight size={14} className="text-brand-muted group-hover:text-white shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Cities */}
        <section className="py-20 md:py-28 border-t border-brand-border bg-brand-paper">
          <div className="mx-auto max-w-7xl px-4 md:px-8">
            <h2 className="font-display font-black text-3xl md:text-5xl mb-10">
              {brand.name} repair across India.
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-0 border-l border-t border-brand-border">
              {CITIES.map((c) => (
                <Link
                  key={c.slug}
                  to={`/repair/${c.slug}`}
                  className="border-r border-b border-brand-border p-6 bg-brand-black hover:bg-brand-paper2 transition"
                >
                  <div className="font-display font-bold text-lg">{brand.name} repair in {c.name}</div>
                  <div className="text-[10px] font-bold tracking-[0.15em] uppercase text-brand-orange mt-2">
                    Book in {c.name} →
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Why us */}
        <section className="py-20 md:py-28 border-t border-brand-border">
          <div className="mx-auto max-w-7xl px-4 md:px-8">
            <h2 className="font-display font-black text-3xl md:text-5xl mb-10 max-w-3xl">
              Why trust us with your {brand.name}?
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                `${brand.name}-certified technicians`,
                `OEM-grade ${brand.name} parts`,
                `365 days warranty on parts + service`,
                `Repair completed in front of you`,
                `Pay only after repair`,
                `Free re-repair within warranty period`,
              ].map((t) => (
                <div key={t} className="flex items-start gap-3 bg-brand-paper border border-brand-border p-5">
                  <CheckCircle2 className="text-brand-orange shrink-0 mt-0.5" size={18} />
                  <p className="text-white/90">{t}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 border-t border-brand-border bg-brand-paper">
          <div className="mx-auto max-w-4xl px-4 md:px-8 text-center">
            <h2 className="font-display font-black text-3xl md:text-5xl mb-4">
              Fix your <span className="text-brand-orange">{brand.name}</span> today.
            </h2>
            <Button
              data-testid={`brand-bottom-book-${brand.slug}`}
              onClick={() => openBooking({ brand: brand.name })}
              className="h-14 px-10 rounded-sm bg-brand-orange hover:bg-brand-orangeHover text-white font-bold"
            >
              Book {brand.name} Repair
            </Button>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  );
}
