/* ==========================================================================
   SeptemVer — Shop / catalogue page
   Category filter, live search, sorting and URL sync (?category= &q= &sort=).
   ========================================================================== */

(function () {
  var grid = document.getElementById("shopGrid");
  if (!grid) return;

  var chips = document.getElementById("filterChips");
  var searchInput = document.getElementById("shopSearch");
  var sortSelect = document.getElementById("shopSort");
  var countEl = document.getElementById("shopCount");
  var activeEl = document.getElementById("activeFilters");
  var emptyEl = document.getElementById("shopEmpty");
  var titleEl = document.getElementById("shopTitle");
  var introEl = document.getElementById("shopIntro");
  var crumbEl = document.getElementById("crumbCurrent");
  var S = SV.store;

  var params = new URLSearchParams(window.location.search);
  var state = {
    category: validCategory(params.get("category")) ? params.get("category") : "all",
    q: (params.get("q") || "").trim(),
    sort: validSort(params.get("sort")) ? params.get("sort") : "featured"
  };

  var INTRO = {
    all: "Loafers, brogues, derbies and sneakers — each pair is listed at the price published by @theseptemver. Limited stock; confirm availability in store or on WhatsApp.",
    loafers: "Penny loafers in vegan leather, top grain leather and genuine suede — the silhouette SeptemVer is becoming known for.",
    formal: "Brogues and derbies with clean lines and considered detailing, for work, weddings and every occasion in between.",
    sneakers: "Everyday sneakers curated by SeptemVer — comfort and value without compromising on the look."
  };

  function validCategory(c) { return SV.categories.some(function (x) { return x.id === c; }); }
  function validSort(s) { return ["featured", "newest", "price-asc", "price-desc"].indexOf(s) !== -1; }

  function matchesQuery(p, q) {
    if (!q) return true;
    var hay = [p.name, SV.categoryName(p.category), p.colour, p.badge, p.description, p.details.join(" ")].join(" ").toLowerCase();
    return q.toLowerCase().split(/\s+/).every(function (w) { return hay.indexOf(w) !== -1; });
  }

  function getList() {
    var list = SV.products.filter(function (p) {
      return (state.category === "all" || p.category === state.category) && matchesQuery(p, state.q);
    });
    if (state.sort === "newest") list.sort(function (a, b) { return b.date.localeCompare(a.date); });
    if (state.sort === "price-asc") list.sort(function (a, b) { return a.price - b.price; });
    if (state.sort === "price-desc") list.sort(function (a, b) { return b.price - a.price; });
    return list;
  }

  function syncURL() {
    var p = new URLSearchParams();
    if (state.category !== "all") p.set("category", state.category);
    if (state.q) p.set("q", state.q);
    if (state.sort !== "featured") p.set("sort", state.sort);
    var qs = p.toString();
    try { history.replaceState(null, "", window.location.pathname + (qs ? "?" + qs : "")); } catch (e) { /* file:// may restrict */ }
  }

  function renderChips() {
    chips.innerHTML = SV.categories.map(function (c) {
      var n = c.id === "all" ? SV.products.length : SV.products.filter(function (p) { return p.category === c.id; }).length;
      return '<button type="button" class="filter-chip' + (state.category === c.id ? " is-active" : "") + '" data-cat="' + c.id + '" aria-pressed="' + (state.category === c.id) + '">' + SV.esc(c.name) + ' <span>' + n + '</span></button>';
    }).join("");
  }

  function renderActive() {
    var bits = [];
    if (state.category !== "all") bits.push('<span class="active-filter">' + SV.esc(SV.categoryName(state.category)) + ' <button type="button" data-clear="category" aria-label="Clear category filter"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></span>');
    if (state.q) bits.push('<span class="active-filter">“' + SV.esc(state.q) + '” <button type="button" data-clear="q" aria-label="Clear search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></span>');
    if (bits.length) bits.push('<button type="button" class="text-btn" data-clear="all" style="color:var(--gold)">Clear all</button>');
    activeEl.innerHTML = bits.join("");
  }

  function renderHeader() {
    if (state.category !== "all") {
      titleEl.innerHTML = SV.esc(SV.categoryName(state.category)) + " <em>Collection</em>";
      crumbEl.textContent = SV.categoryName(state.category);
    } else {
      titleEl.innerHTML = "The Footwear <em>Collection</em>";
      crumbEl.textContent = "Shop";
    }
    introEl.textContent = INTRO[state.category] || INTRO.all;
  }

  function render() {
    var list = getList();
    syncURL();
    renderChips();
    renderActive();
    renderHeader();

    countEl.innerHTML = "Showing <strong>" + list.length + "</strong> of " + SV.products.length + " piece" + (SV.products.length === 1 ? "" : "s");

    if (!list.length) {
      grid.innerHTML = "";
      emptyEl.hidden = false;
      emptyEl.innerHTML = `
        <div class="empty-state">
          <span class="empty-state__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/></svg></span>
          <h3>Nothing matches just yet</h3>
          <p>${state.q ? "We couldn't find a piece matching “" + SV.esc(state.q) + "”." : "There are no pieces in this category right now."} Try another search, or explore the full footwear collection.</p>
          <button class="btn btn--outline btn--sm" type="button" data-clear="all">Reset filters</button>
        </div>`;
    } else {
      emptyEl.hidden = true;
      emptyEl.innerHTML = "";
      grid.innerHTML = list.map(function (p, i) {
        var html = SV.productCard(p);
        // Stagger reveal per card
        return i > 0 ? html.replace('class="product-card reveal', 'style="--reveal-delay:' + Math.min(i, 5) * 60 + 'ms" class="product-card reveal') : html;
      }).join("");
      SV.refreshWishButtons();
      if (SV.initReveal) SV.initReveal();
    }
  }

  chips.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-cat]");
    if (!btn) return;
    state.category = btn.getAttribute("data-cat");
    render();
  });

  activeEl.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-clear]");
    if (!btn) return;
    var what = btn.getAttribute("data-clear");
    if (what === "category" || what === "all") state.category = "all";
    if (what === "q" || what === "all") { state.q = ""; searchInput.value = ""; }
    render();
  });

  emptyEl.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-clear]");
    if (!btn) return;
    state.category = "all";
    state.q = "";
    searchInput.value = "";
    render();
  });

  var searchTimer;
  searchInput.addEventListener("input", function () {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(function () {
      state.q = searchInput.value.trim();
      render();
    }, 160);
  });

  sortSelect.addEventListener("change", function () {
    state.sort = sortSelect.value;
    render();
  });

  // Sync wishlist heart state when toggled elsewhere on the page
  S.subscribe(function (type) { if (type === "sv:wishlist-updated") SV.refreshWishButtons(); });

  // Initialise controls from URL
  searchInput.value = state.q;
  sortSelect.value = state.sort;
  render();
})();
