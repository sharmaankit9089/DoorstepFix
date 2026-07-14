import React, { useEffect } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { FloatingCTA } from "../components/FloatingCTA";
import { Button } from "../components/ui/button";
import { ShieldCheck, Clock, Wrench, ArrowRight, MapPin, CheckCircle2, ChevronRight } from "lucide-react";
import { BRANDS, SERVICES, CITIES, MODELS_BY_BRAND, slugifyModel } from "../data/constants";
import { useBooking } from "../context/BookingContext";
import { applySEO } from "../lib/seo";
import { getVariant, trackExposure } from "../lib/abTest";

// Route: /:brand-:service-:city  (e.g. /apple-screen-replacement-delhi)
export default function CityServiceLanding() {
  const { slug } = useParams();

  let city = null;
  let brand = null;
  let service = null;

  if (slug) {
    const matchedCity = CITIES.find((c) => slug.endsWith(`-${c.slug}`));
    if (matchedCity) {
      city = matchedCity;
      const withoutCity = slug.slice(0, -(matchedCity.slug.length + 1));
      const matchedService = SERVICES.find((s) => withoutCity.endsWith(`-${s.slug}`));
      if (matchedService) {
        service = matchedService;
        const withoutService = withoutCity.slice(0, -(matchedService.slug.length + 1));
        brand = BRANDS.find((b) => b.slug === withoutService);
      }
    }
  }

  const { openBooking } = useBooking();
  const isValid = city && brand && service;
  const popularModels = (isValid && MODELS_BY_BRAND[brand.id]) ? MODELS_BY_BRAND[brand.id].slice(0, 12) : [];

  // A/B test hero CTA copy
  const variant = getVariant("cta_cityservice");
  const ctaCopy = isValid
    ? variant === "A"
      ? `Book ${service.title} in ${city.name}`
      : `Fix My ${brand.name} Now`
    : "Book Repair";

  useEffect(() => {
    if (!isValid) return;
    applySEO({
      title: `${brand.name} ${service.title} in ${city.name} | Doorstep — Starting ₹${service.from} · 365 Days Warranty`,
      description: `Doorstep ${brand.name} ${service.title.toLowerCase()} in ${city.name} from ₹${service.from}. Technician arrives within 90 mins across ${city.tagline}. Genuine parts, 365 days warranty, pay after repair.`,
      keywords: `${brand.name} ${service.title.toLowerCase()} ${city.name}, ${brand.name} ${service.id} ${city.name}, mobile ${service.id} ${city.name}, doorstep ${brand.name} repair ${city.name}, ${service.title.toLowerCase()} near me ${city.name}`,
      canonical: `https://doorstepscreens.com/${brand.slug}-${service.slug}-${city.slug}`,
      schema: {
        "@context": "https://schema.org",
        "@type": "Service",
        name: `${brand.name} ${service.title} in ${city.name}`,
        provider: { "@type": "LocalBusiness", name: "Doorstepscreens" },
        offers: { "@type": "Offer", price: service.from, priceCurrency: "INR" },
        areaServed: { "@type": "City", name: city.name },
      },
    });
    trackExposure("cta_cityservice", variant, {
      landing_type: "city_service",
      brand: brand.slug,
      city: city.slug,
      service: service.slug,
    });
  }, [isValid, brand, service, city, variant]);

  if (!isValid) return <Navigate to="/" replace />;

  const handleBook = () =>
    openBooking({
      brand: brand.name,
      issue: service.title,
      city: city.name,
      cta_variant: variant,
    });

  return (
    <div className="min-h-screen bg-brand-black text-white">
      <Header />
      <main>
        <section className="relative pt-28 md:pt-36 pb-16 md:pb-24 bg-brand-black overflow-hidden">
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
              <Link to="/" className="hover:text-white">Home</Link> /{" "}
              <Link to={`/${brand.slug}-repair`} className="hover:text-white">{brand.name}</Link> /{" "}
              <Link to={`/repair/${city.slug}`} className="hover:text-white">{city.name}</Link> /{" "}
              <span className="text-white">{service.title}</span>
            </div>

            <div className="inline-flex items-center gap-2 border border-brand-border bg-brand-paper px-3 py-1.5 mb-6">
              <MapPin size={12} className="text-brand-orange" />
              <span className="text-xs font-bold tracking-[0.2em] uppercase text-white/80">
                {city.region} · {city.name}
              </span>
            </div>

            <h1 className="font-display font-black text-3xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight mb-6 max-w-4xl">
              {brand.name} {service.title}
              <br />
              <span className="text-brand-orange">in {city.name}.</span>
            </h1>

            <p className="text-base md:text-lg text-brand-muted max-w-2xl mb-6">
              Expert doorstep {brand.name} {service.title.toLowerCase()} across {city.tagline}.
              Genuine parts, 365 days warranty, technician arrival within 90 minutes.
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
                data-testid={`cs-hero-book-${brand.slug}-${service.slug}-${city.slug}`}
                data-ab-variant={variant}
                onClick={handleBook}
                className="h-14 px-8 rounded-sm bg-brand-orange hover:bg-brand-orangeHover text-white font-bold"
              >
                {ctaCopy}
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
                { icon: Clock, label: "90 Mins", sub: `In ${city.name}` },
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

        {/* Models covered */}
        {popularModels.length > 0 && (
          <section className="py-20 md:py-28 border-t border-brand-border bg-brand-paper">
            <div className="mx-auto max-w-7xl px-4 md:px-8">
              <div className="text-xs font-bold tracking-[0.2em] uppercase text-brand-orange mb-3">
                {brand.name} models we {service.title.toLowerCase()} in {city.name}
              </div>
              <h2 className="font-display font-black text-3xl md:text-5xl mb-10 max-w-3xl">
                Popular {brand.name} repairs.
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-0 border-l border-t border-brand-border">
                {popularModels.map((m) => (
                  <Link
                    key={m}
                    to={`/${brand.slug}-${slugifyModel(m)}-${service.slug}`}
                    className="group flex items-center justify-between border-r border-b border-brand-border bg-brand-black hover:bg-brand-orange p-4 transition"
                  >
                    <div>
                      <div className="font-medium text-sm text-white">{m}</div>
                      <div className="text-[10px] text-brand-muted group-hover:text-white/80 mt-1">
                        from ₹{service.from.toLocaleString("en-IN")}
                      </div>
                    </div>
                    <ChevronRight size={14} className="text-brand-muted group-hover:text-white shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Process */}
        <section className="py-20 md:py-28 border-t border-brand-border">
          <div className="mx-auto max-w-5xl px-4 md:px-8">
            <h2 className="font-display font-black text-3xl md:text-5xl mb-10">
              How we fix your {brand.name} in {city.name}.
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                `Book your ${brand.name} ${service.title.toLowerCase()} — 30 seconds`,
                `Our ${city.name} technician calls in 10 minutes to confirm`,
                `Arrival within 90 minutes across ${city.tagline}`,
                `${service.title} performed at your doorstep in 30–60 mins`,
                `365 days warranty card + payment after repair`,
              ].map((t, i) => (
                <div key={t} className="flex items-start gap-4 bg-brand-paper border border-brand-border p-5">
                  <div className="font-display font-black text-2xl text-brand-orange leading-none">
                    0{i + 1}
                  </div>
                  <p className="text-white/90 pt-1">{t}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Other services in same city */}
        <section className="py-20 md:py-28 border-t border-brand-border bg-brand-paper">
          <div className="mx-auto max-w-7xl px-4 md:px-8">
            <h2 className="font-display font-black text-3xl md:text-5xl mb-10">
              Other {brand.name} repairs in {city.name}.
            </h2>
            <div className="grid md:grid-cols-3 gap-0 border-l border-t border-brand-border">
              {SERVICES.filter((s) => s.slug !== service.slug).map((s) => (
                <Link
                  key={s.id}
                  to={`/${brand.slug}-${s.slug}-${city.slug}`}
                  data-testid={`cs-other-${s.id}`}
                  className="block border-r border-b border-brand-border bg-brand-black hover:bg-brand-paper2 p-6 transition"
                >
                  <div className="font-display font-bold text-lg mb-2">
                    {brand.name} {s.title} in {city.name}
                  </div>
                  <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-brand-orange">
                    Starting ₹{s.from.toLocaleString("en-IN")} →
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Trust */}
        <section className="py-20 border-t border-brand-border">
          <div className="mx-auto max-w-4xl px-4 md:px-8 text-center">
            <h2 className="font-display font-black text-3xl md:text-5xl mb-4">
              Book <span className="text-brand-orange">{brand.name} {service.title}</span> in {city.name}
            </h2>
            <p className="text-brand-muted mb-8">Certified technicians, genuine parts, 365 days warranty.</p>
            <Button
              data-testid={`cs-bottom-book-${brand.slug}-${service.slug}-${city.slug}`}
              onClick={handleBook}
              className="h-14 px-10 rounded-sm bg-brand-orange hover:bg-brand-orangeHover text-white font-bold"
            >
              {ctaCopy}
            </Button>
            <div className="flex items-center justify-center gap-2 mt-8 text-xs text-brand-muted">
              <CheckCircle2 className="text-brand-orange" size={14} />
              <span>Trusted by 12,400+ customers · 4.9 / 5.0 rating</span>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  );
}
