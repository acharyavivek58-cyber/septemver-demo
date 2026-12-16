/* ==========================================================================
   SeptemVer — Global page behaviours
   Reveal-on-scroll, product grids rendered on the homepage, newsletter demo,
   FAQ accordions, hero parallax and any small shared interactions.
   ========================================================================== */

(function () {
  var S = SV.store;
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ----------------------------- Reveal on scroll ----------------------------- */
  function initReveal() {
    var els = document.querySelectorAll(".reveal");
    if (!els.length) return;
    if (reduceMotion || !("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    els.forEach(function (el) { io.observe(el); });
  }
  SV.initReveal = initReveal;

  /* ----------------------------- Homepage grids ----------------------------- */
  function renderGrid(selector, list, opts) {
    var el = document.querySelector(selector);
    if (!el) return;
    el.innerHTML = list.map(function (p) { return SV.productCard(p, opts || {}); }).join("");
    SV.refreshWishButtons();
  }

  function initHome() {
    var featured = document.querySelector("[data-home-featured]");
    if (!featured && !document.querySelector("[data-home-bestsellers]")) return;

    // Featured Footwear Collection — a hand-picked cross-section of the range
    var featuredOrder = ["suede-penny-loafer", "penny-loafer-top-grain", "septemver-derby", "asian-go-chase-sneakers"];
    renderGrid("[data-home-featured]", featuredOrder.map(function (id) { return SV.getProduct(id); }).filter(Boolean));

    // Best Sellers — curated from the most requested pieces
    renderGrid("[data-home-bestsellers]", SV.products.filter(function (p) {
      return p.tags.indexOf("bestseller") !== -1 && p.category !== "sneakers";
    }).slice(0, 4));

    // New Arrivals — newest tagged pieces first
    renderGrid("[data-home-new]", SV.products.filter(function (p) {
      return p.tags.indexOf("new") !== -1;
    }).sort(function (a, b) {
      return b.date.localeCompare(a.date);
    }).slice(0, 4));
  }

  /* ----------------------------- Newsletter (demo) ----------------------------- */
  function initNewsletter() {
    document.querySelectorAll("[data-newsletter]").forEach(function (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var input = form.querySelector("input[type='email']");
        var note = form.querySelector("[data-newsletter-note]");
        if (!input || !input.value || !/^\S+@\S+\.\S+$/.test(input.value)) {
          if (note) { note.textContent = "Please enter a valid email address."; note.classList.add("is-error"); }
          if (input) input.focus();
          return;
        }
        if (note) {
          note.classList.remove("is-error");
          note.textContent = "Demo only — this form isn't connected to a mailing list yet. Follow @theseptemver on Instagram for drops in the meantime.";
        }
        SV.toast("Demo: newsletter sign-up is not connected.", { actionText: "Open Instagram", actionHref: SV.config.instagram });
        form.reset();
      });
    });
  }

  /* ----------------------------- Accordions ----------------------------- */
  function initAccordions() {
    document.querySelectorAll(".accordion").forEach(function (acc) {
      var trigger = acc.querySelector(".accordion__trigger");
      var panel = acc.querySelector(".accordion__panel");
      if (!trigger || !panel) return;
      var startOpen = acc.classList.contains("is-open");
      trigger.setAttribute("aria-expanded", startOpen ? "true" : "false");
      panel.style.maxHeight = startOpen ? panel.scrollHeight + "px" : "0px";
      trigger.addEventListener("click", function () {
        var open = acc.classList.toggle("is-open");
        trigger.setAttribute("aria-expanded", open ? "true" : "false");
        panel.style.maxHeight = open ? panel.scrollHeight + "px" : "0px";
      });
    });
  }

  /* ----------------------------- Hero parallax (very subtle) ----------------------------- */
  function initHero() {
    var img = document.querySelector("[data-hero-img]");
    if (!img || reduceMotion) return;
    var ticking = false;
    window.addEventListener("scroll", function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        var y = Math.min(window.scrollY, window.innerHeight);
        img.style.transform = "scale(1.06) translate3d(0," + (y * 0.08).toFixed(1) + "px,0)";
        ticking = false;
      });
    }, { passive: true });
  }

  /* ----------------------------- Year stamps ----------------------------- */
  function initYear() {
    document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
  }

  function init() {
    initHome();
    initReveal();
    initNewsletter();
    initAccordions();
    initHero();
    initYear();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
