import React from "react";
import { Phone, MessageCircle } from "lucide-react";
import { useBooking } from "../context/BookingContext";

export const FloatingCTA = () => {
  const { openBooking } = useBooking();

  return (
    <>
      {/* Desktop / tablet floating buttons */}
      <div className="hidden md:flex fixed bottom-6 right-6 z-40 flex-col gap-3">
        <a
          href="https://wa.me/918305414198?text=Hi%2C%20I%20want%20to%20book%20a%20mobile%20repair."
          target="_blank"
          rel="noreferrer"
          data-testid="float-whatsapp"
          className="h-14 w-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-xl hover:scale-105 transition-transform"
          aria-label="WhatsApp"
        >
          <MessageCircle className="text-white" size={22} />
        </a>
        <a
          href="tel:+918305414198"
          data-testid="float-call"
          className="h-14 w-14 rounded-full bg-brand-orange flex items-center justify-center shadow-xl hover:scale-105 transition-transform glow-orange"
          aria-label="Call"
        >
          <Phone className="text-white" size={22} />
        </a>
      </div>

      {/* Mobile bottom bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-brand-black border-t border-brand-border grid grid-cols-3 gap-0">
        <a
          href="tel:+918305414198"
          data-testid="mobile-bar-call"
          className="flex flex-col items-center justify-center py-3 text-xs font-bold text-white hover:bg-brand-paper"
        >
          <Phone size={16} className="mb-1" /> Call
        </a>
        <a
          href="https://wa.me/918305414198"
          target="_blank"
          rel="noreferrer"
          data-testid="mobile-bar-whatsapp"
          className="flex flex-col items-center justify-center py-3 text-xs font-bold text-white border-l border-r border-brand-border hover:bg-brand-paper"
        >
          <MessageCircle size={16} className="mb-1" /> WhatsApp
        </a>
        <button
          onClick={() => openBooking()}
          data-testid="mobile-bar-book"
          className="flex flex-col items-center justify-center py-3 text-xs font-bold text-white bg-brand-orange hover:bg-brand-orangeHover"
        >
          <span className="mb-1">⚡</span> Book Now
        </button>
      </div>
    </>
  );
};
