/* ==========================================================================
   SeptemVer — Wishlist page (wishlist.html)
   Reads saved product ids from localStorage via SV.store and renders cards.
   ========================================================================== */

(function () {
  var root = document.getElementById("wishRoot");
  if (!root) return;

  var head = document.getElementById("wishHead");
  var countEl = document.getElementById("wishCount");
  var S = SV.store;

  function render() {
    var ids = S.getWishlist();
    var list = ids.map(function (id) { return SV.getProduct(id); }).filter(Boolean);
    var validIds = list.map(function (p) { return p.id; });

    // Self-heal if storage contains outdated/unknown ids
    if (validIds.length !== ids.length) {
      S.saveWishlist(validIds);
      return;
    }

    if (!list.length) {
      head.hidden = true;
      root.innerHTML = `
        <div class="empty-state">
          <span class="empty-state__icon">${SV.icon("heart")}</span>
          <h3>No saved pieces yet</h3>
          <p>Tap the heart on any pair to keep it here for later. Your wishlist stays on this device.</p>
          <a class="btn btn--gold" href="shop.html">Explore Footwear</a>
        </div>`;
      return;
    }

    head.hidden = false;
    countEl.innerHTML = "<strong>" + list.length + "</strong> saved piece" + (list.length === 1 ? "" : "s");
    root.innerHTML = '<div class="product-grid">' + list.map(function (p) { return SV.productCard(p); }).join("") + "</div>";
    SV.refreshWishButtons();
    if (SV.initReveal) SV.initReveal();
    // Elements rendered after initReveal was called: make sure they are observed
    root.querySelectorAll(".reveal").forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight) el.classList.add("is-visible");
    });
  }

  S.subscribe(function (type) {
    if (type === "sv:wishlist-updated") render();
  });

  render();
})();
