/* ==========================================================================
   ABOUT PAGE CONTROLLER — Semarang heritage story, spice herbarium,
   milestones, values, #certifications grid + modal, masonry gallery + lightbox,
   and leadership placeholder cards.
   ========================================================================== */
(function () {
  "use strict";

  var DATA = window.CHANOS || {};
  var Chanos = window.Chanos;

  function renderAboutPage() {
    var t = Chanos.t;
    var esc = Chanos.esc;
    var A = DATA.pages && DATA.pages.about;
    if (!A) return;

    setText("about-eyebrow", t(A.hero.eyebrow));
    setHtml("about-title", t(A.hero.titleHtml));
    setText("about-lead", t(A.hero.lead));

    /* Brand story */
    setText("story-eyebrow", t(A.story.eyebrow));
    setHtml("story-title", t(A.story.titleHtml));
    var storyBody = document.getElementById("story-paragraphs");
    if (storyBody) {
      storyBody.innerHTML =
        "<!-- TODO: lengkapi kisah asli pendiri & tahun berdiri Chanos Bandeng Presto dengan konfirmasi owner -->" +
        A.story.paragraphs.map(function (p) { return "<p>" + esc(t(p)) + "</p>"; }).join("") +
        '<div class="notice mt-8">' + Chanos.icon("info") + "<div>" + esc(t(A.story.todoNote)) + "</div></div>";
    }

    /* Spice herbarium */
    setText("spices-eyebrow", t(A.spices.eyebrow));
    setHtml("spices-title", t(A.spices.titleHtml));
    var spiceGrid = document.getElementById("spices-grid");
    if (spiceGrid) {
      spiceGrid.innerHTML = A.spices.items.map(function (sp, i) {
        return (
          '<article class="spice-card" data-reveal style="--reveal-i:' + i + '">' +
          "<h3>" + esc(t(sp.name)) + "</h3>" +
          "<p>" + esc(t(sp.role)) + "</p></article>"
        );
      }).join("");
    }

    /* Milestones + Values */
    setText("mile-eyebrow", t(A.milestones.eyebrow));
    setHtml("mile-title", t(A.milestones.titleHtml));
    var mileGrid = document.getElementById("milestones-grid");
    if (mileGrid) {
      mileGrid.innerHTML =
        "<!-- TODO: ganti label fase tonggak sejarah dengan tahun asli dari owner -->" +
        A.milestones.items.map(function (m, i) {
          return (
            '<article class="milestone-card" data-reveal style="--reveal-i:' + i + '">' +
            '<div class="milestone-card__era">' + esc(t(m.era)) + "</div>" +
            '<h3 class="card__title" style="margin-bottom:8px">' + esc(t(m.title)) + "</h3>" +
            '<p class="card__text">' + esc(t(m.text)) + "</p></article>"
          );
        }).join("");
    }

    var valTitle = document.getElementById("values-title");
    if (valTitle) valTitle.innerHTML = Chanos.getLang() === "id" ? "Empat komitmen <em>mutu kami</em>." : "Four pillars of our <em>quality commitment</em>.";
    var valGrid = document.getElementById("values-grid");
    if (valGrid) {
      valGrid.innerHTML = A.values.map(function (v, i) {
        return (
          '<article class="card card--hover feature-card" data-reveal style="--reveal-i:' + i + '">' +
          '<div class="feature-card__icon">' + Chanos.icon(v.icon) + "</div>" +
          '<h3 class="card__title">' + esc(t(v.title)) + "</h3>" +
          '<p class="card__text">' + esc(t(v.text)) + "</p></article>"
        );
      }).join("");
    }

    /* Full Certifications (#certifications) */
    setText("certs-eyebrow", Chanos.getLang() === "id" ? "Sertifikasi & Regulasi" : "Food Safety & Halal Credentials");
    setHtml(
      "certs-title",
      Chanos.getLang() === "id"
        ? "Lima standar resmi di balik <em>setiap batch produksi</em>."
        : "Five Indonesian standards backing <em>every batch</em>."
    );
    setText(
      "certs-lead",
      Chanos.getLang() === "id"
        ? "Klik kartu mana pun untuk membuka detail penerbit, manfaat bagi importir, dan slot dokumen sertifikat."
        : "Click any card below to inspect issuing authority details, importer value, and certificate document preview."
    );
    var certGrid = document.getElementById("about-certs-grid");
    if (certGrid && DATA.certifications) {
      certGrid.innerHTML = DATA.certifications.map(function (c, i) {
        return (
          '<button type="button" class="card card--hover cert-card" data-cert-modal="' + esc(c.id) + '" data-reveal style="--reveal-i:' + i + '" style="padding:var(--sp-6);text-align:left;gap:var(--sp-3)">' +
          '<div class="cluster" style="justify-content:space-between;width:100%">' +
          '<span class="chip">' + esc(c.code) + "</span>" +
          '<span class="todo-flag">Scan TODO</span></div>' +
          '<h3 class="card__title">' + esc(t(c.name)) + "</h3>" +
          '<p class="text-xs mb-0" style="color:var(--c-sea-600);font-weight:700">' + esc(t(c.issuer)) + "</p>" +
          '<p class="card__text">' + esc(t(c.summary)) + " " + esc(t(c.buyerValue)) + "</p>" +
          '<span class="link-arrow" style="margin-top:auto">' + (Chanos.getLang() === "id" ? "Buka pratinjau sertifikat" : "Open certificate preview") + " " + Chanos.icon("arrowRight", "icon--sm") + "</span>" +
          "</button>"
        );
      }).join("");
    }

    /* Facility & Process Masonry Gallery */
    setText("gal-eyebrow", Chanos.getLang() === "id" ? "Fasilitas & Proses Kami" : "Our Facility & Process");
    setHtml(
      "gal-title",
      Chanos.getLang() === "id"
        ? "Di balik layar <em>dapur &amp; pengemasan</em> Chanos."
        : "Inside our <em>Semarang craft &amp; export</em> preparation."
    );
    setText(
      "gal-lead",
      Chanos.getLang() === "id"
        ? "Klik foto mana pun untuk memperbesar dalam tampilan Lightbox penuh."
        : "Click any photograph to inspect full-screen in our Lightbox viewer."
    );
    var galEl = document.getElementById("facility-masonry");
    if (galEl) {
      galEl.innerHTML = A.gallery.map(function (g, idx) {
        return (
          (g.placeholder ? "<!-- TODO: ganti facility-slot.svg dengan foto asli dapur presto / cold storage Semarang -->" : "") +
          '<figure class="masonry-item" tabindex="0" role="button" data-gal-idx="' + idx + '" aria-label="' + esc(t(g.caption)) + '">' +
          '<img src="' + esc(g.src) + '" alt="' + esc(t(g.caption)) + '" loading="lazy" decoding="async" />' +
          '<figcaption class="masonry-item__cap"><span>' + esc(t(g.caption)) + '</span><span class="chip">' + esc(t(g.tag)) + "</span></figcaption>" +
          "</figure>"
        );
      }).join("");

      var lbList = A.gallery.map(function (g) { return { src: g.src, caption: t(g.caption) }; });
      galEl.querySelectorAll("[data-gal-idx]").forEach(function (fig) {
        function open() {
          Chanos.openLightbox(lbList, Number(fig.getAttribute("data-gal-idx")) || 0);
        }
        fig.addEventListener("click", open);
        fig.addEventListener("keydown", function (e) {
          if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); }
        });
      });
    }

    /* Leadership / Export Desk Team (placeholder) */
    setText("team-eyebrow", Chanos.getLang() === "id" ? "Tim Kami (Placeholder)" : "People Behind the Batch");
    setHtml("team-title", Chanos.getLang() === "id" ? "Tim produksi &amp; <em>kemitraan ekspor</em>." : "Kitchen leadership &amp; <em>export desk</em>.");
    var teamGrid = document.getElementById("team-grid");
    if (teamGrid) {
      teamGrid.innerHTML =
        "<!-- TODO: perbarui nama, jabatan, dan foto owner/tim Chanos Bandeng Presto -->" +
        A.team.map(function (m, i) {
          return (
            '<article class="card feature-card" data-reveal style="--reveal-i:' + i + '">' +
            '<div class="cluster"><span class="chip">' + esc(t(m.role)) + '</span><span class="todo-flag">Owner TODO</span></div>' +
            '<h3 class="card__title">' + esc(t(m.name)) + "</h3>" +
            '<p class="card__text">' + esc(t(m.bio)) + "</p></article>"
          );
        }).join("");
    }

    Chanos.observeMedia(document);
    Chanos.initReveals(document);
  }

  function setText(id, val) { var el = document.getElementById(id); if (el) el.textContent = val; }
  function setHtml(id, val) { var el = document.getElementById(id); if (el) el.innerHTML = val; }

  function init() {
    renderAboutPage();
    window.addEventListener("chanos:langchange", renderAboutPage);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
