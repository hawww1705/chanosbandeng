/* ==========================================================================
   PRODUCTS PAGE CONTROLLER — Category filter tabs, detailed SKU cards with
   gallery + lightbox, comparison matrix, and culinary pairing studio.
   ========================================================================== */
(function () {
  "use strict";

  var DATA = window.CHANOS || {};
  var Chanos = window.Chanos;
  var activeCat = "all";

  function renderProductsPage() {
    var t = Chanos.t;
    var esc = Chanos.esc;
    var P = DATA.pages && DATA.pages.products;
    if (!P) return;

    setText("prod-eyebrow", t(P.hero.eyebrow));
    setHtml("prod-title", t(P.hero.titleHtml));
    setText("prod-lead", t(P.hero.lead));

    renderCategoryTabs();
    renderSkuList();
    renderComparisonTable(P.comparison);
    renderPairingStudio(P.pairing);

    Chanos.observeMedia(document);
    Chanos.initReveals(document);
  }

  function renderCategoryTabs() {
    var wrap = document.getElementById("prod-filter-tabs");
    if (!wrap || !DATA.productCategories) return;
    wrap.innerHTML = DATA.productCategories.map(function (cat) {
      var sel = cat.id === activeCat;
      return (
        '<button type="button" role="tab" class="pill" aria-selected="' + (sel ? "true" : "false") + '" data-cat="' + Chanos.esc(cat.id) + '">' +
        Chanos.esc(Chanos.t(cat.label)) + "</button>"
      );
    }).join("");

    wrap.querySelectorAll("[data-cat]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeCat = btn.getAttribute("data-cat") || "all";
        renderCategoryTabs();
        renderSkuList();
      });
    });
  }

  function renderSkuList() {
    var t = Chanos.t;
    var esc = Chanos.esc;
    var listEl = document.getElementById("sku-list");
    if (!listEl || !DATA.products) return;

    var filtered = DATA.products.filter(function (p) {
      return activeCat === "all" || p.category === activeCat;
    });

    listEl.innerHTML = filtered.map(function (p) {
      var imgs = p.images || [];
      var img0 = imgs[0] || {};
      var added = Chanos.basket.has(p.id);
      var lqip = img0.lqip ? "background-image:url('" + esc(img0.lqip) + "')" : "";

      return (
        '<article class="sku-detail" id="' + esc(p.id) + '" data-reveal>' +
        '<div class="sku-gallery">' +
        '<div class="media sku-gallery__main" style="' + lqip + '" data-sku-zoom="' + esc(p.id) + '" data-img-idx="0">' +
        '<img id="main-img-' + esc(p.id) + '" src="' + esc(img0.src) + '" alt="' + esc(t(img0.alt)) + '" width="' + (img0.w || 800) + '" height="' + (img0.h || 900) + '" loading="lazy" decoding="async" />' +
        "</div>" +
        (imgs.length > 1
          ? '<div class="sku-gallery__thumbs">' +
            imgs.map(function (im, idx) {
              return (
                '<button type="button" class="sku-thumb' + (idx === 0 ? " is-active" : "") + '" data-sku-thumb="' + esc(p.id) + '" data-idx="' + idx + '" aria-label="Photo ' + (idx + 1) + '">' +
                '<img src="' + esc(im.small || im.src) + '" alt="" loading="lazy" /></button>'
              );
            }).join("") +
            "</div>"
          : "") +
        "</div>" +

        '<div class="stack">' +
        '<div class="cluster">' +
        (p.tags || []).map(function (tg, i) {
          return '<span class="' + (p.comingSoon ? "chip chip--amber" : i === 0 ? "chip" : "chip chip--chili") + '">' + esc(t(tg)) + "</span>";
        }).join("") +
        "</div>" +
        '<div class="text-xs" style="font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--c-sea-600)">' + esc(t(p.subtitle)) + "</div>" +
        '<h2 style="font-size:var(--fs-2xl);margin-top:2px">' + esc(t(p.name)) + "</h2>" +
        "<p>" + esc(t(p.description)) + "</p>" +
        (p.ingredients
          ? '<div class="notice">' + Chanos.icon("leaf") + "<div><strong>" + esc(t("common.ingredients")) + ":</strong> " + esc(t(p.ingredients)) + "</div></div>"
          : "") +
        '<dl class="sku-specs">' +
        (p.specs || []).map(function (sp) {
          return '<div class="sku-spec-item"><dt>' + esc(t(sp.label)) + "</dt><dd>" + esc(t(sp.value)) + "</dd></div>";
        }).join("") +
        "</dl>" +
        (p.serving && p.serving.length
          ? '<div><div class="text-xs" style="font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--c-sea-700);margin-bottom:8px">' + esc(t("common.serving")) + "</div>" +
            '<div class="cluster">' + p.serving.map(function (sv) { return '<span class="chip chip--outline">' + esc(t(sv)) + "</span>"; }).join("") + "</div></div>"
          : "") +
        '<div class="cluster" style="padding-top:var(--sp-3)">' +
        '<button type="button" class="btn ' + (added ? "is-added" : "btn--primary") + '" data-add-inquiry="' + esc(p.id) + '">' +
        Chanos.icon(added ? "check" : "plus", "icon--sm") +
        "<span>" + esc(added ? t("cta.added") : p.comingSoon ? t("cta.notifyMe") : t("cta.addInquiry")) + "</span></button>" +
        '<a class="btn btn--wa" target="_blank" rel="noopener noreferrer" href="' +
        esc(Chanos.buildWaUrl("Hi Chanos team, I'd like specifications and MOQ details for " + t(p.name) + ".")) + '">' +
        Chanos.icon("whatsapp", "icon--sm") + "<span>" + esc(t("cta.inquire")) + "</span></a>" +
        "</div></div></article>"
      );
    }).join("");

    // Bind thumbnail switcher & lightbox zoom
    listEl.querySelectorAll("[data-sku-thumb]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var pid = btn.getAttribute("data-sku-thumb");
        var idx = Number(btn.getAttribute("data-idx")) || 0;
        var prod = DATA.products.find(function (x) { return x.id === pid; });
        if (!prod || !prod.images[idx]) return;
        var mainImg = document.getElementById("main-img-" + pid);
        mainImg.src = prod.images[idx].src;
        mainImg.alt = t(prod.images[idx].alt);
        var zoomWrap = listEl.querySelector('[data-sku-zoom="' + pid + '"]');
        if (zoomWrap) zoomWrap.setAttribute("data-img-idx", String(idx));
        listEl.querySelectorAll('[data-sku-thumb="' + pid + '"]').forEach(function (b, i) {
          b.classList.toggle("is-active", i === idx);
        });
      });
    });

    listEl.querySelectorAll("[data-sku-zoom]").forEach(function (wrap) {
      wrap.addEventListener("click", function () {
        var pid = wrap.getAttribute("data-sku-zoom");
        var idx = Number(wrap.getAttribute("data-img-idx")) || 0;
        var prod = DATA.products.find(function (x) { return x.id === pid; });
        if (!prod || prod.comingSoon) return;
        Chanos.openLightbox(
          prod.images.map(function (im) { return { src: im.src, caption: t(im.alt) }; }),
          idx
        );
      });
    });

    Chanos.observeMedia(listEl);
    listEl.querySelectorAll("[data-reveal]").forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  function renderComparisonTable(comp) {
    var t = Chanos.t;
    var esc = Chanos.esc;
    setText("comp-eyebrow", t(comp.eyebrow));
    setHtml("comp-title", t(comp.titleHtml));
    setText("comp-footnote", t(comp.footnote));

    var table = document.getElementById("compare-table");
    if (!table) return;
    table.innerHTML =
      "<thead><tr>" +
      comp.columns.map(function (c) { return '<th scope="col">' + esc(t(c.label)) + "</th>"; }).join("") +
      "</tr></thead><tbody>" +
      comp.rows.map(function (r) {
        return (
          "<tr>" +
          "<td>" + esc(r.sku) + "</td>" +
          "<td>" + esc(t(r.form)) + "</td>" +
          "<td>" + esc(t(r.flavour)) + "</td>" +
          "<td>" + esc(t(r.weight)) + "</td>" +
          "<td>" + esc(t(r.storage)) + "</td>" +
          "<td>" + esc(t(r.shelf)) + "</td>" +
          "<td>" + esc(t(r.pack)) + "</td>" +
          "</tr>"
        );
      }).join("") +
      "</tbody>";
  }

  function renderPairingStudio(pair) {
    var t = Chanos.t;
    var esc = Chanos.esc;
    setText("pair-eyebrow", t(pair.eyebrow));
    setHtml("pair-title", t(pair.titleHtml));
    setText("pair-lead", t(pair.lead));

    var grid = document.getElementById("pairing-grid");
    if (!grid) return;
    grid.innerHTML = pair.ideas.map(function (idea, idx) {
      return (
        '<article class="card card--hover pairing-card" data-reveal style="--reveal-i:' + idx + '">' +
        '<div class="media">' +
        '<img src="' + esc(idea.image) + '" alt="' + esc(t(idea.title)) + '" width="800" height="550" loading="lazy" decoding="async" />' +
        "</div>" +
        '<div class="card__body">' +
        '<span class="chip" style="align-self:flex-start">' + esc(t(idea.tag)) + "</span>" +
        '<h3 class="card__title">' + esc(t(idea.title)) + "</h3>" +
        '<p class="card__text">' + esc(t(idea.desc)) + "</p>" +
        '<div class="pairing-card__pair">' + Chanos.icon("flame", "icon--sm") + "<span>Best with: " + esc(idea.pairing) + "</span></div>" +
        "</div></article>"
      );
    }).join("");
  }

  function setText(id, val) { var el = document.getElementById(id); if (el) el.textContent = val; }
  function setHtml(id, val) { var el = document.getElementById(id); if (el) el.innerHTML = val; }

  function init() {
    renderProductsPage();
    window.addEventListener("chanos:langchange", renderProductsPage);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
