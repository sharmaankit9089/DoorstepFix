// Analytics helper for Google Analytics 4 + Google Ads conversion tracking
// Fill in REAL IDs in index.html gtag config. Replace AW-CONVERSION_ID/LABEL.

export const trackEvent = (name, params = {}) => {
  if (typeof window === "undefined") return;
  if (typeof window.gtag !== "function") return;
  try {
    window.gtag("event", name, params);
  } catch (e) {
    // no-op
  }
};

// Service price map (keeps analytics in sync with constants)
const SERVICE_VALUE = {
  "Screen Replacement": 1499,
  "Battery Replacement": 999,
  "Charging Port Replacement": 799,
  "Speaker Replacement": 699,
};

export const trackBooking = (booking) => {
  const value = SERVICE_VALUE[booking?.issue] || 1499;

  trackEvent("book_repair", {
    booking_id: booking?.id,
    brand: booking?.brand,
    model: booking?.model,
    issue: booking?.issue,
    city: booking?.city,
    value,
    currency: "INR",
  });

  // Google Ads conversion (replace AW-CONVERSION_ID/ABC123_CONVERSION_LABEL)
  trackEvent("conversion", {
    send_to: "AW-CONVERSION_ID/CONVERSION_LABEL",
    value,
    currency: "INR",
    transaction_id: booking?.id,
  });
};

export const trackPageView = (path, title) => {
  trackEvent("page_view", { page_path: path, page_title: title });
};
