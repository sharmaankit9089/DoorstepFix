import React, { useEffect } from "react";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { Hero } from "../components/Hero";
import { BrandGrid } from "../components/BrandGrid";
import { Services } from "../components/Services";
import { BrandModels } from "../components/BrandModels";
import { HowItWorks } from "../components/HowItWorks";
import { TrustBadges } from "../components/TrustBadges";
import { CitiesServed } from "../components/CitiesServed";
import { Testimonials } from "../components/Testimonials";
import { FAQ } from "../components/FAQ";
import { WhyChooseUs } from "../components/WhyChooseUs";
import { FloatingCTA } from "../components/FloatingCTA";
import { applySEO } from "../lib/seo";
import { SEO_KEYWORDS, FAQS, CITY_NAMES } from "../data/constants";

// Keyword-rich logos line (SEO visible text strip)
const KEYWORD_STRIP = [
  "Screen replacement",
  "battery replacement",
  "back glass replacement",
  "charging port replacement",
  "speaker replacement",
];

export default function Home() {
  useEffect(() => {
    applySEO({
      title: "Doorstepscreens.com — Doorstep Mobile Repair | iPhone, Samsung, OnePlus, Pixel Screen Replacement | 365 Days Warranty",
      description: "Doorstep mobile repair service in Delhi, Noida, Gurgaon, Ghaziabad, Faridabad, Hyderabad, Bangalore, Pune & Mumbai. iPhone, Samsung, OnePlus, Google Pixel, Xiaomi, Nothing, Realme & Motorola screen replacement, battery replacement, charging port & speaker repair with 365 days warranty. Book now — our expert reaches you in 90 mins.",
      keywords: SEO_KEYWORDS.join(", "),
      canonical: "https://doorstepscreens.com",
      schema: [
        {
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: "Doorstepscreens",
          url: "https://doorstepscreens.com",
          telephone: "+91-8305414198",
          email: "sharmaankit9089@gmail.com",
          image: "https://doorstepscreens.com/og.jpg",
          description: "Doorstep mobile repair service — iPhone, Samsung, OnePlus, Google Pixel, Xiaomi, Nothing, Realme, Motorola screen replacement, battery replacement with 365 days warranty.",
          areaServed: CITY_NAMES.map((c) => ({ "@type": "City", name: c })),
          priceRange: "₹₹",
          aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", reviewCount: "12400" },
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQS.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        },
      ],
    });
  }, []);

  return (
    <div className="min-h-screen bg-brand-black text-white">
      <Header />
      <main>
        <Hero />

        {/* Keyword strip marquee */}
        <section aria-hidden="true" className="border-y border-brand-border bg-brand-paper overflow-hidden">
          <div className="flex gap-10 whitespace-nowrap marquee-track py-3 text-xs md:text-sm font-bold tracking-[0.15em] uppercase">
            {[...KEYWORD_STRIP, ...KEYWORD_STRIP].map((k, i) => (
              <span key={i} className="text-brand-muted">
                <span className="text-brand-orange mr-10">✦</span>
                {k}
              </span>
            ))}
          </div>
        </section>

        <BrandGrid />
        <BrandModels />
        <Services />
        <HowItWorks />
        <TrustBadges />
        <CitiesServed />
        <Testimonials />
        <FAQ />
        <WhyChooseUs />
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  );
}
