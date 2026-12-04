/* ==========================================================================
   PRODUCTS — the single source for product cards, quick-view, catalog,
   comparison table and the inquiry basket.

   To add a product: copy one object, give it a unique `id`, and set
   `category` to "bandeng" or "sambal". Set `comingSoon: true` for teasers.
   Images: put files in /assets/img/products/ (webp, ~1000px wide) and an
   optional 24px LQIP in /assets/img/lqip/ for the blur-up effect.
   ========================================================================== */
var CHANOS = (window.CHANOS = window.CHANOS || {});

CHANOS.productCategories = [
  { id: "all", label: { en: "All products", id: "Semua produk" } },
  { id: "bandeng", label: { en: "Bandeng Presto", id: "Bandeng Presto" } },
  { id: "sambal", label: { en: "Sambal", id: "Sambal" } }
];

CHANOS.products = [
  {
    id: "bandeng-presto",
    category: "bandeng",
    featured: true,
    name: { en: "Chanos Bandeng Presto", id: "Chanos Bandeng Presto" },
    subtitle: { en: "Whole pressure-cooked milkfish", id: "Bandeng presto utuh" },
    short: {
      en: "Whole milkfish, presto-cooked until every bone is soft — tender, firm flesh, ready to fry or grill straight from the pack.",
      id: "Bandeng utuh dipresto hingga seluruh durinya lunak — daging lembut namun padat, siap digoreng atau dibakar langsung dari kemasan."
    },
    description: {
      en: "Our signature product. Whole milkfish (Chanos chanos) are seasoned and pressure-cooked until the bones are soft through to the tail, so the whole fish can be enjoyed without picking out bones. Cooked without a black skin coating, vacuum-sealed and frozen at -18°C for export. Each box includes one pack each of Sambal Madu and Sambal Lebah.",
      id: "Produk andalan kami. Bandeng utuh (Chanos chanos) dibumbui dan dimasak presto hingga durinya lunak sampai ke ekor, sehingga ikan bisa dinikmati tanpa memilah duri. Dimasak tanpa lapisan kulit hitam, dikemas vakum, dan dibekukan pada -18°C untuk ekspor. Setiap kotak berisi masing-masing satu kemasan Sambal Madu dan Sambal Lebah."
    },
    images: [
      { src: "assets/img/products/product-2.webp", small: "assets/img/products/product-2-600.webp", lqip: "assets/img/lqip/product-2.webp", w: 1000, h: 1500,
        alt: { en: "Whole fried bandeng presto on a wooden board with sambal and the Chanos box", id: "Bandeng presto utuh goreng di atas papan kayu dengan sambal dan kotak Chanos" } },
      { src: "assets/img/products/product-3.webp", small: "assets/img/products/product-3-600.webp", lqip: "assets/img/lqip/product-3.webp", w: 1000, h: 1500,
        alt: { en: "Two serving styles of bandeng presto: egg-battered pieces and a whole fried fish", id: "Dua gaya penyajian bandeng presto: potongan berbalut telur dan ikan goreng utuh" } },
      { src: "assets/img/products/product-5.webp", small: "assets/img/products/product-5-600.webp", lqip: "assets/img/lqip/product-5.webp", w: 1000, h: 1500,
        alt: { en: "Crispy egg-battered bandeng presto pieces with two sambal bowls", id: "Potongan bandeng presto renyah berbalut telur dengan dua mangkuk sambal" } },
      { src: "assets/img/products/product-4.webp", small: "assets/img/products/product-4-600.webp", lqip: "assets/img/lqip/product-4.webp", w: 1000, h: 1500,
        alt: { en: "A piece of crispy bandeng presto dipped in sambal", id: "Sepotong bandeng presto renyah dicocol sambal" } }
    ],
    specs: [
      { key: "form", label: { en: "Form", id: "Bentuk" }, value: { en: "Whole fish, soft-bone, ready to heat", id: "Ikan utuh, duri lunak, siap dipanaskan" } },
      { key: "weight", label: { en: "Net weight", id: "Berat bersih" }, value: { en: "± 250–300 g per fish", id: "± 250–300 g per ekor" } }, // TODO (owner): confirm weight range / grades
      { key: "storage", label: { en: "Storage", id: "Penyimpanan" }, value: { en: "Frozen at -18°C", id: "Beku pada -18°C" } },
      { key: "shelf", label: { en: "Shelf life", id: "Umur simpan" }, value: { en: "6 months frozen", id: "6 bulan (beku)" } },
      { key: "packaging", label: { en: "Packaging", id: "Kemasan" }, value: { en: "Vacuum-sealed, retail box (sambal included)", id: "Vakum, kotak retail (termasuk sambal)" } },
      { key: "origin", label: { en: "Origin", id: "Asal" }, value: { en: "Semarang, Indonesia", id: "Semarang, Indonesia" } },
      { key: "moq", label: { en: "MOQ", id: "MOQ" }, value: { en: "Confirmed per destination", id: "Dikonfirmasi per tujuan" } }
    ],
    serving: [
      { en: "Pan- or deep-fried until golden", id: "Digoreng hingga keemasan" },
      { en: "Egg-battered & crispy (bandeng telur)", id: "Dibalut telur & renyah (bandeng telur)" },
      { en: "Grilled or air-fried with sambal", id: "Dibakar atau air-fry dengan sambal" },
      { en: "Flaked into rice bowls & fried rice", id: "Disuwir untuk rice bowl & nasi goreng" }
    ],
    tags: [{ en: "-18°C", id: "-18°C" }, { en: "6-month shelf life", id: "Simpan 6 bulan" }, { en: "Halal", id: "Halal" }]
  },
  {
    id: "sambal-madu",
    category: "sambal",
    name: { en: "Sambal Madu", id: "Sambal Madu" },
    subtitle: { en: "Honey chili sauce", id: "Sambal madu" },
    short: {
      en: "Sweet-savoury signature honey chili sauce — the natural partner for bandeng presto and countless side dishes.",
      id: "Sambal madu khas yang manis-gurih — pasangan alami bandeng presto dan beragam lauk."
    },
    description: {
      en: "A balanced, sweet-savoury sambal made with red chili, shallots and honey. Gentle heat with a glossy finish that pairs beautifully with fried fish, grilled meats and rice dishes. Made without preservatives. Also included as a pack in every Chanos Bandeng Presto box.",
      id: "Sambal manis-gurih yang seimbang dari cabai merah, bawang merah, dan madu. Pedas lembut dengan tampilan mengilap, cocok dengan ikan goreng, daging bakar, dan aneka nasi. Tanpa pengawet. Juga disertakan dalam setiap kotak Chanos Bandeng Presto."
    },
    images: [
      { src: "assets/img/products/sambal-madu.webp", small: "assets/img/products/sambal-madu.webp", lqip: "assets/img/lqip/sambal-madu.webp", w: 559, h: 559,
        alt: { en: "Jar of Chanos Sambal Madu honey chili sauce surrounded by spices", id: "Toples Sambal Madu Chanos dikelilingi rempah" } }
    ],
    ingredients: { en: "Red chili, shallot, salt, honey, cooking oil", id: "Cabai teropong merah, bawang merah, garam, madu, minyak goreng" }, // TODO verify (read from label)
    specs: [
      { key: "form", label: { en: "Form", id: "Bentuk" }, value: { en: "Chili sauce (sambal)", id: "Sambal" } },
      { key: "weight", label: { en: "Net weight", id: "Berat bersih" }, value: { en: "125 g per jar", id: "125 g per kemasan" } }, // TODO (owner): old site says 125 g; label photo shows 160 g — confirm
      { key: "storage", label: { en: "Storage", id: "Penyimpanan" }, value: { en: "Chilled; freeze for longer storage", id: "Dingin; bekukan untuk simpan lebih lama" } },
      { key: "shelf", label: { en: "Shelf life", id: "Umur simpan" }, value: { en: "1 month chilled", id: "1 bulan (dingin)" } }, // TODO (owner): confirm chilled & frozen shelf life
      { key: "packaging", label: { en: "Packaging", id: "Kemasan" }, value: { en: "Sealed jar", id: "Toples tersegel" } }, // TODO: old site says plastic bottle
      { key: "origin", label: { en: "Origin", id: "Asal" }, value: { en: "Semarang, Indonesia", id: "Semarang, Indonesia" } },
      { key: "moq", label: { en: "MOQ", id: "MOQ" }, value: { en: "Confirmed per destination", id: "Dikonfirmasi per tujuan" } }
    ],
    serving: [
      { en: "Dip for bandeng presto & fried chicken", id: "Cocolan bandeng presto & ayam goreng" },
      { en: "Glaze for grilled fish or satay", id: "Olesan ikan bakar atau sate" },
      { en: "Stir through fried rice or noodles", id: "Aduk ke nasi atau mi goreng" }
    ],
    tags: [{ en: "No preservatives", id: "Tanpa pengawet" }, { en: "Sweet heat", id: "Manis pedas" }]
  },
  {
    id: "sambal-lebah",
    category: "sambal",
    name: { en: "Sambal Lebah", id: "Sambal Lebah" },
    subtitle: { en: "Signature bee chili sauce", id: "Sambal Lebah khas" },
    short: {
      en: "Our bold signature chili sauce with bird's-eye chili, garlic and pepper — for buyers who like real heat.",
      id: "Sambal khas kami yang berani dengan cabai rawit, bawang putih, dan lada — untuk yang suka pedas sungguhan."
    },
    description: {
      en: "The spicier sibling of Sambal Madu: orange bird's-eye chilies, shallots, garlic and white pepper cooked down in oil for a punchy, aromatic sambal. Made without preservatives. Also included as a pack in every Chanos Bandeng Presto box.",
      id: "Saudara Sambal Madu yang lebih pedas: cabai rawit oranye, bawang merah, bawang putih, dan lada yang dimasak dengan minyak menjadi sambal yang nendang dan harum. Tanpa pengawet. Juga disertakan dalam setiap kotak Chanos Bandeng Presto."
    },
    images: [
      { src: "assets/img/products/sambal-lebah.webp", small: "assets/img/products/sambal-lebah.webp", lqip: "assets/img/lqip/sambal-lebah.webp", w: 559, h: 559,
        alt: { en: "Jar of Chanos Sambal Lebah chili sauce with chilies and spices", id: "Toples Sambal Lebah Chanos dengan cabai dan rempah" } }
    ],
    ingredients: { en: "Orange bird's-eye chili, shallot, garlic, pepper, salt, cooking oil", id: "Cabai rawit oranye, bawang merah, bawang putih, lada, garam, minyak goreng" }, // TODO verify (read from label)
    specs: [
      { key: "form", label: { en: "Form", id: "Bentuk" }, value: { en: "Chili sauce (sambal)", id: "Sambal" } },
      { key: "weight", label: { en: "Net weight", id: "Berat bersih" }, value: { en: "125 g per jar", id: "125 g per kemasan" } }, // TODO (owner): confirm 125 g vs 160 g
      { key: "storage", label: { en: "Storage", id: "Penyimpanan" }, value: { en: "Chilled; freeze for longer storage", id: "Dingin; bekukan untuk simpan lebih lama" } },
      { key: "shelf", label: { en: "Shelf life", id: "Umur simpan" }, value: { en: "1 month chilled", id: "1 bulan (dingin)" } }, // TODO (owner): confirm
      { key: "packaging", label: { en: "Packaging", id: "Kemasan" }, value: { en: "Sealed jar", id: "Toples tersegel" } },
      { key: "origin", label: { en: "Origin", id: "Asal" }, value: { en: "Semarang, Indonesia", id: "Semarang, Indonesia" } },
      { key: "moq", label: { en: "MOQ", id: "MOQ" }, value: { en: "Confirmed per destination", id: "Dikonfirmasi per tujuan" } }
    ],
    serving: [
      { en: "Classic pairing with bandeng presto & rice", id: "Pasangan klasik bandeng presto & nasi" },
      { en: "Spoon over eggs, tofu & tempeh", id: "Tambahkan di telur, tahu & tempe" },
      { en: "Base for spicy stir-fries", id: "Bumbu dasar tumisan pedas" }
    ],
    tags: [{ en: "No preservatives", id: "Tanpa pengawet" }, { en: "Extra spicy", id: "Ekstra pedas" }]
  },
  {
    id: "variant-4",
    category: "bandeng",
    comingSoon: true, // TODO (owner): fill in the 4th variant (name, photos, specs) and set comingSoon to false
    name: { en: "New Variant", id: "Varian Baru" },
    subtitle: { en: "Coming soon — to be confirmed", id: "Segera hadir — akan dikonfirmasi" },
    short: {
      en: "A fourth variant is in development. Message us to be first in line when samples are available.",
      id: "Varian keempat sedang dikembangkan. Hubungi kami agar jadi yang pertama saat sampel tersedia."
    },
    description: {
      en: "Details for this variant are still being finalised. Add it to your inquiry and we will share specifications and sample timing as soon as they are confirmed.",
      id: "Detail varian ini masih difinalisasi. Tambahkan ke inquiry dan kami akan membagikan spesifikasi serta jadwal sampel segera setelah dikonfirmasi."
    },
    images: [
      { src: "assets/img/placeholders/product-coming-soon.svg", small: "assets/img/placeholders/product-coming-soon.svg", lqip: "", w: 800, h: 880,
        alt: { en: "Placeholder image for an upcoming product variant", id: "Gambar placeholder untuk varian produk mendatang" } }
    ],
    specs: [
      { key: "form", label: { en: "Form", id: "Bentuk" }, value: { en: "To be confirmed", id: "Akan dikonfirmasi" } },
      { key: "storage", label: { en: "Storage", id: "Penyimpanan" }, value: { en: "To be confirmed", id: "Akan dikonfirmasi" } },
      { key: "shelf", label: { en: "Shelf life", id: "Umur simpan" }, value: { en: "To be confirmed", id: "Akan dikonfirmasi" } }
    ],
    serving: [],
    tags: [{ en: "Coming soon", id: "Segera hadir" }]
  }
];
