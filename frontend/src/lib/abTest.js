// Lightweight A/B testing — sticky variant assignment + gtag exposure tracking
// No external deps, no backend calls. Variant persists in localStorage.

const STORAGE_KEY_PREFIX = "dss_ab_";

// Deterministic 50/50 hash of userId → variant
const hashToVariant = (id) => {
  let h = 0;
  for (let i = 0; i < id.length; i++) {
    h = ((h << 5) - h) + id.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h) % 2 === 0 ? "A" : "B";
};

// Per-user sticky id (first visit generates it)
const getUserId = () => {
  if (typeof window === "undefined") return "ssr";
  let id = localStorage.getItem("dss_user_id");
  if (!id) {
    id = `u_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
    localStorage.setItem("dss_user_id", id);
  }
  return id;
};

// Get variant for a given experiment key. Sticky per user.
export const getVariant = (experimentKey) => {
  if (typeof window === "undefined") return "A";
  const storage = STORAGE_KEY_PREFIX + experimentKey;
  const existing = localStorage.getItem(storage);
  if (existing === "A" || existing === "B") return existing;
  const variant = hashToVariant(`${getUserId()}_${experimentKey}`);
  localStorage.setItem(storage, variant);
  return variant;
};

// Track exposure once per experiment per session
const exposed = new Set();
export const trackExposure = (experimentKey, variant, context = {}) => {
  const sessKey = `${experimentKey}:${variant}`;
  if (exposed.has(sessKey)) return;
  exposed.add(sessKey);
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    try {
      window.gtag("event", "ab_exposure", {
        experiment: experimentKey,
        variant,
        ...context,
      });
    } catch (e) {
      /* no-op */
    }
  }
};

// Debug helper (safe to leave in prod — only active if ?ab_debug=1)
export const getActiveVariants = () => {
  if (typeof window === "undefined") return {};
  const out = {};
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k && k.startsWith(STORAGE_KEY_PREFIX)) {
      out[k.slice(STORAGE_KEY_PREFIX.length)] = localStorage.getItem(k);
    }
  }
  return out;
};
