// Reusable SEO setter - NOT a hook. Called from within useEffect in each page.
export const applySEO = ({ title, description, keywords, canonical, schema }) => {
  if (title) document.title = title;

  const setMeta = (name, content, attr = "name") => {
    if (!content) return;
    let el = document.querySelector(`meta[${attr}="${name}"]`);
    if (!el) {
      el = document.createElement("meta");
      el.setAttribute(attr, name);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  };

  setMeta("description", description);
  setMeta("keywords", keywords);
  setMeta("og:title", title, "property");
  setMeta("og:description", description, "property");
  setMeta("twitter:title", title);
  setMeta("twitter:description", description);

  if (canonical) {
    let link = document.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", "canonical");
      document.head.appendChild(link);
    }
    link.setAttribute("href", canonical);
  }

  if (schema) {
    const id = "ld-page";
    let s = document.getElementById(id);
    if (!s) {
      s = document.createElement("script");
      s.id = id;
      s.type = "application/ld+json";
      document.head.appendChild(s);
    }
    s.textContent = JSON.stringify(schema);
  }
};
