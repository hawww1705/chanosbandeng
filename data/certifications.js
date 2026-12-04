/* ==========================================================================
   CERTIFICATIONS — shown on Home, About (#certifications) and footer.
   Replace `image` with a real scan/photo of each certificate
   (recommended: 1200px wide .webp in /assets/img/certificates/).
   ========================================================================== */
var CHANOS = (window.CHANOS = window.CHANOS || {});

CHANOS.certifications = [
  {
    id: "pirt",
    code: "PIRT",
    icon: "home",
    name: { en: "PIRT — Home-Industry Food Permit", id: "PIRT — Pangan Industri Rumah Tangga" },
    issuer: { en: "Regional Health Office (Dinas Kesehatan)", id: "Dinas Kesehatan Kabupaten/Kota" },
    // TODO (owner): verify exact PIRT number (box photo shows 8023374021757-29; old draft showed 2093374011757-29).
    number: null,
    summary: {
      en: "Indonesia's registration for food produced by small and home-scale industries.",
      id: "Registrasi resmi Indonesia untuk pangan produksi industri rumah tangga."
    },
    buyerValue: {
      en: "Confirms the product is legally registered for distribution, and that the production site has been inspected for basic food hygiene and safe handling.",
      id: "Menegaskan produk terdaftar secara legal untuk diedarkan, dan tempat produksi telah diperiksa untuk higiene dan penanganan pangan yang aman."
    },
    image: "assets/img/placeholders/certificate.svg" // TODO: replace with certificate scan
  },
  {
    id: "skp",
    code: "SKP",
    icon: "fish",
    name: { en: "SKP — Processing Feasibility Certificate", id: "SKP — Sertifikat Kelayakan Pengolahan" },
    issuer: { en: "Ministry of Marine Affairs & Fisheries (KKP)", id: "Kementerian Kelautan dan Perikanan (KKP)" },
    number: null, // TODO (owner): add certificate number if you want it public
    summary: {
      en: "A fisheries-specific certificate confirming a processing unit meets hygiene and handling standards for fish products.",
      id: "Sertifikat khusus perikanan yang menyatakan unit pengolahan memenuhi standar higiene dan penanganan produk ikan."
    },
    buyerValue: {
      en: "Shows the facility is assessed specifically for fish processing — a common starting point for fishery export documentation and traceability.",
      id: "Menunjukkan fasilitas dinilai khusus untuk pengolahan ikan — titik awal umum untuk dokumen ekspor perikanan dan ketertelusuran."
    },
    image: "assets/img/placeholders/certificate.svg"
  },
  {
    id: "gmp",
    code: "GMP",
    icon: "factory",
    name: { en: "GMP — Good Manufacturing Practice", id: "GMP — Cara Produksi Pangan yang Baik" },
    issuer: { en: "Indonesian food-safety authority", id: "Otoritas keamanan pangan Indonesia" },
    number: null,
    summary: {
      en: "A framework of production controls covering hygiene, equipment, staff practice, and process consistency.",
      id: "Kerangka pengendalian produksi yang mencakup higiene, peralatan, praktik karyawan, dan konsistensi proses."
    },
    buyerValue: {
      en: "Means batches are produced under documented, repeatable procedures — the basis for consistent quality order after order.",
      id: "Artinya setiap batch diproduksi dengan prosedur terdokumentasi dan berulang — dasar kualitas yang konsisten dari order ke order."
    },
    image: "assets/img/placeholders/certificate.svg"
  },
  {
    id: "halal",
    code: "Halal",
    icon: "award",
    name: { en: "Halal Certification", id: "Sertifikasi Halal" },
    issuer: { en: "BPJPH — Halal Product Assurance Agency", id: "BPJPH — Badan Penyelenggara Jaminan Produk Halal" },
    number: null,
    summary: {
      en: "Certifies that ingredients, processing and handling comply with Islamic dietary requirements.",
      id: "Menyatakan bahan, pengolahan, dan penanganan sesuai ketentuan halal."
    },
    buyerValue: {
      en: "Opens access to Muslim-majority and halal-conscious markets, and is often requested by importers and retailers.",
      id: "Membuka akses ke pasar mayoritas Muslim dan konsumen yang peduli halal, serta sering diminta importir dan ritel."
    },
    image: "assets/img/placeholders/certificate.svg"
  },
  {
    id: "bpom",
    code: "BPOM",
    icon: "shieldCheck",
    name: { en: "BPOM — National Food & Drug Authority", id: "BPOM — Badan Pengawas Obat dan Makanan" },
    issuer: { en: "Badan POM Republik Indonesia", id: "Badan POM Republik Indonesia" },
    number: null,
    summary: {
      en: "Indonesia's national authority that registers and supervises processed food for safety, quality and labelling.",
      id: "Otoritas nasional yang meregistrasi dan mengawasi pangan olahan untuk keamanan, mutu, dan label."
    },
    buyerValue: {
      en: "An extra layer of national oversight on product safety and labelling, useful when your market requires origin-country registration.",
      id: "Lapisan pengawasan nasional tambahan atas keamanan dan label produk, berguna bila pasar Anda mensyaratkan registrasi negara asal."
    },
    image: "assets/img/placeholders/certificate.svg"
  }
];
