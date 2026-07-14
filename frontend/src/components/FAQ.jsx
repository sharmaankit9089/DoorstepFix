import React from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";
import { FAQS } from "../data/constants";
import { useBooking } from "../context/BookingContext";
import { Button } from "./ui/button";

export const FAQ = () => {
  const { openBooking } = useBooking();

  return (
    <section id="faq" className="relative py-20 md:py-32 bg-brand-paper border-t border-brand-border">
      <div className="mx-auto max-w-7xl px-4 md:px-8 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4">
          <div className="text-xs font-bold tracking-[0.2em] uppercase text-brand-orange mb-3">
            08 — Frequently Asked
          </div>
          <h2 className="font-display font-black text-3xl md:text-5xl leading-tight mb-6">
            Everything you
            <br />
            want to know.
          </h2>
          <p className="text-brand-muted mb-8">
            Still have a question? Call us directly — we pick up on the first ring.
          </p>
          <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
            <Button
              data-testid="faq-book-btn"
              onClick={() => openBooking()}
              className="rounded-sm bg-brand-orange hover:bg-brand-orangeHover text-white font-bold h-12 px-6"
            >
              Book Repair Now
            </Button>
            <a href="tel:+918305414198" className="w-full">
              <Button
                variant="outline"
                className="w-full rounded-sm border-brand-border bg-transparent hover:bg-brand-black hover:border-brand-orange text-white font-bold h-12"
              >
                📞 +91 83054 14198
              </Button>
            </a>
          </div>
        </div>

        <div className="lg:col-span-8">
          <Accordion type="single" collapsible className="w-full">
            {FAQS.map((f, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                data-testid={`faq-item-${i}`}
                className="border-b border-brand-border"
              >
                <AccordionTrigger className="text-left font-display font-bold text-base md:text-xl hover:text-brand-orange hover:no-underline py-6">
                  <span className="flex items-start gap-4 md:gap-6">
                    <span className="text-[10px] font-mono text-brand-orange pt-2">
                      0{i + 1}
                    </span>
                    <span>{f.q}</span>
                  </span>
                </AccordionTrigger>
                <AccordionContent className="text-sm md:text-base text-brand-muted leading-relaxed pl-8 md:pl-14 pb-6">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};
