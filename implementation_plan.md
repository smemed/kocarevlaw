# Implementation Plan: Law Office Kocarev (Адвокатска Канцеларија Коцарев)

## 1. Architecture Overview
- **Framework:** Next.js 15 (App Router, TypeScript) configured for static site generation (`output: 'export'`, `trailingSlash: true`, `images: { unoptimized: true }`).
- **Styling:** Tailwind CSS v4 (`@tailwindcss/postcss`) with CSS-first `@theme inline` tokens in `src/app/globals.css`.
- **Self-Hosted Typography:** `@fontsource/playfair-display` (headings, serif) and `@fontsource/inter` (body/UI, sans-serif) bundled locally for full Latin + Macedonian Cyrillic glyph coverage and strict GDPR compliance (zero external Google Fonts requests).
- **Icons & Crest:** `lucide-react` plus a custom minimalist architectural monogram SVG crest (`KL | 1967`).
- **Hosting Target:** Azure Static Web Apps (Free Tier), using `public/staticwebapp.config.json` for root redirect (`/ -> /en/`), custom `404.html`, and security headers.

## 2. Folder Structure
```text
kocarevlaw/
├── projectbrief.md
├── update.md
├── implementation_plan.md
├── README.md
├── package.json
├── tsconfig.json
├── next.config.ts
├── postcss.config.mjs
├── .gitignore
├── public/
│   └── staticwebapp.config.json
└── src/
    ├── config/
    │   └── site.ts                  # Centralized contact email, phone, address, map coordinates, form endpoint
    ├── i18n/
    │   ├── config.ts                # Supported locales ('en', 'mk'), future EU language extensibility
    │   ├── dictionaries.ts          # Typed Dictionary loader
    │   └── locales/
    │       ├── en.json              # Full English dictionary
    │       └── mk.json              # Full Macedonian (Cyrillic) dictionary
    ├── app/
    │   ├── globals.css              # Tailwind v4 + design tokens + base styles
    │   ├── layout.tsx               # Root HTML shell, bundled fonts, metadataBase
    │   ├── page.tsx                 # Root redirect (/ -> /en/) with accessible fallback
    │   ├── not-found.tsx            # Bilingual 404 page
    │   └── [locale]/
    │       ├── layout.tsx           # generateStaticParams, hreflang metadata, Navbar, Footer, CookieBanner
    │       ├── page.tsx             # Main landing page + LegalService JSON-LD
    │       └── privacy/
    │           └── page.tsx         # Dedicated GDPR & Macedonian LPDP Privacy & Cookie Policy page
    └── components/
        ├── LocaleLangSync.tsx       # Syncs <html lang="..."> on client navigation
        ├── Navbar.tsx               # Sticky executive header + EN | MK switcher + mobile menu
        ├── HeroSection.tsx          # Deep navy hero + Pavel Kocarev dossier card + CTAs
        ├── AboutSection.tsx         # 1967 firm heritage + Pavel Kocarev 2018-2026 timeline, education & languages
        ├── PracticeAreasSection.tsx # 6-card grid featuring International Business Law & IP Licensing
        ├── ContactSection.tsx       # Office details, OpenStreetMap embed (DTC Mavrovka) + ContactForm
        ├── ContactForm.tsx          # Validated consultation form (serverless POST + mailto fallback)
        ├── LegalModal.tsx           # Accessible modal for inline Privacy Policy & Cookie Policy preview
        ├── Footer.tsx               # Bar Association disclosure, legal links, copyright
        └── CookieBanner.tsx         # Non-intrusive GDPR cookie notice (localStorage only)
```

## 3. Multilingual Routing & SEO
- **Routes:**
  - `/en/` — English (default international landing page)
  - `/mk/` — Macedonian (Cyrillic script)
  - `/en/privacy/` & `/mk/privacy/` — Translated GDPR & LPDP privacy/cookie policy pages
- **Extensibility:** Adding `/fr/`, `/de/`, or other EU languages requires only appending the locale code in `src/i18n/config.ts`, creating `src/i18n/locales/<lang>.json`, and registering it in `src/i18n/dictionaries.ts`.
- **SEO & Metadata:**
  - `generateMetadata` per locale sets translated `<title>`, `<meta name="description">`, OpenGraph locale tags, `alternates.canonical`, and `hreflang` links (`en`, `mk`, `x-default -> /en/`).
  - JSON-LD `LegalService` schema embedded on `/[locale]/`.

## 4. Design Tokens
- **Palette:**
  - Deep Navy (`--color-navy-900`): `#0F172A`
  - Slate Grey (`--color-slate-700`): `#334155`
  - Warm Gold / Brass (`--color-brass-700`): `#B45309` (on light surfaces)
  - Light Brass Highlight (`--color-brass-400`): `#F59E0B` / `#D97706` (on dark `#0F172A` surfaces)
  - Crisp Off-White (`--color-offwhite`): `#F8FAFC`
  - Card Surface: `#FFFFFF` with subtle `#E2E8F0` borders
- **Typography:**
  - Headings: `Playfair Display` (`--font-serif`)
  - Body & UI: `Inter` (`--font-sans`)

## 5. Content Architecture (Merged `projectbrief.md` + `update.md`)
- **Firm Heritage:** Established in **1967** in Skopje (59+ years of continuous legal tradition).
- **Attorney Profile — Pavel Kocarev, Attorney at Law:**
  - **Timeline:** Intern at Law Office Kocarev (2018) → IP Licensing Summer Program, Hamburg (2023) → Macedonian Bar Exam passed (2024) → Practising as Attorney at Law since 2026.
  - **Education:**
    1. Master of Laws in International Business Law – Université Libre de Bruxelles (ULB), Brussels.
    2. Master of Laws – Faculty of Law "Iustinianus Primus", Skopje.
    3. Licensing Transactions in Intellectual Property Summer Program (2023) – Bucerius Law School & UC Law San Francisco (Hamburg).
  - **Languages Spoken:** Macedonian, English, French, Bulgarian, Croatian.
- **Practice Areas (6 Cards):**
  1. **International Business Law** *(Featured Specialisation)*
  2. **Intellectual Property & Licensing** *(Featured Specialisation)*
  3. Corporate & Commercial Law
  4. EU Law & Cross-Border Advisory
  5. Real Estate & Construction
  6. Civil Litigation & Dispute Resolution
- **Contact & Location:**
  - Address: Bul. Krste Misirkov No. 11, DTC Mavrovka, Lamela C 1/10, 1000 Skopje, North Macedonia (Бул. Крсте Мисирков бр.11, ДТЦ Мавровка Ламела Ц 1/10, 1000 Скопје)
  - Phone: `+389 71 269 462`
  - Email: `kocarevpavel@hotmail.com` (single-line constant in `src/config/site.ts` ready for `pavel@kocarevlaw.com`)
  - Map: Embedded OpenStreetMap pin for DTC Mavrovka + external Google Maps / OSM links.

## 6. Verification Plan
1. Run `npx tsc --noEmit` and `npm run build` to verify static export generation (`out/`), zero errors, and `hreflang` output.
2. Start local Next.js server and inspect `/en/` and `/mk/` across desktop (`1440x900`) and mobile (`390x844`) viewports in Chrome via the browser subagent:
   - Verify typography, palette, responsive grids, zero horizontal overflow, Cyrillic rendering, `EN | MK` language switching, Contact Form validation/fallback, Privacy Policy modal/page, and Cookie Notice banner.
