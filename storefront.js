(() => {
  "use strict";
  const key = "luxe-cart-items";
  const currency = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  });
  const notice = document.querySelector("#bag-notice");
  const menuButton = document.querySelector(".menu-toggle");
  const menu = document.querySelector("#main-nav");
  let noticeTimer;
  function closeMenu() {
    menu?.classList.remove("is-open");
    menuButton?.setAttribute("aria-expanded", "false");
    menuButton?.setAttribute("aria-label", "Open menu");
  }
  menuButton?.addEventListener("click", () => {
    const open = menu?.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  menu?.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeMenu();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu?.classList.contains("is-open")) {
      closeMenu();
      menuButton?.focus();
    }
  });
  document.addEventListener("click", (event) => {
    if (!event.target.closest(".site-header")) closeMenu();
  });
  const breakpoint = matchMedia("(min-width: 761px)");
  breakpoint.addEventListener("change", (event) => {
    if (event.matches) closeMenu();
  });

  const winterHeader = document.querySelector(".winter-header");
  const winterHero = document.querySelector(".winter-hero");
  if (winterHeader && winterHero) {
    new IntersectionObserver(([entry]) => {
      winterHeader.classList.toggle("over-winter", entry.isIntersecting);
    }, { rootMargin: "-68px 0px 0px" }).observe(winterHero);
  }

  const cards = [...document.querySelectorAll(".product-card")];
  const filters = [...document.querySelectorAll("[data-filter]")];
  const more = document.querySelector("#show-products");
  let filter = "All";
  let expanded = false;
  function filterProducts() {
    const matching = cards.filter(
      (card) => filter === "All" || card.dataset.category === filter,
    );
    cards.forEach((card) => {
      card.hidden =
        !matching.includes(card) ||
        (!expanded && filter === "All" && matching.indexOf(card) >= 8);
    });
    filters.forEach((button) => {
      const active = button.dataset.filter === filter;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    const count = document.querySelector("#product-count");
    if (count)
      count.textContent = `${matching.length} ${matching.length === 1 ? "piece" : "pieces"}`;
    if (more)
      more.hidden = expanded || filter !== "All" || matching.length <= 8;
  }
  filters.forEach((button) =>
    button.addEventListener("click", () => {
      filter = button.dataset.filter;
      filterProducts();
    }),
  );
  document.querySelectorAll("[data-category-link]").forEach((link) =>
    link.addEventListener("click", () => {
      filter = link.dataset.categoryLink;
      filterProducts();
    }),
  );
  more?.addEventListener("click", () => {
    expanded = true;
    filterProducts();
    cards[8]?.querySelector("button")?.focus({ preventScroll: true });
    cards[8]?.scrollIntoView({
      block: "center",
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  });
  filterProducts();

  function announce(message, bagLink = false) {
    if (!notice) return;
    notice.replaceChildren(document.createTextNode(message));
    if (bagLink) {
      const a = document.createElement("a");
      a.href = "cart.html";
      a.textContent = "View bag ↗";
      notice.append(a);
    }
    notice.classList.add("is-visible");
    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(() => notice.classList.remove("is-visible"), 4500);
  }
  function element(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }
  function button(text, label, action, id) {
    const b = element("button", "", text);
    b.type = "button";
    b.setAttribute("aria-label", label);
    b.dataset.action = action;
    b.dataset.id = id;
    return b;
  }

  async function initBag() {
    const response = await fetch("catalog.json");
    if (!response.ok) throw new Error("Catalog unavailable");
    const catalog = await response.json();
    const byId = new Map(catalog.map((product) => [product.id, product]));
    let cart = {};
    function restore() {
      cart = {};
      try {
        const saved = JSON.parse(localStorage.getItem(key) || "{}");
        for (const item of Object.values(saved || {})) {
          const product = item && byId.get(item.id);
          const quantity = Number(item?.quantity);
          if (product && Number.isFinite(quantity) && Math.floor(quantity) > 0)
            cart[product.id] = {
              ...product,
              quantity: Math.min(99, Math.floor(quantity)),
            };
        }
      } catch {
        /* A damaged or unavailable saved bag starts empty. */
      }
    }
    function persist() {
      try {
        localStorage.setItem(key, JSON.stringify(cart));
      } catch {
        announce(
          "Your bag is available for this visit, but could not be saved.",
        );
      }
    }
    function renderBag() {
      const items = Object.values(cart);
      const quantity = items.reduce((sum, item) => sum + item.quantity, 0);
      const total = items.reduce(
        (sum, item) => sum + item.quantity * item.price,
        0,
      );
      document.querySelectorAll("[data-bag-count]").forEach((el) => {
        el.textContent = quantity;
      });
      document
        .querySelectorAll(".bag-link")
        .forEach((el) =>
          el.setAttribute(
            "aria-label",
            `Shopping bag, ${quantity} ${quantity === 1 ? "item" : "items"}`,
          ),
        );
      const container = document.querySelector("#bag-items");
      if (!container) return;
      container.replaceChildren();
      document.querySelector("#bag-item-count").textContent =
        `${quantity} ${quantity === 1 ? "piece" : "pieces"}`;
      document.querySelector("#bag-subtotal").textContent =
        currency.format(total);
      document.querySelector("#bag-total").textContent = currency.format(total);
      document.querySelector("#checkout-button").disabled = !quantity;
      if (!items.length) {
        const empty = element("div", "empty-bag");
        const link = element(
          "a",
          "button button-dark",
          "Discover the collection →",
        );
        link.href = "brand.html#products";
        empty.append(
          element("h2", "", "Your bag is empty"),
          element(
            "p",
            "",
            "Items you add to your bag will appear here.",
          ),
          link,
        );
        container.append(empty);
      }
      items.forEach((item) => {
        const row = element("article", "bag-row");
        row.dataset.id = item.id;
        const img = element("img");
        img.src = item.image;
        img.alt = item.title;
        img.width = 105;
        img.height = 130;
        const detail = element("div", "bag-row-details");
        const control = element("div", "quantity-control");
        control.setAttribute("role", "group");
        control.setAttribute("aria-label", `Quantity for ${item.title}`);
        const value = element("output", "", item.quantity);
        value.setAttribute("aria-label", `${item.title} quantity`);
        const minus = button(
          "−",
          `Decrease ${item.title} quantity`,
          "decrease",
          item.id,
        );
        const plus = button(
          "+",
          `Increase ${item.title} quantity`,
          "increase",
          item.id,
        );
        plus.disabled = item.quantity >= 99;
        control.append(minus, value, plus);
        const remove = button(
          "Remove",
          `Remove ${item.title} from bag`,
          "remove",
          item.id,
        );
        remove.className = "remove-item";
        detail.append(
          element("p", "item-category", item.category),
          element("h2", "", item.title),
          element("p", "item-price", currency.format(item.price)),
          control,
          remove,
        );
        row.append(
          img,
          detail,
          element(
            "p",
            "line-total",
            currency.format(item.price * item.quantity),
          ),
        );
        container.append(row);
      });
    }
    function change(id, delta, remove = false) {
      const product = byId.get(id);
      if (!product) return;
      const quantity = remove
        ? 0
        : Math.max(0, Math.min(99, (cart[id]?.quantity || 0) + delta));
      if (quantity) cart[id] = { ...product, quantity };
      else delete cart[id];
      renderBag();
      persist();
    }
    document.querySelectorAll("[data-add]").forEach((b) =>
      b.addEventListener("click", () => {
        const product = byId.get(b.dataset.add);
        if (!product) return;
        if ((cart[product.id]?.quantity || 0) >= 99) {
          announce("You have reached the limit of 99 for this piece.");
          return;
        }
        change(product.id, 1);
        announce(`${product.title} added to your bag.`, true);
      }),
    );
    document.querySelector("#bag-items")?.addEventListener("click", (event) => {
      const b = event.target.closest("button[data-action]");
      if (!b) return;
      const { id, action } = b.dataset;
      const product = byId.get(id);
      change(id, action === "increase" ? 1 : -1, action === "remove");
      const replacement = [
        ...document.querySelectorAll("#bag-items button"),
      ].find(
        (el) =>
          el.dataset.id === id && el.dataset.action === action && !el.disabled,
      );
      (
        replacement ||
        document.querySelector("#bag-items button") ||
        document.querySelector(".empty-bag a")
      )?.focus({ preventScroll: true });
      announce(
        cart[id]
          ? `${product.title}: ${cart[id].quantity} in your bag.`
          : `${product.title} removed from your bag.`,
      );
    });
    document
      .querySelector("#checkout-button")
      ?.addEventListener("click", () => {
        document.querySelector("#checkout-message").textContent =
          "Online checkout is not connected yet. Your bag is saved here; no payment has been taken.";
        announce("Checkout is not available yet. Your bag is saved.");
      });
    window.addEventListener("storage", (event) => {
      if (event.key === key || event.key === null) {
        restore();
        renderBag();
      }
    });
    restore();
    renderBag();
  }
  initBag().catch(() => {
    document.querySelectorAll("[data-add]").forEach((b) => {
      b.disabled = true;
      b.querySelector("span").textContent = "Temporarily unavailable";
    });
    const container = document.querySelector("#bag-items");
    if (container) {
      const p = element(
        "p",
        "empty-bag",
        "Your bag could not be loaded. Please refresh to try again.",
      );
      p.setAttribute("role", "alert");
      container.append(p);
    }
  });
})();
