/* ==========================================================================
   SeptemVer — Cart & wishlist state (persisted in localStorage)
   Demo front-end only: nothing here contacts a server or processes payment.
   ========================================================================== */

(function () {
  var CART_KEY = "septemver_cart_v1";
  var WISH_KEY = "septemver_wishlist_v1";
  var listeners = [];

  function read(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function write(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      /* Storage can be unavailable (private mode / file:// restrictions). Fail quietly. */
    }
  }

  function emit(type, detail) {
    listeners.forEach(function (fn) { fn(type, detail); });
    try {
      window.dispatchEvent(new CustomEvent(type, { detail: detail }));
    } catch (e) { /* older browsers */ }
  }

  var Store = {
    subscribe: function (fn) { listeners.push(fn); },

    /* ---------------- Cart ---------------- */
    getCart: function () {
      var cart = read(CART_KEY, []);
      return Array.isArray(cart) ? cart : [];
    },

    saveCart: function (cart) {
      write(CART_KEY, cart);
      emit("sv:cart-updated", cart);
    },

    addToCart: function (productId, opts) {
      opts = opts || {};
      var product = SV.getProduct(productId);
      if (!product) return null;
      var size = String(opts.size || "");
      var colour = opts.colour || product.colour;
      var qty = Math.max(1, parseInt(opts.qty, 10) || 1);
      var cart = Store.getCart();
      var existing = cart.filter(function (i) {
        return i.id === productId && i.size === size && i.colour === colour;
      })[0];
      if (existing) {
        existing.qty = Math.min(10, existing.qty + qty);
      } else {
        cart.push({ id: productId, size: size, colour: colour, qty: qty });
      }
      Store.saveCart(cart);
      return cart;
    },

    updateQty: function (index, qty) {
      var cart = Store.getCart();
      if (!cart[index]) return;
      qty = parseInt(qty, 10);
      if (isNaN(qty) || qty < 1) {
        cart.splice(index, 1);
      } else {
        cart[index].qty = Math.min(10, qty);
      }
      Store.saveCart(cart);
    },

    removeFromCart: function (index) {
      var cart = Store.getCart();
      cart.splice(index, 1);
      Store.saveCart(cart);
    },

    clearCart: function () {
      Store.saveCart([]);
    },

    /* Returns cart rows enriched with product data. `index` is the cart position. */
    getCartDetails: function () {
      return Store.getCart().map(function (item, index) {
        var product = SV.getProduct(item.id);
        return {
          index: index,
          id: item.id,
          size: item.size,
          colour: item.colour,
          qty: item.qty,
          product: product,
          lineTotal: product ? product.price * item.qty : 0
        };
      }).filter(function (row) { return !!row.product; });
    },

    cartCount: function () {
      return Store.getCart().reduce(function (sum, i) { return sum + (parseInt(i.qty, 10) || 0); }, 0);
    },

    cartSubtotal: function () {
      return Store.getCartDetails().reduce(function (sum, r) { return sum + r.lineTotal; }, 0);
    },

    /* Delivery estimate: free above the brand's published threshold, otherwise starts at ₹60. */
    deliveryEstimate: function () {
      var subtotal = Store.cartSubtotal();
      if (subtotal === 0) return 0;
      return subtotal >= SV.config.freeDeliveryThreshold ? 0 : SV.config.minDelivery;
    },

    /* ---------------- Wishlist ---------------- */
    getWishlist: function () {
      var list = read(WISH_KEY, []);
      return Array.isArray(list) ? list : [];
    },

    saveWishlist: function (list) {
      write(WISH_KEY, list);
      emit("sv:wishlist-updated", list);
    },

    isWishlisted: function (id) {
      return Store.getWishlist().indexOf(id) !== -1;
    },

    toggleWishlist: function (id) {
      var list = Store.getWishlist();
      var i = list.indexOf(id);
      var added;
      if (i === -1) { list.push(id); added = true; } else { list.splice(i, 1); added = false; }
      Store.saveWishlist(list);
      return added;
    }
  };

  window.SV = window.SV || {};
  SV.store = Store;
})();
