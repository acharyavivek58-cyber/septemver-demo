# SeptemVer — Front-End Showcase

**Live demo:** https://acharyavivek58-cyber.github.io/septemver-demo/

A premium, responsive, multi-page e-commerce front-end for **SeptemVer**, Manipur's footwear-led authentic fashion brand (Imphal, India). Built with plain HTML, CSS and JavaScript — no build step, no frameworks, no external dependencies beyond Google Fonts.

> **Honesty note:** This is an unofficial, student-created demo designed by Bijay — it is not SeptemVer's official website. Product names, prices and photographs come from the brand's public Instagram [@theseptemver](https://www.instagram.com/theseptemver/). No actual purchases or payments are possible here: checkout, newsletter and contact forms are **demos** that never process payments, place orders or send data anywhere. For genuine product enquiries and orders, please visit [@theseptemver on Instagram](https://www.instagram.com/theseptemver/).

## Run it

Just open `index.html` in a browser — everything works from `file://` thanks to classic scripts and a global `SV` namespace.

For the most accurate behaviour (clean URLs, history sync on the shop page), serve the folder locally:

```bash
# Python
python -m http.server 8080

# or Node
npx serve .
```

Then visit `http://localhost:8080/`.

## Pages

| Page | File | What it does |
| --- | --- | --- |
| Home | `index.html` | Hero, marquee, featured collection, featured products, brand story, best sellers, new arrivals, Instagram gallery, genuine Google review excerpts, newsletter demo |
| Shop | `shop.html` | Full catalogue with category chips, live search, sorting (`?category=`, `?q=`, `?sort=`) |
| Product | `product.html?id=<slug>` | Gallery + thumbnails + lightbox, colour, required size selector, size guide, quantity, add to bag, wishlist, accordions, Instagram source, related products |
| Bag | `cart.html` | Full-page bag, quantity steppers, remove / clear, free-delivery progress, estimated total |
| Checkout | `checkout.html` | Validated checkout interface with an explicit "no order placed" demo panel and WhatsApp/phone enquiry path |
| Wishlist | `wishlist.html` | Saved pieces (localStorage) |
| Our Story | `story.html` | Timeline (2021 → 2026), founder story, values, quality assurance, shipping & returns, store CTA |
| Contact | `contact.html` | WhatsApp / phone / email / store address & hours, message form that prepares a WhatsApp message |
| Privacy | `privacy.html` | Plain-language privacy policy for this demo (localStorage only, no tracking, no payments) |

Every page shares the same injected header, mobile menu, search overlay, cart drawer, quick-view dialog, footer and toasts. The announcement bar reads "Demo Website · Created by Bijay", and a "Want to order for real?" notice with a link to @theseptemver appears near the product sections and in the footer.

## Folder structure

```
septemver/
├── index.html, shop.html, product.html, cart.html, checkout.html,
│   wishlist.html, story.html, contact.html, privacy.html
├── css/
│   ├── base.css        tokens, reset, typography, buttons, forms, reveal
│   ├── layout.css      container, announcement, header, drawers, search, footer
│   ├── components.css  product cards, badges, toasts, cart lines, accordions
│   └── pages.css       hero, shop, product, cart, checkout, story, contact, wishlist
├── js/
│   ├── products.js     brand config + product catalogue + size chart (single source of truth)
│   ├── store.js        cart & wishlist state in localStorage
│   ├── components.js   header/footer/overlays, product card, search, toasts
│   ├── main.js         reveal-on-scroll, homepage grids, newsletter demo, accordions
│   ├── shop.js         catalogue filters/search/sort
│   ├── product.js      product detail page
│   ├── cart.js         bag page
│   ├── checkout.js     demo checkout
│   ├── wishlist.js     wishlist page
│   └── contact.js      contact form → WhatsApp composer
└── assets/images/
    ├── brand/          logo variants, favicon
    ├── opt/            optimised brand/editorial images (WebP)
    ├── products/       optimised product galleries (WebP)
    ├── gallery/        optimised Instagram gallery tiles (WebP)
    └── ig/             original raw Instagram downloads (unused by pages)
```

## Editing content

### Products

Open `js/products.js`. Every product is one object in `SV.products`:

```js
{
  id: "brown-brogue",              // used in product.html?id=brown-brogue
  name: "Formal Brown Brogue",
  category: "formal",              // loafers | formal | sneakers
  price: 1299,
  badge: "New Arrival",
  tags: ["new", "bestseller"],     // drives Best Sellers / New Arrivals
  colour: "Cognac Brown",
  swatch: "#9A5A2A",
  sizes: [6, 7, 8, 9, 10],
  date: "2026-11-25",              // used for "Newest first"
  images: ["assets/images/products/brown-brogue/1.webp", "..."],
  description: "...",
  details: ["...", "..."],
  source: { url: "https://www.instagram.com/p/...", date: "25 Nov 2026", caption: "..." }
}
```

Drop new images into `assets/images/products/<id>/` and add an object. Category names live in `SV.categories`; brand details (WhatsApp number, email, address, delivery threshold) live in `SV.config`.

### Homepage grids

`js/main.js` builds the homepage product rows automatically from `SV.products` (featured = loafers + formal, best sellers = `tags` includes `bestseller`, new arrivals = newest by `date`).

### Cart & wishlist storage

`localStorage` keys: `septemver_cart_v1` and `septemver_wishlist_v1`. Clear them from the browser to reset the demo.

## Current catalogue (verified from @theseptemver)

| Product | Price | Source post |
| --- | --- | --- |
| Formal Brown Brogue | ₹1,299 | [DgKZl6DHbTD](https://www.instagram.com/p/DgKZl6DHbTD/) |
| Genuine Suede Leather Loafer | ₹1,899 (limited stock) | [DgKaur4qvL4](https://www.instagram.com/p/DgKaur4qvL4/) |
| SeptemVer Penny Loafer — Vegan Leather | ₹1,599 | [DgkRf2XnXa_](https://www.instagram.com/p/DgkRf2XnXa_/) |
| SeptemVer Penny Loafer — Top Grain Leather | ₹2,399 | [DgkRf2XnXa_](https://www.instagram.com/p/DgkRf2XnXa_/) |
| SeptemVer Derby | ₹1,599 (early access) | [Deou-vNHZnD](https://www.instagram.com/p/Deou-vNHZnD/) |
| ASIAN Go Chase Sneakers | ₹649 | [DezB4XQHWU1](https://www.instagram.com/p/DezB4XQHWU1/) |

Only products with publicly verifiable photos, names and prices are listed. Apparel is flagged as "coming soon" rather than invented.

## Brand facts used

- Founded 2021 by **Rainson Potshangbam** with ₹15,000 via Facebook Marketplace.
- 800+ customers in the first chapter → 3,000+ by 2023 → **30,000+ by June 2026**.
- First retail building opened in **2024**; in-house production began in the **festive season of 2025**.
- Tagline: **"Designed with intent."**
- Store: Kwakeithel Leimakhujam Leikai, Imphal, Manipur 795001 · open daily 9:00 AM – 6:30 PM.
- Contact: WhatsApp / call +91 97744 84093 · hello@septemver.com.
- Size chart: SeptemVer Size Chart S1 (UK 6 = 24.0 cm, 7 = 24.7, 8 = 25.5, 9 = 26.2, 10 = 27.0).
- Quality assurance: 2 months for products up to ₹1,198, 3 months for ₹1,199+; cosmetic defects exchangeable within 7 days.
- Delivery: within Manipur / Imphal in ~48 hours from Imphal; free above ₹1,000; otherwise from ₹60 depending on area (₹60 / ₹80 / ₹100 tiers).

Reviews on the homepage are excerpts from **genuine public Google reviews** of SeptemVer (rated 4.3 from 36 reviews at the time of research), including balanced feedback. No testimonials are invented.

## Design system

- **Direction:** Apple Liquid Glass navigation × European Old Money × luxury editorial fashion.
- **Colours:** Obsidian Black `#100E0B`, Espresso Brown `#24180F`, Champagne Gold `#C6A46A`, Warm Ivory `#F2EBDD`, Smoked Bronze `#70563C` (gold is used sparingly as an accent).
- **Type:** Cormorant Garamond (display headings), Inter (body / UI), Playfair Display (product titles such as cards, quick view and PDP), small uppercase labels with wide tracking.
- **Liquid Glass navbar:** floating sticky pill (`#site-header { display: contents }` so sticky works) with a `1fr auto 1fr` grid that keeps the original logo mathematically centred, hamburger on the left, search / wishlist / bag glass circles on the right, backdrop blur + saturation, thin reflective borders and inner highlight. It deepens slightly on scroll.
- **Floating menu drawer:** rounded translucent glass panel with blurred scrim, serif navigation links (Home, Shop All Footwear, Loafers, Formal, Sneakers, New Arrivals, Our Story, Contact, Wishlist), gold hover and active indicator, current page marked via `data-nav`.
- **Product cards:** minimal editorial layout — large photography with gentle hover zoom, Playfair title, price, available sizes, wishlist button and a glass "Quick View" pill.
- **Quick view:** Liquid Glass dialog sharing the overlay system (backdrop, Escape, focus return). Validates size, supports quantity, adds to the bag, then opens the bag drawer; "View full details" leads to the product page.
- **Motion:** page-enter / page-leave fade transitions on internal `.html` links (~230 ms), scroll reveal, image zoom, smooth drawer slides; all reduced under `prefers-reduced-motion`.
- **Tokens, buttons, forms:** `css/base.css` `:root`.
- **Responsive:** tested at 390px and 360px across all nine pages — centred logo, readable type, no horizontal overflow (use `overflow-x: clip` on `body` so the sticky navbar keeps working).

## Making checkout real later

The checkout is intentionally honest. To turn it into a live store you would need a backend (e.g. Shopify Buy Button/Storefront API, Razorpay/Cashfree payment links, or a small serverless function) to accept the form, create orders and confirm payments. The validation and order-summary logic in `js/checkout.js` can be reused, and `SV.products` could be fed from a CMS or the Instagram Graph API.

## Credits & disclaimer

Product photography and brand imagery belong to SeptemVer and were sourced from [theseptemver on Instagram](https://www.instagram.com/theseptemver/) and [septemver.com](https://www.septemver.com/) for this showcase. Not affiliated with or endorsed by SeptemVer. Demo website designed by Bijay as an unofficial student-created front-end demonstration.
