// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.tigardairporter.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.tigardairporter.com/","title_tag":"Tigard Airport Transportation & Shuttle | Tigard Airporter","meta_description":"Private car and point to point ground transportation in Tigard, OR. Reliable Tigard airport shuttle and travel services across Oregon and Washington since 2016."},{"page_url":"https://www.tigardairporter.com/reservations","title_tag":"Tigard Car Service Reservations | Tigard Airporter","meta_description":"Reserve Tigard car service and private airport transportation online. Secure your ride with professional drivers for airport transfers and point to point trips."},{"page_url":"https://www.tigardairporter.com/online-booking","title_tag":"Tigard Online Booking Shuttle Rates | Tigard Airporter","meta_description":"View Portland airport shuttle rates from Tigard and nearby Oregon cities. Fast Tigard online booking for private car and ground transportation services."},{"page_url":"https://www.tigardairporter.com/fleet","title_tag":"Private Car Tigard Fleet & SUV Service | Tigard Airporter","meta_description":"Choose from economy minivans, luxury sedans, and SUVs for Tigard private car and airport shuttle service. Comfortable ground transportation for up to 6 passengers."},{"page_url":"https://www.tigardairporter.com/contact-us","title_tag":"Tigard Airport Transportation Contact | Tigard Airporter","meta_description":"Contact Tigard Airporter for airport transportation, private car, and shuttle services in Tigard and across Oregon. We respond to all inquiries within 24 hours."}],"keywords":["Tigard Airport Transportation","Tigard Car Service","Tigard Airport Shuttle","Ground Transportation Tigard","Point to Point Tigard","Private Car Tigard","Tigard Airporter Reviews","Tigard Travel Services","Oregon Shuttle Service","Tigard Online Booking"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://www.tigardairporter.com/#localbusiness",
  "url": "https://www.tigardairporter.com/",
  "name": "Tigard Airporter",
  "description": "Tigard Airporter provides professional ground transportation and airport transfer services throughout Oregon and Washington, including hourly, private car, and point-to-point rides to and from Portland International Airport.",
  "telephone": "+1-971-280-4464",
  "areaServed": [
    {
      "@type": "City",
      "name": "Tigard"
    },
    {
      "@type": "City",
      "name": "Portland"
    },
    {
      "@type": "State",
      "name": "Oregon"
    },
    {
      "@type": "State",
      "name": "Washington"
    }
  ],
  "foundingDate": "2016",
  "image": [
    "https://static.wixstatic.com/media/f1f4ee0090a541ffb13d5ca415956608.jpg/v1/fill/w_404,h_269,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Businessman%20in%20a%20Car.jpg",
    "https://static.wixstatic.com/media/85d162_4e06951349884b89ba686eb181db944d%7Emv2.png/v1/fill/w_180%2Ch_180%2Clg_1%2Cusm_0.66_1.00_0.01/85d162_4e06951349884b89ba686eb181db944d%7Emv2.png"
  ],
  "logo": "https://static.wixstatic.com/media/85d162_4e06951349884b89ba686eb181db944d%7Emv2.png/v1/fill/w_180%2Ch_180%2Clg_1%2Cusm_0.66_1.00_0.01/85d162_4e06951349884b89ba686eb181db944d%7Emv2.png",
  "sameAs": [],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Transportation Services",
    "itemListElement": [
      {
        "@type": "Offer",
        "name": "Hourly Ride Service",
        "itemOffered": {
          "@type": "Service",
          "name": "Hourly Transportation",
          "description": "Professional hourly ground transportation service with a dedicated driver."
        }
      },
      {
        "@type": "Offer",
        "name": "Private Car Service",
        "itemOffered": {
          "@type": "Service",
          "name": "Private Car",
          "description": "Private car transportation for individuals and groups."
        }
      },
      {
        "@type": "Offer",
        "name": "Point-to-Point Transfers",
        "itemOffered": {
          "@type": "Service",
          "name": "Point to Point Transportation",
          "description": "Point-to-point ground transportation between locations, including airport transfers."
        }
      }
    ]
  },
  "makesOffer": [
    {
      "@type": "Offer",
      "name": "Portland International Airport Transfers",
      "itemOffered": {
        "@type": "Service",
        "name": "Airport Transportation Service",
        "description": "Fixed-rate transportation to and from Portland International Airport for cities in Oregon and Washington."
      },
      "areaServed": [
        {
          "@type": "City",
          "name": "Tigard"
        },
        {
          "@type": "City",
          "name": "Wilsonville"
        },
        {
          "@type": "City",
          "name": "Bethany"
        },
        {
          "@type": "City",
          "name": "Salem"
        },
        {
          "@type": "City",
          "name": "Vancouver"
        },
        {
          "@type": "City",
          "name": "Eugene"
        },
        {
          "@type": "City",
          "name": "Beaverton"
        },
        {
          "@type": "City",
          "name": "Sherwood"
        },
        {
          "@type": "City",
          "name": "Lake Oswego"
        },
        {
          "@type": "City",
          "name": "McMinnville"
        },
        {
          "@type": "City",
          "name": "Aloha"
        },
        {
          "@type": "City",
          "name": "Happy Valley"
        },
        {
          "@type": "City",
          "name": "Hillsboro"
        },
        {
          "@type": "City",
          "name": "Forest Grove"
        },
        {
          "@type": "City",
          "name": "West Linn"
        },
        {
          "@type": "City",
          "name": "Newberg"
        },
        {
          "@type": "City",
          "name": "Corvallis"
        },
        {
          "@type": "City",
          "name": "Longview"
        }
      ]
    }
  ],
  "serviceType": [
    "Airport transportation",
    "Ground transportation",
    "Private car service",
    "Point-to-point transfer",
    "Hourly ride service"
  ],
  "review": [
    {
      "@type": "Review",
      "author": {
        "@type": "Person",
        "name": "Jessie Brown"
      },
      "reviewBody": "Our company have been using Tigard Airporter Ride for a year now and we are very pleased with their service."
    },
    {
      "@type": "Review",
      "author": {
        "@type": "Person",
        "name": "Avery Smith"
      },
      "reviewBody": "They offer very good service, they are always on time. I feel very safe when I'm with them, the drivers are all very respectful."
    },
    {
      "@type": "Review",
      "author": {
        "@type": "Person",
        "name": "Dave Adelson"
      },
      "reviewBody": "I recommend them to anyone, they provide car seats which made our trip a very easy one."
    }
  ],
  "acceptsReservations": true,
  "hasMenu": [
    "https://www.tigardairporter.com/reservations",
    "https://www.tigardairporter.com/online-booking",
    "https://www.tigardairporter.com/fleet"
  ],
  "urlTemplate": "https://www.tigardairporter.com/{+service}",
  "paymentAccepted": "Credit Card"
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
