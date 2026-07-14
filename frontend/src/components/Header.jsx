import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "./ui/button";
import { useBooking } from "../context/BookingContext";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/#brands", label: "Brands" },
  { to: "/#pricing", label: "Pricing" },
  { to: "/#services", label: "Service" },
  { to: "/#how", label: "How it works" },
  { to: "/#faq", label: "FAQ" },
];

export const Header = () => {
  const location = useLocation();
  const currentPath = location.pathname;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { openBooking } = useBooking();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-testid="site-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all ${
        scrolled ? "bg-brand-black/85 backdrop-blur-xl border-b border-brand-border" : "bg-transparent"
      }`}
    >
      
      <div className="w-full bg-brand-paper border-b border-brand-border text-center py-1.5 px-4 text-[11px] md:text-xs font-bold tracking-[0.15em] uppercase text-white/70">
        <span className="text-brand-orange mr-2">✦</span>
        No Cost EMI Available
        <span className="hidden sm:inline text-white/40 mx-3">|</span>
        <span className="hidden sm:inline">0% interest on all repairs · Pay after service</span>
        <span className="text-brand-orange ml-2">✦</span>
      </div>
      <div className="mx-auto max-w-7xl px-3 md:px-8 flex h-16 md:h-20 items-center justify-between gap-2">
        <Link to="/" data-testid="logo-link" className="flex items-center gap-2">
          <div className="relative h-8 w-8 bg-brand-orange flex items-center justify-center">
            <span className="font-display font-black text-white text-lg leading-none">D</span>
            <span className="absolute -bottom-0.5 -right-0.5 h-2 w-2 bg-white" />
          </div>
          <div className="font-display font-black text-sm xs:text-lg md:text-xl leading-none">
            Doorstep<span className="text-brand-orange">Screens</span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              data-testid={`nav-${l.label.toLowerCase().replace(/\s/g, "-")}`}
              className="hover-line text-sm font-medium text-white/80 hover:text-white"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href="tel:+918305414198"
            data-testid="header-call-link"
            className="hidden md:flex items-center gap-2 text-sm font-medium text-white/80 hover:text-brand-orange"
          >
            <Phone size={16} />
            <span className="hidden xl:inline">+91 8305414198</span>
          </a>
          <Button
            data-testid="header-book-now-btn"
            onClick={() => openBooking()}
            className="rounded-sm bg-brand-orange hover:bg-brand-orangeHover text-white font-bold px-2 sm:px-5 h-9 sm:h-10 text-[10px] sm:text-sm"
          >
            <span className="hidden xs:inline">Book Repair Now</span>
            <span className="xs:hidden">Book Now</span>
          </Button>
          <button
            onClick={() => setOpen(!open)}
            data-testid="mobile-menu-toggle"
            className="lg:hidden h-9 w-9 flex items-center justify-center border border-brand-border text-white shrink-0"
            aria-label="Menu"
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-brand-border bg-brand-black">
          <div className="px-4 py-4 flex flex-col gap-3">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                data-testid={`mobile-nav-${l.label.toLowerCase().replace(/\s/g, "-")}`}
                className="py-2 text-white/80 hover:text-brand-orange"
              >
                {l.label}
              </Link>
            ))}
            <a href="tel:+918305414198" className="py-2 text-white/80">
              📞 +91 83054 14198
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
