/* ==========================================================================
   SeptemVer — Bag page (cart.html)
   Renders cart rows, quantity controls, summary and delivery estimate.
   Re-renders on every cart change (including controls in the drawer).
   ========================================================================== */

(function () {
  var body = document.getElementById("cartPageBody");
  if (!body) return;

  var side = document.getElementById("cartSide");
  var layout = document.getElementById("cartLayout");
  var panelTitle = document.getElementById("cartPanelTitle");
  var clearBtn = document.getElementById("clearCartBtn");
  var S = SV.store;
  var C = SV.config;

  function render() {
    var rows = S.getCartDetails();
    var subtotal = S.cartSubtotal();
    var delivery = S.deliveryEstimate();
    var count = S.cartCount();
    var remaining = C.freeDeliveryThreshold - subtotal;
    var free = subtotal >= C.freeDeliveryThreshold;

    panelTitle.textContent = count ? count + " item" + (count === 1 ? "" : "s") + " in your bag" : "Items";
    clearBtn.hidden = rows.length === 0;

    if (!rows.length) {
      layout.style.gridTemplateColumns = "1fr";
      side.hidden = true;
      body.innerHTML = `
        <div class="empty-state">
          <span class="empty-state__icon">${SV.icon("bag")}</span>
          <h3>Your bag is empty</h3>
          <p>Nothing here yet. Explore the loafers, brogues, derbies and sneakers — every pair is listed with its Instagram price.</p>
          <a class="btn btn--gold" href="shop.html">Explore Footwear</a>
        </div>`;
      return;
    }

    layout.style.gridTemplateColumns = "";
    side.hidden = false;

    body.innerHTML = rows.map(function (r) {
      var p = r.product;
      return `
        <article class="cart-line cart-line--page">
          <a href="product.html?id=${p.id}" class="cart-line__img" aria-label="${SV.esc(p.name)}">
            <img src="${p.images[0]}" alt="${SV.esc(p.name)}" width="1080" height="1440" loading="lazy">
          </a>
          <div class="cart-line__info">
            <div class="cart-line__top">
              <div>
                <span class="product-card__cat">${SV.esc(SV.categoryName(p.category))}</span>
                <a href="product.html?id=${p.id}" class="cart-line__name">${SV.esc(p.name)}</a>
              </div>
              <button class="text-btn" type="button" data-cart-remove="${r.index}" aria-label="Remove ${SV.esc(p.name)} from bag">${SV.icon("trash")}</button>
            </div>
            <p class="cart-line__meta">${SV.esc(r.colour)}${r.size ? " · UK " + SV.esc(r.size) : ""} · ${SV.formatINR(p.price)} each</p>
            <div class="cart-line__bottom">
              <div class="qty" role="group" aria-label="Quantity for ${SV.esc(p.name)}">
                <button type="button" data-cart-dec="${r.index}" aria-label="Decrease quantity of ${SV.esc(p.name)}">${SV.icon("minus")}</button>
                <span aria-live="polite">${r.qty}</span>
                <button type="button" data-cart-inc="${r.index}" aria-label="Increase quantity of ${SV.esc(p.name)}">${SV.icon("plus")}</button>
              </div>
              <span class="cart-line__price">${SV.formatINR(r.lineTotal)}</span>
            </div>
          </div>
        </article>`;
    }).join("");

    side.innerHTML = `
      <div class="summary">
        <h2>Order Summary</h2>
        <div class="ship-meter${free ? " is-unlocked" : ""}" style="padding-top:0">
          <p>${free ? "You've unlocked <strong>free delivery</strong> within Manipur." : "Add <strong>" + SV.formatINR(remaining) + "</strong> more for free delivery within Manipur."}</p>
          <div class="ship-meter__bar"><span style="width:${Math.min(100, (subtotal / C.freeDeliveryThreshold) * 100)}%"></span></div>
        </div>
        <div class="summary__rows">
          <div><span>Subtotal <span class="muted">(${count} item${count === 1 ? "" : "s"})</span></span><strong>${SV.formatINR(subtotal)}</strong></div>
          <div><span>Delivery estimate</span><span>${free ? "Free" : SV.formatINR(delivery) + " – " + SV.formatINR(100)}</span></div>
          <div class="muted"><span>${free ? "Free delivery applied on orders above " + SV.formatINR(C.freeDeliveryThreshold) + "." : "Local delivery starts at " + SV.formatINR(C.minDelivery) + " depending on area."}</span></div>
        </div>
        <div class="summary__total">
          <span>Estimated total</span>
          <strong>${SV.formatINR(subtotal + (free ? 0 : delivery))}${free ? "" : "+"}</strong>
        </div>
        <a class="btn btn--gold btn--full" href="checkout.html">Proceed to Checkout
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>
        </a>
        <a class="btn btn--outline btn--full" href="shop.html">Continue Shopping</a>
        <p class="summary__note">Demo store — checkout is a demonstration. No payment is taken and no order is placed.</p>
        <div class="cart-extra">
          <div>${SV.icon("whatsapp")}<span>Questions about a pair? <a href="${SV.waLink("Hi SeptemVer! I have a question about my bag.")}" target="_blank" rel="noopener" style="color:var(--gold-soft);text-decoration:underline;text-underline-offset:3px">WhatsApp ${SV.esc(C.phone)}</a></span></div>
          <div>${SV.icon("pin")}<span>Free store pickup at Kwakeithel Leimakhujam Leikai, Imphal — open daily 9:00 AM – 6:30 PM.</span></div>
        </div>
      </div>`;
  }

  clearBtn.addEventListener("click", function () {
    if (!S.getCart().length) return;
    S.clearCart();
    SV.toast("Your bag has been cleared.");
  });

  S.subscribe(function (type) { if (type === "sv:cart-updated") render(); });

  render();
})();
