# Project Brief: Law Office Kocarev (Адвокатска Канцеларија Коцарев)

## 1. Objective & Brand Identity
Build a modern, authoritative, fast-loading multilingual website for **Law Office Kocarev**, a premier law firm based in Skopje, North Macedonia, serving both domestic clients and international/EU clients.
- **Unique Value Proposition:** Combines a deep 59-year legal heritage in North Macedonia (established in 1967) with modern European legal expertise (Founder Pavel Kocarev holds an LL.M. from Brussels).
- **Aesthetic & Tone:** Executive, trustworthy, minimalist, and European. Use a refined palette (deep navy `#0F172A`, slate grey `#334155`, warm gold/brass accent `#B45309`, crisp off-white background `#F8FAFC`). Pair a classic serif font (e.g., *Playfair Display* or *Lora*) for headings with a clean sans-serif (e.g., *Inter* or *Plus Jakarta Sans*) for body text.

## 2. Tech Stack & Hosting Constraints
- **Framework:** Next.js (configured with `output: 'export'` for static site generation) or Astro, styled with Tailwind CSS.
- **Hosting Target:** Azure Static Web Apps (Free Tier). Ensure zero reliance on paid server-side databases or complex Node.js runtime servers.
- **Contact Form:** Build a clean contact form ready to connect to a free serverless form endpoint (e.g., Web3Forms, Formspree, or a lightweight Azure Function) plus direct `mailto:` and `tel:` links.

## 3. Multilingual Architecture (SEO-Friendly)
- Implement clean URL routing for languages: `/en/` (English - Default for international reach) and `/mk/` (Macedonian - Cyrillic script), structured so additional EU languages (e.g., `/fr/` or `/de/`) can be added easily later.
- Include a prominent, accessible language switcher (`EN | MK`) in the sticky top navigation bar.
- Ensure proper `hreflang` tags and translated metadata (title, description) for each language.

## 4. Site Structure & Core Content
Create a responsive, mobile-first layout with the following sections/pages:
1. **Header & Navigation:** Logo ("KOCAREV LAW | Est. 1967"), links to Home, About, Practice Areas, Contact, and Language Switcher.
2. **Hero Section:**
   - Headline highlighting 59+ years of legal excellence bridging North Macedonia and the European Union.
   - Subheadline introducing Attorney Pavel Kocarev (LL.M., Brussels).
   - Primary CTA button ("Schedule a Consultation") and Secondary CTA ("Explore Practice Areas").
3. **About & Heritage:**
   - Firm history since 1967 in Skopje.
   - Profile of **Pavel Kocarev, Attorney at Law**: Highlighting admission to the Bar Association of the Republic of North Macedonia, local litigation/advisory experience, and LL.M. credentials from Brussels.
4. **Practice Areas (Grid Layout):**
   - Corporate & Commercial Law (Company formation in MK, M&A, commercial contracts).
   - EU Law & Cross-Border Advisory (Regulatory alignment, EU-Balkan trade, foreign direct investment).
   - Real Estate & Construction (Property acquisition, due diligence, zoning).
   - Civil Litigation & Dispute Resolution (Representation before Macedonian courts and arbitration).
   *(Include placeholder summaries in both English and Macedonian that I can refine later.)*
5. **Contact & Location:**
   - **Office Name:** Адвокатска Канцеларија Коцарев / Law Office Kocarev
   - **Address:** Bul. Krste Misirkov No. 11, DTC Mavrovka, Lamela C 1/10, 1000 Skopje, North Macedonia (Бул. Крсте Мисирков бр.11, ДТЦ Мавровка Ламела Ц 1/10, Скопје)
   - **Phone:** +389 71 269 462
   - **Email:** kocarevpavel@hotmail.com (make this easily configurable in one constants file so I can swap it to `pavel@kocarevlaw.com` soon).
   - **Map:** Clean embedded OpenStreetMap or Google Maps pin for DTC Mavrovka, Skopje.
6. **Footer & EU/MK Legal Compliance:**
   - Copyright notice, Bar Association disclosure, GDPR-compliant Privacy Policy modal/page, and Cookie Notice.

## 5. Execution Instructions
1. First, generate an `implementation_plan.md` outlining the folder structure, routing setup, and design tokens.
2. Scaffold the project, write clean, modular code, and create full English and Macedonian translation dictionaries (`en.json` and `mk.json`).
3. Start the local dev server and verify the layout across desktop and mobile viewports using the browser tool.
4. Include a `README.md` with exact step-by-step instructions on how to push this repo to GitHub and connect it to Azure Static Web Apps.
