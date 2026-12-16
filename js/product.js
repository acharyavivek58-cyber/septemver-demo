/* ==========================================================================
   SeptemVer — Product detail page (product.html?id=<slug>)
   Gallery, colour, size (required), quantity, add-to-bag, wishlist,
   size guide, accordions, Instagram source and related products.
   ========================================================================== */

(function () {
  var root = document.getElementById("pdpRoot");
  if (!root) return;

  var S = SV.store;
  var C = SV.config;
  var id = new URLSearchParams(window.location.search).get("id");
  var product = id ? SV.getProduct(id) : null;

  /* ----------------------------- Not found ----------------------------- */
  if (!product) {
    document.title = "Product not found — SeptemVer";
    root.innerHTML = `
      <div class="container">
        <div class="empty-state">
          <span class="empty-state__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/></svg></span>
          <h3>We couldn't find that piece</h3>
          <p>The product you're looking for may have sold out or moved. Explore the full footwear collection instead.</p>
          <a class="btn btn--gold" href="shop.html">Shop all footwear</a>
        </div>
      </div>`;
    return;
  }

  document.title = product.name + " — SeptemVer";
  var metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", product.description);

  /* ----------------------------- Breadcrumbs ----------------------------- */
  var crumbs = document.getElementById("pdpCrumbs");
  crumbs.innerHTML = `
    <a href="index.html">Home</a><span class="crumbs__sep">/</span>
    <a href="shop.html">Shop</a><span class="crumbs__sep">/</span>
    <a href="shop.html?category=${product.category}">${SV.esc(SV.categoryName(product.category))}</a><span class="crumbs__sep">/</span>
    <span aria-current="page">${SV.esc(product.name)}</span>`;

  var selected = { size: "", colour: product.colour, qty: 1, image: 0 };
  var wished = S.isWishlisted(product.id);

  var sizeRows = SV.sizeChart.map(function (r) {
    return "<tr><td>UK " + r.size + "</td><td>" + r.cm + " cm</td></tr>";
  }).join("");

  var slideCount = product.images.length;

  /* ----------------------------- Render ----------------------------- */
  root.innerHTML = `
    <div class="container">
      <div class="pdp">
        <div class="pdp__gallery">
          ${slideCount > 1 ? `<div class="pdp__thumbs" role="tablist" aria-label="Product images">
            ${product.images.map(function (src, i) {
              return `<button class="pdp__thumb${i === 0 ? " is-active" : ""}" type="button" role="tab" aria-selected="${i === 0}" aria-label="View image ${i + 1} of ${slideCount}" data-thumb="${i}">
                <img src="${src}" alt="" width="1080" height="1440">
              </button>`;
            }).join("")}
          </div>` : ""}
          <div class="pdp__main">
            <img id="pdpMainImg" src="${product.images[0]}" alt="${SV.esc(product.name)}" width="1080" height="1440">
            ${product.badge ? `<span class="badge">${SV.esc(product.badge)}</span>` : ""}
            <button class="wish-btn${wished ? " is-active" : ""}" type="button" data-wish="${product.id}" aria-label="${wished ? "Remove from wishlist" : "Add to wishlist"}: ${SV.esc(product.name)}" aria-pressed="${wished}">
              <span class="wish-btn__off">${SV.icon("heart")}</span><span class="wish-btn__on">${SV.icon("heartFill")}</span>
            </button>
            <span class="pdp__zoom" aria-hidden="true">Click image to enlarge</span>
          </div>
        </div>

        <div class="pdp__info">
          <span class="pdp__cat">${SV.esc(SV.categoryName(product.category))} · ${SV.esc(product.badge || "SeptemVer")}</span>
          <h1 class="pdp__title">${SV.esc(product.name)}</h1>
          <div class="pdp__price-row">
            <span class="pdp__price" id="pdpPrice">${SV.formatINR(product.price)}</span>
            <span class="pdp__price-note">Price as listed on Instagram · ${SV.esc(product.source.date)}</span>
          </div>
          <p class="pdp__desc">${SV.esc(product.description)}</p>

          <div class="pdp__option">
            <div class="pdp__option-head">
              <span class="field__label">Colour — ${SV.esc(product.colour)}</span>
            </div>
            <div class="swatches">
              <span class="swatch is-active" aria-label="Colour: ${SV.esc(product.colour)}"><i style="background:${SV.esc(product.swatch)}"></i>${SV.esc(product.colour)}</span>
            </div>
          </div>

          <div class="pdp__option" id="sizeOption">
            <div class="pdp__option-head">
              <span class="field__label" id="sizeLabel">Select size (UK)</span>
              <button class="text-btn" type="button" id="sizeGuideBtn" aria-expanded="false" aria-controls="sizeGuidePanel">Size guide ${SV.icon("plus")}</button>
            </div>
            <div class="size-options" role="group" aria-labelledby="sizeLabel">
              ${product.sizes.map(function (s) {
                return `<button class="size-btn" type="button" data-size="${s}" aria-pressed="false">${s}</button>`;
              }).join("")}
            </div>
            <p class="pdp__size-error" id="sizeError" role="alert">Please choose a size before adding to your bag.</p>
            <div class="size-guide-panel" id="sizeGuidePanel" hidden>
              <p class="small muted" style="margin-bottom:12px">SeptemVer Size Chart S1 — foot length in centimetres. If you're between sizes, we recommend sizing up. Sizes are the same across all current styles.</p>
              <table class="size-table">
                <thead><tr><th scope="col">UK Size</th><th scope="col">Foot length</th></tr></thead>
                <tbody>${sizeRows}</tbody>
              </table>
              <p class="small muted" style="margin-top:12px">Not sure? Message us on <a href="${SV.waLink("Hi SeptemVer! I need help choosing a size for " + product.name + ".")}" target="_blank" rel="noopener" style="color:var(--gold-soft);text-decoration:underline;text-underline-offset:3px">WhatsApp</a> and we'll help.</p>
            </div>
          </div>

          <div class="pdp__buy">
            <div class="qty qty--lg" role="group" aria-label="Quantity">
              <button type="button" id="qtyDec" aria-label="Decrease quantity">${SV.icon("minus")}</button>
              <span id="qtyValue" aria-live="polite">1</span>
              <button type="button" id="qtyInc" aria-label="Increase quantity">${SV.icon("plus")}</button>
            </div>
            <button class="btn btn--gold" type="button" id="addToBag">
              ${SV.icon("bag")} Add to Bag — <span id="pdpTotal">${SV.formatINR(product.price)}</span>
            </button>
          </div>

          <div class="pdp__perks">
            <div class="pdp__perk">${SV.icon("check")}<div><strong>Free delivery above ₹1,000</strong>Within Manipur, from Imphal in about 48 hours.</div></div>
            <div class="pdp__perk">${SV.icon("check")}<div><strong>Quality assurance</strong>${product.price >= 1199 ? "3-month" : "2-month"} QA cover on workmanship — see our QA policy.</div></div>
            <div class="pdp__perk">${SV.icon("pin")}<div><strong>Try it in store</strong>Kwakeithel Leimakhujam Leikai, Imphal · open daily 9–6:30.</div></div>
            <div class="pdp__perk">${SV.icon("whatsapp")}<div><strong>Questions? WhatsApp us</strong><a href="${SV.waLink("Hi SeptemVer! I'd like to ask about “" + product.name + "” (" + SV.formatINR(product.price) + ").")}" target="_blank" rel="noopener" style="color:var(--gold-soft)">${SV.esc(C.phone)}</a></div></div>
          </div>

          <p class="pdp__source">Photograph and price sourced from ${SV.esc(C.handle)} on ${SV.esc(product.source.date)} — “${SV.esc(product.source.caption)}”.
            <a href="${product.source.url}" target="_blank" rel="noopener">View the original post ${SV.icon("instagram")}</a>
          </p>

          <div class="pdp__accordions">
            <div class="accordion is-open">
              <button class="accordion__trigger" type="button">Details &amp; materials <span class="accordion__icon" aria-hidden="true"></span></button>
              <div class="accordion__panel"><div class="accordion__inner"><ul>${product.details.map(function (d) { return "<li>" + SV.esc(d) + "</li>"; }).join("")}</ul></div></div>
            </div>
            <div class="accordion">
              <button class="accordion__trigger" type="button">Delivery &amp; returns <span class="accordion__icon" aria-hidden="true"></span></button>
              <div class="accordion__panel"><div class="accordion__inner">
                <p>SeptemVer delivers across Manipur, with Imphal-area orders typically arriving within 48 hours. Delivery is <strong>free on orders above ₹1,000</strong>; otherwise local rates start at ₹60 depending on your area.</p>
                <p>Returns are accepted for damaged, defective, wrong or wrong-size items — please keep your invoice and contact us with photos. This showcase is a demo: it does not process payments or place real orders.</p>
              </div></div>
            </div>
            <div class="accordion">
              <button class="accordion__trigger" type="button">Quality assurance <span class="accordion__icon" aria-hidden="true"></span></button>
              <div class="accordion__panel"><div class="accordion__inner">
                <p>Every SeptemVer product goes through quality checks. Footwear up to ₹1,198 carries a 2-month QA period; products from ₹1,199 carry 3 months. Footwear cover includes sole pasting, sole cracks and upper material peeling; cosmetic defects can be exchanged within 7 days.</p>
                <p>To claim, share your invoice, registered phone number and clear photographs. Processing takes 3–7 days. <a href="story.html#quality" style="color:var(--gold-soft);text-decoration:underline;text-underline-offset:3px">Read the full policy</a>.</p>
              </div></div>
            </div>
          </div>
        </div>
      </div>
    </div>`;

  /* ----------------------------- Gallery ----------------------------- */
  var mainImg = document.getElementById("pdpMainImg");
  var thumbs = root.querySelectorAll("[data-thumb]");

  function setImage(i) {
    selected.image = i;
    mainImg.src = product.images[i];
    mainImg.style.animation = "none";
    void mainImg.offsetWidth;
    mainImg.style.animation = "";
    thumbs.forEach(function (t) {
      var active = parseInt(t.getAttribute("data-thumb"), 10) === i;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", active ? "true" : "false");
    });
  }

  thumbs.forEach(function (t) {
    t.addEventListener("click", function () { setImage(parseInt(t.getAttribute("data-thumb"), 10)); });
  });

  /* Lightbox */
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightboxImg");
  function openLightbox() {
    lightboxImg.src = product.images[selected.image];
    lightboxImg.alt = product.name + " — enlarged image";
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("is-locked");
  }
  function closeLightbox() {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("is-locked");
  }
  document.querySelector(".pdp__main").addEventListener("click", function (e) {
    if (e.target.closest("[data-wish]")) return;
    openLightbox();
  });
  document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", function (e) { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && lightbox.classList.contains("is-open")) closeLightbox();
    if (lightbox.classList.contains("is-open") && (e.key === "ArrowRight" || e.key === "ArrowLeft")) {
      var dir = e.key === "ArrowRight" ? 1 : -1;
      var next = (selected.image + dir + slideCount) % slideCount;
      setImage(next);
      lightboxImg.src = product.images[next];
    }
  });

  /* ----------------------------- Size selection ----------------------------- */
  var sizeOption = document.getElementById("sizeOption");
  var sizeError = document.getElementById("sizeError");
  var sizeButtons = root.querySelectorAll("[data-size]");

  sizeButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      selected.size = btn.getAttribute("data-size");
      sizeButtons.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
      sizeOption.classList.remove("is-invalid");
      sizeError.classList.remove("is-visible");
    });
  });

  /* Size guide toggle */
  var guideBtn = document.getElementById("sizeGuideBtn");
  var guidePanel = document.getElementById("sizeGuidePanel");
  guideBtn.addEventListener("click", function () {
    var open = guidePanel.hidden;
    guidePanel.hidden = !open;
    guideBtn.setAttribute("aria-expanded", open ? "true" : "false");
    guideBtn.innerHTML = (open ? "Hide size guide " : "Size guide ") + (open ? SV.icon("minus") : SV.icon("plus"));
  });

  /* ----------------------------- Quantity ----------------------------- */
  var qtyValue = document.getElementById("qtyValue");
  var pdpTotal = document.getElementById("pdpTotal");
  function paintQty() {
    qtyValue.textContent = selected.qty;
    pdpTotal.textContent = SV.formatINR(product.price * selected.qty);
  }
  document.getElementById("qtyDec").addEventListener("click", function () {
    selected.qty = Math.max(1, selected.qty - 1);
    paintQty();
  });
  document.getElementById("qtyInc").addEventListener("click", function () {
    selected.qty = Math.min(10, selected.qty + 1);
    paintQty();
  });

  /* ----------------------------- Add to bag ----------------------------- */
  document.getElementById("addToBag").addEventListener("click", function () {
    if (!selected.size) {
      sizeOption.classList.add("is-invalid");
      sizeError.classList.add("is-visible");
      var firstSize = sizeButtons[0];
      if (firstSize) firstSize.focus();
      SV.toast("Choose a size to continue.");
      return;
    }
    S.addToCart(product.id, { size: selected.size, colour: selected.colour, qty: selected.qty });
    SV.toast(product.name + " · UK " + selected.size + " added to your bag.", { actionText: "View Bag", actionHref: "cart.html" });
    SV.openOverlay("cart");
  });

  /* Keep the heart in sync if wishlist toggles */
  S.subscribe(function (type) {
    if (type === "sv:wishlist-updated") SV.refreshWishButtons();
  });

  /* ----------------------------- Related products ----------------------------- */
  var related = SV.products.filter(function (p) { return p.id !== product.id; })
    .sort(function (a, b) {
      var as = (a.category === product.category ? 0 : 1) - (b.category === product.category ? 0 : 1);
      return as !== 0 ? as : b.price - a.price;
    }).slice(0, 4);

  var relatedSection = document.getElementById("relatedSection");
  var relatedGrid = document.getElementById("relatedGrid");
  if (related.length) {
    relatedSection.hidden = false;
    relatedGrid.innerHTML = related.map(function (p) { return SV.productCard(p); }).join("");
    SV.refreshWishButtons();
    if (SV.initReveal) SV.initReveal();
  }

  SV.refreshWishButtons();
})();
