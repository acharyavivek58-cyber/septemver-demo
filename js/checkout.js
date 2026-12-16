/* ==========================================================================
   SeptemVer — Checkout interface (checkout.html)
   IMPORTANT: This is a front-end demonstration only.
   - Validates the form client-side.
   - Never sends data anywhere, never clears the bag, never claims an order
     was placed. The result panel is explicit about this.
   - Offers an honest WhatsApp / phone enquiry path instead.
   ========================================================================== */

(function () {
  var form = document.getElementById("checkoutForm");
  if (!form) return;

  var S = SV.store;
  var C = SV.config;

  var layout = document.getElementById("checkoutLayout");
  var emptyNote = document.getElementById("checkoutEmptyNote");
  var itemsEl = document.getElementById("coItems");
  var totalsEl = document.getElementById("coTotals");
  var grandEl = document.getElementById("coGrandTotal");
  var demo = document.getElementById("coDemo");
  var demoRef = document.getElementById("coDemoRef");
  var demoSummary = document.getElementById("coDemoSummary");
  var waBtn = document.getElementById("coWhatsApp");

  var addressFields = document.getElementById("addressFields");
  var methodRadios = form.querySelectorAll('input[name="method"]');
  var stateSel = document.getElementById("coState");
  var pinInput = document.getElementById("coPin");

  var lastQuote = null;

  /* ----------------------------- Summary ----------------------------- */
  function freeDelivery() { return S.cartSubtotal() >= C.freeDeliveryThreshold; }
  function currentDelivery() {
    var method = form.querySelector('input[name="method"]:checked');
    if (method && method.value === "pickup") return 0;
    return freeDelivery() ? 0 : C.minDelivery;
  }

  function renderSummary() {
    var rows = S.getCartDetails();
    var subtotal = S.cartSubtotal();
    var count = S.cartCount();
    var isEmpty = rows.length === 0;
    var methodEl = form.querySelector('input[name="method"]:checked');
    var isPickup = methodEl && methodEl.value === "pickup";
    var delivery = currentDelivery();

    emptyNote.hidden = !isEmpty;
    form.querySelector('button[type="submit"]').disabled = isEmpty;

    itemsEl.innerHTML = rows.map(function (r) {
      var p = r.product;
      return `
        <div class="co-item">
          <img src="${p.images[0]}" alt="" width="52" height="68" loading="lazy">
          <div>
            <div class="co-item__name">${SV.esc(p.name)}</div>
            <div class="co-item__meta">${SV.esc(r.colour)}${r.size ? " · UK " + SV.esc(r.size) : ""} · Qty ${r.qty}</div>
          </div>
          <span class="co-item__price">${SV.formatINR(r.lineTotal)}</span>
        </div>`;
    }).join("") || '<p class="muted small" style="padding:6px 0 14px">No items yet.</p>';

    totalsEl.innerHTML = `
      <div><span>Subtotal <span class="muted">(${count} item${count === 1 ? "" : "s"})</span></span><strong>${SV.formatINR(subtotal)}</strong></div>
      <div><span>Delivery (estimate)</span><span>${isPickup ? "Store pickup · Free" : delivery === 0 ? "Free" : SV.formatINR(delivery) + " – " + SV.formatINR(100)}</span></div>`;
    grandEl.textContent = SV.formatINR(subtotal + delivery) + (!isPickup && delivery !== 0 ? "+" : "");

    return { rows: rows, subtotal: subtotal, delivery: delivery, isPickup: isPickup, count: count };
  }

  function syncAddressVisibility() {
    var methodEl = form.querySelector('input[name="method"]:checked');
    var pickup = methodEl && methodEl.value === "pickup";
    addressFields.hidden = pickup;
    ["coAddress", "coArea", "coCity", "coPin"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.disabled = pickup;
    });
  }

  methodRadios.forEach(function (r) {
    r.addEventListener("change", function () {
      syncAddressVisibility();
      renderSummary();
    });
  });

  /* ----------------------------- Validation ----------------------------- */
  function setError(el, on) {
    var field = el.closest(".field");
    if (field) field.classList.toggle("has-error", on);
  }

  function validate() {
    var ok = true;
    var firstBad = null;
    var pickup = form.querySelector('input[name="method"]:checked').value === "pickup";

    function check(el, valid, required) {
      if (el.disabled || (!required && !el.value.trim())) { setError(el, false); return; }
      var good = valid(el.value.trim());
      setError(el, !good);
      if (!good) { ok = false; if (!firstBad) firstBad = el; }
    }

    var name = document.getElementById("coName");
    var phone = document.getElementById("coPhone");
    var email = document.getElementById("coEmail");
    var address = document.getElementById("coAddress");
    var area = document.getElementById("coArea");
    var city = document.getElementById("coCity");
    var pin = document.getElementById("coPin");

    check(name, function (v) { return v.length >= 2; }, true);
    check(phone, function (v) { return (v.replace(/\D/g, "").length >= 10); }, true);
    check(email, function (v) { return /^\S+@\S+\.\S+$/.test(v); }, false);
    if (!pickup) {
      check(address, function (v) { return v.length >= 5; }, true);
      check(area, function (v) { return v.length >= 2; }, true);
      check(city, function (v) { return v.length >= 2; }, true);
      check(pin, function (v) { return /^\d{6}$/.test(v); }, true);
    }

    return { ok: ok, firstBad: firstBad };
  }

  // Clear errors as the user corrects fields
  form.addEventListener("input", function (e) {
    var el = e.target;
    if (el && el.closest && el.closest(".field")) setError(el, false);
  });
  form.addEventListener("change", function (e) {
    var el = e.target;
    if (el && el.closest && el.closest(".field")) setError(el, false);
  });

  /* ----------------------------- Submit (demo) ----------------------------- */
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (!S.getCart().length) {
      SV.toast("Your bag is empty — add a pair first.");
      return;
    }

    var result = validate();
    if (!result.ok) {
      SV.toast("Please check the highlighted fields.");
      if (result.firstBad) result.firstBad.focus();
      return;
    }

    var data = {
      name: document.getElementById("coName").value.trim(),
      phone: document.getElementById("coPhone").value.trim(),
      email: document.getElementById("coEmail").value.trim(),
      address: document.getElementById("coAddress").value.trim(),
      area: document.getElementById("coArea").value.trim(),
      city: document.getElementById("coCity").value.trim(),
      state: stateSel.value,
      pin: document.getElementById("coPin").value.trim(),
      notes: document.getElementById("coNotes").value.trim(),
      method: form.querySelector('input[name="method"]:checked').value,
      payment: form.querySelector('input[name="payment"]:checked').value
    };

    var q = renderSummary();
    lastQuote = q;

    // A local, clearly-labelled demo reference — NOT an order number.
    var ref = "DEMO-" + Date.now().toString(36).toUpperCase().slice(-6);
    demoRef.textContent = "Demo reference (not an order): " + ref;

    var lines = [];
    lines.push("Items (" + q.count + "):");
    q.rows.forEach(function (r) {
      lines.push("• " + r.product.name + (r.size ? " — UK " + r.size : "") + " × " + r.qty + " — " + SV.formatINR(r.lineTotal));
    });
    lines.push("Subtotal: " + SV.formatINR(q.subtotal));
    lines.push(q.isPickup ? "Fulfilment: Store pickup (Kwakeithel, Imphal)" : "Fulfilment: Delivery");
    if (!q.isPickup) lines.push("Delivery estimate: " + (q.delivery === 0 ? "Free" : SV.formatINR(q.delivery) + "–" + SV.formatINR(100) + " depending on area"));
    lines.push("Name: " + data.name);
    lines.push("Phone: " + data.phone);
    if (data.email) lines.push("Email: " + data.email);
    if (!q.isPickup) lines.push("Address: " + [data.address, data.area, data.city, data.state, data.pin].filter(Boolean).join(", "));
    if (data.notes) lines.push("Notes: " + data.notes);

    var summaryHTML = "Demo reference <strong>" + ref + "</strong> · " + q.count + " item" + (q.count === 1 ? "" : "s") + " · Estimated total <strong>" + SV.formatINR(q.subtotal + q.delivery) + (q.isPickup || q.delivery === 0 ? "" : "+") + "</strong><br>" +
      (q.isPickup ? "Store pickup in Kwakeithel, Imphal" : "Delivery to " + SV.esc([data.area, data.city].filter(Boolean).join(", "))) +
      " · Demo only, not submitted.";

    demoSummary.innerHTML = summaryHTML;
    waBtn.href = SV.waLink("Hi SeptemVer! I'd like to enquire about these pieces from your showcase (demo ref " + ref + "):\n\n" + lines.join("\n") + "\n\nPlease confirm availability and delivery.");

    demo.classList.add("is-visible");
    demo.scrollIntoView({ behavior: "smooth", block: "center" });
    SV.toast("Demo complete — no order was placed and no payment was taken.", { duration: 4200 });
  });

  /* ----------------------------- Cart sync ----------------------------- */
  S.subscribe(function (type) {
    if (type !== "sv:cart-updated") return;
    renderSummary();
    if (!S.getCart().length) demo.classList.remove("is-visible");
  });

  // Basic PIN input guard
  pinInput.addEventListener("input", function () {
    pinInput.value = pinInput.value.replace(/\D/g, "").slice(0, 6);
  });

  syncAddressVisibility();
  renderSummary();
})();
