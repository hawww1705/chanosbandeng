/* ==========================================================================
   HOME & INTERACTIVE MODULES DATA (REDESIGNED EDITION)
   Drives all Home sections: Editorial Bento Hero, Trade Duel (Raw vs Presto) +
   B2B Channel Switcher, Anatomy & Before/After Science Studio, Vertical
   Pond-to-Port Expedition, Kitchen Serving Finishes + Nutrition Highlights,
   Product Showcase + Dual-Sambal Heat Meter, Semarang Export Map + 3-Layer
   Packaging, Quick B2B Brief Builder, Journal, and FAQ.
   ========================================================================== */
var CHANOS = (window.CHANOS = window.CHANOS || {});

CHANOS.home = {
  hero: {
    eyebrow: {
      en: "Semarang Culinary Export · Chanos chanos",
      id: "Ekspor Kuliner Semarang · Chanos chanos"
    },
    brandPromise: {
      en: "Premium Pressure-Cooked Milkfish, Export-Ready for Global Buyers",
      id: "Bandeng Presto Premium, Siap Ekspor untuk Pembeli Global"
    },
    titleHtml: {
      en: "Whole Milkfish, <em>Bones Softened</em> — Ready for Global Freezers.",
      id: "Bandeng Utuh <em>Duri Lunak</em> — Siap untuk Pasar Beku Global."
    },
    subtitle: {
      en: "Milkfish naturally carries over a hundred fine forked bones. Our Semarang pressure-cooking craft turns every single one tender and edible — vacuum-sealed with zero preservatives, bundled with two house sambals, and held at -18°C for international B2B trade.",
      id: "Ikan bandeng memiliki lebih dari seratus duri cabang halus. Teknik presto khas Semarang kami melunakkan semuanya hingga aman disantap — dikemas vakum tanpa pengawet, lengkap dengan dua sambal khas, dan dijaga pada -18°C untuk distribusi B2B internasional."
    },
    certLabel: { en: "Certified for B2B Due Diligence", id: "Tersertifikasi untuk Kurasi B2B" }
  },

  ticker: [
    { en: "100% Edible Soft Spine & Pin-Bones", id: "100% Tulang & Duri Halus Lunak" },
    { en: "Zero Artificial Preservatives", id: "Tanpa Bahan Pengawet Buatan" },
    { en: "Clean Skin — No Black Coating", id: "Kulit Bersih — Tanpa Lapisan Hitam" },
    { en: "2 Signature Sambals in Every Box", id: "2 Sambal Khas di Setiap Kotak" },
    { en: "-18°C Vacuum Cold Chain · 6-Month Life", id: "Rantai Dingin Vakum -18°C · 6 Bulan" },
    { en: "Semarang, Central Java Origin", id: "Asli Semarang, Jawa Tengah" }
  ],

  /* Replaces generic "Why Chanos" cards with an Operational B2B Trade Comparison */
  why: {
    eyebrow: { en: "Why Importers Choose Presto Over Raw", id: "Mengapa Importir Memilih Presto dibanding Mentah" },
    titleHtml: {
      en: "Remove the 100-bone barrier from <em>Southeast Asia's</em> favourite fish.",
      id: "Hilangkan kendala 100+ duri dari ikan favorit <em>Asia Tenggara</em>."
    },
    lead: {
      en: "Compare what raw whole milkfish demands in prep labour versus what Chanos Bandeng Presto delivers straight out of a -18°C export carton.",
      id: "Bandingkan kerumitan mengolah bandeng mentah utuh dengan kepraktisan Chanos Bandeng Presto langsung dari karton ekspor -18°C."
    },
    duelLeftTitle: { en: "Conventional Raw Whole Milkfish", id: "Bandeng Mentah Konvensional" },
    duelLeftSub: { en: "High prep friction for retail & kitchens", id: "Proses olah rumit untuk ritel & dapur" },
    duelLeftItems: [
      { en: "45–60 min scaling, gutting, tweezing & marinating", id: "45–60 menit sisik, bersihkan perut, cabut duri & marinasi" },
      { en: "100+ fine forked Y-bones remain risky for diners", id: "100+ duri cabang halus tetap berisiko saat disantap" },
      { en: "Unseasoned flesh — chef skill determines consistency", id: "Belum berbumbu — rasa sangat bergantung pada juru masak" },
      { en: "No companion sambals included in packaging", id: "Tidak dilengkapi sambal siap saji dalam kemasan" }
    ],
    duelRightTitle: { en: "Chanos Bandeng Presto", id: "Chanos Bandeng Presto" },
    duelRightSub: { en: "Pre-cooked, seasoned & cold-chain export ready", id: "Matang berbumbu & siap rantai dingin ekspor" },
    duelRightItems: [
      { en: "4-minute kitchen finish (pan-fry, air-fry, or grill)", id: "Siap saji dalam 4 menit (goreng, air-fry, atau bakar)" },
      { en: "Spine & fine bones completely tender and 100% edible", id: "Tulang tengah & duri halus lunak 100% dapat dimakan" },
      { en: "Turmeric-garlic spice depth locked inside vacuum barrier", id: "Bumbu kunyit-bawang putih meresap dalam kemasan vakum" },
      { en: "Includes Sambal Madu & Sambal Lebah in every box", id: "Sudah termasuk Sambal Madu & Sambal Lebah di tiap kotak" }
    ],
    channelsTitle: {
      en: "Inspect the commercial fit for your channel:",
      id: "Pilih segmen bisnis Anda untuk melihat keunggulan operasional:"
    },
    channels: [
      {
        id: "retail",
        icon: "package",
        tab: { en: "Supermarkets & Asian Retail", id: "Supermarket & Ritel Asia" },
        headline: {
          en: "A high-margin, giftable freezer hero with two signature sambals inside every box.",
          id: "Produk unggulan lemari beku dengan kemasan menarik dan dua sambal di setiap kotak."
        },
        desc: {
          en: "Shoppers receive a complete Indonesian meal kit in one box: whole soft-bone milkfish plus Sambal Madu (sweet-heat) and Sambal Lebah (fiery). The 6-month -18°C frozen shelf life protects store inventory margins.",
          id: "Konsumen memperoleh paket hidangan lengkap dalam satu kotak: bandeng duri lunak utuh plus Sambal Madu dan Sambal Lebah. Umur simpan beku 6 bulan pada -18°C meminimalkan risiko susut stok."
        },
        bullets: [
          { en: "Complete meal kit: whole fish + 2 signature sambal packs", id: "Paket lengkap: ikan utuh + 2 varian sambal khas" },
          { en: "Clean golden skin (no black coating) appeals to broad shoppers", id: "Kulit bersih keemasan menarik bagi segmen pembeli luas" },
          { en: "6-month frozen shelf life at -18°C for steady rotation", id: "Umur simpan beku 6 bulan (-18°C) untuk rotasi stok terjaga" }
        ]
      },
      {
        id: "horeca",
        icon: "utensils",
        tab: { en: "HORECA & Catering", id: "Restoran, Hotel & Katering" },
        headline: {
          en: "Zero fishmonger deboning labour. Consistent centre-of-plate yield in 4 minutes.",
          id: "Tanpa tenaga cabut duri di dapur. Porsi seragam siap saji dalam 4 menit."
        },
        desc: {
          en: "Chefs slice straight through the softened spine into neat 3- or 4-piece cutlets with zero crumbling, or flake whole fish into rice bowls and fried rice without risking a single sharp pin-bone complaint.",
          id: "Koki dapat memotong lurus menembus tulang lunak menjadi 3–4 potong rapi tanpa hancur, atau menyuwir daging untuk rice bowl dan nasi goreng tanpa khawatir duri tajam."
        },
        bullets: [
          { en: "Eliminates raw scaling, gutting, tweezing, and marination", id: "Menghapus proses sisik, bersihkan perut, cabut duri & marinasi" },
          { en: "100% pre-cooked core eliminates undercooking risk at rush hour", id: "Matang merata hingga tulang — bebas risiko kurang matang saat jam ramai" },
          { en: "Works as crispy egg-battered cutlets, grilled, or flaked bowls", id: "Fleksibel untuk goreng telur, bakar madu, atau suwir nasi" }
        ]
      },
      {
        id: "distributor",
        icon: "shieldCheck",
        tab: { en: "Halal & Specialty Importers", id: "Importir Halal & Distribusi" },
        headline: {
          en: "Five Indonesian origin credentials and -18°C cold-chain discipline from day one.",
          id: "Lima sertifikasi asal Indonesia dan disiplin rantai dingin -18°C sejak hari pertama."
        },
        desc: {
          en: "Backed by PIRT, SKP (Fishery Processing Feasibility), GMP, Halal certification, and BPOM oversight. Vacuum-sealed oxygen-barrier packs protect flavour stability across ocean reefer or insulated air freight.",
          id: "Didukung PIRT, SKP Kelautan & Perikanan, GMP, sertifikasi Halal, dan pengawasan BPOM. Kemasan vakum kedap udara menjaga stabilitas rasa selama pengiriman laut maupun udara."
        },
        bullets: [
          { en: "Halal-certified production unlocks global Halal retail aisles", id: "Sertifikasi Halal membuka pasar ritel Halal internasional" },
          { en: "Clean spice ingredient deck — zero synthetic preservatives", id: "Komposisi rempah dapur bersih — tanpa pengawet sintetis" },
          { en: "Mixed-SKU shipments across Bandeng Presto & bottled sambals", id: "Pemesanan campuran Bandeng Presto & sambal toples" }
        ]
      }
    ]
  },

  pondToPort: {
    eyebrow: { en: "Semarang Expedition Timeline", id: "Linimasa Produksi Semarang" },
    titleHtml: {
      en: "From brackish coastal ponds to <em>-18°C export dispatch</em>.",
      id: "Dari tambak pesisir utara menuju <em>pengiriman beku -18°C</em>."
    },
    lead: {
      en: "Select any step on the vertical expedition rail to inspect how we transform raw Semarang milkfish into a 6-month frozen export line.",
      id: "Pilih setiap tahap di daftar kiri untuk melihat bagaimana bandeng segar Semarang diolah menjadi produk ekspor tahan 6 bulan."
    },
    stages: [
      {
        step: "01",
        id: "harvest",
        short: { en: "Harvest", id: "Panen Tambak" },
        title: { en: "Brackish-water milkfish harvested near Semarang", id: "Panen bandeng tambak pesisir dekat Semarang" },
        text: {
          en: "Whole silvery milkfish (Chanos chanos) are sourced from northern Java coastal tambak ponds where clean brackish water yields sweet, firm flesh free from muddy off-notes.",
          id: "Bandeng utuh berkilau (Chanos chanos) dipilih dari tambak air payau pesisir utara Jawa yang menghasilkan daging gurih, padat, dan bersih."
        },
        metric: { en: "Fresh graded whole fish", id: "Ikan utuh segar tersortir" },
        badge: { en: "Stage 01 · Raw Intake", id: "Tahap 01 · Bahan Baku" },
        icon: "fish",
        image: "assets/img/raw-fish.webp",
        lqip: "assets/img/lqip/raw-fish.webp",
        alt: { en: "Freshly harvested whole silvery milkfish ready for grading", id: "Ikan bandeng utuh segar berkilau siap disortir" }
      },
      {
        step: "02",
        id: "prepare",
        short: { en: "Clean & Spice", id: "Bersih & Bumbu" },
        title: { en: "Hand-cleaned & marinated in whole Indonesian spices", id: "Dibersihkan rapi & dimarinasi rempah Nusantara" },
        text: {
          en: "Each fish is descaled, gutted cleanly, rinsed in potable water, and marinated with fresh turmeric, crushed garlic, Indonesian bay leaf, and sea salt — zero preservatives and zero black skin coating.",
          id: "Setiap ekor disisik, dibersihkan rapi, dicuci air bersih, lalu dibumbui kunyit segar, bawang putih, daun salam, dan garam — tanpa pengawet dan tanpa lapisan kulit hitam."
        },
        metric: { en: "Natural spice brine", id: "Bumbu rempah alami" },
        badge: { en: "Stage 02 · GMP Prep", id: "Tahap 02 · Persiapan GMP" },
        icon: "sparkles",
        image: "assets/img/products/product-3.webp",
        lqip: "assets/img/lqip/product-3.webp",
        alt: { en: "Prepared whole golden milkfish seasoned with natural Indonesian spices", id: "Bandeng utuh berbumbu rempah alami khas Indonesia" }
      },
      {
        step: "03",
        id: "pressure-cook",
        short: { en: "Pressure-Cook", id: "Masak Presto" },
        title: { en: "Superheated steam softens bones right to the tail", id: "Uap bertekanan melunakkan duri hingga ke ekor" },
        text: {
          en: "Whole fish rest on perforated trays inside pressurized vessels for hours. Controlled steam heat hydrolyzes bone collagen so even pin-bones turn tender while loin slices hold cleanly.",
          id: "Ikan disusun di rak dalam tabung presto bertekanan tinggi. Uap panas terukur melunakkan kolagen tulang hingga duri halus dan tulang tengah empuk sempurna tanpa menghancurkan daging."
        },
        metric: { en: "100% soft edible bones", id: "100% duri lunak siap makan" },
        badge: { en: "Stage 03 · Presto Core", id: "Tahap 03 · Tahap Presto" },
        icon: "flame",
        image: "assets/img/products/product-2.webp",
        lqip: "assets/img/lqip/product-2.webp",
        alt: { en: "Whole pressure-cooked Chanos Bandeng Presto on a wooden platter", id: "Chanos Bandeng Presto utuh hasil pemasakan bertekanan" }
      },
      {
        step: "04",
        id: "vacuum-seal",
        short: { en: "Vacuum-Seal", id: "Kemas Vakum" },
        title: { en: "Oxygen-barrier vacuum pouch + dual sambal box", id: "Kantong vakum kedap udara + kotak dua sambal" },
        text: {
          en: "Once cooled hygienically, each fish is vacuum-sealed to prevent air pockets and freezer burn, then boxed alongside one sachet each of Sambal Madu and Sambal Lebah.",
          id: "Setelah didinginkan secara higienis, setiap ekor dikemas vakum untuk mencegah oksidasi dan bunga es, lalu dikemas bersama Sambal Madu dan Sambal Lebah."
        },
        metric: { en: "Vacuum + 2 sambals", id: "Vakum + 2 sambal khas" },
        badge: { en: "Stage 04 · Packaging", id: "Tahap 04 · Pengemasan" },
        icon: "package",
        image: "assets/img/products/product-5.webp",
        lqip: "assets/img/lqip/product-5.webp",
        alt: { en: "Chanos Bandeng Presto retail box alongside plated crispy milkfish and sambal", id: "Kotak kemasan Chanos Bandeng Presto bersama sajian bandeng dan sambal" }
      },
      {
        step: "05",
        id: "freeze",
        short: { en: "Freeze -18°C", id: "Beku -18°C" },
        title: { en: "Deep-frozen at -18°C for a 6-month shelf life", id: "Dibekukan -18°C untuk umur simpan 6 bulan" },
        text: {
          en: "Sealed packs enter -18°C cold storage immediately, locking in moisture and spice aromatics so importers enjoy a stable six-month frozen distribution window without artificial additives.",
          id: "Kemasan tersegel langsung dibekukan pada -18°C untuk mengunci kelembapan dan aroma bumbu, memberi importir umur simpan beku 6 bulan penuh tanpa bahan pengawet."
        },
        metric: { en: "-18°C · 6-month shelf life", id: "-18°C · Simpan 6 bulan" },
        badge: { en: "Stage 05 · Cold Room", id: "Tahap 05 · Ruang Beku" },
        icon: "snowflake",
        image: "assets/img/products/product-4.webp",
        lqip: "assets/img/lqip/product-4.webp",
        alt: { en: "Tender flaky bandeng presto texture preserved through freezing", id: "Tekstur lembut berlapis bandeng presto yang terjaga lewat pembekuan" }
      },
      {
        step: "06",
        id: "export",
        short: { en: "Cold-Chain Export", id: "Ekspor Dingin" },
        title: { en: "Master-carton dispatch via sea reefer or air cargo", id: "Pengiriman master carton via laut atau kargo udara" },
        text: {
          en: "Export cartons are consolidated under continuous temperature control with commercial, origin, and fishery paperwork aligned to your port of entry.",
          id: "Master carton dimuat dengan kontrol rantai dingin lengkap bersama dokumen komersial, asal barang, dan perikanan sesuai syarat pelabuhan tujuan."
        },
        metric: { en: "Port & Air Cold Chain", id: "Rantai Dingin Laut & Udara" },
        badge: { en: "Stage 06 · Export", id: "Tahap 06 · Ekspor" },
        icon: "ship",
        image: "assets/img/cargo.webp",
        lqip: "assets/img/lqip/cargo.webp",
        alt: { en: "Container vessel and cranes at an export cargo terminal", id: "Kapal kontainer di pelabuhan kargo ekspor" }
      }
    ]
  },

  educate: {
    eyebrow: { en: "Interactive Product Science", id: "Sains Kuliner Interaktif" },
    titleHtml: {
      en: "What is <em>Bandeng Presto</em>? Inspect it from skin to spine.",
      id: "Apa itu <em>Bandeng Presto</em>? Bedah dari kulit hingga duri."
    },
    intro: {
      en: "Drag the slider on the left to compare raw milkfish against Chanos Presto, and click markers 1–4 on the diagram to see how pressurized cooking transforms every anatomical zone.",
      id: "Geser pembanding di kiri antara ikan mentah vs. presto, lalu klik titik 1–4 pada diagram untuk memahami perubahan di setiap bagian ikan."
    },
    beforeLabel: { en: "Raw Milkfish", id: "Bandeng Mentah" },
    beforeNote: { en: "100+ sharp Y-bones · lengthy prep", id: "100+ duri tajam · olah rumit" },
    afterLabel: { en: "Chanos Presto", id: "Chanos Presto" },
    afterNote: { en: "Edible soft bones · heat in 4 min", id: "Duri lunak · panaskan 4 menit" },
    sliderHint: { en: "Drag handle left/right to compare raw vs. pressure-cooked", id: "Geser kiri/kanan untuk membandingkan mentah vs. presto" },
    anatomyTitle: { en: "Tap markers 1–4 on the milkfish anatomy:", id: "Klik titik 1–4 pada anatomi bandeng:" },
    anatomyPins: [
      {
        num: "1",
        x: "44%",
        y: "32%",
        zone: { en: "Dorsal Loin & Y-Bone Lattice", id: "Punggung & Jaringan Duri Cabang" },
        detail: {
          en: "Raw milkfish carries over 100 fine forked intermuscular bones along the back. Sustained steam pressure hydrolyzes collagen inside each pin-bone so diners chew right through without noticing sharp splinters.",
          id: "Bandeng mentah menyimpan lebih dari 100 duri cabang halus. Tekanan uap presto melunakkan kolagen tulang hingga empuk dan nyaman dikunyah langsung."
        }
      },
      {
        num: "2",
        x: "50%",
        y: "66%",
        zone: { en: "Buttery Omega-3 Belly Flap", id: "Perut Gurih Kaya Lemak Alami" },
        detail: {
          en: "Prized as the richest cut of milkfish. Natural marine lipids keep the belly succulent through -18°C freezing and baste the fillet from within when heated.",
          id: "Bagian favorit penikmat bandeng. Lemak alaminya menjaga daging perut tetap lembut dan gurih setelah melewati pembekuan -18°C."
        }
      },
      {
        num: "3",
        x: "24%",
        y: "46%",
        zone: { en: "Clean Turmeric-Gold Skin (No Black Coating)", id: "Kulit Bersih Keemasan (Tanpa Lapisan Hitam)" },
        detail: {
          en: "Prepared cleanly without dark skin paint. Seasoned with turmeric, garlic, and bay leaf so the skin crisps golden and appetizing in a skillet or air-fryer.",
          id: "Diolah tanpa lapisan kulit hitam. Meresap bumbu kunyit, bawang putih, dan salam sehingga berkilau keemasan dan renyah saat digoreng."
        }
      },
      {
        num: "4",
        x: "84%",
        y: "48%",
        zone: { en: "Forked Tail & Spine Tip", id: "Ekor Bercabang & Ruas Tulang" },
        detail: {
          en: "Even the central vertebrae and forked tail fin soften thoroughly under pressure — frying up crisp like a savoury cracker with zero plate waste.",
          id: "Hingga tulang belakang dan sirip ekor ikut melunak — renyah gurih saat digoreng kering tanpa menyisakan duri di piring."
        }
      }
    ]
  },

  /* Interactive 3-Finish Kitchen Prep Showcase paired with Nutrition */
  servingFinishes: {
    eyebrow: { en: "From Freezer to Plate in Minutes", id: "Dari Freezer ke Meja Saji" },
    titleHtml: {
      en: "Three crowd-pleasing finishes + <em>whole-fish nutrition</em>.",
      id: "Tiga gaya sajian praktis + <em>nutrisi ikan utuh</em>."
    },
    lead: {
      en: "Already cooked through in Semarang — end consumers and restaurant kitchens only need 4–6 minutes to crisp the outside.",
      id: "Sudah matang sempurna dari Semarang — konsumen rumah tangga maupun dapur restoran hanya perlu 4–6 menit untuk mematangkan kulit renyah."
    },
    tabs: [
      {
        id: "egg-lace",
        tab: { en: "Egg-Lace Cutlets", id: "Goreng Balut Telur" },
        time: { en: "4 min pan-fry", id: "4 menit goreng" },
        image: "assets/img/products/product-5.webp",
        sambal: "Sambal Lebah + Sambal Madu",
        title: { en: "Classic Semarang Bandeng Goreng Telur", id: "Bandeng Goreng Telur Klasik Semarang" },
        desc: {
          en: "Slice thawed whole Chanos into 3 steaks right through the soft spine, dip into whisked egg, and fry 90 seconds per side until lacy and golden.",
          id: "Potong bandeng cair menjadi 3 bagian menembus tulang lunak, celup ke kocokan telur, lalu goreng 90 detik per sisi hingga berserabut renyah."
        }
      },
      {
        id: "whole-airfry",
        tab: { en: "Whole Air-Fried", id: "Utuh Air-Fryer" },
        time: { en: "6 min @ 195°C", id: "6 menit @ 195°C" },
        image: "assets/img/products/product-2.webp",
        sambal: "Sambal Madu",
        title: { en: "Clean-Skin Crispy Whole Milkfish", id: "Bandeng Utuh Kulit Renyah Tanpa Minyak" },
        desc: {
          en: "Brush thawed whole fish lightly with oil and air-fry or pan-sear for 6 minutes until the golden skin blisters crisp from head to forked tail.",
          id: "Oles tipis minyak pada ikan utuh lalu panggang di air-fryer atau teflon selama 6 menit hingga kulit keemasan garing merata hingga ekor."
        }
      },
      {
        id: "rice-bowl",
        tab: { en: "Flaked Bowls & Grill", id: "Suwir Bowl & Bakar" },
        time: { en: "3–5 min finish", id: "3–5 menit saji" },
        image: "assets/img/products/product-4.webp",
        sambal: "Sambal Lebah",
        title: { en: "Zero-Bone Rice Bowls & Glazed Grill", id: "Rice Bowl Suwir & Bandeng Bakar Madu" },
        desc: {
          en: "Coarse-flake crisp milkfish (soft bones included) over jasmine rice with Sambal Lebah, or broil whole glazed with honey-sweet Sambal Madu.",
          id: "Suwir daging bandeng garing bersama duri lunaknya di atas nasi hangat dan Sambal Lebah, atau bakar dengan olesan Sambal Madu."
        }
      }
    ]
  },

  /* IMPORTANT: General nutrition descriptions + mandatory HTML TODO comments */
  nutrition: {
    eyebrow: { en: "Nutritional Highlights", id: "Profil Gizi Alami" },
    titleHtml: { en: "Whole-fish nutrients retained.", id: "Kebaikan nutrisi ikan utuh." },
    lead: {
      en: "General nutritional characteristics of milkfish (Chanos chanos) — non-medical descriptions awaiting accredited batch lab panel verification.",
      id: "Gambaran umum profil gizi alami ikan bandeng — uraian non-medis menunggu verifikasi angka uji laboratorium resmi."
    },
    disclaimer: {
      en: "Buyer compliance note: Descriptions below reflect general food characteristics rather than medical claims. Accredited laboratory nutrition panels for destination packaging labels can be arranged during inquiry.",
      id: "Catatan kepatuhan buyer: Penjelasan berikut merupakan profil pangan umum (bukan klaim medis). Panel uji laboratorium terakreditasi untuk label negara tujuan dapat dikoordinasikan saat inquiry."
    },
    items: [
      {
        id: "protein",
        icon: "zap",
        badge: { en: "Amino Profile", id: "Asam Amino" },
        metricText: { en: "Protein", id: "Protein" },
        title: { en: "Complete Marine Protein", id: "Protein Ikan Lengkap" },
        text: { en: "Short-fibre finfish muscle supporting everyday satiety and gentle digestibility.", id: "Daging putih berserat halus dengan protein hewani lengkap yang mudah dicerna." }
      },
      {
        id: "omega3",
        icon: "droplet",
        badge: { en: "EPA & DHA", id: "EPA & DHA" },
        metricText: { en: "Omega-3", id: "Omega-3" },
        title: { en: "Natural Omega-3 Lipids", id: "Lemak Tak Jenuh Omega-3" },
        text: { en: "Polyunsaturated fatty acids naturally marbled along the rich belly strip.", id: "Asam lemak tak jenuh ganda alami yang tersimpan pada bagian perut gurih." }
      },
      {
        id: "b12",
        icon: "sparkles",
        badge: { en: "B-Vitamins", id: "Vitamin B" },
        metricText: { en: "Vit. B12", id: "Vit. B12" },
        title: { en: "Vitamin B12 & Niacin", id: "Vitamin B12 & Niasin" },
        text: { en: "Coastal fish micronutrients involved in normal energy-yielding metabolism.", id: "Mikronutrien alami ikan pesisir yang berperan dalam metabolisme energi." }
      },
      {
        id: "selenium",
        icon: "gem",
        badge: { en: "Trace Minerals", id: "Mineral" },
        metricText: { en: "Se · P", id: "Se · P" },
        title: { en: "Selenium & Phosphorus", id: "Selenium & Fosfor" },
        text: { en: "Trace marine minerals retained cleanly inside vacuum-sealed packs.", id: "Mineral esensial alami yang terjaga rapi dalam kemasan vakum beku." }
      },
      {
        id: "calcium",
        icon: "bone",
        badge: { en: "Presto Bonus", id: "Keunggulan Presto" },
        metricText: { en: "Soft Bones", id: "Duri Lunak" },
        title: { en: "Edible Bone Calcium", id: "Kalsium Tulang Lunak" },
        text: { en: "Softened pin-bones allow diners to absorb natural bone calcium normally discarded.", id: "Duri lunak yang ikut dimakan menyumbang kalsium tulang ikan secara alami." }
      }
    ]
  },

  sambalMeter: {
    eyebrow: { en: "Two Signatures Bundled in Every Box", id: "Dua Sambal Khas di Setiap Kotak" },
    title: { en: "Meet the twin condiments driving repeat demand.", id: "Mengenal dua pendamping rasa pemicu pembelian ulang." },
    cards: [
      {
        name: "Sambal Madu",
        heat: "40%",
        heatLabel: { en: "Gentle Warmth · 2 / 5", id: "Pedas Lembut · 2 / 5" },
        ingredients: { en: "Red chili · Shallot · Blossom honey · Zero preservatives", id: "Cabai merah · Bawang merah · Madu · Tanpa pengawet" },
        note: { en: "Glossy sweet-savoury balance tailored for families, children, and glazed grilling.", id: "Keseimbangan manis-gurih mengilap yang disukai keluarga maupun olesan panggangan." }
      },
      {
        name: "Sambal Lebah",
        heat: "88%",
        heatLabel: { en: "Fiery Kick · 4.5 / 5", id: "Pedas Berani · 4.5 / 5" },
        ingredients: { en: "Orange bird's-eye chili · Garlic · White pepper · Zero preservatives", id: "Cabai rawit oranye · Bawang putih · Lada · Tanpa pengawet" },
        note: { en: "Punchy aromatic Indonesian chili kick for spice lovers, rice bowls, and HORECA menus.", id: "Pedas harum berkarakter untuk pencinta sambal sejati dan menu restoran." }
      }
    ]
  },

  orderSteps: {
    eyebrow: { en: "Direct Semarang Export Desk", id: "Alur Pemesanan B2B" },
    titleHtml: {
      en: "Build your brief below — move from inquiry to <em>cold-chain dispatch</em>.",
      id: "Susun draf inquiry di bawah — dari pesan awal ke <em>ekspor rantai dingin</em>."
    },
    lead: {
      en: "Every B2B partnership follows four transparent steps with direct Semarang coordination.",
      id: "Setiap kerja sama mengikuti empat tahap transparan dengan koordinasi langsung tim Semarang."
    },
    steps: [
      { num: "01", icon: "message", title: { en: "Send Country & Channel", id: "Kirim Negara & Jalur" }, text: { en: "Select your buyer profile, volume tier, and destination below to generate a pre-filled WhatsApp brief.", id: "Pilih profil pembeli, volume, dan negara tujuan di samping untuk menyusun pesan WhatsApp." } },
      { num: "02", icon: "clipboard", title: { en: "Confirm Pack & Docs", id: "Konfirmasi Kemasan & Dokumen" }, text: { en: "We align on pack weights, master cartons, freight mode, and destination customs or Halal paperwork.", id: "Kami menyelaraskan berat kemasan, karton ekspor, moda kargo, serta dokumen kepabeanan dan Halal." } },
      { num: "03", icon: "fileText", title: { en: "Tailored Quote & MOQ", id: "Penawaran Khusus & MOQ" }, text: { en: "Receive a structured B2B quote reflecting your volume, Incoterms, and fresh batch schedule.", id: "Terima penawaran harga terperinci sesuai volume dan jadwal produksi batch terbaru." } },
      { num: "04", icon: "ship", title: { en: "Freeze & Dispatch -18°C", id: "Beku & Kirim -18°C" }, text: { en: "Your batch is cooked, vacuum-sealed, held at -18°C, and handed to cold-chain freight.", id: "Batch dimasak, divakum, distabilkan pada -18°C, lalu dikirim melalui kargo dingin." } }
    ]
  },

  exportReadiness: {
    eyebrow: { en: "Cold-Chain Architecture & Origin Hub", id: "Arsitektur Rantai Dingin & Titik Asal" },
    titleHtml: {
      en: "Engineered in Semarang for <em>port-to-warehouse</em> integrity.",
      id: "Dirancang di Semarang demi keutuhan mutu <em>hingga gudang tujuan</em>."
    },
    lead: {
      en: "Inspect our three-layer packaging cutaway and Semarang cold-chain hub — ready to discuss air cargo or sea reefer lanes for your market.",
      id: "Pelajari sistem perlindungan kemasan tiga lapis dan titik asal Semarang — siap mendiskusikan pengiriman kargo udara maupun kontainer reefer laut."
    },
    originLabel: { en: "Origin Hub · Semarang, ID (6°58′S 110°25′E)", id: "Titik Asal · Semarang, ID (6°58′LS 110°25′BT)" },
    mapDisclaimer: {
      en: "Illustrative corridor map anchored at Semarang, Central Java — we do not claim pre-assigned country exclusivity; message us with your port of entry.",
      id: "Visualisasi ilustratif jalur kargo dari Semarang, Jawa Tengah — sampaikan pelabuhan/bandara tujuan Anda untuk pengecekan rute pengiriman."
    },
    packLayersTitle: { en: "3-Layer Export Packaging Protection", id: "Perlindungan Kemasan Ekspor 3 Lapis" },
    packLayers: [
      { layer: "L1", icon: "lock", title: { en: "Food-Grade Vacuum Barrier Pouch", id: "Kantong Vakum Kedap Udara" }, text: { en: "Hugs whole cooked fish tightly to block ice crystals, oxidation, and aroma loss.", id: "Membungkus rapat ikan utuh untuk mencegah bunga es, oksidasi, dan hilangnya aroma." } },
      { layer: "L2", icon: "package", title: { en: "Retail Box + Dual Sambal Packs", id: "Kotak Retail + Sepasang Sambal" }, text: { en: "Protects fish geometry while bundling Sambal Madu & Sambal Lebah inside.", id: "Melindungi keutuhan ikan sekaligus menyertakan Sambal Madu & Sambal Lebah di dalamnya." } },
      { layer: "L3", icon: "snowflake", title: { en: "-18°C Export Master Carton", id: "Master Carton Ekspor -18°C" }, text: { en: "Pallet-ready export cartons designed for insulated air freight or sea reefer holds.", id: "Karton ekspor kokoh untuk penyusunan palet di kargo udara berinsulasi maupun kontainer reefer." } }
    ]
  },

  closingCta: {
    eyebrow: { en: "Direct Semarang Export Desk", id: "Meja Ekspor Langsung Semarang" },
    titleHtml: {
      en: "Ready to source <em>Bandeng Presto</em> for your market?",
      id: "Siap menghadirkan <em>Bandeng Presto</em> di pasar Anda?"
    },
    text: {
      en: "Chat directly with our Semarang B2B desk on WhatsApp for tailored pricing, MOQ, sample logistics, and export documentation.",
      id: "Hubungi langsung meja ekspor Semarang kami di WhatsApp untuk penawaran harga, MOQ, pengiriman sampel, dan dokumen ekspor."
    }
  }
};
