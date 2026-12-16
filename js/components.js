/* ==========================================================================
   SeptemVer — Shared UI components
   Header, announcement bar, mobile menu, search overlay, cart drawer, footer,
   product cards, toasts and small helpers. Injected on every page.
   ========================================================================== */

(function () {
  var S = SV.store;
  var C = SV.config;

  /* ----------------------------- Icons ----------------------------- */
  var ICONS = {
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/></svg>',
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M12 20s-7.5-4.6-7.5-10.2A4.2 4.2 0 0 1 12 7.3a4.2 4.2 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20Z"/></svg>',
    heartFill: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M12 20s-7.5-4.6-7.5-10.2A4.2 4.2 0 0 1 12 7.3a4.2 4.2 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20Z"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>',
    arrowLeft: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M20 12H5M11 6l-6 6 6 6"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    minus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5 12h14"/></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M4 7h16M9 7V5h6v2M6.5 7l.8 12h9.4l.8-12M10 11v5M14 11v5"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" stroke="none"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M20 11.6A8 8 0 0 1 8.2 18.7L4 20l1.3-4.1A8 8 0 1 1 20 11.6Z"/><path d="M9 9.2c.2 2.4 2.2 4.6 5 5.4l1-1.5-1.8-1-.8.8c-.9-.4-1.6-1.1-2-2l.8-.8-1-1.8-1.2.9Z" fill="currentColor" stroke="none"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5 4h3l1.5 4-2 1.5a11 11 0 0 0 5 5L14 12.5 18 14v3a2 2 0 0 1-2 2A13 13 0 0 1 3 6a2 2 0 0 1 2-2Z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="m4 7 8 6 8-6"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M12 21s6.5-5.6 6.5-11a6.5 6.5 0 1 0-13 0C5.5 15.4 12 21 12 21Z"/><circle cx="12" cy="10" r="2.3"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 3 2.7 5.7 6.3.8-4.6 4.3 1.2 6.2L12 17.1 6.4 20l1.2-6.2L3 9.5l6.3-.8L12 3Z"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>'
  };

  function icon(name) { return ICONS[name] || ""; }
  SV.icon = icon;

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  SV.esc = esc;

  function waLink(text) {
    return "https://wa.me/" + C.whatsapp + "?text=" + encodeURIComponent(text || "Hello SeptemVer! I have a question.");
  }
  SV.waLink = waLink;

  /* ----------------------------- Header ----------------------------- */
  function headerHTML() {
    return `
    <div class="announce" role="region" aria-label="Announcement">
      <div class="announce__track">
        <span class="announce__demo">Demo Website · Created by Bijay</span>
      </div>
    </div>
    <header class="site-header" id="siteHeader">
      <div class="container site-header__inner">
        <button class="icon-btn site-header__burger" type="button" data-open="menu" aria-label="Open menu">${icon("menu")}</button>
        <a class="site-header__logo" href="index.html" aria-label="SeptemVer — home">
          <img src="assets/images/brand/logo-ivory-trim.png" alt="SeptemVer" width="4214" height="1584">
        </a>
        <div class="site-header__actions">
          <button class="icon-btn" type="button" data-open="search" aria-label="Search products">${icon("search")}</button>
          <a class="icon-btn" href="wishlist.html" aria-label="Wishlist">
            ${icon("heart")}<span class="count-badge" data-wish-count hidden>0</span>
          </a>
          <button class="icon-btn" type="button" data-open="cart" aria-label="Open shopping bag">
            ${icon("bag")}<span class="count-badge" data-cart-count hidden>0</span>
          </button>
        </div>
      </div>
    </header>`;
  }

  /* ----------------------------- Real orders notice ----------------------------- */
  function realOrdersHTML(modifier) {
    return `
      <div class="real-orders${modifier ? " " + modifier : ""}">
        <p class="real-orders__text">Want to order for real? Visit SeptemVer’s official Instagram page.</p>
        <a class="btn btn--gold btn--sm" href="${C.instagram}" target="_blank" rel="noopener">${icon("instagram")} Follow SeptemVer on Instagram</a>
      </div>`;
  }
  SV.realOrdersHTML = realOrdersHTML;

  /* ----------------------------- Footer ----------------------------- */
  function footerHTML() {
    return `
    <footer class="site-footer">
      <div class="container">
        <div class="site-footer__top">
          <div class="site-footer__brand">
            <a href="index.html" class="site-footer__logo" aria-label="SeptemVer — home">
              <img src="assets/images/brand/logo-ivory-trim.png" alt="SeptemVer" width="4214" height="1584" loading="lazy">
            </a>
            <p>Manipur's footwear-led authentic fashion brand. In-house originals and a curated catalogue — designed with intent.</p>
            <div class="site-footer__social">
              <a href="${C.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${icon("instagram")}</a>
              <a href="${waLink()}" target="_blank" rel="noopener" aria-label="WhatsApp">${icon("whatsapp")}</a>
              <a href="mailto:${C.email}" aria-label="Email">${icon("mail")}</a>
            </div>
          </div>
          <div class="site-footer__col">
            <h4>Shop</h4>
            <a href="shop.html">All Footwear</a>
            <a href="shop.html?category=loafers">Loafers</a>
            <a href="shop.html?category=formal">Formal</a>
            <a href="shop.html?category=sneakers">Sneakers</a>
            <a href="wishlist.html">Wishlist</a>
          </div>
          <div class="site-footer__col">
            <h4>Brand</h4>
            <a href="story.html">Our Story</a>
            <a href="story.html#founder">Founder Story</a>
            <a href="story.html#quality">Quality Assurance</a>
            <a href="contact.html">Visit the Store</a>
            <a href="${C.instagram}" target="_blank" rel="noopener">Instagram</a>
          </div>
          <div class="site-footer__col">
            <h4>Care &amp; Policies</h4>
            <a href="contact.html">Customer Support</a>
            <a href="story.html#shipping">Shipping &amp; Returns</a>
            <a href="story.html#quality">Quality Assurance</a>
            <a href="privacy.html">Privacy Policy</a>
            <a href="cart.html">Your Bag</a>
          </div>
        </div>
        <div class="site-footer__visit">
          <div>
            <span class="eyebrow">Visit</span>
            <p>${esc(C.address)}</p>
            <p class="muted">${esc(C.hours)} · <a href="${C.maps}" target="_blank" rel="noopener">Open in Maps</a></p>
          </div>
          <div>
            <span class="eyebrow">Talk to us</span>
            <p><a href="tel:+919774484093">${esc(C.phone)}</a> · <a href="${waLink()}" target="_blank" rel="noopener">WhatsApp</a></p>
            <p class="muted"><a href="mailto:${C.email}">${esc(C.email)}</a></p>
          </div>
        </div>
        ${realOrdersHTML("real-orders--footer")}
        <div class="site-footer__bottom">
          <p>© ${new Date().getFullYear()} SeptemVer. All rights reserved.</p>
          <div class="site-footer__legal">
            <a href="privacy.html">Privacy Policy</a>
            <a href="story.html#shipping">Shipping &amp; Returns</a>
            <a href="story.html#quality">Quality Assurance</a>
            <a href="contact.html">Customer Support</a>
            <a href="${C.instagram}" target="_blank" rel="noopener">@theseptemver</a>
          </div>
          <p class="site-footer__fine"><strong>Unofficial student-created demo.</strong> This is not SeptemVer’s official website, and no actual purchases or payments are possible here. Product names, prices and photographs are sourced from the brand’s public Instagram, @theseptemver. For genuine product enquiries and orders, please visit <a href="${C.instagram}" target="_blank" rel="noopener">@theseptemver</a> on Instagram.</p>
          <p class="site-footer__credit"><span>Demo website designed by Bijay.</span><span class="site-footer__credit-note">Unofficial demo · Not affiliated with SeptemVer</span></p>
        </div>
      </div>
    </footer>`;
  }

  /* ----------------------------- Overlays ----------------------------- */
  function overlaysHTML() {
    return `
    <div class="scrim" data-close-scrim hidden></div>

    <!-- Mobile navigation -->
    <aside class="drawer drawer--left" id="menuDrawer" aria-hidden="true" aria-label="Menu">
      <div class="drawer__head">
        <span class="drawer__title">Menu</span>
        <button class="icon-btn" type="button" data-close aria-label="Close menu">${icon("close")}</button>
      </div>
      <nav class="mobile-nav" aria-label="Primary">
        <a href="index.html" data-nav="home">Home</a>
        <a href="shop.html" data-nav="shop">Shop All Footwear</a>
        <a href="shop.html?category=loafers" data-nav="loafers">Loafers</a>
        <a href="shop.html?category=formal" data-nav="formal">Formal</a>
        <a href="shop.html?category=sneakers" data-nav="sneakers">Sneakers</a>
        <a href="shop.html?sort=newest" data-nav="new">New Arrivals</a>
        <a href="story.html" data-nav="story">Our Story</a>
        <a href="contact.html" data-nav="contact">Contact</a>
        <a href="wishlist.html" data-nav="wishlist">Wishlist</a>
      </nav>
      <div class="drawer__foot">
        <a class="btn btn--gold btn--full" href="${C.instagram}" target="_blank" rel="noopener">Follow @theseptemver</a>
        <p class="muted small">${esc(C.address)}<br>${esc(C.hours)}</p>
      </div>
    </aside>

    <!-- Search overlay -->
    <div class="search-overlay" id="searchOverlay" aria-hidden="true" role="dialog" aria-label="Search" aria-modal="true">
      <div class="container search-overlay__inner">
        <div class="search-overlay__bar">
          <span class="search-overlay__icon">${icon("search")}</span>
          <input type="search" id="searchInput" placeholder="Search loafers, brogues, sneakers…" autocomplete="off" aria-label="Search products">
          <button class="icon-btn" type="button" data-close aria-label="Close search">${icon("close")}</button>
        </div>
        <div class="search-overlay__chips">
          <button type="button" data-search-chip="loafer">Loafers</button>
          <button type="button" data-search-chip="brogue">Brogue</button>
          <button type="button" data-search-chip="derby">Derby</button>
          <button type="button" data-search-chip="sneakers">Sneakers</button>
        </div>
        <div class="search-results" id="searchResults"></div>
      </div>
    </div>

    <!-- Cart drawer -->
    <aside class="drawer drawer--right drawer--cart" id="cartDrawer" aria-hidden="true" aria-label="Shopping bag">
      <div class="drawer__head">
        <span class="drawer__title">Your Bag <span class="drawer__count" data-cart-count-text></span></span>
        <button class="icon-btn" type="button" data-close aria-label="Close bag">${icon("close")}</button>
      </div>
      <div class="drawer__body" id="cartDrawerBody"></div>
      <div class="drawer__foot" id="cartDrawerFoot"></div>
    </aside>

    <!-- Quick view (floating glass dialog) -->
    <div class="quick-view" id="quickView" aria-hidden="true"></div>

    <div class="toast-stack" id="toastStack" aria-live="polite"></div>`;
  }

  /* ----------------------------- Product card ----------------------------- */
  SV.productCard = function (p, opts) {
    opts = opts || {};
    var wished = S.isWishlisted(p.id);
    var second = p.images[1] ? `<img class="product-card__img product-card__img--hover" src="${p.images[1]}" alt="" loading="lazy" width="1080" height="1440">` : "";
    return `
      <article class="product-card reveal${opts.compact ? " product-card--compact" : ""}" data-id="${p.id}">
        <div class="product-card__media">
          <a href="product.html?id=${p.id}" aria-label="${esc(p.name)} — view details">
            <img class="product-card__img" src="${p.images[0]}" alt="${esc(p.name)}" loading="lazy" width="1080" height="1440">
            ${second}
          </a>
          ${p.badge ? `<span class="badge">${esc(p.badge)}</span>` : ""}
          <button class="wish-btn${wished ? " is-active" : ""}" type="button" data-wish="${p.id}" aria-label="${wished ? "Remove from wishlist" : "Add to wishlist"}: ${esc(p.name)}" aria-pressed="${wished}">
            <span class="wish-btn__off">${icon("heart")}</span><span class="wish-btn__on">${icon("heartFill")}</span>
          </button>
          <button class="quick-btn" type="button" data-quick="${p.id}" aria-label="Quick view: ${esc(p.name)}">${icon("search")} Quick View</button>
        </div>
        <div class="product-card__info">
          <div class="product-card__text">
            <span class="product-card__cat">${esc(SV.categoryName(p.category))}</span>
            <h3><a href="product.html?id=${p.id}">${esc(p.name)}</a></h3>
            <p class="product-card__meta">${esc(p.colour)}</p>
            <div class="product-card__sizes" aria-label="Available sizes (UK)"><em>Sizes</em>${p.sizes.map(function (s) { return "<span>" + s + "</span>"; }).join("")}</div>
          </div>
          <div class="product-card__price">
            <span class="price">${SV.formatINR(p.price)}</span>
            <span class="price-note">as listed on Instagram</span>
          </div>
        </div>
      </article>`;
  };

  SV.refreshWishButtons = function () {
    document.querySelectorAll("[data-wish]").forEach(function (btn) {
      var active = S.isWishlisted(btn.getAttribute("data-wish"));
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
  };

  /* ----------------------------- Quick view ----------------------------- */
  var qvState = { id: null, size: null, qty: 1 };

  function renderQuickView(id) {
    var p = SV.getProduct(id);
    var box = document.getElementById("quickView");
    if (!p || !box) return;
    qvState = { id: p.id, size: null, qty: 1 };
    box.innerHTML = `
      <div class="quick-view__panel" role="dialog" aria-modal="true" aria-labelledby="qvTitle" tabindex="-1">
        <div class="quick-view__media">
          <img src="${p.images[0]}" alt="${esc(p.name)}" width="720" height="900">
          <button class="icon-btn quick-view__close" type="button" data-qv-close aria-label="Close quick view">${icon("close")}</button>
        </div>
        <div class="quick-view__body">
          <span class="quick-view__cat">${esc(SV.categoryName(p.category))}</span>
          <h2 class="quick-view__title" id="qvTitle">${esc(p.name)}</h2>
          <div class="quick-view__price-row">
            <span class="quick-view__price">${SV.formatINR(p.price)}</span>
            <span class="quick-view__price-note">as listed on @theseptemver</span>
          </div>
          <p class="quick-view__desc">${esc(p.description)}</p>
          <span class="quick-view__label">Select Size (UK)</span>
          <div class="quick-view__sizes" role="group" aria-label="Select size">
            ${p.sizes.map(function (s) {
              return `<button class="size-btn" type="button" data-qv-size="${s}" aria-pressed="false">${s}</button>`;
            }).join("")}
          </div>
          <p class="quick-view__error" data-qv-error role="alert"></p>
          <div class="quick-view__buy">
            <div class="qty" role="group" aria-label="Quantity">
              <button type="button" data-qv-dec aria-label="Decrease quantity">${icon("minus")}</button>
              <span data-qv-qty>1</span>
              <button type="button" data-qv-inc aria-label="Increase quantity">${icon("plus")}</button>
            </div>
            <button class="btn btn--gold" type="button" data-qv-add>Add to Bag</button>
          </div>
          <a class="quick-view__link" href="product.html?id=${p.id}">View full details ${icon("arrow")}</a>
        </div>
      </div>`;
  }
  SV.renderQuickView = renderQuickView;

  function addFromQuickView() {
    if (!qvState.id) return;
    var err = document.querySelector("[data-qv-error]");
    if (!qvState.size) {
      if (err) { err.textContent = "Please select a size to continue."; err.classList.add("is-visible"); }
      var firstSize = document.querySelector("[data-qv-size]");
      if (firstSize) firstSize.focus();
      return;
    }
    var p = SV.getProduct(qvState.id);
    var added = S.addToCart(qvState.id, { size: qvState.size, qty: qvState.qty });
    if (!added || !p) return;
    SV.toast(p.name + " added to your bag.", {
      actionText: "View Bag",
      onAction: function () { if (!openPanel) openOverlay("cart"); }
    });
    closeOverlay();
    setTimeout(function () { if (!openPanel) openOverlay("cart"); }, 260);
  }

  /* ----------------------------- Counts & cart drawer ----------------------------- */
  function updateCounts() {
    var cartCount = S.cartCount();
    var wishCount = S.getWishlist().length;
    document.querySelectorAll("[data-cart-count]").forEach(function (el) {
      el.textContent = cartCount;
      el.hidden = cartCount === 0;
    });
    document.querySelectorAll("[data-wish-count]").forEach(function (el) {
      el.textContent = wishCount;
      el.hidden = wishCount === 0;
    });
    document.querySelectorAll("[data-cart-count-text]").forEach(function (el) {
      el.textContent = cartCount ? "(" + cartCount + ")" : "";
    });
  }

  function renderCartDrawer() {
    var body = document.getElementById("cartDrawerBody");
    var foot = document.getElementById("cartDrawerFoot");
    if (!body || !foot) return;
    var rows = S.getCartDetails();
    var subtotal = S.cartSubtotal();
    var remaining = C.freeDeliveryThreshold - subtotal;

    if (!rows.length) {
      body.innerHTML = `
        <div class="empty-state empty-state--drawer">
          <span class="empty-state__icon">${icon("bag")}</span>
          <h3>Your bag is empty</h3>
          <p>Explore our loafers, brogues and sneakers — every pair is listed with its Instagram price.</p>
          <a class="btn btn--dark" href="shop.html" data-close>Explore Footwear</a>
        </div>`;
      foot.innerHTML = "";
      return;
    }

    body.innerHTML = `
      <div class="ship-meter${subtotal >= C.freeDeliveryThreshold ? " is-unlocked" : ""}">
        <p>${subtotal >= C.freeDeliveryThreshold
          ? "You've unlocked <strong>free delivery</strong> within Manipur."
          : "Add <strong>" + SV.formatINR(remaining) + "</strong> more for free delivery within Manipur."}</p>
        <div class="ship-meter__bar"><span style="width:${Math.min(100, (subtotal / C.freeDeliveryThreshold) * 100)}%"></span></div>
      </div>
      <ul class="cart-lines">
        ${rows.map(function (r) {
          var p = r.product;
          return `
          <li class="cart-line">
            <a href="product.html?id=${p.id}" class="cart-line__img" data-close>
              <img src="${p.images[0]}" alt="${esc(p.name)}" width="80" height="106" loading="lazy">
            </a>
            <div class="cart-line__info">
              <div class="cart-line__top">
                <a href="product.html?id=${p.id}" class="cart-line__name" data-close>${esc(p.name)}</a>
                <button class="text-btn" type="button" data-cart-remove="${r.index}" aria-label="Remove ${esc(p.name)}">${icon("trash")}</button>
              </div>
              <p class="cart-line__meta">${esc(r.colour)}${r.size ? " · UK " + esc(r.size) : ""}</p>
              <div class="cart-line__bottom">
                <div class="qty" role="group" aria-label="Quantity">
                  <button type="button" data-cart-dec="${r.index}" aria-label="Decrease quantity">${icon("minus")}</button>
                  <span>${r.qty}</span>
                  <button type="button" data-cart-inc="${r.index}" aria-label="Increase quantity">${icon("plus")}</button>
                </div>
                <span class="cart-line__price">${SV.formatINR(r.lineTotal)}</span>
              </div>
            </div>
          </li>`;
        }).join("")}
      </ul>`;

    foot.innerHTML = `
      <div class="cart-totals">
        <div><span>Subtotal</span><strong>${SV.formatINR(subtotal)}</strong></div>
        <div class="muted"><span>Delivery (estimate)</span><span>${subtotal >= C.freeDeliveryThreshold ? "Free" : SV.formatINR(C.minDelivery) + "+"}</span></div>
      </div>
      <a class="btn btn--dark btn--full" href="checkout.html">Proceed to Checkout</a>
      <div class="drawer__foot-links">
        <a href="cart.html" data-close>View Bag</a>
        <button type="button" data-close>Continue Shopping</button>
      </div>
      <p class="drawer__note">Demo store — no payment is taken and no order is placed.</p>`;
  }

  /* ----------------------------- Search ----------------------------- */
  function renderSearch(query) {
    var box = document.getElementById("searchResults");
    if (!box) return;
    var q = (query || "").trim().toLowerCase();
    if (!q) {
      box.innerHTML = `
        <p class="search-results__label">Popular right now</p>
        <div class="search-results__list">
          ${SV.products.slice(0, 4).map(searchRow).join("")}
        </div>`;
      return;
    }
    var matches = SV.products.filter(function (p) {
      var hay = [p.name, p.category, SV.categoryName(p.category), p.colour, p.description, p.badge].join(" ").toLowerCase();
      return q.split(/\s+/).some(function (word) { return hay.indexOf(word) !== -1; });
    });
    if (!matches.length) {
      box.innerHTML = `
        <div class="search-empty">
          <p>No pieces match “${esc(query)}”.</p>
          <a class="btn btn--outline btn--sm" href="shop.html?q=${encodeURIComponent(query)}">Search the full collection</a>
        </div>`;
      return;
    }
    box.innerHTML = `
      <p class="search-results__label">${matches.length} piece${matches.length > 1 ? "s" : ""} found</p>
      <div class="search-results__list">${matches.map(searchRow).join("")}</div>
      <a class="search-results__all" href="shop.html?q=${encodeURIComponent(query)}">View all results in the collection ${icon("arrow")}</a>`;
  }

  function searchRow(p) {
    return `
      <a class="search-row" href="product.html?id=${p.id}">
        <img src="${p.images[0]}" alt="" width="56" height="74" loading="lazy">
        <span class="search-row__text">
          <span class="search-row__name">${esc(p.name)}</span>
          <span class="search-row__meta">${esc(SV.categoryName(p.category))} · ${esc(p.colour)}</span>
        </span>
        <span class="search-row__price">${SV.formatINR(p.price)}</span>
      </a>`;
  }

  /* ----------------------------- Toast ----------------------------- */
  SV.toast = function (message, opts) {
    opts = opts || {};
    var stack = document.getElementById("toastStack");
    if (!stack) return;
    var el = document.createElement("div");
    el.className = "toast";
    el.innerHTML = `<span class="toast__msg">${esc(message)}</span>${opts.actionText ? `<a class="toast__action" href="${opts.actionHref || "#"}">${esc(opts.actionText)}</a>` : ""}`;
    stack.appendChild(el);
    requestAnimationFrame(function () { el.classList.add("is-in"); });
    setTimeout(function () {
      el.classList.remove("is-in");
      setTimeout(function () { el.remove(); }, 350);
    }, opts.duration || 3400);
    if (opts.onAction && el.querySelector(".toast__action")) {
      el.querySelector(".toast__action").addEventListener("click", function (e) {
        e.preventDefault();
        opts.onAction();
        el.remove();
      });
    }
  };

  /* ----------------------------- Overlay controls ----------------------------- */
  var openPanel = null;
  var lastFocus = null;

  function openOverlay(name) {
    lastFocus = document.activeElement;
    var scrim = document.querySelector("[data-close-scrim]");
    if (scrim) scrim.hidden = false;
    document.body.classList.add("is-locked");
    if (name === "menu") {
      openPanel = document.getElementById("menuDrawer");
      openPanel.setAttribute("aria-hidden", "false");
      openPanel.classList.add("is-open");
    } else if (name === "cart") {
      openPanel = document.getElementById("cartDrawer");
      openPanel.setAttribute("aria-hidden", "false");
      openPanel.classList.add("is-open");
    } else if (name === "search") {
      openPanel = document.getElementById("searchOverlay");
      openPanel.setAttribute("aria-hidden", "false");
      openPanel.classList.add("is-open");
      renderSearch("");
      setTimeout(function () {
        var input = document.getElementById("searchInput");
        if (input) input.focus();
      }, 120);
    } else if (name === "quick") {
      openPanel = document.getElementById("quickView");
      if (openPanel) {
        openPanel.setAttribute("aria-hidden", "false");
        openPanel.classList.add("is-open");
      } else {
        openPanel = null;
        var s = document.querySelector("[data-close-scrim]");
        if (s) s.hidden = true;
        document.body.classList.remove("is-locked");
        return;
      }
      setTimeout(function () {
        var panel = document.querySelector("#quickView .quick-view__panel");
        if (panel) panel.focus();
      }, 60);
      return;
    }
    if (openPanel && name !== "search") {
      var first = openPanel.querySelector("button, a, input");
      if (first) setTimeout(function () { first.focus(); }, 120);
    }
  }

  function closeOverlay() {
    if (!openPanel) return;
    openPanel.classList.remove("is-open");
    openPanel.setAttribute("aria-hidden", "true");
    openPanel = null;
    document.body.classList.remove("is-locked");
    var scrim = document.querySelector("[data-close-scrim]");
    if (scrim) scrim.hidden = true;
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  SV.closeOverlay = closeOverlay;
  SV.openOverlay = openOverlay;

  /* ----------------------------- Global events ----------------------------- */
  function bindEvents() {
    document.addEventListener("click", function (e) {
      var t = e.target;
      var opener = t.closest ? t.closest("[data-open]") : null;
      if (opener) {
        e.preventDefault();
        openOverlay(opener.getAttribute("data-open"));
        return;
      }
      var closer = t.closest ? t.closest("[data-close]") : null;
      if (closer && closer.closest(".drawer, .search-overlay")) {
        // Links should still navigate; only buttons need their default prevented.
        if (closer.tagName !== "A") e.preventDefault();
        closeOverlay();
        return;
      }
      if (t.closest && t.closest("[data-close-scrim]")) { closeOverlay(); return; }

      /* Quick view: backdrop, close, size, quantity and add-to-bag */
      if (t.id === "quickView") { closeOverlay(); return; }
      if (t.closest && t.closest("[data-qv-close]")) { e.preventDefault(); closeOverlay(); return; }
      var qvSize = t.closest ? t.closest("[data-qv-size]") : null;
      if (qvSize) {
        e.preventDefault();
        qvState.size = qvSize.getAttribute("data-qv-size");
        var qvSizes = qvSize.closest(".quick-view__sizes");
        if (qvSizes) {
          qvSizes.querySelectorAll("[data-qv-size]").forEach(function (b) {
            var on = b === qvSize;
            b.classList.toggle("is-active", on);
            b.setAttribute("aria-pressed", on ? "true" : "false");
          });
        }
        var qvErr = document.querySelector("[data-qv-error]");
        if (qvErr) { qvErr.classList.remove("is-visible"); qvErr.textContent = ""; }
        return;
      }
      var qvDec = t.closest ? t.closest("[data-qv-dec]") : null;
      if (qvDec) {
        if (qvState.qty > 1) qvState.qty -= 1;
        var qtyEl = document.querySelector("[data-qv-qty]");
        if (qtyEl) qtyEl.textContent = qvState.qty;
        return;
      }
      var qvInc = t.closest ? t.closest("[data-qv-inc]") : null;
      if (qvInc) {
        if (qvState.qty < 10) qvState.qty += 1;
        var qtyEl2 = document.querySelector("[data-qv-qty]");
        if (qtyEl2) qtyEl2.textContent = qvState.qty;
        return;
      }
      if (t.closest && t.closest("[data-qv-add]")) { e.preventDefault(); addFromQuickView(); return; }
      var qvOpen = t.closest ? t.closest("[data-quick]") : null;
      if (qvOpen) {
        e.preventDefault();
        var qvId = qvOpen.getAttribute("data-quick");
        renderQuickView(qvId);
        if (document.querySelector("#quickView .quick-view__panel")) openOverlay("quick");
        return;
      }

      var wishBtn = t.closest ? t.closest("[data-wish]") : null;
      if (wishBtn) {
        e.preventDefault();
        var id = wishBtn.getAttribute("data-wish");
        var product = SV.getProduct(id);
        var added = S.toggleWishlist(id);
        SV.refreshWishButtons();
        updateCounts();
        if (product) {
          SV.toast(added ? product.name + " saved to your wishlist." : product.name + " removed from wishlist.", added
            ? { actionText: "View Wishlist", actionHref: "wishlist.html" }
            : {});
        }
        return;
      }

      var chip = t.closest ? t.closest("[data-search-chip]") : null;
      if (chip) {
        var input = document.getElementById("searchInput");
        if (input) { input.value = chip.getAttribute("data-search-chip"); renderSearch(input.value); input.focus(); }
        return;
      }

      var rm = t.closest ? t.closest("[data-cart-remove]") : null;
      if (rm) { S.removeFromCart(parseInt(rm.getAttribute("data-cart-remove"), 10)); return; }
      var dec = t.closest ? t.closest("[data-cart-dec]") : null;
      if (dec) {
        var di = parseInt(dec.getAttribute("data-cart-dec"), 10);
        var cur = S.getCart()[di];
        if (cur) S.updateQty(di, cur.qty - 1);
        return;
      }
      var inc = t.closest ? t.closest("[data-cart-inc]") : null;
      if (inc) {
        var ii = parseInt(inc.getAttribute("data-cart-inc"), 10);
        var cur2 = S.getCart()[ii];
        if (cur2) S.updateQty(ii, cur2.qty + 1);
        return;
      }
    });

    // Expose qty controls for cart page via delegation helper
    SV.bindCartControls = function (root) {
      if (!root) return;
      root.addEventListener("click", function (e) {
        var rm = e.target.closest("[data-cart-remove]");
        if (rm) { S.removeFromCart(parseInt(rm.getAttribute("data-cart-remove"), 10)); return; }
        var dec = e.target.closest("[data-cart-dec]");
        if (dec) {
          var di = parseInt(dec.getAttribute("data-cart-dec"), 10);
          var cur = S.getCart()[di]; if (cur) S.updateQty(di, cur.qty - 1); return;
        }
        var inc = e.target.closest("[data-cart-inc]");
        if (inc) {
          var ii = parseInt(inc.getAttribute("data-cart-inc"), 10);
          var cur2 = S.getCart()[ii]; if (cur2) S.updateQty(ii, cur2.qty + 1); return;
        }
      });
    };

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeOverlay();
    });

    var searchInput = document.getElementById("searchInput");
    if (searchInput) {
      searchInput.addEventListener("input", function () { renderSearch(searchInput.value); });
      searchInput.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
          e.preventDefault();
          var q = searchInput.value.trim();
          window.location.href = "shop.html" + (q ? "?q=" + encodeURIComponent(q) : "");
        }
      });
    }
  }

  /* ----------------------------- Page transitions ----------------------------- */
  function initPageTransitions() {
    document.addEventListener("click", function (e) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var a = e.target.closest ? e.target.closest("a[href]") : null;
      if (!a) return;
      if (a.target && a.target !== "_self") return;
      if (a.hasAttribute("download")) return;
      var href = a.getAttribute("href");
      if (!href || href.charAt(0) === "#") return;
      if (/^(mailto:|tel:|javascript:|https?:)/i.test(href)) return;
      var url;
      try { url = new URL(href, window.location.href); } catch (err) { return; }
      if (url.protocol !== "file:" && url.origin !== window.location.origin) return;
      if (!/\.html$/i.test(url.pathname)) return;
      // In-page hash links keep their native smooth scroll
      if (url.hash && url.pathname === window.location.pathname && url.search === window.location.search) return;
      e.preventDefault();
      if (document.body.classList.contains("is-leaving")) return;
      document.body.classList.add("is-leaving");
      setTimeout(function () { window.location.href = url.href; }, 230);
    });
    window.addEventListener("pageshow", function () {
      document.body.classList.remove("is-leaving");
    });
  }

  /* ----------------------------- Init ----------------------------- */
  function markActiveNav() {
    var page = document.body.getAttribute("data-page") || "";
    var navKey = "";
    if (page === "home") navKey = "home";
    else if (page === "wishlist") navKey = "wishlist";
    else if (page === "story") navKey = "story";
    else if (page === "contact") navKey = "contact";
    else if (page === "privacy") navKey = "";
    else if (page === "shop" || page === "product") {
      var params = new URLSearchParams(window.location.search);
      var cat = params.get("category");
      if (page === "product") {
        var prod = SV.getProduct(params.get("id"));
        cat = prod ? prod.category : "";
      }
      if (cat === "loafers" || cat === "formal" || cat === "sneakers") navKey = cat;
      else if (page === "shop" && params.get("sort") === "newest") navKey = "new";
      else navKey = "shop";
    }
    document.querySelectorAll("#menuDrawer .mobile-nav a[data-nav]").forEach(function (a) {
      var active = a.getAttribute("data-nav") === navKey;
      a.classList.toggle("is-active", active);
      if (active) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  }

  function init() {
    var headerMount = document.getElementById("site-header");
    var footerMount = document.getElementById("site-footer");
    if (headerMount) headerMount.innerHTML = headerHTML();
    if (footerMount) footerMount.innerHTML = footerHTML();
    if (!document.getElementById("menuDrawer")) {
      document.body.insertAdjacentHTML("beforeend", overlaysHTML());
    }
    markActiveNav();
    bindEvents();
    initPageTransitions();
    document.querySelectorAll("[data-real-orders]").forEach(function (el) {
      el.innerHTML = realOrdersHTML();
    });
    renderCartDrawer();
    updateCounts();
    SV.refreshWishButtons();

    S.subscribe(function (type) {
      if (type === "sv:cart-updated") { renderCartDrawer(); updateCounts(); }
      if (type === "sv:wishlist-updated") { updateCounts(); SV.refreshWishButtons(); }
    });

    // Close mobile menu / cart drawer when navigating via in-panel links
    document.querySelectorAll("#cartDrawer a[href], #menuDrawer a[href]").forEach(function (a) {
      a.addEventListener("click", function () { if (openPanel) closeOverlay(); });
    });

    // Sticky header elevation
    var header = document.getElementById("siteHeader");
    if (header) {
      var onScroll = function () { header.classList.toggle("is-scrolled", window.scrollY > 24); };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
