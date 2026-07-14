import React, { useEffect } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { FloatingCTA } from "../components/FloatingCTA";
import { Button } from "../components/ui/button";
import { ShieldCheck, Clock, Wrench, ArrowRight } from "lucide-react";
import { BRANDS, SERVICES, MODELS_BY_BRAND, CITIES, slugifyModel } from "../data/constants";
import { useBooking } from "../context/BookingContext";
import { applySEO } from "../lib/seo";

// Route: /:brand-:modelslug-screen-replacement OR battery-replacement etc.
export default function ModelLanding({ service: serviceOverride }) {
  const { slug } = useParams();

  let brand = null;
  let modelSlug = "";
  let serviceSlug = serviceOverride || "screen-replacement";

  if (slug) {
    const matchedService = SERVICES.find((s) => slug.endsWith(`-${s.slug}`));
    if (matchedService) {
      serviceSlug = matchedService.slug;
      const withoutService = slug.slice(0, -(matchedService.slug.length + 1));
      brand = BRANDS.find((b) => withoutService.startsWith(`${b.slug}-`));
      if (brand) {
        modelSlug = withoutService.slice(brand.slug.length + 1);
      }
    }
  }

  const service = SERVICES.find((s) => s.slug === serviceSlug);

  let model = null;
  if (brand) {
    const models = MODELS_BY_BRAND[brand.id] || [];
    model = models.find((m) => slugifyModel(m) === modelSlug);
  }

  const { openBooking } = useBooking();
  const isValid = brand && model && service;

  useEffect(() => {
    if (!isValid) return;

    let seoTitle = `${model} ${service.title} | Doorstep Repair Starting ₹${service.from} — 365 Days Warranty`;
    let seoDesc = `Book doorstep ${model} ${service.title.toLowerCase()} starting at ₹${service.from}. Genuine parts, 365 days warranty, technician reaches you in 90 minutes across Delhi, Noida, Gurgaon, Bangalore, Pune, Mumbai & Hyderabad.`;

    if (serviceSlug === "screen-replacement") {
      seoTitle = `${model} Screen Replacement - Starting from ₹${service.from.toLocaleString("en-IN")}`;
      seoDesc = `Fix your ${model} display in 30-60 minutes. Expert technicians. Doorstep service. 100% transparent pricing. Your Mobile screen replacement is just a click away with a 365-day warranty.`;
    }

    applySEO({
      title: seoTitle,
      description: seoDesc,
      keywords: `${model} ${service.title.toLowerCase()}, ${model} ${service.id} replacement, ${model} repair, ${brand.name} ${model} ${service.id}`,
      canonical: `https://doorstepscreens.com/${brand.slug}-${slugifyModel(model)}-${service.slug}`,
      schema: {
        "@context": "https://schema.org",
        "@type": "Service",
        name: `${model} ${service.title}`,
        provider: { "@type": "LocalBusiness", name: "Doorstepscreens" },
        offers: { "@type": "Offer", price: service.from, priceCurrency: "INR" },
        areaServed: CITIES.map((c) => ({ "@type": "City", name: c.name })),
      },
    });
  }, [isValid, brand, model, service, serviceSlug]);

  if (!isValid) return <Navigate to="/" replace />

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
              <Link to="/" className="hover:text-white">Home</Link> /{" "}
              <Link to={`/${brand.slug}-repair`} className="hover:text-white">{brand.name}</Link> /{" "}
              <span className="text-white">{model} {service.title}</span>
            </div>

            <h1 className="font-display font-black text-3xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight mb-6 max-w-4xl">
              {model}
              <br />
              <span className="text-brand-orange">{service.title}</span>
            </h1>

            <p className="text-base md:text-lg text-brand-muted max-w-2xl mb-6">
              {service.desc} Doorstep service across 9 cities with 365 days warranty.
            </p>

            <div className="flex items-baseline gap-3 mb-8">
              <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-brand-orange">
                Starting from
              </div>
              <div className="font-display font-black text-5xl md:text-6xl">
                ₹{service.from.toLocaleString("en-IN")}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 mb-10">
              <Button
                data-testid="model-hero-book"
                onClick={() => openBooking({ brand: brand.name, model, issue: service.title })}
                className="h-14 px-8 rounded-sm bg-brand-orange hover:bg-brand-orangeHover text-white font-bold"
              >
                Book {service.title}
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
                { icon: Clock, label: "30–60", sub: "Minutes" },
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

        {/* Process */}
        <section className="py-20 md:py-28 border-t border-brand-border bg-brand-paper">
          <div className="mx-auto max-w-5xl px-4 md:px-8">
            <h2 className="font-display font-black text-3xl md:text-5xl mb-10">
              How we fix your {model}.
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                "You book — we call back within 10 minutes to confirm",
                `Technician arrives with the genuine ${model} ${service.id} part`,
                `${service.title} performed in front of you in 30–60 minutes`,
                `Quality checked, warranty card issued, you pay — done`,
              ].map((t, i) => (
                <div key={t} className="flex items-start gap-4 bg-brand-black border border-brand-border p-5">
                  <div className="font-display font-black text-2xl text-brand-orange leading-none">
                    0{i + 1}
                  </div>
                  <p className="text-white/90 pt-1">{t}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Other services for same model */}
        <section className="py-20 md:py-28 border-t border-brand-border">
          <div className="mx-auto max-w-7xl px-4 md:px-8">
            <h2 className="font-display font-black text-3xl md:text-5xl mb-10">
              Other repairs for {model}.
            </h2>
            <div className="grid md:grid-cols-3 gap-0 border-l border-t border-brand-border">
              {SERVICES.filter((s) => s.slug !== service.slug).map((s) => (
                <Link
                  key={s.id}
                  to={`/${brand.slug}-${slugifyModel(model)}-${s.slug}`}
                  data-testid={`other-service-${s.id}`}
                  className="block border-r border-b border-brand-border bg-brand-black hover:bg-brand-paper p-6"
                >
                  <div className="font-display font-bold text-lg mb-2">
                    {model} {s.title}
                  </div>
                  <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-brand-orange">
                    Starting ₹{s.from.toLocaleString("en-IN")}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Trust */}
        <section className="py-20 border-t border-brand-border bg-brand-paper">
          <div className="mx-auto max-w-4xl px-4 md:px-8 text-center">
            <h2 className="font-display font-black text-3xl md:text-5xl mb-4">
              Book your <span className="text-brand-orange">{model} {service.title}</span>
            </h2>
            <p className="text-brand-muted mb-8">30-second booking. 365 days warranty. Zero surprises.</p>
            <Button
              data-testid="model-bottom-book"
              onClick={() => openBooking({ brand: brand.name, model, issue: service.title })}
              className="h-14 px-10 rounded-sm bg-brand-orange hover:bg-brand-orangeHover text-white font-bold"
            >
              Book Now
            </Button>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  );
}
