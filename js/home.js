/* ==========================================================================
   HOME PAGE CONTROLLER (REDESIGNED) — Drives Bento Hero, Raw vs Presto
   Trade Duel, B2B Channel Switcher, Before/After + Milkfish Anatomy,
   Vertical Pond-to-Port Expedition, Serving Finishes + Nutrition,
   Dual-Sambal Heat Meter, Quick B2B Brief Builder, Journal & FAQ.
   ========================================================================== */
(function () {
  "use strict";

  var DATA = window.CHANOS || {};
  var Chanos = window.Chanos;
  var activeStageIndex = 0;
  var activeChannelIndex = 0;
  var activePinIndex = 0;
  var activeFinishIndex = 0;

  function renderAllHome() {
    var t = Chanos.t;
    var esc = Chanos.esc;
    var lang = Chanos.getLang();
    var H = DATA.home;
    if (!H) return;

    /* 1. Bento Hero + Cert Strip + Ticker */
    setText("hero-eyebrow", t(H.hero.eyebrow));
    setText("hero-promise-text", t(H.hero.brandPromise));
    setHtml("hero-title", t(H.hero.titleHtml));
    setText("hero-sub", t(H.hero.subtitle));
    setText("hero-cert-label", t(H.hero.certLabel));
    setText("bento-badge-left", lang === "id" ? "Duri 100% Lunak" : "100% Edible Soft Bone");
    setText("bento-badge-right", lang === "id" ? "Siap Saji 4 Menit" : "4-Min Finish");
    setText("bento-sambal-left", lang === "id" ? "2 Sambal" : "2 Sambals");

    var heroCertStrip = document.getElementById("hero-cert-badges");
    if (heroCertStrip) {
      heroCertStrip.innerHTML = (DATA.certifications || []).map(function (c) {
        return (
          '<button type="button" class="cert-pill" data-cert-modal="' + esc(c.id) + '">' +
          Chanos.icon("shieldCheck") + "<span>" + esc(c.code) + "</span></button>"
        );
      }).join("");
    }

    var tickerTrack = document.getElementById("ticker-track");
    if (tickerTrack && H.ticker) {
      var items = H.ticker.concat(H.ticker);
      tickerTrack.innerHTML = items.map(function (item) {
        return '<span class="ticker-bar__item"><span class="ticker-bar__dot" aria-hidden="true"></span>' + esc(t(item)) + "</span>";
      }).join("");
    }

    var passTitle = document.getElementById("passport-title");
    var passList = document.getElementById("passport-list");
    if (passTitle) passTitle.textContent = lang === "id" ? "Paspor Ekspor" : "Batch Passport";
    if (passList) {
      var rows = lang === "id"
        ? [
            ["Asal", "Semarang, ID"],
            ["Beku", "-18°C · 6 Bln"],
            ["Isi Kotak", "Ikan + 2 Sambal"],
            ["Model", "B2B · MOQ"]
          ]
        : [
            ["Origin", "Semarang, ID"],
            ["Storage", "-18°C · 6 Mo."],
            ["Inside Box", "Fish + 2 Sambals"],
            ["Model", "B2B · MOQ"]
          ];
      passList.innerHTML = rows.map(function (r) {
        return "<li><span>" + esc(r[0]) + "</span><strong>" + esc(r[1]) + "</strong></li>";
      }).join("");
    }

    /* 2. Animated Stats Band */
    var statsEl = document.getElementById("stats-grid");
    if (statsEl && DATA.site && DATA.site.stats) {
      statsEl.innerHTML = DATA.site.stats.map(function (st, idx) {
        var numHtml = st.text
          ? "<span>" + esc(st.text) + "</span>"
          : '<span data-count="' + st.value + '" data-suffix="' + esc(st.suffix || "") + '">' + st.value + esc(st.suffix || "") + "</span>" +
            (st.unit ? '<span class="stat-item__unit">' + esc(t(st.unit)) + "</span>" : "");
        return (
          '<div class="stat-item" data-reveal style="--reveal-i:' + idx + '">' +
          '<div class="stat-item__icon">' + Chanos.icon(st.icon) + "</div>" +
          '<div><div class="stat-item__num">' + numHtml + '</div><div class="stat-item__label">' + esc(t(st.label)) + "</div></div></div>"
        );
      }).join("");
    }

    /* 3. Raw vs. Presto Trade Duel + Buyer Channel Switcher */
    setHead("why", H.why);
    var duelWrap = document.getElementById("trade-duel");
    if (duelWrap) {
      duelWrap.innerHTML =
        '<article class="duel-card duel-card--raw" data-reveal="left">' +
        '<div><h3>' + esc(t(H.why.duelLeftTitle)) + '</h3><div class="duel-sub">' + esc(t(H.why.duelLeftSub)) + "</div></div>" +
        '<ul class="duel-list">' +
        H.why.duelLeftItems.map(function (it) {
          return "<li>" + Chanos.icon("x", "icon--sm") + "<span>" + esc(t(it)) + "</span></li>";
        }).join("") +
        "</ul></article>" +
        '<article class="duel-card duel-card--presto" data-reveal="right">' +
        '<div><h3>' + esc(t(H.why.duelRightTitle)) + '</h3><div class="duel-sub">' + esc(t(H.why.duelRightSub)) + "</div></div>" +
        '<ul class="duel-list">' +
        H.why.duelRightItems.map(function (it) {
          return "<li>" + Chanos.icon("check", "icon--sm") + "<span>" + esc(t(it)) + "</span></li>";
        }).join("") +
        "</ul></article>";
    }
    setText("channel-label", t(H.why.channelsTitle));
    renderChannelSwitcher();

    /* 4. Interactive Product Science: Before/After + Anatomy Explorer */
    setHead("educate", H.educate, H.educate.intro);
    setText("ba-before-label", t(H.educate.beforeLabel));
    setText("ba-after-label", t(H.educate.afterLabel));
    setText("ba-before-note", t(H.educate.beforeNote));
    setText("ba-after-note", t(H.educate.afterNote));
    setText("ba-hint", t(H.educate.sliderHint));
    setText("anatomy-title", t(H.educate.anatomyTitle));
    renderAnatomyExplorer();

    /* 5. Vertical Pond-to-Port Expedition */
    setHead("pond", H.pondToPort);
    renderPondExpedition();

    /* 6. Serving Finishes + Nutrition Highlights */
    setHead("serving", H.servingFinishes);
    renderServingStudio();

    setText("nutrition-title-sm", t(H.nutrition.titleHtml));
    var nutriGrid = document.getElementById("nutrition-grid");
    var nutriNote = document.getElementById("nutrition-disclaimer");
    if (nutriGrid) {
      nutriGrid.innerHTML = H.nutrition.items.map(function (it, idx) {
        return (
          "<!-- TODO: verifikasi dengan data lab / ahli gizi untuk klaim & angka " + esc(it.id) + " -->" +
          '<article class="card card--hover nutri-card" data-reveal style="--reveal-i:' + idx + '">' +
          '<div class="nutri-card__top">' +
          '<div class="nutri-card__icon">' + Chanos.icon(it.icon) + "</div>" +
          '<span class="chip">' + esc(t(it.badge)) + "</span>" +
          "</div>" +
          "<!-- TODO: verifikasi dengan data lab / ahli gizi sebelum mencantumkan angka gram/mg spesifik -->" +
          '<div class="nutri-card__metric">' + esc(t(it.metricText)) + "</div>" +
          "<h3>" + esc(t(it.title)) + "</h3>" +
          "<p>" + esc(t(it.text)) + "</p></article>"
        );
      }).join("");
    }
    if (nutriNote) {
      nutriNote.innerHTML = Chanos.icon("info") + "<div>" + esc(t(H.nutrition.disclaimer)) + "</div>";
    }

    /* 7. Product Showcase + Dual-Sambal Heat Meter */
    setText("home-products-eyebrow", lang === "id" ? "Katalog Ekspor Kami" : "Export Product Range");
    setHtml(
      "home-products-title",
      lang === "id"
        ? "Bandeng Presto utuh &amp; pasangan <em>sambal khas</em>."
        : "Whole soft-bone milkfish &amp; <em>artisanal sambals</em>."
    );
    setText(
      "home-products-lead",
      lang === "id"
        ? "Seluruh varian dipesan via inquiry B2B — tambahkan ke Keranjang Inquiry untuk menerima penawaran sesuai volume dan negara tujuan."
        : "All SKUs are inquiry-based for B2B buyers — inspect specs or add items to your Inquiry Basket."
    );
    var prodGrid = document.getElementById("home-products-grid");
    if (prodGrid && DATA.products) {
      prodGrid.innerHTML = DATA.products.map(function (p) { return Chanos.renderProductCard(p); }).join("");
    }

    if (H.sambalMeter) {
      setText("sambal-meter-eyebrow", t(H.sambalMeter.eyebrow));
      setText("sambal-meter-title", t(H.sambalMeter.title));
      var smGrid = document.getElementById("sambal-meter-grid");
      if (smGrid) {
        smGrid.innerHTML = H.sambalMeter.cards.map(function (sc) {
          return (
            '<div class="sambal-meter-card">' +
            '<div class="cluster" style="justify-content:space-between"><strong style="font-size:var(--fs-lg);font-family:var(--font-display)">' + esc(sc.name) + '</strong><span class="chip chip--chili">' + esc(t(sc.heatLabel)) + "</span></div>" +
            '<div class="heat-bar" aria-hidden="true"><div class="heat-bar__fill" style="width:' + sc.heat + '"></div></div>' +
            '<div class="text-xs" style="color:var(--c-sea-700);font-weight:700">' + esc(t(sc.ingredients)) + "</div>" +
            '<p class="text-sm mb-0" style="color:var(--text-soft)">' + esc(t(sc.note)) + "</p></div>"
          );
        }).join("");
      }
    }

    /* 8. Certifications + Export Readiness Map */
    setText("home-certs-eyebrow", lang === "id" ? "Kepatuhan & Jaminan Mutu" : "Compliance Dossier");
    setHtml(
      "home-certs-title",
      lang === "id"
        ? "Lima standar resmi <em>keamanan pangan &amp; Halal</em> Indonesia."
        : "Five Indonesian <em>food, fishery &amp; Halal</em> credentials."
    );
    setText(
      "home-certs-lead",
      lang === "id"
        ? "Klik setiap sertifikat untuk membaca arti pentingnya bagi importir serta melihat slot dokumen resmi."
        : "Click any credential card to inspect importer value and view our certificate document placeholder."
    );
    var certGrid = document.getElementById("home-certs-grid");
    if (certGrid && DATA.certifications) {
      certGrid.innerHTML = DATA.certifications.map(function (c, i) {
        return (
          '<button type="button" class="card card--hover cert-card" data-cert-modal="' + esc(c.id) + '" data-reveal style="--reveal-i:' + i + '">' +
          '<div class="cert-card__head"><span class="cert-card__badge">' + esc(c.code) + '</span><span class="cert-card__icon">' + Chanos.icon(c.icon || "shieldCheck") + "</span></div>" +
          '<div class="text-xs" style="font-weight:700;color:var(--c-sea-600)">' + esc(t(c.name)) + "</div>" +
          '<p class="card__text">' + esc(t(c.buyerValue)) + "</p>" +
          '<span class="link-arrow" style="margin-top:auto">' + (lang === "id" ? "Lihat detail" : "Inspect credential") + " " + Chanos.icon("arrowRight", "icon--sm") + "</span></button>"
        );
      }).join("");
    }

    setHead("export", H.exportReadiness);
    var mapOrigin = document.getElementById("map-origin-chip");
    if (mapOrigin) mapOrigin.innerHTML = Chanos.icon("mapPin", "icon--sm") + "<span>" + esc(t(H.exportReadiness.originLabel)) + "</span>";
    setText("map-disclaimer", t(H.exportReadiness.mapDisclaimer));
    setText("pack-layers-title", t(H.exportReadiness.packLayersTitle));
    var expPillars = document.getElementById("export-pillars");
    if (expPillars && H.exportReadiness.packLayers) {
      expPillars.innerHTML = H.exportReadiness.packLayers.map(function (pl, idx) {
        return (
          '<div class="hotspot-item" data-reveal style="--reveal-i:' + idx + '">' +
          '<div class="hotspot-item__num">' + esc(pl.layer) + "</div>" +
          "<div><h3>" + esc(t(pl.title)) + "</h3><p>" + esc(t(pl.text)) + "</p></div></div>"
        );
      }).join("");
    }

    /* 9. Order Roadmap + Quick B2B Brief Builder */
    setHead("order", H.orderSteps);
    var orderEl = document.getElementById("order-timeline");
    if (orderEl) {
      orderEl.innerHTML = H.orderSteps.steps.map(function (s, idx) {
        return (
          '<article class="order-step" data-reveal style="--reveal-i:' + idx + '">' +
          '<div class="order-step__head"><span class="order-step__num">' + esc(s.num) + '</span><span class="order-step__icon">' + Chanos.icon(s.icon, "icon--lg") + "</span></div>" +
          "<h3>" + esc(t(s.title)) + "</h3><p>" + esc(t(s.text)) + "</p></article>"
        );
      }).join("");
    }
    setText("qb-title", lang === "id" ? "Susun Inquiry Kilat B2B" : "Quick B2B Brief Builder");
    setText("qb-sub", lang === "id" ? "Pilih profil Anda dan langsung buka pesan terstruktur di WhatsApp:" : "Pick your profile to pre-fill a structured WhatsApp inquiry:");
    setText("qb-lbl-channel", lang === "id" ? "Segmen Pembeli" : "Buyer Segment");
    setText("qb-lbl-volume", lang === "id" ? "Estimasi Volume" : "Estimated Volume");
    setText("qb-lbl-country", lang === "id" ? "Negara Tujuan" : "Destination Country");
    setText("qb-btn-text", lang === "id" ? "Kirim Brief via WhatsApp" : "Send Brief via WhatsApp");

    /* 10. Journal + FAQ + Closing Banner */
    setText("home-journal-eyebrow", lang === "id" ? "Jurnal Edukasi B2B" : "B2B Knowledge Journal");
    setHtml("home-journal-title", lang === "id" ? "Sains presto, rantai dingin &amp; <em>ide penyajian</em>." : "Presto food science, cold chain &amp; <em>menu ideas</em>.");
    setText("home-journal-lead", lang === "id" ? "Panduan teknis dan kuliner bagi importir, tim QA, dan dapur profesional." : "Educational briefings written for seafood buyers, QA teams, and culinary operators.");
    var journalGrid = document.getElementById("home-journal-grid");
    if (journalGrid && DATA.articles) {
      var latest = DATA.articles.slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; }).slice(0, 3);
      journalGrid.innerHTML = latest.map(function (a) { return Chanos.renderArticleCard(a); }).join("");
    }

    setText("home-faq-eyebrow", lang === "id" ? "Tanya Jawab B2B" : "Buyer & Importer FAQ");
    setHtml("home-faq-title", lang === "id" ? "Jawaban seputar <em>MOQ, pengemasan &amp; ekspor</em>." : "Key answers on <em>MOQ, packaging &amp; cold-chain export</em>.");
    setText("home-faq-lead", lang === "id" ? "Punya syarat khusus dari otoritas pelabuhan Anda? Hubungi kami langsung via WhatsApp." : "Have a port-specific question? Reach our Semarang desk directly via WhatsApp.");
    Chanos.renderAccordion(DATA.faqs || [], document.getElementById("home-faq-list"));

    setText("closing-eyebrow", t(H.closingCta.eyebrow));
    setHtml("closing-title", t(H.closingCta.titleHtml));
    setText("closing-text", t(H.closingCta.text));

    Chanos.observeMedia(document);
    Chanos.initReveals(document);
    Chanos.initCounters(document);
  }

  function setText(id, val) { var el = document.getElementById(id); if (el) el.textContent = val; }
  function setHtml(id, val) { var el = document.getElementById(id); if (el) el.innerHTML = val; }
  function setHead(prefix, obj, customLead) {
    if (obj.eyebrow) setText(prefix + "-eyebrow", Chanos.t(obj.eyebrow));
    if (obj.titleHtml) setHtml(prefix + "-title", Chanos.t(obj.titleHtml));
    if (customLead || obj.lead) setText(prefix + "-lead", Chanos.t(customLead || obj.lead));
  }

  /* ---------- Channel Switcher ---------- */
  function renderChannelSwitcher() {
    var channels = (DATA.home && DATA.home.why && DATA.home.why.channels) || [];
    var tabsEl = document.getElementById("channel-tabs");
    var panelEl = document.getElementById("channel-panel");
    if (!tabsEl || !panelEl || !channels.length) return;

    tabsEl.innerHTML = channels.map(function (ch, idx) {
      var sel = idx === activeChannelIndex;
      return (
        '<button type="button" role="tab" class="pill" aria-selected="' + (sel ? "true" : "false") + '" data-channel-idx="' + idx + '">' +
        Chanos.icon(ch.icon, "icon--sm") + " <span>" + Chanos.esc(Chanos.t(ch.tab)) + "</span></button>"
      );
    }).join("");

    var ch = channels[activeChannelIndex];
    panelEl.innerHTML =
      "<div>" +
      '<span class="chip" style="margin-bottom:10px">' + Chanos.esc(Chanos.t(ch.tab)) + "</span>" +
      "<h3>" + Chanos.esc(Chanos.t(ch.headline)) + "</h3><p>" + Chanos.esc(Chanos.t(ch.desc)) + "</p></div>" +
      '<ul class="channel-bullets">' +
      ch.bullets.map(function (b) { return "<li>" + Chanos.icon("check", "icon--sm") + "<span>" + Chanos.esc(Chanos.t(b)) + "</span></li>"; }).join("") +
      "</ul>";

    tabsEl.querySelectorAll("[data-channel-idx]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeChannelIndex = Number(btn.getAttribute("data-channel-idx")) || 0;
        renderChannelSwitcher();
      });
    });
  }

  /* ---------- Milkfish Anatomy Explorer ---------- */
  function renderAnatomyExplorer() {
    var pins = (DATA.home && DATA.home.educate && DATA.home.educate.anatomyPins) || [];
    var pinsWrap = document.getElementById("anatomy-pins");
    var readout = document.getElementById("anatomy-readout");
    if (!pinsWrap || !readout || !pins.length) return;

    pinsWrap.innerHTML = pins.map(function (p, idx) {
      var sel = idx === activePinIndex;
      return (
        '<button type="button" class="anatomy-pin" style="left:' + p.x + ";top:" + p.y + '" aria-selected="' + (sel ? "true" : "false") + '" aria-label="' + Chanos.esc(Chanos.t(p.zone)) + '" data-pin-idx="' + idx + '">' +
        Chanos.esc(p.num) + "</button>"
      );
    }).join("");

    var active = pins[activePinIndex];
    readout.innerHTML = "<h3>0" + Chanos.esc(active.num) + " · " + Chanos.esc(Chanos.t(active.zone)) + "</h3><p>" + Chanos.esc(Chanos.t(active.detail)) + "</p>";

    pinsWrap.querySelectorAll("[data-pin-idx]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        activePinIndex = Number(btn.getAttribute("data-pin-idx")) || 0;
        renderAnatomyExplorer();
      });
    });
  }

  /* ---------- Vertical Pond-to-Port Expedition ---------- */
  function renderPondExpedition() {
    var stages = (DATA.home && DATA.home.pondToPort && DATA.home.pondToPort.stages) || [];
    var rail = document.getElementById("pond-rail");
    if (!rail || !stages.length) return;

    rail.innerHTML = stages.map(function (st, idx) {
      var sel = idx === activeStageIndex;
      return (
        '<button type="button" role="tab" class="exp-step" id="pond-tab-' + idx + '" aria-selected="' + (sel ? "true" : "false") + '" aria-controls="pond-panel" tabindex="' + (sel ? "0" : "-1") + '" data-pond-idx="' + idx + '">' +
        '<span class="exp-step__num">' + Chanos.esc(st.step) + "</span>" +
        '<span><span class="exp-step__name">' + Chanos.esc(Chanos.t(st.short)) + '</span><span class="exp-step__metric">' + Chanos.esc(Chanos.t(st.metric)) + "</span></span>" +
        Chanos.icon("chevronRight", "icon--sm") +
        "</button>"
      );
    }).join("");

    updatePondStageContent(false);

    rail.querySelectorAll("[data-pond-idx]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setPondStage(Number(btn.getAttribute("data-pond-idx")), true);
      });
    });

    rail.onkeydown = function (e) {
      if (e.key === "ArrowDown" || e.key === "ArrowRight") {
        e.preventDefault();
        setPondStage((activeStageIndex + 1) % stages.length, true, true);
      } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
        e.preventDefault();
        setPondStage((activeStageIndex - 1 + stages.length) % stages.length, true, true);
      }
    };
  }

  function setPondStage(idx, animate, focusTab) {
    var stages = (DATA.home && DATA.home.pondToPort && DATA.home.pondToPort.stages) || [];
    if (!stages[idx]) return;
    activeStageIndex = idx;

    document.querySelectorAll("[data-pond-idx]").forEach(function (b, i) {
      var active = i === idx;
      b.setAttribute("aria-selected", active ? "true" : "false");
      b.setAttribute("tabindex", active ? "0" : "-1");
      if (active && focusTab) b.focus();
    });
    updatePondStageContent(animate);
  }

  function updatePondStageContent(animate) {
    var stages = (DATA.home && DATA.home.pondToPort && DATA.home.pondToPort.stages) || [];
    var st = stages[activeStageIndex];
    if (!st) return;

    var bar = document.getElementById("pond-progress-bar");
    if (bar) bar.style.width = (((activeStageIndex + 1) / stages.length) * 100).toFixed(2) + "%";

    var mediaWrap = document.getElementById("pond-media");
    var img = document.getElementById("pond-img");
    var metric = document.getElementById("pond-metric");
    var panel = document.getElementById("pond-panel");
    if (panel) panel.setAttribute("aria-labelledby", "pond-tab-" + activeStageIndex);

    function apply() {
      if (img) { img.src = st.image; img.alt = Chanos.t(st.alt); }
      if (metric) metric.innerHTML = Chanos.icon(st.icon, "icon--sm") + "<span>" + Chanos.esc(Chanos.t(st.metric)) + "</span>";
      setText("pond-badge", Chanos.t(st.badge));
      setText("pond-stage-title", Chanos.t(st.title));
      setText("pond-stage-desc", Chanos.t(st.text));
    }

    if (animate && mediaWrap) {
      mediaWrap.classList.add("is-switching");
      setTimeout(function () {
        apply();
        mediaWrap.classList.remove("is-switching");
      }, 150);
    } else {
      apply();
    }
  }

  /* ---------- Interactive 3-Finish Serving Studio ---------- */
  function renderServingStudio() {
    var S = DATA.home && DATA.home.servingFinishes;
    var tabsEl = document.getElementById("serving-tabs");
    var gridEl = document.getElementById("serving-grid");
    if (!S || !tabsEl || !gridEl) return;

    tabsEl.innerHTML = S.tabs.map(function (tb, idx) {
      var sel = idx === activeFinishIndex;
      return (
        '<button type="button" role="tab" class="pill" aria-selected="' + (sel ? "true" : "false") + '" data-finish-idx="' + idx + '">' +
        Chanos.esc(Chanos.t(tb.tab)) + "</button>"
      );
    }).join("");

    var cur = S.tabs[activeFinishIndex];
    gridEl.innerHTML =
      '<div class="serving-media"><img src="' + Chanos.esc(cur.image) + '" alt="' + Chanos.esc(Chanos.t(cur.title)) + '" width="800" height="550" loading="lazy" decoding="async" /></div>' +
      '<div class="stack">' +
      '<div class="cluster"><span class="chip">' + Chanos.esc(Chanos.t(cur.time)) + '</span><span class="chip chip--chili">' + Chanos.esc(cur.sambal) + "</span></div>" +
      '<h3 style="font-size:var(--fs-2xl);margin:0">' + Chanos.esc(Chanos.t(cur.title)) + "</h3>" +
      "<p class=\"lead\" style=\"font-size:var(--fs-base);margin:0\">" + Chanos.esc(Chanos.t(cur.desc)) + "</p>" +
      '<div class="cluster"><a class="link-arrow" href="article.html?slug=how-to-serve-bandeng-presto-5-easy-recipes"><span>' +
      (Chanos.getLang() === "id" ? "Lihat 5 resep lengkap" : "Read all 5 serving recipes") + "</span> " + Chanos.icon("arrowRight", "icon--sm") + "</a></div>" +
      "</div>";

    tabsEl.querySelectorAll("[data-finish-idx]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeFinishIndex = Number(btn.getAttribute("data-finish-idx")) || 0;
        renderServingStudio();
      });
    });
  }

  function bindInteractiveWidgets() {
    var stages = (DATA.home && DATA.home.pondToPort && DATA.home.pondToPort.stages) || [];
    var prevBtn = document.getElementById("pond-prev");
    var nextBtn = document.getElementById("pond-next");
    if (prevBtn) prevBtn.addEventListener("click", function () {
      setPondStage((activeStageIndex - 1 + stages.length) % stages.length, true);
    });
    if (nextBtn) nextBtn.addEventListener("click", function () {
      setPondStage((activeStageIndex + 1) % stages.length, true);
    });

    var panel = document.getElementById("pond-panel");
    if (panel) {
      var startX = 0, startY = 0;
      panel.addEventListener("touchstart", function (e) {
        if (!e.touches[0]) return;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
      }, { passive: true });
      panel.addEventListener("touchend", function (e) {
        if (!e.changedTouches[0]) return;
        var dx = e.changedTouches[0].clientX - startX;
        var dy = e.changedTouches[0].clientY - startY;
        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.3) {
          if (dx < 0) setPondStage((activeStageIndex + 1) % stages.length, true);
          else setPondStage((activeStageIndex - 1 + stages.length) % stages.length, true);
        }
      }, { passive: true });
    }

    var baRange = document.getElementById("ba-range");
    var baBox = document.getElementById("ba-slider");
    if (baRange && baBox) {
      baRange.addEventListener("input", function () {
        baBox.style.setProperty("--pos", baRange.value + "%");
      });
    }

    // Quick B2B Brief Builder form
    var qbForm = document.getElementById("quick-brief-form");
    if (qbForm) {
      qbForm.addEventListener("submit", function (e) {
        e.preventDefault();
        var ch = document.getElementById("qb-channel").value;
        var vol = document.getElementById("qb-volume").value;
        var country = document.getElementById("qb-country").value.trim();
        var msg = [
          "*Quick Export Inquiry — Chanos Bandeng Presto*",
          "*Buyer Channel:* " + ch,
          "*Estimated Volume:* " + vol,
          country ? "*Destination Country:* " + country : "*Destination Country:* To be discussed"
        ].join("\n");
        window.open(Chanos.buildWaUrl(msg), "_blank", "noopener,noreferrer");
      });
    }
  }

  function init() {
    renderAllHome();
    bindInteractiveWidgets();
    window.addEventListener("chanos:langchange", renderAllHome);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
