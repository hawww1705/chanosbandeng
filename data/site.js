/* ==========================================================================
   SITE DATA — business info used across every page.
   Edit values here; no HTML changes needed.
   Text fields with { en, id } are bilingual (English default, Indonesian).
   ========================================================================== */
var CHANOS = (window.CHANOS = window.CHANOS || {});

CHANOS.site = {
  name: "Chanos Bandeng Presto",
  shortName: "Chanos",
  tagline: {
    en: "Premium Pressure-Cooked Milkfish, Export-Ready for Global Buyers",
    id: "Bandeng Presto Premium, Siap Ekspor untuk Pembeli Global"
  },
  url: "https://chanosbandengpresto.com",

  whatsapp: {
    number: "6285888087779",            // used for wa.me links (no + or spaces)
    display: "+62 858-8808-7779",
    defaultMessage: {
      en: "Hi Chanos team, I'd like to start an export inquiry.",
      id: "Halo tim Chanos, saya ingin memulai inquiry ekspor."
    }
  },
  instagram: { handle: "@chanos_bandeng_presto", url: "https://www.instagram.com/chanos_bandeng_presto/" },
  tiktok: { handle: "@chanos.bandengpresto", url: "https://www.tiktok.com/@chanos.bandengpresto" },

  location: {
    city: "Semarang",
    region: { en: "Central Java, Indonesia", id: "Jawa Tengah, Indonesia" },
    // TODO (owner): add full street address / facility address when ready to publish.
    address: null,
    mapEmbed: "https://www.google.com/maps?q=Semarang,+Central+Java,+Indonesia&output=embed"
  },

  // TODO (owner): confirm actual response hours.
  responseHours: {
    en: "Mon – Sat, 08:00 – 17:00 WIB (GMT+7). We usually reply within 1 business day.",
    id: "Senin – Sabtu, 08:00 – 17:00 WIB. Biasanya kami membalas dalam 1 hari kerja."
  },

  stats: [
    { value: -18, suffix: "°C", label: { en: "Cold-chain storage", id: "Penyimpanan rantai dingin" }, icon: "snowflake" },
    { value: 6, suffix: "", unit: { en: "months", id: "bulan" }, label: { en: "Frozen shelf life", id: "Umur simpan beku" }, icon: "calendar" },
    { value: 5, suffix: "", label: { en: "Food-safety certifications", id: "Sertifikasi keamanan pangan" }, icon: "shield" },
    { text: "B2B", label: { en: "Export-ready, inquiry-based", id: "Siap ekspor, berbasis inquiry" }, icon: "globe" }
  ]
};
