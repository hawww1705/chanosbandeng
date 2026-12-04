/* ==========================================================================
   JOURNAL / ARTICLES DATA
   To publish a new article: duplicate an item in `CHANOS.articles`, change
   `id` and `slug` (URL-safe, lowercase-with-hyphens), and edit `content`.
   Supported block types inside `content`:
     - { type: "h2", text: "Section Heading" }
     - { type: "h3", text: "Sub-heading" }
     - { type: "p",  text: "Paragraph text..." }
     - { type: "list", items: ["Bullet 1", "Bullet 2"] }
     - { type: "quote", text: "Pull-quote...", cite: "Optional attribution" }
     - { type: "callout", title: "Buyer Note", text: "Highlighted box..." }
   ========================================================================== */
var CHANOS = (window.CHANOS = window.CHANOS || {});

CHANOS.articleCategories = [
  { id: "all", label: { en: "All topics", id: "Semua topik" } },
  { id: "Nutrition", label: { en: "Nutrition", id: "Nutrisi" } },
  { id: "Culture", label: { en: "Culture", id: "Budaya Kuliner" } },
  { id: "Cooking & Serving", label: { en: "Cooking & Serving", id: "Cara Penyajian" } },
  { id: "Export & Quality", label: { en: "Export & Quality", id: "Ekspor & Mutu" } }
];

CHANOS.articles = [
  {
    id: "art-1",
    slug: "nutritional-benefits-of-milkfish-bandeng",
    featured: true,
    category: "Nutrition",
    date: "2026-10-18",
    readTime: 5,
    cover: "assets/img/raw-fish.webp",
    lqip: "assets/img/lqip/raw-fish.webp",
    coverAlt: {
      en: "Fresh whole silvery milkfish (Chanos chanos) harvested from coastal ponds",
      id: "Ikan bandeng segar utuh hasil panen tambak pesisir"
    },
    title: {
      en: "Nutritional Benefits of Milkfish (Bandeng): Protein, Omega-3, and the Soft-Bone Advantage",
      id: "Manfaat Gizi Ikan Bandeng: Protein, Omega-3, dan Keunggulan Duri Lunak"
    },
    excerpt: {
      en: "Why Chanos chanos has anchored Southeast Asian coastal diets for centuries — and how pressure-cooking unlocks whole-fish nutrition for modern retail and foodservice menus.",
      id: "Mengapa ikan bandeng menjadi andalan gizi pesisir Asia Tenggara selama berabad-abad — dan bagaimana teknik presto memaksimalkan nutrisi ikan utuh."
    },
    // TODO: verify figures — confirm batch-specific proximate & micronutrient numbers with an accredited food laboratory before printing nutrition claims on destination retail packaging.
    content: [
      {
        type: "p",
        text: "Across Indonesia, the Philippines, and Taiwan, milkfish (Chanos chanos — locally known as ikan bandeng) is far more than a festive table centrepiece. Cultivated in clean brackish-water coastal ponds where river water meets the sea, milkfish feeds primarily on natural benthic algae and plankton. That herbivorous-omnivorous diet gives the fish its signature clean, subtly sweet flavour alongside an appealing everyday nutritional profile that resonates strongly with today's health-conscious seafood buyers."
      },
      {
        type: "callout",
        title: "Editorial & Labelling Note (Verify Figures)",
        // TODO: verify figures with lab test per batch / destination food-labelling regulation
        text: "Nutritional composition in farmed finfish varies naturally by pond salinity, harvest season, fish size, and spice marinade. All descriptions below reflect general food-composition literature rather than medical claims or a substitute for batch-specific laboratory analysis."
      },
      {
        type: "h2",
        text: "Complete, Easily Digestible Marine Protein"
      },
      {
        type: "p",
        text: "For grocery importers and foodservice planners looking to expand non-red-meat centre-of-plate options, milkfish stands out as a dependable source of complete animal protein. Like other marine and brackish-water finfish, bandeng supplies all nine essential amino acids in muscle fibres with relatively short connective-tissue bundles. In practical culinary terms, short muscle fibres mean gentle digestibility and tender flakiness even after freezing and quick kitchen reheating."
      },
      {
        type: "p",
        // TODO: verify figures with accredited laboratory proximate test
        text: "Standard food-composition references generally classify cooked milkfish as a high-protein finfish comparable to sea bass or trout on a per-serving basis (verify exact gram-per-100g figures against laboratory testing of the finished seasoned product). Because Chanos Bandeng Presto ships pre-cooked and moisture-locked inside a vacuum pouch, protein density remains consistent from factory to plate."
      },
      {
        type: "h2",
        text: "Natural Omega-3 Polyunsaturated Fats"
      },
      {
        type: "p",
        // TODO: verify figures for EPA/DHA content via fatty-acid profile lab test
        text: "Anyone who has tasted traditional Semarang bandeng presto remembers the rich, buttery belly strip — prized by Indonesian diners as the best bite on the platter. That richness comes from unsaturated marine lipids stored along the belly wall and dark lateral muscle, including long-chain omega-3 fatty acids such as eicosapentaenoic acid (EPA) and docosahexaenoic acid (DHA), alongside monounsaturated oleic acid."
      },
      {
        type: "p",
        text: "Unlike lean white fillets that turn chalky when overcooked, milkfish's natural lipid marbling buffers the flesh during pressurized cooking and subsequent -18°C cold-chain storage. When a home cook or restaurant line chef pan-fries or air-fries a thawed fish for four minutes, those natural oils baste the loin from within."
      },
      {
        type: "h2",
        text: "Vitamin B12, Selenium, and Essential Minerals"
      },
      {
        type: "p",
        // TODO: verify figures for vitamin B12, niacin, selenium, phosphorus with lab panel
        text: "Beyond macronutrients, brackish-water milkfish contributes micronutrients commonly sought in seafood-forward diets:"
      },
      {
        type: "list",
        items: [
          "Vitamin B12 & Niacin (Vitamin B3): Naturally abundant in coastal finfish and involved in normal energy-yielding metabolism and red blood cell formation.",
          "Selenium: A trace mineral widely present in marine fish that functions in normal antioxidant enzyme systems.",
          "Phosphorus & Potassium: Structural and electrolyte minerals naturally retained inside whole-muscle seafood.",
          "Edible Fish-Bone Calcium: Uniquely unlocked when whole milkfish undergoes extended thermal pressure-cooking."
        ]
      },
      {
        type: "h2",
        text: "Why Softened Bones Change the Value Equation"
      },
      {
        type: "p",
        // TODO: verify calcium bioaccessibility / mg per serving via laboratory testing
        text: "In conventionally pan-fried or steamed whole fish, virtually all skeletal calcium and phosphorus stays behind on the diner's plate as discarded spine and pin-bones. Pressure-cooking whole milkfish under controlled steam pressure softens those fine intermuscular Y-bones until they can be chewed effortlessly alongside the fillet. Just as canned soft-bone salmon or sardines are valued for edible bone minerals, bandeng presto turns a notoriously bony fish into a zero-waste, whole-fish meal."
      },
      {
        type: "quote",
        text: "Bandeng presto turns milkfish's biggest culinary obstacle — its hundred-plus fine bones — into one of its most distinctive nutritional and convenience advantages.",
        cite: "Chanos Culinary & Quality Notes"
      },
      {
        type: "h2",
        text: "Clean Ingredient Deck for International Retail"
      },
      {
        type: "p",
        text: "Modern retail buyers scrutinise ingredient labels just as closely as nutrition tables. Chanos Bandeng Presto is seasoned with recognisable Indonesian kitchen aromatics — garlic, turmeric, bay leaf, and salt — without synthetic preservatives or artificial dark skin coatings, relying instead on pressurized thermal processing, vacuum barrier packaging, and continuous -18°C freezing. For importers requiring formal Nutrition Facts panels tailored to EU, Middle Eastern, North American, or Asia-Pacific standards, batch testing parameters can be coordinated directly during the B2B inquiry stage."
      }
    ]
  },

  {
    id: "art-2",
    slug: "what-is-bandeng-presto-and-why-are-bones-soft",
    featured: false,
    category: "Culture",
    date: "2026-10-29",
    readTime: 5,
    cover: "assets/img/products/product-2.webp",
    lqip: "assets/img/lqip/product-2.webp",
    coverAlt: {
      en: "Golden whole Chanos Bandeng Presto served on a wooden platter with sambal",
      id: "Bandeng presto utuh keemasan disajikan di atas talenan kayu bersama sambal"
    },
    title: {
      en: "What Is Bandeng Presto — and Why Are the Bones Completely Soft?",
      id: "Apa Itu Bandeng Presto — dan Mengapa Durinya Bisa Lunak Sempurna?"
    },
    excerpt: {
      en: "From late-1970s Semarang kitchens to international frozen aisles: the culinary heritage and food science behind Indonesia's iconic soft-bone milkfish.",
      id: "Dari dapur Semarang akhir 1970-an hingga pasar beku internasional: sejarah kuliner dan sains pangan di balik bandeng duri lunak khas Indonesia."
    },
    content: [
      {
        type: "p",
        text: "Walk through any railway station, airport, or culinary street in Semarang, Central Java, and one gift box dominates every traveller's arms: bandeng presto. Known in English as pressure-cooked soft-bone milkfish, this dish solved a centuries-old culinary puzzle — how to enjoy the sweet, aromatic flesh of whole milkfish without spending twenty minutes navigating its labyrinth of tiny forked bones."
      },
      {
        type: "h2",
        text: "The Milkfish Paradox: Extraordinary Flavour, 100+ Fine Bones"
      },
      {
        type: "p",
        text: "Biologically, Chanos chanos is a swift, muscular swimmer native to the warm Indo-Pacific. To power its streamlined tail, the fish develops sets of fine intermuscular bones — often counted at well over a hundred Y-shaped pin-bones distributed through the dorsal and tail sections. Manual deboning with tweezers is labour-intensive, alters the visual integrity of the whole fish, and inevitably sacrifices moisture."
      },
      {
        type: "p",
        text: "In the late 1970s, culinary pioneers in Semarang popularized a smarter approach: marinating whole gutted milkfish in fresh turmeric, crushed garlic, coriander, and sea salt, then cooking batches inside sealed high-pressure steam vessels. In Indonesian, pressure-cooking became synonymous with the word 'presto' — giving birth to Semarang's signature delicacy."
      },
      {
        type: "h2",
        text: "The Food Science Inside the Pressure Vessel"
      },
      {
        type: "p",
        text: "At sea-level atmospheric pressure, boiling water never exceeds 100°C — hot enough to flake fish protein in minutes, yet far too slow to break down dense bone matrix before the surrounding fillet dries out. Inside a sealed commercial pressure vessel, trapped steam raises internal pressure above atmospheric levels, pushing cooking temperatures well past 115–120°C in a saturated, oxygen-poor environment."
      },
      {
        type: "list",
        items: [
          "Collagen Hydrolysis: Fish bones owe their flexibility and toughness to a tight weave of collagen protein and hydroxyapatite mineral crystals. Sustained superheated steam converts structural collagen into soft gelatin.",
          "Porous Mineral Matrix: Once the collagen scaffold softens, the remaining microscopic mineral structure loses rigidity and crumbles tenderly under gentle bite pressure — similar to the texture of cookedamson or soft pastry.",
          "Deep Spice Infusion: Elevated pressure drives dissolved salt and aromatic compounds from turmeric, garlic, and Indonesian bay leaf evenly to the spine.",
          "Intact Whole Presentation: Because fish sit stationary on perforated trays in saturated steam rather than roiling boiling water, skin and fins stay neat and unbroken."
        ]
      },
      {
        type: "h2",
        text: "Clean Silvery-Gold Skin Without Black Coating"
      },
      {
        type: "p",
        text: "Experienced buyers comparing Indonesian milkfish suppliers will notice an aesthetic detail we take seriously at Chanos: our whole bandeng presto is prepared cleanly with no black peritoneal or artificial dark skin coating. The result is an honest golden-silver sheen seasoned naturally with turmeric and spices, frying up crisp and visually inviting for international diners unfamiliar with dark-skinned pond fish."
      },
      {
        type: "quote",
        text: "True craftsmanship in bandeng presto lies in the balance point: bones soft right down to the tail fin, yet loin flesh still firm enough to slice cleanly on a cutting board.",
        cite: "Semarang Production Standard"
      },
      {
        type: "h2",
        text: "Why International Buyers Are Discovering Semarang's Classic"
      },
      {
        type: "p",
        text: "Across global diaspora supermarkets, Southeast Asian restaurants, and mainstream frozen-seafood cabinets, consumers increasingly want authentic regional dishes without complex prep. Whole raw fish intimidates younger households; fillets lack the celebratory table presence of whole fish. Bandeng presto bridges both worlds: an authentic, story-rich Indonesian classic that goes from thawed pouch to crispy golden centrepiece in under five minutes, paired effortlessly with Sambal Madu or fiery Sambal Lebah."
      }
    ]
  },

  {
    id: "art-3",
    slug: "pressure-cooking-vs-traditional-cooking-milkfish",
    featured: false,
    category: "Export & Quality",
    date: "2026-11-05",
    readTime: 5,
    cover: "assets/img/products/product-3.webp",
    lqip: "assets/img/lqip/product-3.webp",
    coverAlt: {
      en: "Comparison of crispy egg-coated bandeng presto pieces and whole fried milkfish",
      id: "Sajian bandeng presto berbalut telur renyah dan bandeng goreng utuh"
    },
    title: {
      en: "Pressure-Cooking vs. Traditional Cooking: Texture, Food Safety, and Cold-Chain Shelf Life",
      id: "Presto vs. Masak Tradisional: Tekstur, Keamanan Pangan, dan Umur Simpan Beku"
    },
    excerpt: {
      en: "A technical comparison for seafood importers and QA managers evaluating pre-cooked pressure-processed fish against raw, steamed, or conventionally braised alternatives.",
      id: "Perbandingan teknis bagi importir dan tim QA dalam menilai ikan olahan presto dibanding ikan mentah, kukus biasa, atau pindang tradisional."
    },
    content: [
      {
        type: "p",
        text: "When seafood distributors evaluate a value-added product for long-distance import, kitchen flavour is only half the equation. Quality-assurance teams ask harder operational questions: How uniform is texture from carton one to carton fifty? What happens to microbial load before freezing? How well does the product survive six months at -18°C without weeping moisture on thaw? Comparing pressurized presto processing against traditional open-pot steaming, simmering (pindang), or raw frozen fish reveals why pressure-cooking excels in B2B supply chains."
      },
      {
        type: "h2",
        text: "1. Texture & Yield Consistency Across Batches"
      },
      {
        type: "p",
        text: "In traditional open-vessel braising or steaming at 100°C, softening milkfish bones is practically impossible within a reasonable timeframe; simmering for many hours leaches water-soluble flavour into the broth while fraying outer muscle layers. Raw deboned butterfly milkfish solves the bone issue manually, but hand-pulling dozens of pin-bones leaves microscopic channels in the flesh where drip loss escapes during thawing."
      },
      {
        type: "p",
        text: "Controlled pressure-cooking keeps the fish whole and undisturbed. Superheated steam gelatinizes internal connective tissue and softens bones simultaneously, binding natural juices inside the muscle matrix. When restaurant kitchens portion a chilled Chanos Bandeng Presto into trois-piece cutlets before frying, slices hold sharp edges with minimal crumble — protecting plate presentation and kitchen yield."
      },
      {
        type: "h2",
        text: "2. Thermal Food-Safety Advantage Prior to Packaging"
      },
      {
        type: "p",
        text: "Raw frozen seafood carries whatever natural surface and gill flora existed at harvest, held dormant rather than eliminated by freezing. Conventional light steaming cooks flesh to ~75–85°C core temperature, reducing vegetative microbes while leaving heat-resistant organisms more margin."
      },
      {
        type: "list",
        items: [
          "High Core Lethality: Extended pressurized cooking drives core temperatures well above 100°C throughout the thickest dorsal section and spine.",
          "Rapid Post-Cook Vacuum Barrier: Moving cooled fish under GMP hygiene controls straight into oxygen-barrier vacuum pouches minimizes post-process recontamination.",
          "Hurdle Technology with -18°C Freezing: Combining thorough thermal processing, natural spice salting, vacuum sealing, and continuous -18°C cold storage creates multiple protective hurdles."
        ]
      },
      {
        type: "callout",
        title: "Important Cold-Chain Reminder",
        text: "Chanos Bandeng Presto is a frozen vacuum-sealed product (not a shelf-stable retort pouch). Maintaining frozen storage at -18°C remains mandatory throughout transport and warehousing to preserve its 6-month shelf life and food safety."
      },
      {
        type: "h2",
        text: "3. Freezer Stability & Protection Against Oxidation"
      },
      {
        type: "p",
        text: "Fatty and semi-fatty fish are sensitive to lipid oxidation ('freezer taste') when air pockets touch raw tissue over months of storage. Pre-cooking denatures lipolytic enzymes that would otherwise remain slowly active in raw frozen fish, while tight vacuum-sealing removes headspace oxygen around the skin. Paired with turmeric and garlic — classic culinary spices rich in natural aromatic compounds — flavour stays bright throughout the 6-month -18°C storage window."
      },
      {
        type: "h2",
        text: "4. Operational Speed for Foodservice & Busy Households"
      },
      {
        type: "p",
        text: "From a commercial buyer's standpoint, pre-cooked pressure-processed milkfish dramatically lowers end-user friction. A catering kitchen or café does not need skilled fishmongers to scale, gut, debone, or marinate raw fish — nor does it risk undercooking thick whole fish during dinner rush. Because the centre is already 100% cooked, finishing on a flat-top grill, fryer, or convection oven is purely about crisping the golden exterior in three to five minutes."
      },
      {
        type: "h2",
        text: "Summary Takeaway for Procurement Teams"
      },
      {
        type: "p",
        text: "When comparing SKUs for your frozen cabinet or foodservice catalogue, raw milkfish competes solely on commodity weight, whereas pressure-cooked bandeng presto delivers culinary differentiation, edible-bone convenience, predictable portioning, and stable six-month -18°C performance. That combination turns a regional Indonesian classic into a practical, repeatable export line."
      }
    ]
  },

  {
    id: "art-4",
    slug: "how-to-serve-bandeng-presto-5-easy-recipes",
    featured: false,
    category: "Cooking & Serving",
    date: "2026-11-14",
    readTime: 6,
    cover: "assets/img/products/product-4.webp",
    lqip: "assets/img/lqip/product-4.webp",
    coverAlt: {
      en: "Crispy golden egg-battered bandeng presto dipped into spicy red sambal",
      id: "Potongan bandeng presto krispi berbalut telur dicocol ke dalam sambal"
    },
    title: {
      en: "How to Serve Bandeng Presto: 5 Easy Recipes & Menu Ideas for Retail and Foodservice",
      id: "Cara Menyajikan Bandeng Presto: 5 Ide Menu Praktis untuk Ritel dan Restoran"
    },
    excerpt: {
      en: "From classic Semarang crispy egg-battered cutlets to modern rice bowls and honey-chili glazes — versatile ways your customers can prepare Chanos in minutes.",
      id: "Mulai dari goreng balut telur khas Semarang hingga rice bowl modern dan bakaran madu pedas — lima kreasi praktis dalam hitungan menit."
    },
    content: [
      {
        type: "p",
        text: "One reason bandeng presto enjoys high repeat purchase in Indonesian grocery stores — and strong menu profitability in Southeast Asian restaurants — is sheer versatility. Because Chanos Bandeng Presto arrives fully pressure-cooked, seasoned to the bone, and paired with both Sambal Madu and Sambal Lebah in every retail box, preparation takes minutes rather than hours. First, thaw the unopened vacuum pouch overnight in a chiller (2–4°C) or submerge the sealed pack in cool water for 25–30 minutes, pat the skin dry, and choose one of five proven serving styles."
      },
      {
        type: "h2",
        text: "1. Classic Semarang 'Bandeng Goreng Telur' (Crispy Egg-Lace Cutlets)"
      },
      {
        type: "p",
        text: "This is the authentic Semarang street-and-home favourite. Because pressure-cooked fish is tender, a light coat of beaten egg protects the skin and creates delicate, lacy golden crisps in hot oil."
      },
      {
        type: "list",
        items: [
          "Slice thawed whole Chanos Bandeng Presto crosswise into 3 or 4 generous steaks (cutting straight through the soft spine).",
          "Whisk 1 whole egg with a pinch of salt and 1 teaspoon water.",
          "Dip each piece into the beaten egg and slide into medium-hot oil (175°C) for 90–120 seconds per side until lacy and golden.",
          "Serve immediately over steamed jasmine rice with cucumber, tomato, and dual bowls of Sambal Madu and Sambal Lebah."
        ]
      },
      {
        type: "h2",
        text: "2. Whole Crispy Pan-Seared or Air-Fried Bandeng"
      },
      {
        type: "p",
        text: "For diners who love dramatic whole-fish presentation without egg batter, brush the dried skin lightly with neutral cooking oil (a light dusting of rice flour on the pan prevents sticking). Pan-sear 2–3 minutes per side, or air-fry at 195°C for 6–8 minutes until the skin blisters crisp and the tail fin turns crunchy enough to eat whole."
      },
      {
        type: "h2",
        text: "3. Charcoal-Style Grilled Bandeng Glazed with Sambal Madu"
      },
      {
        type: "p",
        text: "Ideal for casual dining grills and summer barbecue promotions: mix two tablespoons of Chanos Sambal Madu with a teaspoon of sweet soy sauce (kecap manis) and fresh lime juice. Grill the whole fish over medium heat or under a salamander broiler, brushing the honey-chili glaze during the final ninety seconds so sugars caramelize into a glossy, smoky lacquer."
      },
      {
        type: "h2",
        text: "4. Flaked Soft-Bone Milkfish Rice Bowl (Nasi Campur / Donburi Style)"
      },
      {
        type: "p",
        text: "Fast-casual lunch concepts love zero-bone protein toppings that portion cleanly by weight. Pan-sear Chanos Bandeng Presto until crisp, then coarse-flake the meat (soft pin-bones and all!) over warm seasoned rice with pickled cucumber, fried shallots, a soft-boiled egg, and a fiery drizzle of Sambal Lebah. One 250–300 g fish comfortably tops two generous café bowls."
      },
      {
        type: "h2",
        text: "5. Aromatic Spicy Bandeng Fried Rice (Nasi Goreng Bandeng)"
      },
      {
        type: "p",
        text: "Wok-toss day-old jasmine rice over high heat with shallots, a spoonful of Sambal Lebah as your instant chili-garlic paste, sweet soy, and scallions, folding in golden flakes of bandeng presto right before plating. Because there are no hard bones to surprise the diner, every spoonful delivers smoky, savoury richness."
      },
      {
        type: "h2",
        text: "Pairing Guide: Choosing Between Sambal Madu and Sambal Lebah"
      },
      {
        type: "p",
        text: "Every Chanos retail box includes both house sambals so households and chefs can tailor heat levels on the spot. Reach for Sambal Madu when serving families, milder palates, or grilled dishes where honey notes balance char and turmeric. Reach for Sambal Lebah — crafted with punchy orange bird's-eye chilies, garlic, and white pepper — whenever diners crave bold Indonesian heat alongside crispy egg-battered fish and fresh cucumber."
      },
      {
        type: "quote",
        text: "For grocery retailers, printing a 3-step 'Thaw · Crisp 4 Min · Dip in Sambal' card right on the freezer door turns first-time curiosity into confident basket additions.",
        cite: "Merchandising Tip for Distributors"
      }
    ]
  },

  {
    id: "art-5",
    slug: "cold-chain-basics-frozen-milkfish-semarang-to-warehouse",
    featured: false,
    category: "Export & Quality",
    date: "2026-11-21",
    readTime: 5,
    cover: "assets/img/cargo.webp",
    lqip: "assets/img/lqip/cargo.webp",
    coverAlt: {
      en: "Export container vessel moored under cargo cranes at a maritime port",
      id: "Kapal kontainer kargo bersandar di pelabuhan ekspor"
    },
    title: {
      en: "Cold Chain Basics: How Frozen Milkfish Stays Fresh from Semarang to Your Warehouse",
      id: "Dasar Rantai Dingin: Menjaga Kesegaran Bandeng Beku dari Semarang ke Gudang Anda"
    },
    excerpt: {
      en: "Inside the -18°C handling chain — from post-cook cooling and vacuum sealing in Semarang to customs inspection and distributor receiving.",
      id: "Membedah rantai penanganan suhu -18°C — mulai dari pendinginan pasca-masak dan kemas vakum di Semarang hingga penerimaan di gudang importir."
    },
    content: [
      {
        type: "p",
        text: "In international frozen food trade, product quality is determined just as much in the freezer corridor and loading bay as in the kitchen. Even the finest pressure-cooked milkfish will lose sheen and texture if subjected to repeated temperature swings along its journey. Understanding how Chanos structures cold-chain discipline — and how importing warehouses should receive cartons — protects your margin and shelf life."
      },
      {
        type: "h2",
        text: "Why -18°C Is the International Benchmark"
      },
      {
        type: "p",
        text: "At 0°C, water freezes on the surface, yet concentrated salt-and-spice solutions inside seasoned fish remain partially unfrozen, allowing slow ice-crystal migration and lipid oxidation. Holding core product temperature at or below -18°C (0°F) locks virtually free moisture in place, halts microbial growth completely, and arrests enzymatic texture changes — enabling Chanos Bandeng Presto's 6-month frozen shelf life without chemical preservatives."
      },
      {
        type: "h2",
        text: "Stage-by-Stage Cold-Chain Control"
      },
      {
        type: "list",
        items: [
          "Controlled Post-Cook Cooling: Cooked fish are cooled hygienically before pouching so excess steam does not condense as loose ice inside the pack.",
          "Vacuum-Seal Oxygen Barrier: Removing air pulls the barrier film snugly against every contour of the fish, eliminating air pockets where frost and freezer burn form.",
          "Deep Freezing to -18°C Core: Boxed packs are frozen thoroughly to -18°C and stabilized in cold storage before export carton packing.",
          "Pre-Cooled Insulated Dispatch: Whether shipping via refrigerated sea container (reefer) or insulated air-cargo thermal shippers, cargo is staged only when transport units are pre-cooled."
        ]
      },
      {
        type: "h2",
        text: "Avoiding Temperature Abuse During Transit & Hand-Offs"
      },
      {
        type: "p",
        text: "Most cold-chain incidents happen not on the ocean or in flight, but during tarmac transfers, port plug-in delays, or unrefrigerated receiving docks. When temperature rises from -18°C toward -5°C and refreezes, microscopic ice crystals melt and recrystallize into larger needles, dulling skin gloss. Coordinating pre-arrival customs paperwork early ensures reefer containers or air pallets clear port inspection swiftly."
      },
      {
        type: "h2",
        text: "Best-Practice Receiving Checklist for Distributors"
      },
      {
        type: "p",
        text: "When a shipment arrives at your distribution centre, we recommend a simple four-point receiving routine for your warehouse QA team:"
      },
      {
        type: "list",
        items: [
          "Verify pulp/between-pack temperature on arrival with a calibrated probe between two vacuum pouches (without puncturing packaging).",
          "Inspect outer master cartons for intact strapping, dry corners, and absence of thaw-refreeze water stains.",
          "Confirm vacuum pouches remain tight against the fish with no ballooning or seal loss.",
          "Apply FEFO (First-Expired, First-Out) pallet tags using batch production dates and move pallets into -18°C racking within 15 minutes."
        ]
      },
      {
        type: "callout",
        title: "Mixed Sambal & Bandeng Shipments",
        text: "Remember that every Chanos Bandeng Presto retail box already contains paired Sambal Madu and Sambal Lebah packs designed to travel frozen alongside the fish, while standalone sambal jars can be stored chilled (or frozen for extended holding). Discuss mixed-order logistics with our team on WhatsApp."
      },
      {
        type: "h2",
        text: "Sea Reefer vs. Air Cargo: Planning Your First Shipment"
      },
      {
        type: "p",
        text: "Buyers launching Chanos in a new territory typically evaluate two cold-chain modes from Indonesia. Insulated air freight with gel/dry-ice thermal blankets suits initial market-testing volumes and seasonal promotions where speed to shelf is the priority. Full or consolidated refrigerated ocean containers (reefers set at -18°C or colder) deliver the lowest landed freight cost per kilogram once steady pallet rotation is established. Sharing your port of entry, cold-storage partner, and target volume early lets our Semarang team recommend the most practical arrangement."
      }
    ]
  },

  {
    id: "art-6",
    slug: "understanding-pirt-skp-gmp-halal-bpom-for-international-buyers",
    featured: false,
    category: "Export & Quality",
    date: "2026-11-28",
    readTime: 6,
    cover: "assets/img/products/product-5.webp",
    lqip: "assets/img/lqip/product-5.webp",
    coverAlt: {
      en: "Chanos Bandeng Presto retail box displaying food-safety and Halal markings alongside plated fish",
      id: "Kemasan Chanos Bandeng Presto dengan informasi standar pangan bersama sajian bandeng"
    },
    title: {
      en: "Understanding PIRT, SKP, GMP, Halal & BPOM for International Seafood Buyers",
      id: "Memahami PIRT, SKP, GMP, Halal & BPOM bagi Pembeli Internasional"
    },
    excerpt: {
      en: "Decoding Indonesia's five key food, fishery, and Halal compliance acronyms — and what each one signals during supplier due diligence.",
      id: "Panduan praktis membaca lima sertifikasi pangan, perikanan, dan Halal di Indonesia serta artinya bagi proses kurasi pemasok B2B."
    },
    content: [
      {
        type: "p",
        text: "Sourcing specialty food from Indonesia for the first time often introduces procurement teams to an unfamiliar alphabet of national regulatory acronyms: PIRT, SKP, GMP, BPJPH Halal, and BPOM. Each credential is issued by a distinct Indonesian authority and evaluates a different pillar of food safety, fishery hygiene, or religious compliance. Here is a plain-English briefing on all five credentials held by Chanos Bandeng Presto — and why they matter to your compliance file."
      },
      {
        type: "h2",
        text: "1. PIRT — Foundational Local Food Registration"
      },
      {
        type: "p",
        text: "PIRT (Pangan Industri Rumah Tangga) is issued by regional municipal health offices (Dinas Kesehatan) after food-safety training and site inspection of small-to-medium food producers. While larger export lines progress into broader national frameworks, PIRT demonstrates where a heritage producer started: legal local market registration, sanitary water and premise checks, and traceable producer identity."
      },
      {
        type: "h2",
        text: "2. SKP — Fishery-Specific Processing Feasibility"
      },
      {
        type: "p",
        text: "For overseas seafood importers, SKP (Sertifikat Kelayakan Pengolahan), overseen by Indonesia's Ministry of Marine Affairs and Fisheries (KKP), is especially meaningful. Unlike general food permits, SKP audits a facility specifically as a fish-processing unit (UPI) — assessing raw-material receiving, cold-chain temperature control, sanitation standard operating procedures (SSOP), and Good Manufacturing Practices for fishery products. In Indonesia's seafood export ecosystem, an active SKP is a foundational prerequisite for fishery health certification."
      },
      {
        type: "h2",
        text: "3. GMP — Repeatable Hygiene & Process Discipline"
      },
      {
        type: "p",
        text: "Good Manufacturing Practice (known in Indonesia as Cara Produksi Pangan Olahan yang Baik / CPPOB) governs day-to-day operational discipline inside the production room:"
      },
      {
        type: "list",
        items: [
          "One-way workflow separation between raw fish cleaning/gutting and post-pressure-cook cooling and vacuum packaging.",
          "Documented equipment cleaning, potable water usage, pest control, and employee hygiene routines.",
          "Batch record-keeping so every production run can be traced by date and specification."
        ]
      },
      {
        type: "h2",
        text: "4. Halal Certification — Expanding Accessible Retail Markets"
      },
      {
        type: "p",
        text: "Indonesia operates one of the world's most comprehensive statutory Halal assurance frameworks under BPJPH. Even though fish itself is inherently permissible, processed dishes like bandeng presto and bottled sambals involve spices, cooking oils, honey, cleaning agents, and dedicated processing lines. Formal Halal certification verifies the entire ingredient supply chain and facility against cross-contamination — unlocking distribution across Southeast Asia, the Middle East, and Halal retail segments in Europe, North America, and Australia."
      },
      {
        type: "h2",
        text: "5. BPOM — National Food & Drug Authority Oversight"
      },
      {
        type: "p",
        text: "BPOM (Badan Pengawas Obat dan Makanan) is Indonesia's national counterpart to the US FDA, evaluating processed foods — including low-acid refrigerated and frozen foods — for microbiological safety, additive compliance, packaging suitability, and truthful labelling. Together with SKP and GMP, BPOM registration signals that a producer has invested in structured facility controls rather than informal cottage production."
      },
      {
        type: "h2",
        text: "How Origin Credentials Streamline Your Import Workflow"
      },
      {
        type: "p",
        text: "When your quality or regulatory team prepares a new supplier file, having these five Indonesian pillars already in place shortens onboarding conversations considerably. During a WhatsApp inquiry with Chanos, tell us which retail channel you serve (mainstream grocery, Halal butcher & frozen mart, Asian supermarket, or HORECA) and which destination authority governs your port. We can then walk through available certificates, ingredient breakdowns, and shipment paperwork step by step before any production commitment is made."
      },
      {
        type: "callout",
        title: "Due Diligence Tip for Importers",
        text: "Origin certifications confirm rigorous domestic oversight in Indonesia, while destination countries may require specific bilingual labels, importer registration, or shipment-specific Health Certificates and Certificates of Origin. Share your target port's checklist with our team early via WhatsApp so we can review document alignment together."
      }
    ]
  }
];
