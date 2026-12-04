/* ==========================================================================
   JOURNAL LIST & SINGLE ARTICLE READER CONTROLLER
   Handles both journal.html (featured post, category filter, client search)
   and article.html?slug=... (auto TOC, scroll progress bar, share, related).
   ========================================================================== */
(function () {
  "use strict";

  var DATA = window.CHANOS || {};
  var Chanos = window.Chanos;
  var activeCategory = "all";
  var searchQuery = "";

  function isReaderPage() {
    return !!document.getElementById("article-prose");
  }

  /* ---------------- JOURNAL LIST PAGE ---------------- */
  function renderJournalHub() {
    var t = Chanos.t;
    var esc = Chanos.esc;
    var lang = Chanos.getLang();
    var articles = (DATA.articles || []).slice().sort(function (a, b) {
      return a.date < b.date ? 1 : -1;
    });

    setText("j-eyebrow", lang === "id" ? "Jurnal Edukasi & Ekspor" : "Educational & Export Journal");
    setHtml(
      "j-title",
      lang === "id"
        ? "Nutrisi bandeng, sains presto &amp; <em>panduan rantai dingin</em>."
        : "Milkfish nutrition, presto science &amp; <em>cold-chain guides</em>."
    );
    setText(
      "j-lead",
      lang === "id"
        ? "Referensi praktis bagi distributor internasional, pembeli supermarket, dan pelaku kuliner yang memasok olahan bandeng dari Semarang."
        : "Practical briefings for international distributors, grocery buyers, and chefs sourcing Indonesian milkfish from Semarang."
    );

    var searchInput = document.getElementById("journal-search");
    if (searchInput) {
      searchInput.placeholder = lang === "id" ? "Cari topik (mis. omega-3, halal, -18°C)…" : "Search articles (e.g. omega-3, halal, -18°C)…";
    }

    // Featured post (shown when filter=all & no search query)
    var featuredWrap = document.getElementById("featured-article");
    var featured = articles.find(function (a) { return a.featured; }) || articles[0];
    if (featuredWrap && featured) {
      var showFeatured = activeCategory === "all" && !searchQuery;
      featuredWrap.hidden = !showFeatured;
      if (showFeatured) {
        var catObj = (DATA.articleCategories || []).find(function (c) { return c.id === featured.category; });
        featuredWrap.innerHTML =
          '<div class="media" style="' + (featured.lqip ? "background-image:url('" + esc(featured.lqip) + "')" : "") + '">' +
          '<img src="' + esc(featured.cover) + '" alt="' + esc(t(featured.coverAlt)) + '" width="1200" height="800" loading="eager" decoding="async" />' +
          "</div>" +
          '<div class="featured-post__body stack">' +
          '<div class="cluster">' +
          '<span class="chip chip--chili">' + (lang === "id" ? "Artikel Pilihan" : "Featured Read") + "</span>" +
          '<span class="chip">' + esc(catObj ? t(catObj.label) : featured.category) + "</span>" +
          '<span class="text-xs" style="color:var(--c-ink-mute)">' + esc(featured.readTime + " " + t("common.minRead")) + "</span>" +
          "</div>" +
          '<h2 style="font-size:var(--fs-2xl)"><a href="article.html?slug=' + encodeURIComponent(featured.slug) + '" style="text-decoration:none">' + esc(t(featured.title)) + "</a></h2>" +
          '<p class="lead" style="font-size:var(--fs-base)">' + esc(t(featured.excerpt)) + "</p>" +
          '<div><a class="btn btn--secondary btn--sm" href="article.html?slug=' + encodeURIComponent(featured.slug) + '">' +
          "<span>" + esc(t("cta.readMore")) + "</span>" + Chanos.icon("arrowRight", "icon--sm") + "</a></div>" +
          "</div>";
      }
    }

    // Category pills
    var tabsEl = document.getElementById("journal-cat-tabs");
    if (tabsEl && DATA.articleCategories) {
      tabsEl.innerHTML = DATA.articleCategories.map(function (c) {
        var sel = c.id === activeCategory;
        return (
          '<button type="button" class="pill" aria-pressed="' + (sel ? "true" : "false") + '" data-jcat="' + esc(c.id) + '">' +
          esc(t(c.label)) + "</button>"
        );
      }).join("");
      tabsEl.querySelectorAll("[data-jcat]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          activeCategory = btn.getAttribute("data-jcat") || "all";
          renderJournalHub();
        });
      });
    }

    // Filter + client-side search across title, excerpt & content blocks
    var q = searchQuery.toLowerCase();
    var filtered = articles.filter(function (a) {
      var catOk = activeCategory === "all" || a.category === activeCategory;
      if (!catOk) return false;
      if (!q) return true;
      var hay = [
        a.title.en, a.title.id, a.excerpt.en, a.excerpt.id, a.category,
        (a.content || []).map(function (b) { return [b.text, b.title, (b.items || []).join(" ")].join(" "); }).join(" ")
      ].join(" ").toLowerCase();
      return hay.indexOf(q) !== -1;
    });

    var gridEl = document.getElementById("journal-grid");
    var emptyEl = document.getElementById("journal-empty");
    if (gridEl) {
      gridEl.innerHTML = filtered.map(function (a) { return Chanos.renderArticleCard(a); }).join("");
    }
    if (emptyEl) {
      emptyEl.hidden = filtered.length > 0;
      if (!filtered.length) {
        emptyEl.innerHTML =
          "<p>" + (lang === "id" ? "Tidak ada artikel yang cocok dengan pencarian Anda." : "No articles match your current filter or search.") + "</p>" +
          '<button type="button" id="reset-journal" class="btn btn--outline btn--sm">' + (lang === "id" ? "Reset filter" : "Reset filters") + "</button>";
        document.getElementById("reset-journal").addEventListener("click", function () {
          activeCategory = "all";
          searchQuery = "";
          if (searchInput) searchInput.value = "";
          renderJournalHub();
        });
      }
    }

    Chanos.observeMedia(document);
    if (gridEl) {
      gridEl.querySelectorAll("[data-reveal]").forEach(function (el) { el.classList.add("is-visible"); });
    }
    Chanos.initReveals(document);
  }

  /* ---------------- SINGLE ARTICLE READER PAGE ---------------- */
  function getRequestedSlug() {
    var params = new URLSearchParams(window.location.search);
    var s = params.get("slug");
    if (s) return s;
    if (window.location.hash && window.location.hash.length > 1) {
      return decodeURIComponent(window.location.hash.slice(1));
    }
    return "";
  }

  function slugifyHeading(str, i) {
    var base = String(str || "section")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    return (base || "section") + "-" + (i + 1);
  }

  function renderArticleReader() {
    var t = Chanos.t;
    var esc = Chanos.esc;
    var lang = Chanos.getLang();
    var articles = DATA.articles || [];
    var slug = getRequestedSlug();
    var article = slug
      ? articles.find(function (a) { return a.slug === slug; })
      : (articles.find(function (a) { return a.featured; }) || articles[0]);

    var proseEl = document.getElementById("article-prose");
    if (!article) {
      setText("art-title", lang === "id" ? "Artikel tidak ditemukan" : "Article not found");
      proseEl.innerHTML =
        "<p>" + (lang === "id" ? "Maaf, tautan artikel tidak ditemukan. Silakan kembali ke daftar Jurnal." : "Sorry, we couldn't find that article slug. Browse all guides in the Journal.") + "</p>" +
        '<a class="btn btn--secondary btn--sm" href="journal.html">' + (lang === "id" ? "Kembali ke Jurnal" : "Back to Journal") + "</a>";
      return;
    }

    // Dynamic SEO title & meta description
    document.title = t(article.title) + " — Chanos Journal";
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", t(article.excerpt));

    var catObj = (DATA.articleCategories || []).find(function (c) { return c.id === article.category; });
    setText("art-cat", catObj ? t(catObj.label) : article.category);
    setText("art-title", t(article.title));
    setText("art-meta", Chanos.formatDate(article.date) + "  ·  " + article.readTime + " " + t("common.minRead"));
    setText("art-excerpt", t(article.excerpt));

    var coverWrap = document.getElementById("art-cover-wrap");
    var coverImg = document.getElementById("art-cover-img");
    if (coverWrap && article.lqip) coverWrap.style.backgroundImage = "url('" + article.lqip + "')";
    if (coverImg) {
      coverImg.src = article.cover;
      coverImg.alt = t(article.coverAlt);
    }

    // Build blocks + TOC
    var tocItems = [];
    var blocksHtml = (article.content || []).map(function (b, idx) {
      if (b.type === "h2" || b.type === "h3") {
        var hid = slugifyHeading(b.text, idx);
        tocItems.push({ id: hid, text: b.text, level: b.type });
        return "<" + b.type + ' id="' + esc(hid) + '">' + esc(b.text) + "</" + b.type + ">";
      }
      if (b.type === "list") {
        return "<ul>" + (b.items || []).map(function (li) { return "<li>" + esc(li) + "</li>"; }).join("") + "</ul>";
      }
      if (b.type === "quote") {
        return "<blockquote>" + esc(b.text) + (b.cite ? "<cite>" + esc(b.cite) + "</cite>" : "") + "</blockquote>";
      }
      if (b.type === "callout") {
        return (
          "<!-- TODO: verify figures / compliance note with owner & accredited lab -->" +
          '<div class="notice" style="margin-block:var(--sp-6)">' + Chanos.icon("info") +
          "<div>" + (b.title ? "<strong>" + esc(b.title) + ":</strong> " : "") + esc(b.text) + "</div></div>"
        );
      }
      return "<p>" + esc(b.text) + "</p>";
    }).join("");

    var shareUrl = window.location.href;
    proseEl.innerHTML =
      (article.slug.indexOf("nutritional") !== -1
        ? "<!-- TODO: verify figures — konfirmasi angka gizi spesifik dengan laboratorium pangan terakreditasi -->"
        : "") +
      blocksHtml +
      '<div class="share-bar">' +
      '<strong class="text-sm">' + (lang === "id" ? "Bagikan panduan ini:" : "Share this briefing:") + "</strong>" +
      '<div class="cluster">' +
      '<button type="button" id="copy-art-link" class="btn btn--outline btn--sm">' + Chanos.icon("link", "icon--sm") + "<span>" + (lang === "id" ? "Salin tautan" : "Copy link") + "</span></button>" +
      '<a class="btn btn--wa btn--sm" target="_blank" rel="noopener noreferrer" href="https://wa.me/?text=' + encodeURIComponent(t(article.title) + " — " + shareUrl) + '">' +
      Chanos.icon("whatsapp", "icon--sm") + "<span>WhatsApp</span></a>" +
      "</div></div>";

    var copyBtn = document.getElementById("copy-art-link");
    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(window.location.href).then(function () {
            Chanos.toast(t("toast.copied"));
          });
        } else {
          Chanos.toast(t("toast.copied"));
        }
      });
    }

    // Render sticky TOC + scroll-spy
    var tocTitle = document.getElementById("toc-title");
    var tocList = document.getElementById("toc-list");
    if (tocTitle) tocTitle.textContent = lang === "id" ? "Daftar Isi Artikel" : "On This Page";
    if (tocList) {
      tocList.innerHTML = tocItems.map(function (it, i) {
        return '<li><a href="#' + esc(it.id) + '" class="' + (i === 0 ? "is-active" : "") + '" data-toc-link="' + esc(it.id) + '">' + esc(it.text) + "</a></li>";
      }).join("");
    }

    // End-of-article B2B CTA
    var artCta = document.getElementById("art-cta-box");
    if (artCta) {
      artCta.innerHTML =
        '<div class="cta-banner">' +
        '<div class="cta-banner__inner">' +
        '<div class="cta-banner__copy">' +
        '<div class="eyebrow eyebrow--light">' + (lang === "id" ? "Pasok Langsung dari Semarang" : "Source Direct from Semarang") + "</div>" +
        '<h2 style="font-size:var(--fs-2xl)">' + (lang === "id" ? "Tertarik membawa <em>Chanos Bandeng Presto</em> ke pasar Anda?" : "Interested in bringing <em>Chanos Bandeng Presto</em> to your market?") + "</h2>" +
        "<p>" + (lang === "id" ? "Diskusikan spesifikasi kemasan, sertifikasi, dan MOQ langsung bersama tim ekspor kami di WhatsApp." : "Discuss pack formats, certifications, and MOQ directly with our Semarang export desk on WhatsApp.") + "</p>" +
        "</div>" +
        '<div class="cta-banner__actions">' +
        '<a class="btn btn--wa" target="_blank" rel="noopener noreferrer" href="' + esc(Chanos.buildWaUrl("Hi Chanos team, I just read \"" + t(article.title) + "\" and would like to start a B2B export inquiry.")) + '">' +
        Chanos.icon("whatsapp") + '<span>' + esc(t("cta.inquire")) + "</span></a>" +
        '<a class="btn btn--outline-light" href="products.html"><span>' + esc(t("cta.viewProducts")) + "</span></a>" +
        "</div></div></div>";
    }

    // Related articles (3 other articles)
    setText("rel-title", lang === "id" ? "Artikel Terkait Lainnya" : "Related Briefings");
    var relGrid = document.getElementById("related-grid");
    if (relGrid) {
      var related = articles.filter(function (a) { return a.slug !== article.slug; }).slice(0, 3);
      relGrid.innerHTML = related.map(function (a) { return Chanos.renderArticleCard(a); }).join("");
    }

    bindReaderScrollProgress(tocItems);
    Chanos.observeMedia(document);
    if (relGrid) {
      relGrid.querySelectorAll("[data-reveal]").forEach(function (el) { el.classList.add("is-visible"); });
    }
    Chanos.initReveals(document);
  }

  function bindReaderScrollProgress(tocItems) {
    var bar = document.getElementById("read-progress-bar");
    var prose = document.getElementById("article-prose");
    if (!bar || !prose) return;

    function onScroll() {
      var rect = prose.getBoundingClientRect();
      var total = Math.max(1, prose.offsetHeight - window.innerHeight * 0.5);
      var scrolled = Math.min(total, Math.max(0, -rect.top + 140));
      bar.style.width = ((scrolled / total) * 100).toFixed(1) + "%";

      // TOC scroll-spy
      var activeId = tocItems[0] && tocItems[0].id;
      tocItems.forEach(function (it) {
        var h = document.getElementById(it.id);
        if (h && h.getBoundingClientRect().top <= 150) activeId = it.id;
      });
      document.querySelectorAll("[data-toc-link]").forEach(function (a) {
        a.classList.toggle("is-active", a.getAttribute("data-toc-link") === activeId);
      });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function setText(id, val) { var el = document.getElementById(id); if (el) el.textContent = val; }
  function setHtml(id, val) { var el = document.getElementById(id); if (el) el.innerHTML = val; }

  function init() {
    if (isReaderPage()) {
      renderArticleReader();
      window.addEventListener("chanos:langchange", renderArticleReader);
    } else {
      var searchInput = document.getElementById("journal-search");
      if (searchInput) {
        searchInput.addEventListener("input", function () {
          searchQuery = searchInput.value.trim();
          renderJournalHub();
        });
      }
      renderJournalHub();
      window.addEventListener("chanos:langchange", renderJournalHub);
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
