const BRANDS = [
  { slug: "apple", name: "Apple" },
  { slug: "samsung", name: "Samsung" },
  { slug: "oneplus", name: "OnePlus" },
  { slug: "xiaomi", name: "Xiaomi" },
  { slug: "google-pixel", name: "Google Pixel" },
  { slug: "nothing", name: "Nothing" },
  { slug: "realme", name: "Realme" },
  { slug: "motorola", name: "Motorola" },
];

const CITIES = [
  { slug: "delhi", name: "Delhi" },
  { slug: "noida", name: "Noida" },
  { slug: "gurgaon", name: "Gurgaon" },
  { slug: "ghaziabad", name: "Ghaziabad" },
  { slug: "faridabad", name: "Faridabad" },
  { slug: "hyderabad", name: "Hyderabad" },
  { slug: "bangalore", name: "Bangalore" },
  { slug: "pune", name: "Pune" },
  { slug: "mumbai", name: "Mumbai" },
];

const SERVICES = [
  { slug: "screen-replacement", name: "Screen Replacement", price: "1,499" },
  { slug: "battery-replacement", name: "Battery Replacement", price: "999" },
  { slug: "charging-port-replacement", name: "Charging Port Replacement", price: "799" },
  { slug: "speaker-replacement", name: "Speaker Replacement", price: "699" }
];

const MODELS_BY_BRAND = {
  apple: [
    "iPhone 16 Pro Max", "iPhone 16 Pro", "iPhone 16 Plus", "iPhone 16",
    "iPhone 15 Pro Max", "iPhone 15 Pro", "iPhone 15 Plus", "iPhone 15",
    "iPhone 14 Pro Max", "iPhone 14 Pro", "iPhone 14 Plus", "iPhone 14",
    "iPhone SE (3rd Gen)", "iPhone 13 Pro Max", "iPhone 13 Pro", "iPhone 13", "iPhone 13 mini",
    "iPhone 12 Pro Max", "iPhone 12 Pro", "iPhone 12", "iPhone 12 mini",
    "iPhone SE (2nd Gen)", "iPhone 11 Pro Max", "iPhone 11 Pro", "iPhone 11",
    "iPhone XS Max", "iPhone XS", "iPhone XR", "iPhone X",
    "iPhone 8 Plus", "iPhone 8", "iPhone 7 Plus", "iPhone 7",
    "iPad Pro 12.9 (M4)", "iPad Pro 11 (M4)", "iPad Air (M2)", "iPad 10th Gen",
    "iPad 9th Gen", "iPad mini 6", "iPad Pro 12.9 (2021)", "iPad Air 4",
  ],
  samsung: [
    "Galaxy S26 Ultra", "Galaxy S25 Ultra", "Galaxy S25+", "Galaxy S25",
    "Galaxy S24 Ultra", "Galaxy S24+", "Galaxy S24", "Galaxy S24 FE",
    "Galaxy S23 Ultra", "Galaxy S23+", "Galaxy S23", "Galaxy S23 FE",
    "Galaxy S22 Ultra", "Galaxy S22+", "Galaxy S22", "Galaxy S21 FE",
    "Galaxy S21 Ultra", "Galaxy S21+", "Galaxy S21", "Galaxy S20 FE",
    "Galaxy Z Fold 6", "Galaxy Z Fold 5", "Galaxy Z Fold 4", "Galaxy Z Fold 3",
    "Galaxy Z Flip 6", "Galaxy Z Flip 5", "Galaxy Z Flip 4", "Galaxy Z Flip 3",
    "Galaxy Note 20 Ultra", "Galaxy Note 20", "Galaxy Note 10 Lite", "Galaxy Note 10+",
    "Galaxy A55", "Galaxy A35", "Galaxy A25", "Galaxy A15", "Galaxy A54", "Galaxy A34", "Galaxy A24",
    "Galaxy M55", "Galaxy M54", "Galaxy M53", "Galaxy M34", "Galaxy M33", "Galaxy M32", "Galaxy M14",
    "Galaxy F55", "Galaxy F54", "Galaxy F14",
  ],
  oneplus: [
    "OnePlus 13", "OnePlus 13R", "OnePlus 12", "OnePlus 12R",
    "OnePlus 11", "OnePlus 11R", "OnePlus 10 Pro", "OnePlus 10T", "OnePlus 10R",
    "OnePlus 9 Pro", "OnePlus 9", "OnePlus 9R", "OnePlus 9RT",
    "OnePlus 8 Pro", "OnePlus 8", "OnePlus 8T",
    "OnePlus Nord 4", "OnePlus Nord 3", "OnePlus Nord CE 4", "OnePlus Nord CE 3",
    "OnePlus Nord CE 3 Lite", "OnePlus Nord CE 2", "OnePlus Nord CE 2 Lite",
    "OnePlus Nord 2T", "OnePlus Nord 2", "OnePlus Nord N300",
    "OnePlus Open",
  ],
  xiaomi: [
    "Xiaomi 14 Ultra", "Xiaomi 14", "Xiaomi 13 Pro", "Xiaomi 13",
    "Xiaomi 12 Pro", "Xiaomi 12", "Xiaomi 11i Hypercharge", "Xiaomi 11T Pro",
    "Redmi Note 14 Pro+", "Redmi Note 14 Pro", "Redmi Note 14",
    "Redmi Note 13 Pro+", "Redmi Note 13 Pro", "Redmi Note 13",
    "Redmi Note 12 Pro+", "Redmi Note 12 Pro", "Redmi Note 12",
    "Redmi Note 11 Pro+", "Redmi Note 11 Pro", "Redmi Note 11",
    "Redmi K70", "Redmi K60", "Redmi K50i", "Redmi K20 Pro",
    "Redmi 13C", "Redmi 12", "Redmi 11 Prime", "Redmi 10 Prime",
    "Poco F6 Pro", "Poco F6", "Poco F5", "Poco F4", "Poco F3",
    "Poco X6 Pro", "Poco X6", "Poco X5 Pro", "Poco M6 Pro", "Poco M5",
  ],
  "google-pixel": [
    "Pixel 9 Pro XL", "Pixel 9 Pro", "Pixel 9", "Pixel 9 Pro Fold",
    "Pixel 8 Pro", "Pixel 8", "Pixel 8a",
    "Pixel 7 Pro", "Pixel 7", "Pixel 7a", "Pixel Fold",
    "Pixel 6 Pro", "Pixel 6", "Pixel 6a",
    "Pixel 5", "Pixel 5a", "Pixel 4a (5G)", "Pixel 4a",
    "Pixel 4 XL", "Pixel 4", "Pixel 3a XL", "Pixel 3a",
    "Pixel 3 XL", "Pixel 3", "Pixel 2 XL", "Pixel 2",
  ],
  nothing: [
    "Nothing Phone (3)", "Nothing Phone (2)", "Nothing Phone (2a)",
    "Nothing Phone (2a) Plus", "Nothing Phone (1)", "Nothing CMF Phone 1",
  ],
  realme: [
    "Realme GT 6", "Realme GT 5 Pro", "Realme GT Neo 5", "Realme GT 3",
    "Realme 13 Pro+", "Realme 13 Pro", "Realme 12 Pro+", "Realme 12 Pro", "Realme 12",
    "Realme 11 Pro+", "Realme 11 Pro", "Realme 11",
    "Realme 10 Pro+", "Realme 10 Pro", "Realme 10",
    "Realme Narzo 70 Pro", "Realme Narzo 70", "Realme Narzo 60 Pro", "Realme Narzo 60",
    "Realme Narzo 50 Pro", "Realme Narzo 50", "Realme Narzo 30",
    "Realme C67", "Realme C55", "Realme C53", "Realme C51",
  ],
  motorola: [
    "Motorola Edge 50 Ultra", "Motorola Edge 50 Pro", "Motorola Edge 50 Fusion",
    "Motorola Edge 40 Pro", "Motorola Edge 40", "Motorola Edge 40 Neo", "Motorola Edge 30 Fusion",
    "Motorola Edge 30 Ultra", "Motorola Edge 30 Pro", "Motorola Edge 30",
    "Motorola Razr 50 Ultra", "Motorola Razr 50", "Motorola Razr 40 Ultra", "Motorola Razr 40",
    "Moto G85", "Moto G84", "Moto G73", "Moto G62", "Moto G54", "Moto G53", "Moto G34",
    "Moto G Power", "Moto G Stylus", "Moto G Play",
  ],
};

const slugifyModel = (model) => model.toLowerCase().replace(/[()]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-");

module.exports = async (req, res) => {
  const host = req.headers.host || 'doorstepscreens.com';
  const protocol = req.headers['x-forwarded-proto'] || 'https';
  
  // Parse URL
  const urlParts = req.url.split('?');
  const path = urlParts[0].replace(/^\/|\/$/g, '');
  const fullUrl = `${protocol}://${host}/${path}`;

  // Default SEO
  let title = "Doorstepscreens.com — Doorstep Mobile Repair | iPhone, Samsung, OnePlus Screen Replacement | 365 Days Warranty";
  let description = "Doorstep mobile repair service in Delhi, Noida, Gurgaon, Ghaziabad, Faridabad, Hyderabad, Bangalore, Pune & Mumbai. iPhone, Samsung, OnePlus, Google Pixel, Xiaomi, Nothing, Realme & Motorola screen replacement, battery replacement, charging port & speaker repair with 365 days warranty. Book now — our expert reaches you in 90 mins.";
  let canonical = fullUrl;

  let detectedCity = null;
  let detectedService = null;
  let detectedBrand = null;
  let detectedModel = null;
  
  let remainingPath = path;

  // 1. Check City Pages explicitly (e.g. /repair/delhi or /mobile-repair-delhi)
  if (remainingPath.startsWith('repair/')) {
    const cSlug = remainingPath.replace('repair/', '');
    detectedCity = CITIES.find(c => c.slug === cSlug);
    remainingPath = "";
  } else if (remainingPath.startsWith('mobile-repair-')) {
    const cSlug = remainingPath.replace('mobile-repair-', '');
    detectedCity = CITIES.find(c => c.slug === cSlug);
    if(detectedCity) remainingPath = "";
  } else {
    // 2. Extract City from end
    for (const city of CITIES) {
      if (remainingPath.endsWith(`-${city.slug}`)) {
        detectedCity = city;
        remainingPath = remainingPath.slice(0, -(city.slug.length + 1));
        break;
      }
    }
    
    // 3. Extract Service from end
    for (const svc of SERVICES) {
      if (remainingPath.endsWith(`-${svc.slug}`)) {
        detectedService = svc;
        remainingPath = remainingPath.slice(0, -(svc.slug.length + 1));
        break;
      }
    }
    // Check if remaining path IS exactly a service
    if (!detectedService) {
      const exactSvc = SERVICES.find(s => s.slug === remainingPath);
      if (exactSvc) {
        detectedService = exactSvc;
        remainingPath = "";
      }
    }

    // 4. Extract Brand from start
    for (const brand of BRANDS) {
      if (remainingPath.startsWith(`${brand.slug}-`)) {
        detectedBrand = brand;
        remainingPath = remainingPath.slice(brand.slug.length + 1);
        break;
      } else if (remainingPath === brand.slug || remainingPath === `${brand.slug}-repair`) {
        detectedBrand = brand;
        remainingPath = "";
        break;
      }
    }

    // 5. Extract Model from whatever is left
    if (remainingPath.length > 0 && detectedBrand) {
      const models = MODELS_BY_BRAND[detectedBrand.slug] || [];
      const modelMatch = models.find(m => slugifyModel(m) === remainingPath);
      if (modelMatch) {
        detectedModel = modelMatch;
      } else {
        // Fallback model formatting if not found in list
        detectedModel = remainingPath.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
      }
    }
  }

  // --- Dynamic Meta Tag Generation ---
  const cityName = detectedCity ? detectedCity.name : "";
  const brandName = detectedBrand ? detectedBrand.name : "";
  const serviceName = detectedService ? detectedService.name : "";
  const price = detectedService ? detectedService.price : "1,499";

  if (detectedBrand && detectedModel && detectedService && detectedCity) {
      // Brand + Model + Service + City
      if (detectedService.slug === "screen-replacement") {
         title = `${detectedModel} Screen Replacement in ${cityName} - Starting from ₹${price}`;
         description = `Fix your ${detectedModel} display in 30-60 minutes in ${cityName}. Expert technicians. Doorstep service. 100% transparent pricing. Your Mobile screen replacement is just a click away with a 365-day warranty.`;
      } else {
         title = `${detectedModel} ${serviceName} in ${cityName} - Starting from ₹${price}`;
         description = `Get ${detectedModel} ${serviceName.toLowerCase()} in ${cityName} in 30-60 minutes. Expert technicians, doorstep repair, transparent pricing & 365-day warranty.`;
      }
  } else if (detectedBrand && detectedModel && detectedService) {
      // Brand + Model + Service
      if (detectedService.slug === "screen-replacement") {
         title = `${detectedModel} Screen Replacement - Starting from ₹${price}`;
         description = `Fix your ${detectedModel} display in 30-60 minutes. Expert technicians. Doorstep service. 100% transparent pricing. Your Mobile screen replacement is just a click away with a 365-day warranty.`;
      } else {
         title = `${detectedModel} ${serviceName} - Starting from ₹${price}`;
         description = `Get your ${detectedModel} ${serviceName.toLowerCase()} done in 30-60 minutes. Expert technicians, doorstep repair, transparent pricing & 365-day warranty.`;
      }
  } else if (detectedBrand && detectedService && detectedCity) {
      // Brand + Service + City
      title = `${brandName} ${serviceName} in ${cityName} - Starting from ₹${price}`;
      description = `Get ${brandName} ${serviceName.toLowerCase()} in ${cityName} in 30-60 minutes. Expert technicians, doorstep repair, transparent pricing & 365-day warranty.`;
  } else if (detectedBrand && detectedService) {
      // Brand + Service
      title = `${brandName} ${serviceName} - Doorstep Mobile Repair`;
      description = `Expert ${brandName} ${serviceName.toLowerCase()} at your doorstep. Get it fixed in 30-60 minutes with a 365-day warranty and transparent pricing.`;
  } else if (detectedBrand) {
      // Brand only
      title = `${brandName} Mobile Repair - Doorstep Screen & Battery Replacement`;
      description = `Expert ${brandName} mobile repair at your doorstep. Screen replacement, battery replacement & more. Fixed in 30-60 minutes with a 365-day warranty.`;
  } else if (detectedService) {
      // Service only
      title = `${serviceName} Service - Doorstep Mobile Repair`;
      description = `Professional ${serviceName.toLowerCase()} at your doorstep. Fixed in 30-60 minutes by expert technicians with a 365-day warranty.`;
  } else if (detectedCity) {
      // City only
      title = `Mobile Repair in ${cityName} - Doorstep Service`;
      description = `Reliable doorstep mobile repair in ${cityName}. Screen and battery replacement for Apple, Samsung, OnePlus, and more in 30-60 minutes. 365-day warranty.`;
  } else if (path !== "") {
      // Default fallback from slug if it's not the homepage
      const formattedSlug = path.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
      title = `${formattedSlug} - Doorstep Mobile Repair`;
      description = `Doorstep mobile repair service for ${formattedSlug}. Expert technicians, fast service, and 365-day warranty.`;
  }

  // --- Fetch and inject into HTML ---
  try {
    const response = await fetch(`${protocol}://${host}/index.html`);
    if (!response.ok) {
      throw new Error(`Failed to fetch index.html: ${response.status} ${response.statusText}`);
    }
    let html = await response.text();

    // Inject Title
    html = html.replace(/<title>.*?<\/title>/i, `<title>${title}</title>`);
    
    // Inject Description
    if (html.includes('<meta name="description"')) {
      html = html.replace(/<meta name="description" content=".*?"\s*\/>/ig, `<meta name="description" content="${description}" />`);
    } else {
      html = html.replace('</head>', `<meta name="description" content="${description}" />\n</head>`);
    }

    // Inject Canonical
    if (html.includes('<link rel="canonical"')) {
      html = html.replace(/<link rel="canonical" href=".*?"\s*\/>/ig, `<link rel="canonical" href="${canonical}" />`);
    } else {
      html = html.replace('</head>', `<link rel="canonical" href="${canonical}" />\n</head>`);
    }

    // Inject Open Graph
    html = html.replace(/<meta property="og:title" content=".*?"\s*\/>/ig, `<meta property="og:title" content="${title}" />`);
    html = html.replace(/<meta property="og:description" content=".*?"\s*\/>/ig, `<meta property="og:description" content="${description}" />`);
    html = html.replace(/<meta property="og:url" content=".*?"\s*\/>/ig, `<meta property="og:url" content="${canonical}" />`);

    // Inject Twitter Tags
    html = html.replace(/<meta name="twitter:title" content=".*?"\s*\/>/ig, `<meta name="twitter:title" content="${title}" />`);
    html = html.replace(/<meta name="twitter:description" content=".*?"\s*\/>/ig, `<meta name="twitter:description" content="${description}" />`);

    res.setHeader('Content-Type', 'text/html');
    res.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=3600');
    res.status(200).send(html);
  } catch (error) {
    console.error('SSR Error:', error.message);
    res.status(500).send('Error rendering page');
  }
};
