import React from "react";
import { Clock, Home, ShieldCheck, CheckCircle2, UserCheck, MapPin, Star } from "lucide-react";

const BENEFITS = [
  {
    title: "Same-Day Service",
    description: "We response within 90 minutes.",
    icon: <Clock className="w-6 h-6 text-brand-orange" />,
  },
  {
    title: "Doorstep Service",
    description: "We come to your home or office.",
    icon: <Home className="w-6 h-6 text-brand-orange" />,
  },
  {
    title: "Safe & Transparent",
    description: "Transparent service, no data risk.",
    icon: <ShieldCheck className="w-6 h-6 text-brand-orange" />,
  },
  {
    title: "Original Quality",
    description: "Premium back panels with warranty.",
    icon: <CheckCircle2 className="w-6 h-6 text-brand-orange" />,
  },
  {
    title: "Experienced Technicians",
    description: "All our technicians bring years of hands-on experience.",
    icon: <UserCheck className="w-6 h-6 text-brand-orange" />,
  },
  {
    title: "Coverage",
    description: "Delhi, Noida, Gurgaon, Ghaziabad, Faridabad, Hyderabad, Bangalore, Pune, Mumbai.",
    icon: <MapPin className="w-6 h-6 text-brand-orange" />,
  },
];

export const WhyChooseUs = () => {
  return (
    <section id="why-choose-us" className="py-20 bg-brand-black border-t border-brand-border">
      <div className="container mx-auto px-4">
        {/* Badge */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-paper border border-brand-border shadow-sm">
            <Star className="w-3.5 h-3.5 text-brand-orange fill-brand-orange" />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white">Benefits</span>
          </div>
        </div>

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
            Why Choose Us
          </h2>
          <p className="text-brand-muted text-lg leading-relaxed">
            Free same-day doorstep service, no hidden charges, repairs with
            warranty on all. Fast, reliable, and hassle-free!
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BENEFITS.map((benefit, index) => (
            <div
              key={index}
              className="group p-8 rounded-3xl bg-brand-paper border border-brand-border hover:border-brand-orange/50 transition-all duration-300 hover:shadow-2xl hover:shadow-brand-orange/5"
            >
              <div className="mb-6 p-3 inline-block rounded-2xl bg-brand-black border border-brand-border group-hover:scale-110 transition-transform duration-300">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-display font-bold mb-3 group-hover:text-brand-orange transition-colors duration-300">
                {benefit.title}
              </h3>
              <p className="text-brand-muted leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
