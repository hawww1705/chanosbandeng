# Chanos Bandeng Presto — B2B Export Website Redesign

Static, zero-backend B2B website for **Chanos Bandeng Presto** (*Semarang, Central Java, Indonesia*) — built with semantic HTML, modular CSS design tokens, and vanilla JavaScript. Runs directly by opening `index.html` or deploying to any static host.

---

## 1. Folder Structure

```text
chanos-bandeng-presto/
├── index.html                  # Home (Hero, Ticker, Channel Switcher, 6-Stage Stepper, Anatomy/Slider, Nutrition, Products, Certs, Map, Journal, FAQ)
├── products.html               # Full Export Catalogue, Category Filter, Lightbox Gallery, Comparison Matrix & Pairing Studio
├── about.html                  # Semarang Story, Natural Spice Herbarium, Milestones, #certifications & Masonry Gallery
├── journal.html                # Educational Hub with Featured Read, Category Filter & Live Search
├── article.html                # Dynamic Single-Template Reader (?slug=...) with Sticky TOC & Reading Progress Bar
├── contact.html                # Structured B2B WhatsApp Inquiry Form, Buyer Prep Checklist & Google Maps
├── 404.html                    # On-brand Not Found page
├── css/
│   ├── tokens.css              # Colour, fluid typography, spacing, radius, shadow & motion CSS variables
│   ├── base.css                # Reset, accessibility, layout primitives & scroll-reveal
│   ├── components.css          # Buttons, cards, sticky navbar, full-screen mobile drawer, basket drawer, modals, accordion, footer
│   ├── home.css                # Home interactive widgets & SVG Semarang corridor map
│   └── pages.css               # Interior page layouts (Products, About, Journal/Reader, Contact)
├── data/
│   ├── site.js                 # Business name, WhatsApp, Instagram, TikTok, Semarang location & factual stats
│   ├── i18n.js                 # EN (default) & ID UI translation dictionary
│   ├── products.js             # Product SKUs, gallery paths, specs, serving ideas & Variant 04 slot
│   ├── certifications.js       # PIRT, SKP, GMP, Halal & BPOM metadata + certificate scan paths
│   ├── faq.js                  # 9 bilingual B2B FAQs (marked TODO for owner confirmation)
│   ├── home.js                 # Home storytelling, B2B channel tabs, Pond-to-Port stages, anatomy pins & nutrition items
│   ├── pages.js                # Comparison matrix, pairing ideas, About story/spices/gallery & Contact checklist
│   └── articles.js             # 6 complete (500–800 word) educational articles
├── js/
│   ├── icons.js                # Inline SVG icon sprite & milkfish brand line-art
│   ├── app.js                  # Shared shell (navbar/footer), EN/ID toggle, localStorage Inquiry Basket, modals & lightbox
│   ├── home.js                 # Home interactive controllers
│   ├── products.js             # Catalogue filter, gallery switcher & comparison renderer
│   ├── about.js                # About & masonry gallery controller
│   ├── journal.js              # Journal filter/search & dynamic ?slug=... article reader
│   └── contact.js              # B2B form validation & WhatsApp message generator
└── assets/
    ├── fonts/                  # Self-hosted variable WOFF2 fonts (Fraunces & Plus Jakarta Sans)
    ├── icons/                  # favicon.svg & icon.png
    └── img/                    # Optimized .webp photos, responsive sizes, /lqip blur-up thumbnails & /placeholders/*.svg
```

---

## 2. Editing Content Without Touching HTML

All content is separated into `/data/*.js`:

1. **Edit or Add Products (`/data/products.js`)**
   - Open `data/products.js` and edit any object in `CHANOS.products`.
   - To launch the **4th Variant**, update the `id: "variant-4"` entry (`name`, `description`, `images`, `specs`) and change `comingSoon: true` to `comingSoon: false`.
2. **Add a New Journal Article (`/data/articles.js`)**
   - Duplicate an existing object inside `CHANOS.articles`, give it a unique `id` and URL-safe `slug` (e.g. `"exporting-frozen-seafood-guide"`), set `category` (`"Nutrition"`, `"Culture"`, `"Cooking & Serving"`, or `"Export & Quality"`), and compose `content` using blocks (`h2`, `h3`, `p`, `list`, `quote`, `callout`).
   - It automatically appears on `journal.html`, Home (if among the 3 latest by `date`), and opens at `article.html?slug=your-slug`.
3. **Edit FAQs (`/data/faq.js`)**
   - Update `q` and `a` (`{ en, id }`) in `CHANOS.faqs`. Set `featured: true` to also display an item on `contact.html`.
4. **Update Business Contacts (`/data/site.js`)**
   - Edit `whatsapp.number`, `whatsapp.display`, `instagram`, `tiktok`, or `responseHours` in one place; every navbar button, floating button, footer link, and inquiry generator updates automatically.

---

## 3. Replacing Placeholder Images

- **Certificate Scans:** Place `.webp` or `.jpg` scans (~1200px wide) inside `assets/img/certificates/` and update each `image` property in `data/certifications.js` (currently pointing to `assets/img/placeholders/certificate.svg`).
- **4th Product Variant:** Drop product photos into `assets/img/products/` and update `variant-4` in `data/products.js`.
- **Facility / Kitchen Photos:** Drop facility photos into `assets/img/facility/` and replace `assets/img/placeholders/facility-slot.svg` in `data/pages.js` (`about.gallery`).

---

## 4. Owner Confirmation & TODO Checklist

Before publishing to production, review and confirm these items with the Chanos owner:

- [ ] **Lab Nutrition Figures (`data/home.js`, `index.html`, `data/articles.js`):** All nutrition highlights currently use careful qualitative language with `<!-- TODO: verifikasi dengan data lab / ahli gizi -->` comments. Add accredited laboratory gram/mg figures per 100g only after lab verification.
- [ ] **Sambal Net Weight & Packaging (`data/products.js`, `data/pages.js`):** Old catalogue listed `125 g / plastic bottle` while product jar photography shows `160 g` glass/PET jar — confirm exact export SKU weight and container type.
- [ ] **4th Product Variant (`data/products.js`):** Confirm product name, photos, weight, storage temperature, and shelf life for `variant-4`.
- [ ] **Certificate Scans & Registration Numbers (`data/certifications.js`):** Replace `certificate.svg` placeholders with official scans and verify public registration numbers for PIRT, SKP, GMP, Halal, and BPOM.
- [ ] **Full Semarang Facility Address & Map Pin (`data/site.js`, `contact.html`):** Confirm whether the full street address in Karanganyar Gunung, Candisari, Semarang should be displayed publicly and update the Google Maps embed pin.
- [ ] **Brand Founding Story, Milestone Years & Team Names (`data/pages.js`):** Replace structured era labels (`Foundation`, `Packaging Upgrade`, etc.) and team placeholders on `about.html` with exact years and founder/team names.
- [ ] **B2B FAQ Policies (`data/faq.js`):** Confirm exact MOQ per transport mode, production lead time in weeks, sample courier policy, and preferred payment/Incoterms.

---

## 5. Static Deployment

No build step (`npm run build`) is required — upload the folder as-is:

- **Netlify:** Drag-and-drop the `chanos-bandeng-presto` folder into Netlify Drop, or connect your Git repository with *Build command:* *(empty)* and *Publish directory:* `.` (Netlify automatically serves `404.html` for missing routes).
- **Vercel:** Run `vercel` inside the folder or import via Git with Framework Preset = **Other** and Output Directory = `.`.
- **cPanel / Shared Hosting:** Compress all files inside `chanos-bandeng-presto` into a `.zip`, upload to `public_html/`, and extract. Add `ErrorDocument 404 /404.html` in `.htaccess` if desired.
