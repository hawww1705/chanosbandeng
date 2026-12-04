/* ==========================================================================
   Chanos Bandeng Presto — Core Application JS (vanilla, zero build step)
   Works identically via file:// (double-click index.html) and static hosting.
   ========================================================================== */
(function () {
  "use strict";

  document.documentElement.classList.remove("no-js");
  document.documentElement.classList.add("js");

  var DATA = window.CHANOS || {};
  var Chanos = (window.Chanos = window.Chanos || {});
  var LANG_KEY = "chanos_lang";
  var BASKET_KEY = "chanos_basket_v1";
  var REDUCED_MOTION = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Safe storage helpers (in case private mode blocks storage) ---------- */
  function storageGet(k, fallback) {
    try {
      var v = window.localStorage.getItem(k);
      return v ? JSON.parse(v) : fallback;
    } catch (_) {
      return fallback;
    }
  }
  function storageSet(k, val) {
    try {
      window.localStorage.setItem(k, JSON.stringify(val));
    } catch (_) {}
  }

  /* ---------- HTML escaping ---------- */
  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }
  Chanos.esc = esc;

  /* ---------- Language / i18n ---------- */
  var currentLang = "en";
  try {
    var savedLang = window.localStorage.getItem(LANG_KEY);
    if (savedLang === "en" || savedLang === "id") currentLang = savedLang;
  } catch (_) {}

  function t(val) {
    if (val == null) return "";
    if (typeof val === "object" && ("en" in val || "id" in val)) {
      return val[currentLang] || val.en || "";
    }
    var dict = (DATA.i18n && DATA.i18n[currentLang]) || {};
    var fb = (DATA.i18n && DATA.i18n.en) || {};
    return dict[val] != null ? dict[val] : fb[val] != null ? fb[val] : String(val);
  }

  function getLang() {
    return currentLang;
  }

  function setLang(lang) {
    if (lang !== "en" && lang !== "id") return;
    currentLang = lang;
    try {
      window.localStorage.setItem(LANG_KEY, lang);
    } catch (_) {}
    document.documentElement.lang = lang;
    applyStaticTranslations(document);
    renderBasketDrawerBody();
    syncAddedButtons();
    window.dispatchEvent(new CustomEvent("chanos:langchange", { detail: { lang: lang } }));
  }

  function applyStaticTranslations(root) {
    var scope = root || document;
    scope.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    scope.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      el.innerHTML = t(el.getAttribute("data-i18n-html"));
    });
    scope.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      var pairs = el.getAttribute("data-i18n-attr").split(";");
      pairs.forEach(function (pair) {
        var kv = pair.split(":");
        if (kv.length === 2) {
          el.setAttribute(kv[0].trim(), t(kv[1].trim()));
        }
      });
    });
    document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
      var active = btn.getAttribute("data-lang-btn") === currentLang;
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
    // Refresh default WA hrefs that carry [data-wa-default]
    document.querySelectorAll("[data-wa-default]").forEach(function (a) {
      a.href = buildWaUrl(t(DATA.site.whatsapp.defaultMessage));
    });
  }

  Chanos.t = t;
  Chanos.getLang = getLang;
  Chanos.setLang = setLang;
  Chanos.applyTranslations = applyStaticTranslations;

  /* ---------- WhatsApp URL builder ---------- */
  function buildWaUrl(message) {
    var num = (DATA.site && DATA.site.whatsapp && DATA.site.whatsapp.number) || "6285888087779";
    var base = "https://wa.me/" + num;
    return message ? base + "?text=" + encodeURIComponent(message) : base;
  }
  Chanos.buildWaUrl = buildWaUrl;

  /* ---------- Format date ---------- */
  function formatDate(iso) {
    try {
      var d = new Date(iso + "T00:00:00");
      return d.toLocaleDateString(currentLang === "id" ? "id-ID" : "en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric"
      });
    } catch (_) {
      return iso;
    }
  }
  Chanos.formatDate = formatDate;

  /* ---------- Media blur-up hydration ---------- */
  function observeMedia(root) {
    var scope = root || document;
    scope.querySelectorAll(".media").forEach(function (wrap) {
      var img = wrap.querySelector("img");
      if (!img) return;
      function done() {
        wrap.classList.add("is-loaded");
      }
      if (img.complete && img.naturalWidth > 0) {
        done();
      } else {
        img.addEventListener("load", done, { once: true });
        img.addEventListener("error", done, { once: true });
      }
    });
  }
  Chanos.observeMedia = observeMedia;

  /* ---------- Hydrate [data-icon] placeholders ---------- */
  function hydrateIcons(root) {
    (root || document).querySelectorAll("[data-icon]").forEach(function (el) {
      var name = el.getAttribute("data-icon");
      var cls = el.getAttribute("data-icon-class") || "";
      el.outerHTML = Chanos.icon(name, cls);
    });
  }
  Chanos.hydrateIcons = hydrateIcons;

  /* ---------- Toast notifications ---------- */
  var toastRegion = null;
  function showToast(msg, actionLabel, onAction) {
    if (!toastRegion) {
      toastRegion = document.getElementById("toast-region");
    }
    if (!toastRegion) return;
    var el = document.createElement("div");
    el.className = "toast";
    el.setAttribute("role", "status");
    el.innerHTML =
      Chanos.icon("check") +
      "<span>" + esc(msg) + "</span>" +
      (actionLabel ? '<button type="button">' + esc(actionLabel) + "</button>" : "");
    if (actionLabel && typeof onAction === "function") {
      el.querySelector("button").addEventListener("click", function () {
        onAction();
        dismiss();
      });
    }
    toastRegion.appendChild(el);
    function dismiss() {
      if (!el.parentNode) return;
      el.classList.add("is-leaving");
      setTimeout(function () {
        if (el.parentNode) el.parentNode.removeChild(el);
      }, 280);
    }
    setTimeout(dismiss, 3600);
  }
  Chanos.toast = showToast;

  /* ---------- Focus trap helper for modals & drawers ---------- */
  var activeOverlay = null;
  var lastFocusedEl = null;

  function getFocusable(container) {
    return Array.prototype.slice.call(
      container.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    ).filter(function (el) {
      return el.offsetParent !== null || el === document.activeElement;
    });
  }

  function openOverlay(el, focusSelector) {
    if (!el) return;
    if (activeOverlay && activeOverlay !== el) {
      closeOverlay(activeOverlay, true);
    }
    lastFocusedEl = document.activeElement;
    activeOverlay = el;
    el.classList.add("is-open");
    el.setAttribute("aria-hidden", "false");
    document.body.classList.add("is-locked");
    setTimeout(function () {
      var target = (focusSelector && el.querySelector(focusSelector)) || getFocusable(el)[0];
      if (target) target.focus();
    }, 50);
  }

  function closeOverlay(el, skipRestore) {
    var target = el || activeOverlay;
    if (!target) return;
    target.classList.remove("is-open");
    target.setAttribute("aria-hidden", "true");
    if (activeOverlay === target) activeOverlay = null;
    if (!activeOverlay) document.body.classList.remove("is-locked");
    // Sync burger aria-expanded if mobile drawer closed
    if (target.id === "mobile-drawer") {
      var burger = document.getElementById("menu-toggle");
      if (burger) burger.setAttribute("aria-expanded", "false");
    }
    if (!skipRestore && lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  document.addEventListener("keydown", function (e) {
    if (!activeOverlay) return;
    if (e.key === "Escape") {
      e.preventDefault();
      closeOverlay(activeOverlay);
      return;
    }
    if (e.key === "Tab") {
      var nodes = getFocusable(activeOverlay);
      if (!nodes.length) return;
      var first = nodes[0];
      var last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  /* ---------- Inquiry Basket State ---------- */
  var basket = storageGet(BASKET_KEY, {
    items: [],
    country: "",
    company: "",
    notes: ""
  });
  if (!Array.isArray(basket.items)) basket.items = [];

  function saveBasket() {
    storageSet(BASKET_KEY, basket);
    updateBasketBadge();
    syncAddedButtons();
    window.dispatchEvent(new CustomEvent("chanos:basketchange", { detail: basket }));
  }

  function findProduct(id) {
    return (DATA.products || []).find(function (p) { return p.id === id; });
  }

  function hasInBasket(id) {
    return basket.items.some(function (it) { return it.id === id; });
  }

  function addToBasket(id, opts) {
    var prod = findProduct(id);
    if (!prod) return;
    var existing = basket.items.find(function (it) { return it.id === id; });
    if (!existing) {
      basket.items.push({
        id: id,
        qty: (opts && opts.qty) || "",
        unit: prod.category === "sambal" ? "cartons" : "kg"
      });
    }
    saveBasket();
    renderBasketDrawerBody();
    // Bump badge animation
    document.querySelectorAll(".basket-btn__count").forEach(function (b) {
      b.classList.remove("bump");
      void b.offsetWidth;
      b.classList.add("bump");
    });
    if (!opts || !opts.silent) {
      showToast(
        t(prod.name) + " — " + t("basket.addedToast"),
        t("basket.view"),
        function () { openBasketDrawer(); }
      );
    }
  }

  function removeFromBasket(id) {
    basket.items = basket.items.filter(function (it) { return it.id !== id; });
    saveBasket();
    renderBasketDrawerBody();
  }

  function clearBasket() {
    basket.items = [];
    saveBasket();
    renderBasketDrawerBody();
  }

  function updateBasketBadge() {
    var n = basket.items.length;
    document.querySelectorAll(".basket-btn__count").forEach(function (el) {
      el.textContent = String(n);
      el.classList.toggle("has-items", n > 0);
    });
  }

  function syncAddedButtons() {
    document.querySelectorAll("[data-add-inquiry]").forEach(function (btn) {
      var id = btn.getAttribute("data-add-inquiry");
      var prod = findProduct(id);
      var added = hasInBasket(id);
      btn.classList.toggle("is-added", added);
      var labelKey = prod && prod.comingSoon ? "cta.notifyMe" : "cta.addInquiry";
      btn.innerHTML = added
        ? Chanos.icon("check", "icon--sm") + "<span>" + esc(t("cta.added")) + "</span>"
        : Chanos.icon("plus", "icon--sm") + "<span>" + esc(t(labelKey)) + "</span>";
    });
  }

  function buildBasketWhatsAppMessage() {
    var lines = [t("wa.greeting"), ""];
    lines.push("*" + t("wa.products") + ":*");
    basket.items.forEach(function (it, idx) {
      var p = findProduct(it.id);
      var name = p ? t(p.name) : it.id;
      var vol = it.qty ? " — " + it.qty + " " + t("basket.unit." + (it.unit || "kg")) : "";
      lines.push(idx + 1 + ". " + name + vol);
    });
    lines.push("");
    if (basket.country) lines.push("*" + t("wa.country") + ":* " + basket.country);
    if (basket.company) lines.push("*" + t("wa.company") + ":* " + basket.company);
    if (basket.notes) lines.push("*" + t("wa.notes") + ":* " + basket.notes);
    lines.push("");
    lines.push("_" + t("wa.thanks") + "_");
    return lines.join("\n");
  }

  Chanos.basket = {
    get: function () { return basket; },
    add: addToBasket,
    remove: removeFromBasket,
    clear: clearBasket,
    has: hasInBasket,
    open: openBasketDrawer,
    buildMessage: buildBasketWhatsAppMessage
  };

  /* ---------- Shared Header, Drawers, Modals & Footer Mount ---------- */
  function currentPageKey() {
    var key = document.body.getAttribute("data-page");
    if (key) return key;
    var p = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    if (p.indexOf("product") === 0) return "products";
    if (p.indexOf("about") === 0) return "about";
    if (p.indexOf("journal") === 0 || p.indexOf("article") === 0) return "journal";
    if (p.indexOf("contact") === 0) return "contact";
    return "home";
  }

  function navItems() {
    return [
      { key: "home", href: "index.html", i18n: "nav.home" },
      { key: "products", href: "products.html", i18n: "nav.products" },
      { key: "about", href: "about.html", i18n: "nav.about" },
      { key: "journal", href: "journal.html", i18n: "nav.journal" },
      { key: "contact", href: "contact.html", i18n: "nav.contact" }
    ];
  }

  function brandHtml() {
    return (
      '<a class="brand" href="index.html" aria-label="Chanos Bandeng Presto — Home">' +
      Chanos.fishArt("brand__mark", 2.8) +
      '<span class="brand__text">' +
      '<span class="brand__name">Chanos</span>' +
      '<span class="brand__tag">Bandeng Presto · Semarang</span>' +
      "</span>" +
      "</a>"
    );
  }

  function mountShell() {
    var active = currentPageKey();
    var nav = navItems();
    var header = document.getElementById("site-header");

    if (header) {
      header.innerHTML =
        '<div class="container site-header__inner">' +
        brandHtml() +
        '<nav class="nav" data-i18n-attr="aria-label:nav.primary">' +
        '<ul class="nav__list" role="list">' +
        nav.map(function (item) {
          return (
            '<li><a class="nav__link" href="' + item.href + '"' +
            (item.key === active ? ' aria-current="page"' : "") +
            ' data-i18n="' + item.i18n + '">' + esc(t(item.i18n)) + "</a></li>"
          );
        }).join("") +
        "</ul></nav>" +
        '<div class="header-actions">' +
        '<div class="lang-toggle" role="group" data-i18n-attr="aria-label:nav.language">' +
        '<button type="button" data-lang-btn="en" aria-pressed="true">EN</button>' +
        '<button type="button" data-lang-btn="id" aria-pressed="false">ID</button>' +
        "</div>" +
        '<button type="button" class="icon-btn" data-open-basket data-i18n-attr="aria-label:basket.open">' +
        Chanos.icon("clipboard") +
        '<span class="basket-btn__count" aria-live="polite">0</span>' +
        "</button>" +
        '<a class="btn btn--secondary btn--sm header-quote" href="contact.html">' +
        Chanos.icon("clipboard", "icon--sm") +
        '<span class="header-quote__label" data-i18n="cta.buildQuote">' + esc(t("cta.buildQuote")) + "</span>" +
        "</a>" +
        '<button type="button" id="menu-toggle" class="burger" aria-expanded="false" aria-controls="mobile-drawer" data-i18n-attr="aria-label:nav.openMenu">' +
        '<span class="burger__lines"><span></span><span></span></span>' +
        "</button>" +
        "</div></div>";
    }

    var footer = document.getElementById("site-footer");
    if (footer) {
      var certs = (DATA.certifications || []).map(function (c) {
        return '<a href="about.html#certifications" class="chip chip--dark">' + esc(c.code) + "</a>";
      }).join("");
      footer.innerHTML =
        Chanos.wave("site-footer__wave") +
        Chanos.fishArt("site-footer__fish", 1.4) +
        '<div class="container">' +
        '<div class="site-footer__grid">' +
        "<div>" +
        brandHtml() +
        '<p class="site-footer__about" data-i18n="footer.about">' + esc(t("footer.about")) + "</p>" +
        '<div class="site-footer__certs">' + certs + "</div>" +
        "</div>" +
        "<div>" +
        '<h2 class="site-footer__title" data-i18n="footer.explore">' + esc(t("footer.explore")) + "</h2>" +
        '<ul class="site-footer__links" role="list">' +
        nav.map(function (item) {
          return '<li><a href="' + item.href + '" data-i18n="' + item.i18n + '">' + esc(t(item.i18n)) + "</a></li>";
        }).join("") +
        "</ul></div>" +
        "<div>" +
        '<h2 class="site-footer__title" data-i18n="footer.products">' + esc(t("footer.products")) + "</h2>" +
        '<ul class="site-footer__links" role="list">' +
        '<li><a href="products.html#bandeng-presto">Chanos Bandeng Presto</a></li>' +
        '<li><a href="products.html#sambal-madu">Sambal Madu</a></li>' +
        '<li><a href="products.html#sambal-lebah">Sambal Lebah</a></li>' +
        '<li><a href="about.html#certifications">PIRT · SKP · GMP · Halal · BPOM</a></li>' +
        "</ul></div>" +
        "<div>" +
        '<h2 class="site-footer__title" data-i18n="footer.contact">' + esc(t("footer.contact")) + "</h2>" +
        '<ul class="site-footer__contact" role="list">' +
        "<li>" + Chanos.icon("whatsapp") +
        '<div><a data-wa-default target="_blank" rel="noopener noreferrer" href="' + esc(buildWaUrl(t(DATA.site.whatsapp.defaultMessage))) + '">' + esc(DATA.site.whatsapp.display) + "</a></div></li>" +
        "<li>" + Chanos.icon("instagram") +
        '<div><a target="_blank" rel="noopener noreferrer" href="' + esc(DATA.site.instagram.url) + '">' + esc(DATA.site.instagram.handle) + "</a></div></li>" +
        "<li>" + Chanos.icon("tiktok") +
        '<div><a target="_blank" rel="noopener noreferrer" href="' + esc(DATA.site.tiktok.url) + '">' + esc(DATA.site.tiktok.handle) + "</a></div></li>" +
        "<li>" + Chanos.icon("mapPin") + "<div>Semarang, Central Java, Indonesia</div></li>" +
        "<li>" + Chanos.icon("clock") + '<div id="footer-hours">' + esc(t(DATA.site.responseHours)) + "</div></li>" +
        "</ul></div>" +
        "</div>" +
        '<div class="site-footer__bottom">' +
        '<div>&copy; <span id="year-now">2026</span> ' + esc(DATA.site.name) + '. <span data-i18n="footer.rights">' + esc(t("footer.rights")) + "</span></div>" +
        '<div class="socials">' +
        '<a class="social-link" data-wa-default target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" href="' + esc(buildWaUrl(t(DATA.site.whatsapp.defaultMessage))) + '">' + Chanos.icon("whatsapp") + "</a>" +
        '<a class="social-link" target="_blank" rel="noopener noreferrer" aria-label="Instagram" href="' + esc(DATA.site.instagram.url) + '">' + Chanos.icon("instagram") + "</a>" +
        '<a class="social-link" target="_blank" rel="noopener noreferrer" aria-label="TikTok" href="' + esc(DATA.site.tiktok.url) + '">' + Chanos.icon("tiktok") + "</a>" +
        "</div></div></div>";
    }

    // Append global overlays (mobile drawer, basket drawer, modals, lightbox, floating WA + back-to-top, toast)
    var overlays = document.createElement("div");
    overlays.id = "chanos-overlays";
    overlays.innerHTML =
      /* Mobile full-screen drawer */
      '<div id="mobile-drawer" class="drawer-menu on-dark" role="dialog" aria-modal="true" aria-hidden="true" data-i18n-attr="aria-label:nav.menu">' +
      Chanos.fishArt("drawer-menu__wave", 1.5) +
      '<div class="container drawer-menu__top">' +
      brandHtml() +
      '<button type="button" class="icon-btn drawer-menu__close" data-close-overlay data-i18n-attr="aria-label:nav.closeMenu">' + Chanos.icon("x") + "</button>" +
      "</div>" +
      '<nav class="container drawer-menu__nav" data-i18n-attr="aria-label:nav.primary">' +
      '<ul class="drawer-menu__list" role="list">' +
      nav.map(function (item, idx) {
        return (
          '<li><a class="drawer-menu__link" style="--i:' + idx + '" href="' + item.href + '"' +
          (item.key === active ? ' aria-current="page"' : "") +
          ' data-i18n="' + item.i18n + '">' + esc(t(item.i18n)) + "</a></li>"
        );
      }).join("") +
      "</ul></nav>" +
      '<div class="container drawer-menu__foot">' +
      '<div class="cluster">' +
      '<div class="lang-toggle" role="group" data-i18n-attr="aria-label:nav.language">' +
      '<button type="button" data-lang-btn="en" aria-pressed="true">EN</button>' +
      '<button type="button" data-lang-btn="id" aria-pressed="false">ID</button>' +
      "</div>" +
      '<div class="socials">' +
      '<a class="social-link" target="_blank" rel="noopener noreferrer" aria-label="Instagram" href="' + esc(DATA.site.instagram.url) + '">' + Chanos.icon("instagram") + "</a>" +
      '<a class="social-link" target="_blank" rel="noopener noreferrer" aria-label="TikTok" href="' + esc(DATA.site.tiktok.url) + '">' + Chanos.icon("tiktok") + "</a>" +
      "</div></div>" +
      '<a class="btn btn--wa btn--lg btn--block" data-wa-default target="_blank" rel="noopener noreferrer" href="' + esc(buildWaUrl(t(DATA.site.whatsapp.defaultMessage))) + '">' +
      Chanos.icon("whatsapp") + '<span data-i18n="cta.inquire">' + esc(t("cta.inquire")) + "</span></a>" +
      "</div></div>" +

      /* Side Inquiry Basket Drawer */
      '<aside id="basket-drawer" class="side-drawer" role="dialog" aria-modal="true" aria-hidden="true" aria-labelledby="basket-drawer-title">' +
      '<div class="side-drawer__backdrop" data-close-overlay></div>' +
      '<div class="side-drawer__panel">' +
      '<div class="side-drawer__head">' +
      '<h2 id="basket-drawer-title" data-i18n="basket.title">' + esc(t("basket.title")) + "</h2>" +
      '<button type="button" class="icon-btn" data-close-overlay data-i18n-attr="aria-label:basket.close">' + Chanos.icon("x") + "</button>" +
      "</div>" +
      '<div id="basket-drawer-body" class="side-drawer__body"></div>' +
      '<div id="basket-drawer-foot" class="side-drawer__foot"></div>' +
      "</div></aside>" +

      /* Product Quick-View & Cert Detail Modal */
      '<div id="detail-modal" class="modal" role="dialog" aria-modal="true" aria-hidden="true" aria-labelledby="detail-modal-title">' +
      '<div class="modal__backdrop" data-close-overlay></div>' +
      '<div class="modal__dialog">' +
      '<button type="button" class="icon-btn modal__close" data-close-overlay data-i18n-attr="aria-label:modal.close">' + Chanos.icon("x") + "</button>" +
      '<div id="detail-modal-body" class="modal__body"></div>' +
      "</div></div>" +

      /* Image Lightbox Modal */
      '<div id="lightbox-modal" class="modal lightbox" role="dialog" aria-modal="true" aria-hidden="true" aria-label="Image preview">' +
      '<div class="modal__backdrop" data-close-overlay></div>' +
      '<div class="modal__dialog">' +
      '<button type="button" class="icon-btn modal__close" data-close-overlay data-i18n-attr="aria-label:modal.close">' + Chanos.icon("x") + "</button>" +
      '<button type="button" class="icon-btn lightbox__nav lightbox__nav--prev" id="lb-prev" data-i18n-attr="aria-label:lightbox.prev">' + Chanos.icon("chevronLeft") + "</button>" +
      '<figure class="lightbox__figure">' +
      '<img id="lb-img" class="lightbox__img" src="" alt="" />' +
      '<figcaption id="lb-cap" class="lightbox__caption"></figcaption>' +
      "</figure>" +
      '<button type="button" class="icon-btn lightbox__nav lightbox__nav--next" id="lb-next" data-i18n-attr="aria-label:lightbox.next">' + Chanos.icon("chevronRight") + "</button>" +
      "</div></div>" +

      /* Floating WhatsApp + Back-to-top */
      '<div class="float-actions">' +
      '<button type="button" id="to-top" class="to-top" data-i18n-attr="aria-label:cta.backToTop">' +
      '<svg class="progress-ring" viewBox="0 0 46 46" aria-hidden="true"><circle id="to-top-ring" cx="23" cy="23" r="20" stroke-dasharray="125.6" stroke-dashoffset="125.6"/></svg>' +
      Chanos.icon("arrowUp") +
      "</button>" +
      '<a class="float-wa" data-wa-default target="_blank" rel="noopener noreferrer" data-i18n-attr="aria-label:cta.whatsapp" href="' + esc(buildWaUrl(t(DATA.site.whatsapp.defaultMessage))) + '">' +
      Chanos.icon("whatsapp") +
      '<span class="float-wa__label" data-i18n="cta.whatsapp">' + esc(t("cta.whatsapp")) + "</span>" +
      "</a></div>" +

      /* Live Toast Region */
      '<div id="toast-region" class="toast-region" aria-live="polite" aria-atomic="true"></div>';

    document.body.appendChild(overlays);
    toastRegion = document.getElementById("toast-region");
    renderBasketDrawerBody();
    updateBasketBadge();
    applyStaticTranslations(document);
  }

  /* ---------- Render Basket Drawer ---------- */
  function openBasketDrawer() {
    renderBasketDrawerBody();
    openOverlay(document.getElementById("basket-drawer"), "input, select, button");
  }

  function renderBasketDrawerBody() {
    var body = document.getElementById("basket-drawer-body");
    var foot = document.getElementById("basket-drawer-foot");
    if (!body || !foot) return;

    if (!basket.items.length) {
      body.innerHTML =
        '<div class="basket-empty">' +
        '<div class="basket-empty__icon">' + Chanos.icon("clipboard") + "</div>" +
        "<h3>" + esc(t("basket.emptyTitle")) + "</h3>" +
        '<p class="text-sm">' + esc(t("basket.emptyText")) + "</p>" +
        '<a href="products.html" class="btn btn--secondary btn--sm mt-8">' + esc(t("basket.browse")) + "</a>" +
        "</div>";
      foot.innerHTML = '<p class="text-xs mb-0" style="color:var(--c-ink-mute)">' + esc(t("basket.hint")) + "</p>";
      return;
    }

    var itemsHtml = basket.items.map(function (it) {
      var p = findProduct(it.id);
      if (!p) return "";
      var img = (p.images && p.images[0] && (p.images[0].small || p.images[0].src)) || "";
      return (
        '<div class="basket-item" data-basket-row="' + esc(it.id) + '">' +
        '<img src="' + esc(img) + '" alt="' + esc(t(p.name)) + '" width="64" height="64" loading="lazy" />' +
        "<div>" +
        '<div class="basket-item__name">' + esc(t(p.name)) + "</div>" +
        '<div class="basket-item__qty">' +
        '<input class="input" type="text" inputmode="numeric" placeholder="' + esc(t("basket.volume")) + '" value="' + esc(it.qty || "") + '" data-basket-qty="' + esc(it.id) + '" aria-label="' + esc(t("basket.volume") + " " + t(p.name)) + '" />' +
        '<select class="select" data-basket-unit="' + esc(it.id) + '" aria-label="Unit">' +
        ["kg", "cartons", "pcs"].map(function (u) {
          return '<option value="' + u + '"' + ((it.unit || "kg") === u ? " selected" : "") + ">" + esc(t("basket.unit." + u)) + "</option>";
        }).join("") +
        "</select>" +
        "</div></div>" +
        '<button type="button" class="icon-btn" data-basket-remove="' + esc(it.id) + '" aria-label="' + esc(t("basket.remove") + " " + t(p.name)) + '">' +
        Chanos.icon("trash", "icon--sm") +
        "</button></div>"
      );
    }).join("");

    body.innerHTML =
      '<div class="basket-list">' + itemsHtml + "</div>" +
      '<div class="stack">' +
      '<div class="field" id="basket-country-field">' +
      '<label class="field__label" for="basket-country">' + esc(t("basket.country")) + ' <span class="req">*</span></label>' +
      '<input class="input" id="basket-country" type="text" autocomplete="country-name" placeholder="' + esc(t("basket.countryPh")) + '" value="' + esc(basket.country || "") + '" />' +
      '<span class="field__error">' + Chanos.icon("alert", "icon--sm") + " " + esc(t("basket.countryRequired")) + "</span>" +
      "</div>" +
      '<div class="field">' +
      '<label class="field__label" for="basket-company">' + esc(t("basket.company")) + "</label>" +
      '<input class="input" id="basket-company" type="text" autocomplete="organization" value="' + esc(basket.company || "") + '" />' +
      "</div>" +
      '<div class="field">' +
      '<label class="field__label" for="basket-notes">' + esc(t("basket.notes")) + "</label>" +
      '<textarea class="textarea" id="basket-notes" rows="3" style="min-height:84px" placeholder="' + esc(t("basket.notesPh")) + '">' + esc(basket.notes || "") + "</textarea>" +
      "</div></div>";

    foot.innerHTML =
      '<button type="button" id="basket-send-wa" class="btn btn--wa btn--block">' +
      Chanos.icon("whatsapp") + "<span>" + esc(t("basket.send")) + "</span></button>" +
      '<div class="cluster" style="justify-content:space-between">' +
      '<span class="text-xs" style="color:var(--c-ink-mute)">' + esc(t("basket.hint")) + "</span>" +
      '<button type="button" id="basket-clear-btn" class="link-arrow text-xs">' + esc(t("basket.clear")) + "</button>" +
      "</div>";

    // Wire live inputs inside basket
    body.querySelectorAll("[data-basket-qty]").forEach(function (inp) {
      inp.addEventListener("input", function () {
        var row = basket.items.find(function (x) { return x.id === inp.getAttribute("data-basket-qty"); });
        if (row) { row.qty = inp.value.trim(); storageSet(BASKET_KEY, basket); }
      });
    });
    body.querySelectorAll("[data-basket-unit]").forEach(function (sel) {
      sel.addEventListener("change", function () {
        var row = basket.items.find(function (x) { return x.id === sel.getAttribute("data-basket-unit"); });
        if (row) { row.unit = sel.value; storageSet(BASKET_KEY, basket); }
      });
    });
    var countryInput = document.getElementById("basket-country");
    var companyInput = document.getElementById("basket-company");
    var notesInput = document.getElementById("basket-notes");
    countryInput.addEventListener("input", function () {
      basket.country = countryInput.value.trim();
      document.getElementById("basket-country-field").classList.remove("has-error");
      storageSet(BASKET_KEY, basket);
    });
    companyInput.addEventListener("input", function () {
      basket.company = companyInput.value.trim();
      storageSet(BASKET_KEY, basket);
    });
    notesInput.addEventListener("input", function () {
      basket.notes = notesInput.value.trim();
      storageSet(BASKET_KEY, basket);
    });

    document.getElementById("basket-send-wa").addEventListener("click", function () {
      if (!basket.country) {
        document.getElementById("basket-country-field").classList.add("has-error");
        countryInput.focus();
        return;
      }
      window.open(buildWaUrl(buildBasketWhatsAppMessage()), "_blank", "noopener,noreferrer");
    });
    document.getElementById("basket-clear-btn").addEventListener("click", clearBasket);
  }

  /* ---------- Reusable Card Renderers ---------- */
  function renderProductCard(p) {
    var img0 = (p.images && p.images[0]) || {};
    var lqipStyle = img0.lqip ? ' style="background-image:url(\'' + esc(img0.lqip) + '\')"' : "";
    var added = hasInBasket(p.id);
    var addLabel = p.comingSoon ? t("cta.notifyMe") : t("cta.addInquiry");
    var tagsHtml = (p.tags || []).map(function (tg, i) {
      var cls = p.comingSoon ? "chip chip--amber" : i === 0 ? "chip" : "chip chip--chili";
      return '<span class="' + cls + '">' + esc(t(tg)) + "</span>";
    }).join("");

    return (
      '<article class="card card--hover product-card' + (p.comingSoon ? " product-card--soon" : "") + '" id="card-' + esc(p.id) + '">' +
      '<div class="media"' + lqipStyle + ">" +
      '<div class="product-card__badges">' + tagsHtml + "</div>" +
      '<img src="' + esc(img0.small || img0.src) + '" srcset="' + esc((img0.small || img0.src) + " 600w, " + img0.src + " 1000w") + '" sizes="(max-width:640px) 92vw, (max-width:1024px) 46vw, 290px" alt="' + esc(t(img0.alt)) + '" width="' + (img0.w || 800) + '" height="' + (img0.h || 880) + '" loading="lazy" decoding="async" />' +
      '<button type="button" class="btn btn--light btn--sm product-card__quick" data-quick-view="' + esc(p.id) + '">' +
      Chanos.icon("eye", "icon--sm") + "<span>" + esc(t("cta.quickView")) + "</span></button>" +
      "</div>" +
      '<div class="card__body">' +
      '<div class="text-xs" style="color:var(--c-sea-600);font-weight:700;letter-spacing:.06em;text-transform:uppercase">' + esc(t(p.subtitle)) + "</div>" +
      '<h3 class="card__title">' + esc(t(p.name)) + "</h3>" +
      '<p class="card__text">' + esc(t(p.short)) + "</p>" +
      '<div class="product-card__actions">' +
      '<button type="button" class="btn ' + (added ? "is-added" : "btn--secondary") + ' btn--sm" data-add-inquiry="' + esc(p.id) + '">' +
      Chanos.icon(added ? "check" : "plus", "icon--sm") +
      "<span>" + esc(added ? t("cta.added") : addLabel) + "</span></button>" +
      '<button type="button" class="btn btn--ghost btn--sm" data-quick-view="' + esc(p.id) + '">' + esc(t("cta.quickView")) + "</button>" +
      "</div></div></article>"
    );
  }
  Chanos.renderProductCard = renderProductCard;

  function renderArticleCard(a) {
    var lqipStyle = a.lqip ? ' style="background-image:url(\'' + esc(a.lqip) + '\')"' : "";
    var catObj = (DATA.articleCategories || []).find(function (c) { return c.id === a.category; });
    var catLabel = catObj ? t(catObj.label) : a.category;
    return (
      '<article class="card card--hover article-card">' +
      '<div class="media"' + lqipStyle + ">" +
      '<img src="' + esc(a.cover) + '" alt="' + esc(t(a.coverAlt)) + '" width="800" height="500" loading="lazy" decoding="async" />' +
      "</div>" +
      '<div class="card__body">' +
      '<div class="article-card__meta">' +
      '<span class="chip">' + esc(catLabel) + "</span>" +
      "<span>" + esc(formatDate(a.date)) + "</span>" +
      '<span class="dot" aria-hidden="true"></span>' +
      "<span>" + esc(a.readTime + " " + t("common.minRead")) + "</span>" +
      "</div>" +
      '<h3 class="article-card__title"><a href="article.html?slug=' + encodeURIComponent(a.slug) + '">' + esc(t(a.title)) + "</a></h3>" +
      '<p class="card__text">' + esc(t(a.excerpt)) + "</p>" +
      '<span class="link-arrow" aria-hidden="true">' + esc(t("cta.readMore")) + " " + Chanos.icon("arrowRight", "icon--sm") + "</span>" +
      "</div></article>"
    );
  }
  Chanos.renderArticleCard = renderArticleCard;

  function renderAccordion(items, container) {
    if (!container) return;
    var uid = container.id || "acc-" + Math.random().toString(36).slice(2, 6);
    container.innerHTML = items.map(function (item, i) {
      var open = i === 0;
      var btnId = uid + "-btn-" + i;
      var panelId = uid + "-panel-" + i;
      return (
        (item.todo ? "<!-- TODO: konfirmasi jawaban FAQ ini dengan owner Chanos Bandeng Presto -->" : "") +
        '<div class="accordion__item' + (open ? " is-open" : "") + '">' +
        '<h3 class="accordion__heading">' +
        '<button type="button" class="accordion__trigger" id="' + btnId + '" aria-expanded="' + (open ? "true" : "false") + '" aria-controls="' + panelId + '">' +
        "<span>" + esc(t(item.q)) + "</span>" +
        '<span class="accordion__icon" aria-hidden="true"></span>' +
        "</button></h3>" +
        '<div class="accordion__panel" id="' + panelId + '" role="region" aria-labelledby="' + btnId + '">' +
        '<div><div class="accordion__content"><p>' + esc(t(item.a)) + "</p></div></div>" +
        "</div></div>"
      );
    }).join("");

    container.querySelectorAll(".accordion__trigger").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var itemEl = btn.closest(".accordion__item");
        var isOpen = itemEl.classList.contains("is-open");
        itemEl.classList.toggle("is-open", !isOpen);
        btn.setAttribute("aria-expanded", !isOpen ? "true" : "false");
      });
    });
  }
  Chanos.renderAccordion = renderAccordion;

  /* ---------- Product Quick-View Modal ---------- */
  function openProductModal(id) {
    var p = findProduct(id);
    if (!p) return;
    var modal = document.getElementById("detail-modal");
    var body = document.getElementById("detail-modal-body");
    modal.classList.remove("modal--sm");

    var imgs = p.images || [];
    var mainImg = imgs[0] || {};
    var added = hasInBasket(p.id);

    body.innerHTML =
      '<div class="qv-grid" style="display:grid;gap:var(--sp-6);grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));align-items:start">' +
      "<div>" +
      '<div class="media media--4x5" style="border-radius:var(--r-md);cursor:zoom-in;' + (mainImg.lqip ? "background-image:url('" + esc(mainImg.lqip) + "')" : "") + '" data-qv-zoom="0">' +
      '<img id="qv-main-img" src="' + esc(mainImg.src) + '" alt="' + esc(t(mainImg.alt)) + '" width="' + (mainImg.w || 800) + '" height="' + (mainImg.h || 1000) + '" />' +
      "</div>" +
      (imgs.length > 1
        ? '<div class="cluster" style="margin-top:var(--sp-3)">' +
          imgs.map(function (im, idx) {
            return (
              '<button type="button" data-qv-thumb="' + idx + '" aria-label="View photo ' + (idx + 1) + '" style="width:62px;height:62px;border-radius:10px;overflow:hidden;border:2px solid ' +
              (idx === 0 ? "var(--c-chili-600)" : "var(--border)") + '">' +
              '<img src="' + esc(im.small || im.src) + '" alt="" style="width:100%;height:100%;object-fit:cover" /></button>'
            );
          }).join("") +
          "</div>"
        : "") +
      "</div>" +
      '<div class="stack">' +
      '<div class="eyebrow mb-0">' + esc(t(p.subtitle)) + "</div>" +
      '<h2 id="detail-modal-title" style="font-size:var(--fs-2xl);margin-top:4px">' + esc(t(p.name)) + "</h2>" +
      "<p>" + esc(t(p.description)) + "</p>" +
      (p.ingredients
        ? '<div class="notice">' + Chanos.icon("leaf") + "<div><strong>" + esc(t("common.ingredients")) + ":</strong> " + esc(t(p.ingredients)) + "</div></div>"
        : "") +
      '<div><h3 style="font-size:var(--fs-sm);font-family:var(--font-body);text-transform:uppercase;letter-spacing:.1em;color:var(--c-sea-600)">' + esc(t("common.specs")) + "</h3>" +
      '<dl style="display:grid;gap:8px;margin:0">' +
      (p.specs || []).map(function (s) {
        return (
          '<div style="display:flex;justify-content:space-between;gap:12px;padding-bottom:6px;border-bottom:1px dashed var(--border);font-size:var(--fs-sm)">' +
          '<dt style="color:var(--text-soft)">' + esc(t(s.label)) + "</dt>" +
          '<dd style="margin:0;font-weight:700;text-align:right">' + esc(t(s.value)) + "</dd></div>"
        );
      }).join("") +
      "</dl></div>" +
      (p.serving && p.serving.length
        ? '<div><h3 style="font-size:var(--fs-sm);font-family:var(--font-body);text-transform:uppercase;letter-spacing:.1em;color:var(--c-sea-600)">' + esc(t("common.serving")) + "</h3>" +
          '<div class="cluster">' +
          p.serving.map(function (sv) { return '<span class="chip">' + esc(t(sv)) + "</span>"; }).join("") +
          "</div></div>"
        : "") +
      '<div class="cluster" style="padding-top:var(--sp-3)">' +
      '<button type="button" class="btn ' + (added ? "is-added" : "btn--primary") + '" data-add-inquiry="' + esc(p.id) + '">' +
      Chanos.icon(added ? "check" : "plus", "icon--sm") +
      "<span>" + esc(added ? t("cta.added") : p.comingSoon ? t("cta.notifyMe") : t("cta.addInquiry")) + "</span></button>" +
      '<a class="btn btn--outline" target="_blank" rel="noopener noreferrer" href="' +
      esc(buildWaUrl("Hi Chanos team, I'd like to inquire about " + t(p.name) + ".")) + '">' +
      Chanos.icon("whatsapp", "icon--sm") + "<span>" + esc(t("cta.inquire")) + "</span></a>" +
      "</div></div></div>";

    observeMedia(body);

    var currentIdx = 0;
    body.querySelectorAll("[data-qv-thumb]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        currentIdx = Number(btn.getAttribute("data-qv-thumb")) || 0;
        var im = imgs[currentIdx];
        var mainEl = document.getElementById("qv-main-img");
        mainEl.src = im.src;
        mainEl.alt = t(im.alt);
        body.querySelector("[data-qv-zoom]").setAttribute("data-qv-zoom", String(currentIdx));
        body.querySelectorAll("[data-qv-thumb]").forEach(function (b, idx) {
          b.style.borderColor = idx === currentIdx ? "var(--c-chili-600)" : "var(--border)";
        });
      });
    });
    var zoomEl = body.querySelector("[data-qv-zoom]");
    if (zoomEl && !p.comingSoon) {
      zoomEl.addEventListener("click", function () {
        openLightbox(
          imgs.map(function (im) { return { src: im.src, caption: t(im.alt) }; }),
          currentIdx
        );
      });
    }
    openOverlay(modal, ".modal__close");
  }
  Chanos.openProductModal = openProductModal;

  /* ---------- Certification Modal ---------- */
  function openCertModal(certId) {
    var c = (DATA.certifications || []).find(function (x) { return x.id === certId; });
    if (!c) return;
    var modal = document.getElementById("detail-modal");
    var body = document.getElementById("detail-modal-body");
    modal.classList.add("modal--sm");

    body.innerHTML =
      "<!-- TODO: ganti gambar placeholder sertifikat di /data/certifications.js dengan scan asli -->" +
      '<div class="stack">' +
      '<div class="cluster"><span class="chip">' + esc(c.code) + '</span><span class="todo-flag">' + esc(t("common.placeholder")) + "</span></div>" +
      '<h2 id="detail-modal-title" style="font-size:var(--fs-xl)">' + esc(t(c.name)) + "</h2>" +
      '<p class="text-sm" style="color:var(--text-soft)"><strong>' + (currentLang === "id" ? "Penerbit:" : "Issuing authority:") + "</strong> " + esc(t(c.issuer)) + "</p>" +
      '<div style="border-radius:var(--r-md);overflow:hidden;border:1px solid var(--border)">' +
      '<img src="' + esc(c.image) + '" alt="' + esc(t(c.name)) + ' placeholder document" width="900" height="640" />' +
      "</div>" +
      '<div class="notice">' + Chanos.icon("shieldCheck") +
      "<div><strong>" + (currentLang === "id" ? "Artinya bagi buyer:" : "Why it matters to buyers:") + "</strong> " + esc(t(c.buyerValue)) + "</div></div>" +
      '<a class="btn btn--wa btn--block" target="_blank" rel="noopener noreferrer" href="' +
      esc(buildWaUrl("Hi Chanos team, may we request verification details for your " + c.code + " certification as part of our buyer onboarding?")) + '">' +
      Chanos.icon("whatsapp") + "<span>" + (currentLang === "id" ? "Minta Dokumen via WhatsApp" : "Request Document Copy via WhatsApp") + "</span></a>" +
      "</div>";

    openOverlay(modal, ".modal__close");
  }
  Chanos.openCertModal = openCertModal;

  /* ---------- Lightbox ---------- */
  var lbItems = [];
  var lbIndex = 0;

  function renderLightboxSlide() {
    if (!lbItems.length) return;
    var item = lbItems[lbIndex];
    var img = document.getElementById("lb-img");
    var cap = document.getElementById("lb-cap");
    img.src = item.src;
    img.alt = item.caption || "";
    cap.textContent = (item.caption || "") + (lbItems.length > 1 ? "  (" + (lbIndex + 1) + " / " + lbItems.length + ")" : "");
    document.getElementById("lb-prev").hidden = lbItems.length <= 1;
    document.getElementById("lb-next").hidden = lbItems.length <= 1;
  }

  function openLightbox(items, startIndex) {
    lbItems = items || [];
    lbIndex = startIndex || 0;
    renderLightboxSlide();
    openOverlay(document.getElementById("lightbox-modal"), ".modal__close");
  }
  Chanos.openLightbox = openLightbox;

  /* ---------- Scroll Reveal & Number Counters ---------- */
  function initReveals(root) {
    var nodes = (root || document).querySelectorAll("[data-reveal]:not(.is-visible)");
    if (!nodes.length) return;
    if (REDUCED_MOTION || !("IntersectionObserver" in window)) {
      nodes.forEach(function (n) { n.classList.add("is-visible"); });
      return;
    }
    var vh = window.innerHeight || 800;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.04, rootMargin: "40px 0px 80px 0px" });
    nodes.forEach(function (n) {
      var rect = n.getBoundingClientRect();
      if (rect.top < vh * 1.15) {
        n.classList.add("is-visible");
      } else {
        io.observe(n);
      }
    });
  }
  Chanos.initReveals = initReveals;

  function initCounters(root) {
    var nodes = (root || document).querySelectorAll("[data-count]:not([data-counted])");
    if (!nodes.length) return;
    function runCounter(el) {
      el.setAttribute("data-counted", "1");
      var target = parseFloat(el.getAttribute("data-count"));
      var suffix = el.getAttribute("data-suffix") || "";
      if (isNaN(target) || REDUCED_MOTION) {
        el.textContent = target + suffix;
        return;
      }
      var dur = 1100;
      var start = performance.now();
      function tick(now) {
        var p = Math.min(1, (now - start) / dur);
        var eased = 1 - Math.pow(1 - p, 3);
        var val = Math.round(target * eased);
        el.textContent = val + suffix;
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }
    if (!("IntersectionObserver" in window)) {
      nodes.forEach(runCounter);
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          runCounter(e.target);
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.35 });
    nodes.forEach(function (n) { io.observe(n); });
  }
  Chanos.initCounters = initCounters;

  /* ---------- Delegated Click & Scroll Handlers ---------- */
  function bindGlobalEvents() {
    document.addEventListener("click", function (e) {
      var langBtn = e.target.closest("[data-lang-btn]");
      if (langBtn) {
        setLang(langBtn.getAttribute("data-lang-btn"));
        return;
      }
      var openBsk = e.target.closest("[data-open-basket]");
      if (openBsk) {
        openBasketDrawer();
        return;
      }
      var addBtn = e.target.closest("[data-add-inquiry]");
      if (addBtn) {
        var pid = addBtn.getAttribute("data-add-inquiry");
        if (hasInBasket(pid)) {
          openBasketDrawer();
        } else {
          addToBasket(pid);
        }
        return;
      }
      var rmBtn = e.target.closest("[data-basket-remove]");
      if (rmBtn) {
        removeFromBasket(rmBtn.getAttribute("data-basket-remove"));
        showToast(t("basket.removedToast"));
        return;
      }
      var qvBtn = e.target.closest("[data-quick-view]");
      if (qvBtn) {
        openProductModal(qvBtn.getAttribute("data-quick-view"));
        return;
      }
      var certBtn = e.target.closest("[data-cert-modal]");
      if (certBtn) {
        openCertModal(certBtn.getAttribute("data-cert-modal"));
        return;
      }
      var closeBtn = e.target.closest("[data-close-overlay]");
      if (closeBtn) {
        closeOverlay(closeBtn.closest(".modal, .side-drawer, .drawer-menu"));
        return;
      }
      var burger = e.target.closest("#menu-toggle");
      if (burger) {
        var dr = document.getElementById("mobile-drawer");
        burger.setAttribute("aria-expanded", "true");
        openOverlay(dr, ".drawer-menu__close");
        return;
      }
    });

    // Lightbox arrows & keyboard
    var prev = document.getElementById("lb-prev");
    var next = document.getElementById("lb-next");
    if (prev) prev.addEventListener("click", function () {
      lbIndex = (lbIndex - 1 + lbItems.length) % lbItems.length;
      renderLightboxSlide();
    });
    if (next) next.addEventListener("click", function () {
      lbIndex = (lbIndex + 1) % lbItems.length;
      renderLightboxSlide();
    });
    document.addEventListener("keydown", function (e) {
      var lb = document.getElementById("lightbox-modal");
      if (!lb || !lb.classList.contains("is-open") || lbItems.length <= 1) return;
      if (e.key === "ArrowLeft") { lbIndex = (lbIndex - 1 + lbItems.length) % lbItems.length; renderLightboxSlide(); }
      if (e.key === "ArrowRight") { lbIndex = (lbIndex + 1) % lbItems.length; renderLightboxSlide(); }
    });

    // Sticky header + scroll progress back-to-top + hero subtle parallax
    var header = document.getElementById("site-header");
    var toTop = document.getElementById("to-top");
    var ring = document.getElementById("to-top-ring");
    var heroMedia = document.querySelector("[data-hero-parallax]");
    var circumference = 125.6;

    function onScroll() {
      var y = window.scrollY || window.pageYOffset;
      if (header) header.classList.toggle("is-solid", y > 44);
      if (toTop) {
        toTop.classList.toggle("is-visible", y > 480);
        if (ring) {
          var max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
          var ratio = Math.min(1, Math.max(0, y / max));
          ring.style.strokeDashoffset = String(circumference * (1 - ratio));
        }
      }
      if (heroMedia && !REDUCED_MOTION && y < window.innerHeight) {
        heroMedia.style.transform = "translate3d(0," + Math.round(y * 0.2) + "px,0) scale(1.05)";
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (toTop) {
      toTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: REDUCED_MOTION ? "auto" : "smooth" });
      });
    }

    // Subtle cursor-aware magnetic buttons (desktop pointer only)
    if (!REDUCED_MOTION && window.matchMedia("(pointer: fine)").matches) {
      document.addEventListener("mousemove", function (e) {
        var btn = e.target.closest(".btn--magnetic");
        if (!btn) return;
        var r = btn.getBoundingClientRect();
        var dx = (e.clientX - (r.left + r.width / 2)) * 0.14;
        var dy = (e.clientY - (r.top + r.height / 2)) * 0.18;
        btn.style.setProperty("--mx", dx.toFixed(1) + "px");
        btn.style.setProperty("--my", dy.toFixed(1) + "px");
        btn.addEventListener("mouseleave", function () {
          btn.style.setProperty("--mx", "0px");
          btn.style.setProperty("--my", "0px");
        }, { once: true });
      });
    }

    // Update footer dynamic bits on lang change
    window.addEventListener("chanos:langchange", function () {
      var fh = document.getElementById("footer-hours");
      if (fh && DATA.site) fh.textContent = t(DATA.site.responseHours);
    });
  }

  /* ---------- Boot ---------- */
  function boot() {
    document.documentElement.lang = currentLang;
    mountShell();
    hydrateIcons(document);
    observeMedia(document);
    initReveals(document);
    initCounters(document);
    bindGlobalEvents();
    var yr = document.getElementById("year-now");
    if (yr) yr.textContent = String(new Date().getFullYear());
    // Dismiss initial loader quickly (< 400ms) if present
    var loader = document.getElementById("page-loader");
    if (loader) {
      setTimeout(function () { loader.classList.add("is-done"); }, REDUCED_MOTION ? 0 : 280);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
