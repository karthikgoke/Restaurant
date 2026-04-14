(function () {
    var CART_KEY = "hotelCart_v1";

    function getCart() {
        try {
            var raw = localStorage.getItem(CART_KEY);
            var data = raw ? JSON.parse(raw) : [];
            return Array.isArray(data) ? data : [];
        } catch (e) {
            return [];
        }
    }

    function saveCart(cart) {
        localStorage.setItem(CART_KEY, JSON.stringify(cart));
        window.dispatchEvent(new CustomEvent("hotelcartchange"));
    }

    function lineTotal(line) {
        return Number(line.price) * Number(line.qty);
    }

    function cartTotal(cart) {
        return cart.reduce(function (sum, line) {
            return sum + lineTotal(line);
        }, 0);
    }

    function countItems(cart) {
        return cart.reduce(function (sum, line) {
            return sum + Number(line.qty);
        }, 0);
    }

    function add(id, name, price) {
        var cart = getCart();
        var p = Number(price);
        var idx = cart.findIndex(function (x) {
            return x.id === id;
        });
        if (idx >= 0) {
            cart[idx].qty += 1;
        } else {
            cart.push({ id: id, name: String(name), price: p, qty: 1 });
        }
        saveCart(cart);
    }

    function remove(id) {
        saveCart(getCart().filter(function (x) {
            return x.id !== id;
        }));
    }

    function setQty(id, qty) {
        var q = Math.max(0, parseInt(String(qty), 10) || 0);
        var cart = getCart();
        var idx = cart.findIndex(function (x) {
            return x.id === id;
        });
        if (idx < 0) {
            return;
        }
        if (q === 0) {
            cart.splice(idx, 1);
        } else {
            cart[idx].qty = q;
        }
        saveCart(cart);
    }

    function clear() {
        saveCart([]);
    }

    function formatInr(amount) {
        return "₹" + Math.round(Number(amount));
    }

    function updateBadges() {
        var n = countItems(getCart());
        document.querySelectorAll("[data-cart-count]").forEach(function (el) {
            el.textContent = String(n);
        });
    }

    window.HotelCart = {
        getCart: getCart,
        saveCart: saveCart,
        add: add,
        remove: remove,
        setQty: setQty,
        clear: clear,
        lineTotal: lineTotal,
        cartTotal: cartTotal,
        countItems: countItems,
        formatInr: formatInr,
    };

    document.addEventListener("click", function (e) {
        var btn = e.target.closest(".btn-add-cart");
        if (!btn) {
            return;
        }
        var id = btn.getAttribute("data-id");
        var name = btn.getAttribute("data-name");
        var price = btn.getAttribute("data-price");
        if (!id || !name || price == null) {
            return;
        }
        add(id, name, price);
        var label = btn.getAttribute("data-label-added") || "Added ✓";
        var orig = btn.getAttribute("data-label-default") || "Add to cart";
        if (!btn.getAttribute("data-label-default")) {
            btn.setAttribute("data-label-default", btn.textContent.trim());
        }
        btn.textContent = label;
        btn.disabled = true;
        setTimeout(function () {
            btn.textContent = btn.getAttribute("data-label-default") || orig;
            btn.disabled = false;
        }, 900);
    });

    window.addEventListener("hotelcartchange", updateBadges);
    document.addEventListener("DOMContentLoaded", updateBadges);
})();
