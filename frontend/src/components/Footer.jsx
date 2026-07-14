import React from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Instagram, Facebook, Twitter } from "lucide-react";
import { useLocation } from "react-router-dom";
import { SERVICES, BRANDS, CITIES } from "../data/constants";

export const Footer = () => {
  const location = useLocation();
  const currentPath = location.pathname;
  return (
    <footer className="relative border-t border-brand-border bg-brand-black text-white">
      <div className="mx-auto max-w-7xl px-4 md:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand + Contact */}
          <div className="lg:col-span-1">
            <Link to="/" data-testid="footer-logo" className="flex items-center gap-2 mb-6">
              <div className="relative h-8 w-8 bg-brand-orange flex items-center justify-center">
                <span className="font-display font-black text-white text-lg leading-none">D</span>
              </div>
              <div className="font-display font-black text-xl">
                Doorstep<span className="text-brand-orange">Screens</span>
              </div>
            </Link>
            <p className="text-sm text-brand-muted leading-relaxed mb-6">
              India's trusted doorstep mobile repair service. Screen, battery, charging port &amp;
              speaker replacement with 365 days warranty.
            </p>

            <div className="space-y-3 text-sm">
              <a href="tel:+918305414198" data-testid="footer-phone" className="flex items-center gap-3 text-white/80 hover:text-brand-orange">
                <Phone size={14} /> +918305414198
              </a>
              <a href="mailto:sharmaankit9089@gmail.com" data-testid="footer-email" className="flex items-center gap-3 text-white/80 hover:text-brand-orange">
                <Mail size={14} /> sharmaankit9089@gmail.com
              </a>
              <div className="flex items-center gap-3 text-white/60">
                <MapPin size={14} /> India • 9 Cities
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <a href="#" aria-label="Instagram" className="h-9 w-9 border border-brand-border flex items-center justify-center hover:bg-brand-orange hover:border-brand-orange transition">
                <Instagram size={14} />
              </a>
              <a href="#" aria-label="Facebook" className="h-9 w-9 border border-brand-border flex items-center justify-center hover:bg-brand-orange hover:border-brand-orange transition">
                <Facebook size={14} />
              </a>
              <a href="#" aria-label="Twitter" className="h-9 w-9 border border-brand-border flex items-center justify-center hover:bg-brand-orange hover:border-brand-orange transition">
                <Twitter size={14} />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <div className="text-xs font-bold tracking-[0.2em] uppercase text-brand-orange mb-5">
              Services
            </div>
            <ul className="space-y-3 text-sm">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <Link to="/#services" className="text-white/80 hover:text-brand-orange hover-line">
                    {s.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/#pricing" className="text-white/80 hover:text-brand-orange hover-line">
                  Pricing
                </Link>
              </li>
            </ul>
          </div>



          {/* Company */}
          <div>
            <div className="text-xs font-bold tracking-[0.2em] uppercase text-brand-orange mb-5">
              Company
            </div>
            <ul className="space-y-3 text-sm">
              <li><Link to="/#how" className="text-white/80 hover:text-brand-orange hover-line">How it Works</Link></li>
              <li><Link to="/#testimonials" className="text-white/80 hover:text-brand-orange hover-line">Customer Stories</Link></li>
              <li><Link to="/#faq" className="text-white/80 hover:text-brand-orange hover-line">FAQs</Link></li>
              <li><Link to="/admin/login" data-testid="footer-admin-link" className="text-white/60 hover:text-brand-orange hover-line">Admin</Link></li>
              <li><Link to="/fixer/login" className="text-white/60 hover:text-brand-orange hover-line">Login as Fixer</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-brand-border mt-14 pt-8 flex flex-col items-center justify-center gap-6 text-xs text-brand-muted text-center">
          <div className="max-w-4xl leading-relaxed">
            © 2026 DoorstepScreens provides independent mobile repair services. We are not affiliated with or authorized by Apple, Samsung, Xiaomi, or any other brand. All trademarks, logos, and brand names are the property of their respective owners. · Ring N Relax Services Private Limited · All rights reserved.
          </div>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-3">
            <Link to="/terms-of-service" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/warranty-policy" className="hover:text-white transition-colors">Warranty Policy</Link>
            <Link to="/refund-policy" className="hover:text-white transition-colors">Refund & Cancellation</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
