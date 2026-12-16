/* ==========================================================================
   SeptemVer — Product catalogue & brand configuration (single source of truth)
   --------------------------------------------------------------------------
   Every product below is sourced from a public @theseptemver Instagram post.
   Prices, names, colours and claims are taken from the brand's own captions
   and photographs. To add or edit a product, change this file only.
   ========================================================================== */

window.SV = window.SV || {};

SV.config = {
  brand: "SeptemVer",
  handle: "@theseptemver",
  instagram: "https://www.instagram.com/theseptemver/",
  whatsapp: "919774484093",
  phone: "+91 97744 84093",
  email: "hello@septemver.com",
  address: "Kwakeithel Leimakhujam Leikai, Imphal, Manipur 795001",
  hours: "Open daily · 9:00 AM – 6:30 PM",
  maps: "https://maps.app.goo.gl/ZLMPxvzzpWUngFuS6",
  freeDeliveryThreshold: 1000, // Free delivery within Manipur above this amount (septemver.com/pages/shipping)
  minDelivery: 60 // Local delivery starts at ₹60 depending on area (septemver.com/pages/delivery-rates)
};

SV.categories = [
  { id: "all", name: "All Footwear" },
  { id: "loafers", name: "Loafers" },
  { id: "formal", name: "Formal" },
  { id: "sneakers", name: "Sneakers" }
];

SV.categoryName = function (id) {
  var c = SV.categories.filter(function (x) { return x.id === id; })[0];
  return c ? c.name : id;
};

SV.formatINR = function (n) {
  return "\u20B9" + Number(n).toLocaleString("en-IN");
};

/* Published size chart — septemver.com/pages/size-chart-s1 */
SV.sizeChart = [
  { size: 6, cm: "24.0" },
  { size: 7, cm: "24.7" },
  { size: 8, cm: "25.5" },
  { size: 9, cm: "26.2" },
  { size: 10, cm: "27.0" }
];

SV.allSizes = [6, 7, 8, 9, 10];

SV.products = [
  {
    id: "brown-brogue",
    name: "Formal Brown Brogue",
    category: "formal",
    price: 1299,
    badge: "New Arrival",
    tags: ["new", "bestseller"],
    colour: "Cognac Brown",
    swatch: "#9A5A2A",
    sizes: [6, 7, 8, 9, 10],
    date: "2026-11-25",
    images: [
      "assets/images/products/brown-brogue/1.webp",
      "assets/images/products/brown-brogue/2.webp"
    ],
    description:
      "A sharply detailed brown brogue with classic perforated wingtip styling and a polished cap toe. Cut for occasions that ask for a little more — weddings, work and everything in between.",
    details: [
      "Perforated brogue detailing across the upper",
      "Lace-up construction with a sleek, low-profile sole",
      "Cognac-brown tone, photographed in natural light",
      "Sizes 6–10 (SeptemVer Size Chart S1)"
    ],
    source: {
      url: "https://www.instagram.com/p/DgKZl6DHbTD/",
      date: "25 Nov 2026",
      caption: "Formal Brown Brogue — ₹1299"
    }
  },
  {
    id: "suede-penny-loafer",
    name: "Genuine Suede Leather Loafer",
    category: "loafers",
    price: 1899,
    badge: "Limited Stock",
    tags: ["limited", "bestseller"],
    colour: "Tan Suede",
    swatch: "#B5793F",
    sizes: [6, 7, 8, 9, 10],
    date: "2026-11-25",
    images: ["assets/images/products/suede-penny-loafer/1.webp"],
    description:
      "Genuine suede leather penny loafer in a warm tan-beige tone, set on a light contrast sole. Relaxed, tactile and quietly elevated — made for slow weekends and long evenings.",
    details: [
      "Genuine suede leather upper",
      "Penny keeper strap with moc-toe stitching",
      "Warm tan-beige tone with a cream sole",
      "Limited stock, as announced on @theseptemver"
    ],
    source: {
      url: "https://www.instagram.com/p/DgKaur4qvL4/",
      date: "25 Nov 2026",
      caption: "Genuine Suede Leather ₹1899 · Limited Stock"
    }
  },
  {
    id: "penny-loafer-vegan",
    name: "SeptemVer Penny Loafer — Vegan Leather",
    category: "loafers",
    price: 1599,
    badge: "In-House Original",
    tags: ["bestseller"],
    colour: "Black",
    swatch: "#111113",
    sizes: [6, 7, 8, 9, 10],
    date: "2026-12-05",
    images: [
      "assets/images/products/penny-loafer-vegan/1.webp",
      "assets/images/products/penny-loafer-vegan/2.webp",
      "assets/images/products/penny-loafer-vegan/3.webp"
    ],
    description:
      "The SeptemVer penny loafer in vegan leather — a clean, modern silhouette finished with the house's crown emblem on the insole and a lightweight patterned sole.",
    details: [
      "Vegan leather upper",
      "SeptemVer emblem on the insole",
      "Lightweight patterned outsole",
      "Sizes 6–10 (SeptemVer Size Chart S1)"
    ],
    source: {
      url: "https://www.instagram.com/p/DgkRf2XnXa_/",
      date: "5 Dec 2026",
      caption: "₹1599 : Vegan Leather · ₹2399 : Top Grain Leather (SeptemVer Branded Box)"
    }
  },
  {
    id: "penny-loafer-top-grain",
    name: "SeptemVer Penny Loafer — Top Grain Leather",
    category: "loafers",
    price: 2399,
    badge: "Premium",
    tags: ["new", "bestseller"],
    colour: "Black",
    swatch: "#111113",
    sizes: [6, 7, 8, 9, 10],
    date: "2026-12-05",
    images: [
      "assets/images/products/penny-loafer-top-grain/1.webp",
      "assets/images/products/penny-loafer-top-grain/2.webp",
      "assets/images/products/penny-loafer-top-grain/3.webp"
    ],
    description:
      "The signature penny loafer in top grain leather — the house's most considered finish, delivered in SeptemVer branded box packaging.",
    details: [
      "Top grain leather upper",
      "SeptemVer emblem on the insole",
      "Comes in SeptemVer branded box packaging",
      "Sizes 6–10 (SeptemVer Size Chart S1)"
    ],
    source: {
      url: "https://www.instagram.com/p/DgkRf2XnXa_/",
      date: "5 Dec 2026",
      caption: "₹1599 : Vegan Leather · ₹2399 : Top Grain Leather (SeptemVer Branded Box)"
    }
  },
  {
    id: "septemver-derby",
    name: "SeptemVer Derby",
    category: "formal",
    price: 1599,
    badge: "Early Access",
    tags: ["new"],
    colour: "Black",
    swatch: "#111113",
    sizes: [6, 7, 8, 9, 10],
    date: "2026-10-18",
    images: [
      "assets/images/products/septemver-derby/1.webp",
      "assets/images/products/septemver-derby/2.webp",
      "assets/images/products/septemver-derby/3.webp"
    ],
    description:
      "Improved stitching, a clean derby upper and a lightweight lug sole. SeptemVer's own derby is equal parts rugged and refined — offered at its early access price.",
    details: [
      "Improved stitching and build",
      "Lightweight lug outsole",
      "Black upper with a smart-casual derby profile",
      "Early access price as posted by @theseptemver"
    ],
    source: {
      url: "https://www.instagram.com/p/Deou-vNHZnD/",
      date: "18 Oct 2026",
      caption: "Improved stitching. SeptemVer Derby — Early access price of ₹1599"
    }
  },
  {
    id: "asian-go-chase-sneakers",
    name: "ASIAN Go Chase Sneakers",
    category: "sneakers",
    price: 649,
    badge: "Everyday Essential",
    tags: ["bestseller", "new"],
    colour: "White / Brown",
    swatch: "#E9E5DF",
    sizes: [6, 7, 8, 9, 10],
    date: "2026-10-22",
    images: [
      "assets/images/products/asian-go-chase-sneakers/1.webp",
      "assets/images/products/asian-go-chase-sneakers/2.webp",
      "assets/images/products/asian-go-chase-sneakers/3.webp"
    ],
    description:
      "Everyday style, exceptional value. White and brown court-inspired sneakers from ASIAN — step into comfort and confidence, now at SeptemVer.",
    details: [
      "ASIAN Go Chase silhouette",
      "White upper with brown accents and a gum sole",
      "Cushioned everyday comfort",
      "Curated by SeptemVer"
    ],
    source: {
      url: "https://www.instagram.com/p/DezB4XQHWU1/",
      date: "22 Oct 2026",
      caption: "₹649 · Everyday style. Exceptional value. ASIAN sneakers; now at SeptemVer."
    }
  }
];

SV.getProduct = function (id) {
  return SV.products.filter(function (p) { return p.id === id; })[0] || null;
};
