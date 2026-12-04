/* ==========================================================================
   SECONDARY PAGES DATA — Products Studio, About Story/Spices/Gallery/Team,
   Journal UI strings, and Contact B2B Desk & Buyer Readiness Checklist.
   Edit values here; no HTML edits required.
   ========================================================================== */
var CHANOS = (window.CHANOS = window.CHANOS || {});

CHANOS.pages = {
  /* ---------------- PRODUCTS PAGE ---------------- */
  products: {
    hero: {
      eyebrow: { en: "Export Product Catalogue", id: "Katalog Produk Ekspor" },
      titleHtml: {
        en: "Whole Soft-Bone Milkfish &amp; <em>Artisanal Indonesian Sambals</em>.",
        id: "Bandeng Presto Utuh &amp; <em>Sambal Khas Nusantara</em>."
      },
      lead: {
        en: "Every listing is structured for B2B buyers — inspect specifications, open high-resolution photos, compare storage profiles, and assemble a multi-SKU WhatsApp inquiry in seconds.",
        id: "Seluruh katalog dirancang untuk pembeli B2B — periksa spesifikasi teknis, perbesar foto, bandingkan profil penyimpanan, dan susun inquiry WhatsApp multi-produk dalam hitungan detik."
      }
    },
    comparison: {
      eyebrow: { en: "Side-by-Side Specification Matrix", id: "Tabel Perbandingan Spesifikasi" },
      titleHtml: { en: "Compare SKUs for <em>container &amp; pallet</em> planning.", id: "Bandingkan varian untuk perencanaan <em>karton &amp; palet</em>." },
      columns: [
        { key: "sku", label: { en: "Product SKU", id: "Varian Produk" } },
        { key: "form", label: { en: "Format", id: "Bentuk Produk" } },
        { key: "flavour", label: { en: "Flavour & Heat", id: "Profil Rasa & Pedas" } },
        { key: "weight", label: { en: "Unit Weight", id: "Berat Bersih" } },
        { key: "storage", label: { en: "Storage", id: "Penyimpanan" } },
        { key: "shelf", label: { en: "Shelf Life", id: "Umur Simpan" } },
        { key: "pack", label: { en: "Primary Pack", id: "Kemasan Utama" } }
      ],
      rows: [
        {
          id: "bandeng-presto",
          sku: "Chanos Bandeng Presto",
          form: { en: "Whole soft-bone milkfish", id: "Bandeng utuh duri lunak" },
          flavour: { en: "Savoury turmeric, garlic & bay leaf", id: "Gurih kunyit, bawang putih & salam" },
          weight: { en: "± 250–300 g / fish", id: "± 250–300 g / ekor" },
          storage: { en: "Frozen (-18°C)", id: "Beku (-18°C)" },
          shelf: { en: "6 months frozen", id: "6 bulan (beku)" },
          pack: { en: "Vacuum pouch + retail box (includes 2 sambals)", id: "Vakum + kotak retail (isi 2 sambal)" }
        },
        {
          id: "sambal-madu",
          sku: "Sambal Madu",
          form: { en: "Honey chili condiment", id: "Sambal madu" },
          flavour: { en: "Sweet-savoury · Mild-medium heat (2/5)", id: "Manis-gurih · Pedas lembut (2/5)" },
          weight: { en: "125 g / jar*", id: "125 g / toples*" },
          storage: { en: "Chilled (or frozen)", id: "Dingin (atau beku)" },
          shelf: { en: "1 month chilled", id: "1 bulan (dingin)" },
          pack: { en: "Sealed jar (also bundled in fish box)", id: "Toples segel (juga ada di kotak bandeng)" }
        },
        {
          id: "sambal-lebah",
          sku: "Sambal Lebah",
          form: { en: "Bird's-eye chili condiment", id: "Sambal cabai rawit" },
          flavour: { en: "Bold garlic-pepper · High heat (4.5/5)", id: "Pedas berani bawang-lada (4.5/5)" },
          weight: { en: "125 g / jar*", id: "125 g / toples*" },
          storage: { en: "Chilled (or frozen)", id: "Dingin (atau beku)" },
          shelf: { en: "1 month chilled", id: "1 bulan (dingin)" },
          pack: { en: "Sealed jar (also bundled in fish box)", id: "Toples segel (juga ada di kotak bandeng)" }
        },
        {
          id: "variant-4",
          sku: "Variant 04 (Coming Soon)",
          form: { en: "To be confirmed", id: "Akan dikonfirmasi" },
          flavour: { en: "In R&D testing", id: "Dalam tahap pengembangan" },
          weight: { en: "TBC", id: "TBC" },
          storage: { en: "TBC", id: "TBC" },
          shelf: { en: "TBC", id: "TBC" },
          pack: { en: "Register interest via WhatsApp", id: "Daftar minat via WhatsApp" }
        }
      ],
      footnote: {
        // TODO (owner): confirm jar weight (125 g on old catalog vs 160 g on jar photo)
        en: "*Note: Standalone sambal pack sizes and export master-carton counts are confirmed per destination order.",
        id: "*Catatan: Ukuran kemasan sambal tersendiri dan isi per master carton ekspor dikonfirmasi sesuai pesanan tujuan."
      }
    },
    pairing: {
      eyebrow: { en: "Culinary Pairing & Menu Studio", id: "Studio Padu Padan & Ide Menu" },
      titleHtml: {
        en: "Four commercial ways your buyers can <em>serve &amp; merchandise</em> Chanos.",
        id: "Empat kreasi sajian komersial untuk <em>pelanggan ritel &amp; restoran</em>."
      },
      lead: {
        en: "Great B2B seafood sells faster when downstream chefs and home shoppers immediately see how to plate it.",
        id: "Produk olahan laut B2B bergerak lebih cepat ketika koki maupun konsumen akhir langsung memahami cara penyajiannya."
      },
      ideas: [
        {
          tag: { en: "Semarang Classic · 4 Min", id: "Klasik Semarang · 4 Menit" },
          title: { en: "Bandeng Goreng Telur (Egg-Lace Cutlets)", id: "Bandeng Goreng Balut Telur" },
          image: "assets/img/products/product-5.webp",
          pairing: "Sambal Lebah + Sambal Madu",
          desc: {
            en: "Cut thawed whole fish into 3 steaks right through the soft bone, dip in whisked egg, and deep-fry 90 seconds per side for lacy golden edges.",
            id: "Potong ikan utuh menjadi 3 bagian menembus tulang lunak, celup kocokan telur, lalu goreng 90 detik per sisi hingga berserabut keemasan."
          }
        },
        {
          tag: { en: "Clean Whole Plate · 6 Min", id: "Sajian Utuh · 6 Menit" },
          title: { en: "Crispy Pan-Seared or Air-Fried Whole Milkfish", id: "Bandeng Utuh Panggang / Air-Fry" },
          image: "assets/img/products/product-2.webp",
          pairing: "Sambal Madu",
          desc: {
            en: "Brush dry skin lightly with oil and air-fry at 195°C until the turmeric-gold skin blisters crisp and the forked tail turns crunchy.",
            id: "Oles tipis permukaan kulit dengan minyak lalu air-fry pada 195°C hingga kulit garing keemasan dan sirip ekor renyah."
          }
        },
        {
          tag: { en: "Fast-Casual HORECA · 3 Min", id: "Menu Kafe & Katering · 3 Menit" },
          title: { en: "Flaked Soft-Bone Bandeng Rice Bowl", id: "Rice Bowl Bandeng Suwir Pedas" },
          image: "assets/img/products/product-4.webp",
          pairing: "Sambal Lebah",
          desc: {
            en: "Coarse-flake crisped bandeng (soft pin-bones included — zero waste!) over warm jasmine rice with cucumber, egg, and fiery Sambal Lebah.",
            id: "Suwir kasar bandeng goreng garing (beserta duri lunaknya!) di atas nasi hangat dengan lalapan dan Sambal Lebah."
          }
        },
        {
          tag: { en: "BBQ & Grill Menu · 5 Min", id: "Menu Bakaran · 5 Menit" },
          title: { en: "Honey-Chili Glazed Bandeng Bakar", id: "Bandeng Bakar Oles Sambal Madu" },
          image: "assets/img/products/product-3.webp",
          pairing: "Sambal Madu + Lime",
          desc: {
            en: "Baste whole pre-cooked bandeng with Sambal Madu and a splash of lime under a broiler for a caramelized, sweet-smoky glaze.",
            id: "Oleskan campuran Sambal Madu dan perasan jeruk nipis saat membakar ikan untuk menghasilkan lapisan karamel manis-pedas."
          }
        }
      ]
    }
  },

  /* ---------------- ABOUT PAGE ---------------- */
  about: {
    hero: {
      eyebrow: { en: "Our Story & Semarang Craft", id: "Kisah Kami & Keahlian Semarang" },
      titleHtml: {
        en: "Born in Semarang's culinary heartland, built for <em>global B2B trust</em>.",
        id: "Lahir di jantung kuliner Semarang, dibangun untuk <em>kepercayaan B2B global</em>."
      },
      lead: {
        en: "How a beloved Central Javanese soft-bone milkfish tradition evolved into a disciplined, certification-backed export kitchen.",
        id: "Bagaimana tradisi bandeng duri lunak kebanggaan Jawa Tengah berkembang menjadi dapur produksi berorientasi ekspor yang terstandarisasi."
      }
    },
    story: {
      // TODO (owner): lengkapi dengan tahun berdiri resmi, nama pendiri, dan kisah awal keluarga Chanos Bandeng Presto
      eyebrow: { en: "Heritage of Northern Java", id: "Warisan Pesisir Utara Jawa" },
      titleHtml: {
        en: "Why Semarang is synonymous with <em>Bandeng Presto</em>.",
        id: "Mengapa Semarang identik dengan <em>Bandeng Presto</em>."
      },
      paragraphs: [
        {
          en: "Along the northern coast of Central Java, centuries-old brackish-water ponds (tambak) blend Java Sea tides with mineral-rich volcanic river water — creating ideal conditions for raising sleek, sweet-fleshed milkfish (Chanos chanos). Since the late 1970s, Semarang has been celebrated across Indonesia as the culinary capital that mastered high-pressure steaming to turn this notoriously bony fish completely tender.",
          id: "Di sepanjang pesisir utara Jawa Tengah, tambak air payau memadukan pasang Laut Jawa dengan aliran sungai pegunungan — menciptakan habitat ideal bagi ikan bandeng (Chanos chanos) berdaging manis dan gurih. Sejak akhir 1970-an, Kota Semarang dikenal di seluruh Indonesia sebagai pelopor teknik presto yang melunakkan duri bandeng secara sempurna."
        },
        {
          en: "Chanos Bandeng Presto grew out of that Semarang kitchen tradition in Karanganyar Gunung, Candisari — dedicated to preparing clean, honest bandeng presto seasoned purely with natural Indonesian spices and paired with house-cooked Sambal Madu and Sambal Lebah.",
          id: "Chanos Bandeng Presto tumbuh dari tradisi dapur Semarang di kawasan Karanganyar Gunung, Candisari — berfokus menghadirkan bandeng presto bersih tanpa lapisan kulit hitam, berbumbu rempah alami tanpa pengawet, lengkap dengan racikan Sambal Madu dan Sambal Lebah."
        },
        {
          en: "Today, our operation focuses squarely on B2B fulfillment: combining artisanal spice balance with GMP process controls, five Indonesian food-safety and Halal credentials, oxygen-barrier vacuum packaging, and -18°C cold-chain readiness for international importers and distributors.",
          id: "Kini operasional kami berfokus penuh pada pemenuhan B2B: memadukan cita rasa autentik dengan pengendalian mutu GMP, lima standar keamanan pangan & Halal, pengemasan vakum kedap udara, serta kesiapan rantai dingin -18°C bagi importir dan distributor mancanegara."
        }
      ],
      todoNote: {
        en: "Editorial note: Specific founding year and family founder anecdotes are structured placeholders awaiting owner confirmation.",
        id: "Catatan redaksi: Detail tahun berdiri spesifik dan kisah pendiri akan dilengkapi sesuai konfirmasi akhir dari owner."
      }
    },
    spices: {
      eyebrow: { en: "Clean-Label Indonesian Herbarium", id: "Rempah Alami Tanpa Pengawet" },
      titleHtml: {
        en: "Seasoned with real kitchen aromatics — <em>nothing synthetic</em>.",
        id: "Dibumbui rempah dapur asli — <em>tanpa bahan pengawet</em>."
      },
      items: [
        { name: { en: "Fresh Java Turmeric", id: "Kunyit Segar Jawa" }, role: { en: "Natural golden hue & warm earthy aroma", id: "Warna keemasan alami & aroma hangat" } },
        { name: { en: "Crushed Garlic & Shallot", id: "Bawang Putih & Merah" }, role: { en: "Deep savoury umami infused under pressure", id: "Gurih alami yang meresap saat dipresto" } },
        { name: { en: "Indonesian Bay Leaf (Salam)", id: "Daun Salam Nusantara" }, role: { en: "Subtle herbal brightness that lifts marine notes", id: "Harum daun rempah khas penyeimbang rasa ikan" } },
        { name: { en: "Blossom Honey & Bird's-Eye Chili", id: "Madu & Cabai Rawit Pilihan" }, role: { en: "Crafted into our twin Sambal Madu & Sambal Lebah", id: "Diracik menjadi pasangan Sambal Madu & Sambal Lebah" } }
      ]
    },
    milestones: {
      // TODO (owner): ganti label fase (Phase 01..04) dengan tahun tonggak sejarah asli perusahaan
      eyebrow: { en: "Journey & Evolution", id: "Perjalanan & Tonggak Perkembangan" },
      titleHtml: { en: "From local Semarang kitchen to <em>export readiness</em>.", id: "Dari dapur Semarang menuju <em>kesiapan pasar ekspor</em>." },
      items: [
        {
          era: { en: "Foundation", id: "Awal Berdiri" },
          title: { en: "Perfecting the Semarang Soft-Bone Recipe", id: "Menyempurnakan Resep Bandeng Duri Lunak" },
          text: { en: "Developing our clean-skin, natural-spice pressure-cooking profile alongside house recipes for Sambal Madu and Sambal Lebah.", id: "Mengembangkan teknik presto kulit bersih berbumbu alami bersama resep khas Sambal Madu dan Sambal Lebah." }
        },
        {
          era: { en: "Packaging Upgrade", id: "Inovasi Kemasan" },
          title: { en: "Vacuum-Seal & -18°C Cold-Chain Standardization", id: "Standarisasi Kemasan Vakum & Beku -18°C" },
          text: { en: "Transitioning into oxygen-barrier vacuum pouches and -18°C deep-freezing to achieve a reliable 6-month frozen shelf life without preservatives.", id: "Beralih ke kemasan vakum kedap udara dan pembekuan -18°C untuk mencapai umur simpan 6 bulan tanpa bahan pengawet." }
        },
        {
          era: { en: "Compliance", id: "Sertifikasi Mutu" },
          title: { en: "5-Standard Food Safety & Halal Alignment", id: "Pemenuhan 5 Standar Pangan & Halal" },
          text: { en: "Building structured hygiene and regulatory alignment across PIRT, SKP (Fishery Processing Feasibility), GMP, Halal, and BPOM.", id: "Membangun kepatuhan standar produksi melalui PIRT, SKP Perikanan, GMP, Halal, dan BPOM." }
        },
        {
          era: { en: "Global B2B", id: "Ekspansi B2B" },
          title: { en: "Dedicated Inquiry-Based Export Desk", id: "Layanan Kemitraan Ekspor B2B Internasional" },
          text: { en: "Opening direct WhatsApp B2B consultation for overseas importers, distributors, and grocery partners seeking authentic Indonesian milkfish.", id: "Membuka jalur konsultasi ekspor B2B langsung bagi distributor dan importir internasional." }
        }
      ]
    },
    values: [
      { icon: "shieldCheck", title: { en: "Uncompromised Hygiene", id: "Higienitas Tanpa Kompromi" }, text: { en: "GMP-guided separation between raw preparation and post-cook vacuum sealing.", id: "Pemisahan alur kerja bahan mentah dan ruang kemas vakum sesuai prinsip GMP." } },
      { icon: "leaf", title: { en: "Honest Clean Ingredients", id: "Komposisi Jujur & Bersih" }, text: { en: "Zero chemical preservatives and zero artificial black skin paint — just fish, spices, and cold.", id: "Tanpa pengawet kimia dan tanpa pewarna kulit hitam — murni ikan segar, rempah, dan suhu beku." } },
      { icon: "gauge", title: { en: "Batch-to-Batch Consistency", id: "Konsistensi Antar-Batch" }, text: { en: "Checked for spine softness, moisture retention, and seal integrity before freezing.", id: "Setiap batch diperiksa kelunakan duri, tekstur daging, dan kerapatan vakum sebelum dibekukan." } },
      { icon: "users", title: { en: "Direct Partner Transparency", id: "Transparansi Mitra B2B" }, text: { en: "Straightforward communication on MOQ, lead times, and export paperwork.", id: "Komunikasi lugas terkait MOQ, jadwal produksi, dan kelengkapan dokumen ekspor." } }
    ],
    gallery: [
      { src: "assets/img/raw-fish.webp", lqip: "assets/img/lqip/raw-fish.webp", tag: { en: "Raw Intake", id: "Bahan Baku" }, caption: { en: "Freshly harvested whole silvery milkfish (Chanos chanos) prior to grading", id: "Bandeng segar utuh (Chanos chanos) sebelum proses sortir" } },
      { src: "assets/img/products/product-2.webp", lqip: "assets/img/lqip/product-2.webp", tag: { en: "Signature Whole", id: "Sajian Utuh" }, caption: { en: "Golden Chanos Bandeng Presto plated whole alongside retail packaging", id: "Chanos Bandeng Presto utuh keemasan bersama kotak kemasan" } },
      { src: "assets/img/products/sambal-madu.webp", lqip: "assets/img/lqip/sambal-madu.webp", tag: { en: "Sambal Madu", id: "Sambal Madu" }, caption: { en: "Sweet-savoury Sambal Madu crafted with red chili, shallots, and honey", id: "Sambal Madu manis-gurih dari cabai merah, bawang merah, dan madu" } },
      { src: "assets/img/products/product-5.webp", lqip: "assets/img/lqip/product-5.webp", tag: { en: "Serving Style", id: "Gaya Saji" }, caption: { en: "Semarang-style crispy egg-battered bandeng presto cutlets with dual sambals", id: "Potongan bandeng presto goreng telur renyah khas Semarang" } },
      { src: "assets/img/products/sambal-lebah.webp", lqip: "assets/img/lqip/sambal-lebah.webp", tag: { en: "Sambal Lebah", id: "Sambal Lebah" }, caption: { en: "Fiery Sambal Lebah made with orange bird's-eye chilies, garlic, and white pepper", id: "Sambal Lebah pedas dari cabai rawit oranye, bawang putih, dan lada" } },
      { src: "assets/img/cargo.webp", lqip: "assets/img/lqip/cargo.webp", tag: { en: "Export Logistics", id: "Logistik Ekspor" }, caption: { en: "Maritime container logistics supporting -18°C cold-chain export dispatch", id: "Jalur logistik kontainer pendukung pengiriman ekspor rantai dingin -18°C" } },
      { src: "assets/img/placeholders/facility-slot.svg", lqip: "", placeholder: true, tag: { en: "Facility Slot (TODO)", id: "Slot Foto Dapur (TODO)" }, caption: { en: "Placeholder for Semarang pressure-cooking & vacuum-room photography", id: "Slot placeholder untuk foto ruang presto & kemas vakum di Semarang" } }
    ],
    team: [
      // TODO (owner): ganti placeholder tim ini dengan nama/jabatan/foto asli atau sembunyikan bila tidak diperlukan
      { role: { en: "Production & Culinary Quality Lead", id: "Kepala Produksi & Mutu Kuliner" }, name: { en: "Semarang Kitchen Team (TODO: Owner Name)", id: "Tim Produksi Semarang (TODO: Nama Owner)" }, bio: { en: "Oversees raw milkfish grading, spice brining, pressure-cooking cycles, and sensory soft-bone QC.", id: "Mengawasi sortir bahan baku, racikan rempah, siklus presto, dan uji kelunakan duri." } },
      { role: { en: "Cold-Chain & Export Partnerships", id: "Kemitraan Ekspor & Rantai Dingin" }, name: { en: "B2B Export Desk (Semarang)", id: "Tim Kemitraan B2B (Semarang)" }, bio: { en: "Coordinates buyer inquiries, MOQ quotations, master-carton packing, and export documentation.", id: "Menangani konsultasi buyer, penawaran MOQ, pengemasan ekspor, dan dokumen pengiriman." } }
    ]
  },

  /* ---------------- CONTACT PAGE ---------------- */
  contact: {
    hero: {
      eyebrow: { en: "Direct B2B Export Desk · Semarang", id: "Meja Ekspor B2B Langsung · Semarang" },
      titleHtml: {
        en: "Start your <em>export inquiry</em> — tailored to your volume &amp; port.",
        id: "Mulai <em>inquiry ekspor</em> Anda — sesuai volume &amp; pelabuhan tujuan."
      },
      lead: {
        en: "Fill out the structured B2B brief below to generate a pre-formatted WhatsApp inquiry straight to our Semarang team — zero backend storage, zero middleman delay.",
        id: "Isi formulir spesifikasi B2B di bawah untuk membuat draf pesan WhatsApp terstruktur langsung ke tim Semarang kami — cepat, rapi, dan tanpa perantara."
      }
    },
    volumes: [
      { value: "Sample / Trial Evaluation Pack", label: { en: "Sample / Trial Evaluation Pack", id: "Paket Sampel / Uji Evaluasi" } },
      { value: "Under 1 Pallet (Air / LCL Trial)", label: { en: "Under 1 Pallet (Air Cargo / Trial)", id: "Di bawah 1 Palet (Uji Pasar / Udara)" } },
      { value: "1 – 3 Pallets", label: { en: "1 – 3 Pallets", id: "1 – 3 Palet" } },
      { value: "20ft / 40ft Reefer Container", label: { en: "20ft / 40ft Reefer Container (-18°C)", id: "Kontainer Reefer 20ft / 40ft (-18°C)" } },
      { value: "Recurring Monthly Contract Supply", label: { en: "Recurring Monthly Supply", id: "Pasokan Rutin Bulanan" } }
    ],
    checklistTitle: { en: "What to prepare for a fast quotation", id: "Daftar persiapan agar penawaran lebih cepat" },
    checklistSub: { en: "Tick off what you already know (optional helper):", id: "Centang detail yang sudah Anda siapkan (alat bantu opsional):" },
    checklist: [
      { en: "Destination country & port / airport of entry", id: "Negara tujuan serta pelabuhan / bandara masuk" },
      { en: "Target channel (Retail supermarket, HORECA, or Wholesale)", id: "Segmen pasar (Ritel supermarket, HORECA, atau Distribusi)" },
      { en: "Preferred SKUs (Bandeng Presto, Sambal Madu, Sambal Lebah)", id: "Varian produk yang diminati (Bandeng Presto, Sambal Madu, Sambal Lebah)" },
      { en: "Estimated initial trial volume or pallet count", id: "Estimasi volume pesanan awal atau jumlah palet" },
      { en: "Destination labelling, Halal, or Health Certificate requirements", id: "Kebutuhan label bahasa lokal, Halal, atau Health Certificate" }
    ]
  }
};
