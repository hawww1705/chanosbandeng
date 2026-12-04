/* ==========================================================================
   CONTACT PAGE CONTROLLER — B2B WhatsApp inquiry form with client-side
   validation, interactive buyer prep checklist, 4-step order timeline, and
   featured FAQs.
   ========================================================================== */
(function () {
  "use strict";

  var DATA = window.CHANOS || {};
  var Chanos = window.Chanos;

  function renderContactPage() {
    var t = Chanos.t;
    var esc = Chanos.esc;
    var lang = Chanos.getLang();
    var C = DATA.pages && DATA.pages.contact;
    if (!C) return;

    setText("c-eyebrow", t(C.hero.eyebrow));
    setHtml("c-title", t(C.hero.titleHtml));
    setText("c-lead", t(C.hero.lead));

    // Form labels (bilingual)
    setText("form-heading", lang === "id" ? "Formulir Spesifikasi Inquiry B2B" : "Structured B2B Inquiry Brief");
    setText("form-sub", lang === "id"
      ? "Tidak ada data yang disimpan ke server. Saat dikirim, pesan WhatsApp rapi otomatis disiapkan untuk Anda tinjau."
      : "No server database is used. Submitting generates a clean, structured WhatsApp brief ready to send.");
    setText("lbl-name", lang === "id" ? "Nama Lengkap" : "Your Full Name");
    setText("lbl-company", lang === "id" ? "Nama Perusahaan / Bisnis" : "Company / Business Name");
    setText("lbl-country", lang === "id" ? "Negara & Pelabuhan Tujuan" : "Destination Country & Port");
    setText("lbl-email", lang === "id" ? "Email Bisnis" : "Business Email");
    setText("lbl-products", lang === "id" ? "Produk yang Diminati" : "Products of Interest");
    setText("lbl-volume", lang === "id" ? "Estimasi Volume Pesanan" : "Estimated Order Volume");
    setText("lbl-message", lang === "id" ? "Catatan Kemasan / Dokumen / Pesan" : "Packaging, Documentation or Custom Notes");
    setText("btn-submit-label", lang === "id" ? "Buat & Kirim via WhatsApp" : "Generate & Open in WhatsApp");

    // Product checkboxes (sync initial checked state from Inquiry Basket if any!)
    var skuWrap = document.getElementById("inq-sku-checks");
    if (skuWrap && DATA.products) {
      var basketIds = (Chanos.basket.get().items || []).map(function (it) { return it.id; });
      skuWrap.innerHTML = DATA.products.map(function (p) {
        var checked = basketIds.indexOf(p.id) !== -1 || (!basketIds.length && p.id === "bandeng-presto");
        return (
          '<label class="sku-check-card">' +
          '<input type="checkbox" name="products" value="' + esc(t(p.name)) + '"' + (checked ? " checked" : "") + " />" +
          "<span>" + esc(t(p.name)) + "</span></label>"
        );
      }).join("");
    }

    // Volume select
    var volSel = document.getElementById("inq-volume");
    if (volSel) {
      var prevVal = volSel.value;
      volSel.innerHTML =
        '<option value="">' + (lang === "id" ? "— Pilih rentang volume —" : "— Select estimated volume —") + "</option>" +
        C.volumes.map(function (v) {
          return '<option value="' + esc(v.value) + '">' + esc(t(v.label)) + "</option>";
        }).join("");
      if (prevVal) volSel.value = prevVal;
    }

    // Interactive Buyer Prep Checklist
    setText("prep-title", t(C.checklistTitle));
    setText("prep-sub", t(C.checklistSub));
    var prepList = document.getElementById("prep-checklist");
    if (prepList) {
      prepList.innerHTML = C.checklist.map(function (item, idx) {
        return (
          '<label class="check">' +
          '<input type="checkbox" data-prep-check="' + idx + '" />' +
          "<span>" + esc(t(item)) + "</span></label>"
        );
      }).join("");
      updatePrepMeter();
      prepList.querySelectorAll("[data-prep-check]").forEach(function (cb) {
        cb.addEventListener("change", updatePrepMeter);
      });
    }

    // Direct Contact Cards
    var cardsEl = document.getElementById("direct-contact-cards");
    if (cardsEl && DATA.site) {
      cardsEl.innerHTML =
        '<div class="hotspot-item">' +
        '<div class="hotspot-item__num">' + Chanos.icon("whatsapp", "icon--sm") + "</div>" +
        '<div><h3>WhatsApp B2B Desk</h3><p><a data-wa-default target="_blank" rel="noopener noreferrer" href="' + esc(Chanos.buildWaUrl(t(DATA.site.whatsapp.defaultMessage))) + '">' + esc(DATA.site.whatsapp.display) + "</a><br/><span class=\"text-xs\">" + esc(t(DATA.site.responseHours)) + "</span></p></div></div>" +
        '<div class="hotspot-item">' +
        '<div class="hotspot-item__num">' + Chanos.icon("instagram", "icon--sm") + "</div>" +
        '<div><h3>Instagram &amp; TikTok</h3><p><a target="_blank" rel="noopener noreferrer" href="' + esc(DATA.site.instagram.url) + '">' + esc(DATA.site.instagram.handle) + '</a> · <a target="_blank" rel="noopener noreferrer" href="' + esc(DATA.site.tiktok.url) + '">' + esc(DATA.site.tiktok.handle) + "</a></p></div></div>" +
        '<div class="hotspot-item">' +
        '<div class="hotspot-item__num">' + Chanos.icon("mapPin", "icon--sm") + "</div>" +
        "<!-- TODO: konfirmasi alamat lengkap fasilitas produksi Semarang dengan owner -->" +
        "<div><h3>Semarang, Central Java</h3><p>Karanganyar Gunung, Candisari, Semarang, Indonesia <span class=\"todo-flag\">Full street address TODO</span></p></div></div>";
    }

    // 4-step How to Order + Featured FAQ
    if (DATA.home && DATA.home.orderSteps) {
      setText("c-order-eyebrow", t(DATA.home.orderSteps.eyebrow));
      setHtml("c-order-title", t(DATA.home.orderSteps.titleHtml));
      var ordEl = document.getElementById("contact-order-steps");
      if (ordEl) {
        ordEl.innerHTML = DATA.home.orderSteps.steps.map(function (s, idx) {
          return (
            '<article class="order-step" data-reveal style="--reveal-i:' + idx + '">' +
            '<div class="order-step__head"><span class="order-step__num">' + esc(s.num) + '</span><span class="order-step__icon">' + Chanos.icon(s.icon, "icon--lg") + "</span></div>" +
            "<h3>" + esc(t(s.title)) + "</h3><p>" + esc(t(s.text)) + "</p></article>"
          );
        }).join("");
      }
    }

    setText("c-faq-title", lang === "id" ? "Pertanyaan Singkat Seputar Pemesanan" : "Quick Ordering FAQ");
    var featuredFaqs = (DATA.faqs || []).filter(function (f) { return f.featured; });
    Chanos.renderAccordion(featuredFaqs, document.getElementById("contact-faq-list"));

    Chanos.initReveals(document);
  }

  function updatePrepMeter() {
    var boxes = document.querySelectorAll("[data-prep-check]");
    var checked = document.querySelectorAll("[data-prep-check]:checked").length;
    var bar = document.getElementById("prep-meter-bar");
    var count = document.getElementById("prep-meter-count");
    if (bar && boxes.length) bar.style.width = Math.round((checked / boxes.length) * 100) + "%";
    if (count) count.textContent = checked + " / " + boxes.length;
  }

  function bindForm() {
    var form = document.getElementById("b2b-inquiry-form");
    if (!form) return;

    // Clear error state on user input
    form.addEventListener("input", function (e) {
      var fld = e.target.closest(".field");
      if (fld) fld.classList.remove("has-error");
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var lang = Chanos.getLang();
      var alertEl = document.getElementById("form-feedback");
      var valid = true;

      function reqField(inputId) {
        var inp = document.getElementById(inputId);
        var fld = inp && inp.closest(".field");
        if (!inp || !inp.value.trim()) {
          if (fld) fld.classList.add("has-error");
          if (valid && inp) inp.focus();
          valid = false;
        } else if (fld) {
          fld.classList.remove("has-error");
        }
        return inp ? inp.value.trim() : "";
      }

      var name = reqField("inq-name");
      var company = reqField("inq-company");
      var country = reqField("inq-country");
      var emailInp = document.getElementById("inq-email");
      var emailFld = emailInp.closest(".field");
      var email = emailInp.value.trim();
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        emailFld.classList.add("has-error");
        if (valid) emailInp.focus();
        valid = false;
      } else {
        emailFld.classList.remove("has-error");
      }

      var selectedProds = Array.prototype.slice.call(
        form.querySelectorAll('input[name="products"]:checked')
      ).map(function (cb) { return cb.value; });
      var prodField = document.getElementById("field-products");
      if (!selectedProds.length) {
        prodField.classList.add("has-error");
        valid = false;
      } else {
        prodField.classList.remove("has-error");
      }

      var volume = reqField("inq-volume");
      var notes = (document.getElementById("inq-notes").value || "").trim();

      if (!valid) {
        alertEl.hidden = false;
        alertEl.className = "notice notice--error mt-8";
        alertEl.innerHTML = Chanos.icon("alert") + "<div>" + (lang === "id"
          ? "Mohon lengkapi kolom bertanda bintang (*) dengan format yang benar."
          : "Please complete all required (*) fields before generating your WhatsApp inquiry.") + "</div>";
        return;
      }

      var msg = [
        "*B2B Export Inquiry — Chanos Bandeng Presto*",
        "",
        "*Name:* " + name,
        "*Company:* " + company,
        "*Destination:* " + country,
        "*Email:* " + email,
        "*Products:* " + selectedProds.join(", "),
        "*Est. Volume:* " + volume,
        notes ? "*Notes:* " + notes : null,
        "",
        "_Sent via chanosbandengpresto.com_"
      ].filter(Boolean).join("\n");

      var waHref = Chanos.buildWaUrl(msg);
      alertEl.hidden = false;
      alertEl.className = "notice notice--success mt-8";
      alertEl.innerHTML =
        Chanos.icon("check") +
        '<div class="stack" style="width:100%">' +
        "<div><strong>" + (lang === "id" ? "Pesan Inquiry Siap Dikirim!" : "Your WhatsApp Inquiry Is Ready!") + "</strong> " +
        (lang === "id" ? "Tab WhatsApp baru telah dibuka. Jika terblokir pop-up, klik tombol di bawah:" : "We opened WhatsApp in a new tab. If your browser blocked the pop-up, use the buttons below:") + "</div>" +
        '<div class="cluster">' +
        '<a class="btn btn--wa btn--sm" target="_blank" rel="noopener noreferrer" href="' + Chanos.esc(waHref) + '">' + Chanos.icon("whatsapp", "icon--sm") + "<span>Open WhatsApp</span></a>" +
        '<button type="button" id="copy-wa-brief" class="btn btn--outline btn--sm">' + Chanos.icon("link", "icon--sm") + "<span>" + (lang === "id" ? "Salin Teks Pesan" : "Copy Message Text") + "</span></button>" +
        "</div></div>";

      var copyBtn = document.getElementById("copy-wa-brief");
      if (copyBtn && navigator.clipboard) {
        copyBtn.addEventListener("click", function () {
          navigator.clipboard.writeText(msg).then(function () {
            Chanos.toast(Chanos.t("toast.copied"));
          });
        });
      }

      window.open(waHref, "_blank", "noopener,noreferrer");
    });
  }

  function setText(id, val) { var el = document.getElementById(id); if (el) el.textContent = val; }
  function setHtml(id, val) { var el = document.getElementById(id); if (el) el.innerHTML = val; }

  function init() {
    renderContactPage();
    bindForm();
    window.addEventListener("chanos:langchange", renderContactPage);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
