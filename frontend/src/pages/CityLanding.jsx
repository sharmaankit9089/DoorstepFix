import React, { useEffect } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { FloatingCTA } from "../components/FloatingCTA";
import { Button } from "../components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../components/ui/accordion";
import { ShieldCheck, Clock, Wrench, ArrowRight, MapPin, CheckCircle2 } from "lucide-react";
import { BRANDS, SERVICES, getCityBySlug, FAQS } from "../data/constants";
import { useBooking } from "../context/BookingContext";
import { applySEO } from "../lib/seo";

export default function CityLanding() {
  const { citySlug } = useParams();
  const city = getCityBySlug(citySlug);
  const { openBooking } = useBooking();

  useEffect(() => {
    if (!city) return;
    applySEO({
      title: `Doorstep Mobile Repair in ${city.name} | Screen, Battery Replacement — 365 Days Warranty`,
      description: `Book doorstep mobile repair in ${city.name}. iPhone, Samsung, OnePlus, Google Pixel, Xiaomi & more — screen replacement, battery replacement, charging port & speaker repair at your home/office with 365 days warranty. 90-minute response.`,
      keywords: `mobile repair ${city.name}, iphone screen replacement ${city.name}, samsung screen replacement ${city.name}, doorstep mobile repair ${city.name}, phone repair near me ${city.name}, battery replacement ${city.name}`,
      canonical: `https://doorstepscreens.com/repair/${city.slug}`,
      schema: {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        name: `Doorstepscreens ${city.name}`,
        url: `https://doorstepscreens.com/repair/${city.slug}`,
        areaServed: { "@type": "City", name: city.name },
        telephone: "+91-8305414198",
        priceRange: "₹₹",
        aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", reviewCount: "1400" },
      },
    });
  }, [city]);

  if (!city) return <Navigate to="/" replace />;;

  return (
    <div className="min-h-screen bg-brand-black text-white">
      <Header />
      <main>
        {/* Hero */}
        <section className="relative pt-28 md:pt-36 pb-16 md:pb-24 overflow-hidden bg-brand-black">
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
            className="absolute top-0 right-0 h-[500px] w-[500px]"
            style={{ background: "radial-gradient(circle, rgba(255,90,0,0.25), transparent 65%)" }}
          />

          <div className="relative mx-auto max-w-7xl px-4 md:px-8">
            <div className="text-xs font-mono text-brand-muted mb-4">
              <Link to="/" className="hover:text-white">Home</Link> / <span className="text-white">Repair in {city.name}</span>
            </div>

            <div className="inline-flex items-center gap-2 border border-brand-border bg-brand-paper px-3 py-1.5 mb-6">
              <MapPin size={12} className="text-brand-orange" />
              <span className="text-xs font-bold tracking-[0.2em] uppercase text-white/80">
                {city.region} · {city.name}
              </span>
            </div>

            <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-7xl leading-[1.02] tracking-tight mb-6 max-w-4xl">
              Doorstep mobile repair in
              <br />
              <span className="text-brand-orange">{city.name}.</span>
            </h1>

            <p className="text-base md:text-lg text-brand-muted max-w-2xl mb-8 leading-relaxed">
              iPhone, Samsung, OnePlus, Google Pixel &amp; Xiaomi screen replacement,
              battery replacement, charging port &amp; speaker repair — delivered at your
              home or office across {city.tagline}. 365 days warranty. Technician arrival in under 90 minutes.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mb-10">
              <Button
                data-testid={`city-hero-book-${city.slug}`}
                onClick={() => openBooking({ city: city.name })}
                className="h-14 px-8 rounded-sm bg-brand-orange hover:bg-brand-orangeHover text-white font-bold text-base"
              >
                Book Repair in {city.name}
                <ArrowRight className="ml-2" size={18} />
              </Button>
              <a href="tel:+918305414198">
                <Button
                  variant="outline"
                  className="h-14 px-8 rounded-sm border-brand-border bg-transparent hover:bg-brand-paper hover:border-brand-orange text-white font-bold w-full sm:w-auto"
                >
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
                  <div className="font-display font-extrabold text-lg leading-tight">{t.label}</div>
                  <div className="text-xs text-brand-muted">{t.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services in city */}
        <section className="py-20 md:py-28 border-t border-brand-border bg-brand-paper">
          <div className="mx-auto max-w-7xl px-4 md:px-8">
            <div className="text-xs font-bold tracking-[0.2em] uppercase text-brand-orange mb-3">
              Services in {city.name}
            </div>
            <h2 className="font-display font-black text-3xl md:text-5xl mb-10 max-w-3xl">
              Every repair. Every {city.name} locality.
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-0 border-l border-t border-brand-border">
              {SERVICES.map((s) => (
                <button
                  key={s.id}
                  data-testid={`city-service-${city.slug}-${s.id}`}
                  onClick={() => openBooking({ city: city.name, issue: s.title })}
                  className="text-left border-r border-b border-brand-border p-6 md:p-8 bg-brand-black hover:bg-brand-paper2 transition"
                >
                  <div className="font-display font-bold text-lg md:text-xl mb-2">{s.title}</div>
                  <div className="text-sm text-brand-muted mb-4">{s.desc}</div>
                  <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-brand-orange">
                    Starting ₹{s.from.toLocaleString("en-IN")}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Brands in city */}
        <section className="py-20 md:py-28 border-t border-brand-border">
          <div className="mx-auto max-w-7xl px-4 md:px-8">
            <div className="text-xs font-bold tracking-[0.2em] uppercase text-brand-orange mb-3">
              All Brands
            </div>
            <h2 className="font-display font-black text-3xl md:text-5xl mb-10 max-w-3xl">
              Repairing every brand across {city.name}.
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-0 border-l border-t border-brand-border">
              {BRANDS.map((b) => (
                <Link
                  key={b.id}
                  to={`/${b.slug}-repair`}
                  data-testid={`city-${city.slug}-brand-${b.id}`}
                  className="block border-r border-b border-brand-border bg-brand-black hover:bg-brand-paper p-6 md:p-8 transition"
                >
                  <div className="font-display font-bold text-lg md:text-xl mb-1">{b.name}</div>
                  <div className="text-xs text-brand-muted">{b.tagline}</div>
                  <div className="text-[10px] font-bold tracking-[0.15em] uppercase text-brand-orange mt-4">
                    {b.name} repair in {city.name} →
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Why us in this city */}
        <section className="py-20 md:py-28 border-t border-brand-border bg-brand-paper">
          <div className="mx-auto max-w-7xl px-4 md:px-8">
            <h2 className="font-display font-black text-3xl md:text-5xl mb-10 max-w-3xl">
              Why {city.name} chooses Doorstepscreens.
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                `Certified technicians living in ${city.name} — local, fast, trusted`,
                `Covers all of ${city.tagline}`,
                `Genuine OEM-grade parts for every brand`,
                `365 days warranty on parts and service`,
                `Same-day repair — typically under 90 minutes`,
                `Pay only after repair is completed and tested`,
              ].map((t) => (
                <div key={t} className="flex items-start gap-3 bg-brand-black border border-brand-border p-5">
                  <CheckCircle2 className="text-brand-orange shrink-0 mt-0.5" size={18} />
                  <p className="text-white/90">{t}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 md:py-28 border-t border-brand-border">
          <div className="mx-auto max-w-4xl px-4 md:px-8">
            <h2 className="font-display font-black text-3xl md:text-5xl mb-10">
              FAQs for {city.name}
            </h2>
            <Accordion type="single" collapsible>
              {FAQS.slice(0, 6).map((f, i) => (
                <AccordionItem key={i} value={`cf-${i}`} className="border-b border-brand-border">
                  <AccordionTrigger className="text-left font-display font-bold text-base md:text-xl hover:text-brand-orange hover:no-underline py-5">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm md:text-base text-brand-muted leading-relaxed pb-5">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 border-t border-brand-border bg-brand-paper">
          <div className="mx-auto max-w-4xl px-4 md:px-8 text-center">
            <h2 className="font-display font-black text-3xl md:text-5xl mb-4">
              Ready to fix your phone in <span className="text-brand-orange">{city.name}</span>?
            </h2>
            <p className="text-brand-muted mb-8">30-second booking. Technician at your doorstep within 90 minutes.</p>
            <Button
              data-testid={`city-bottom-book-${city.slug}`}
              onClick={() => openBooking({ city: city.name })}
              className="h-14 px-10 rounded-sm bg-brand-orange hover:bg-brand-orangeHover text-white font-bold text-base"
            >
              Book Repair in {city.name}
            </Button>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  );
}
