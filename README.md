# Law Office Kocarev (Адвокатска Канцеларија Коцарев)

Official multilingual static website for **Law Office Kocarev** in Skopje, North Macedonia (Established 1967), built with Next.js 15 (`output: 'export'`), TypeScript, and Tailwind CSS v4 for **Azure Static Web Apps (Free Tier)**.

## Key Features
- **Multilingual SEO-Friendly Routing:** `/en/` (default) and `/mk/` (Macedonian Cyrillic), with `hreflang` alternates (`en`, `mk`, `x-default`), canonical URLs, and structured `LegalService` JSON-LD metadata.
- **Verified Attorney Profile & Heritage:** Highlights the firm's 1967 founding alongside Attorney Pavel Kocarev's career timeline (2018–2026), LL.M. credentials from ULB Brussels and "Iustinianus Primus" Skopje, IP Licensing program in Hamburg (2023), and 5 working languages.
- **Privacy-First Architecture:** Self-hosted Playfair Display & Inter fonts (via `@fontsource`), zero analytics/tracking cookies, embedded OpenStreetMap location pin for DTC Mavrovka, and GDPR / Macedonian LPDP compliance page (`/en/privacy/`, `/mk/privacy/`).

---

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

Open [http://localhost:3000/en/](http://localhost:3000/en/) or [http://localhost:3000/mk/](http://localhost:3000/mk/).

To generate the production static export into `./out/`:

```bash
npm run build
```

---

## Configuration & Maintenance

### 1. Updating the Contact Email (`pavel@kocarevlaw.com`)
Open [`src/config/site.ts`](src/config/site.ts) and replace the single `email` string:

```ts
email: "pavel@kocarevlaw.com",
```

### 2. Connecting the Contact Form to a Serverless Endpoint
By default, the consultation form validates all inputs and prepares a pre-filled `mailto:` email draft so it works on static hosting with zero backend setup.

To enable automatic form submission (e.g., via **Web3Forms**, **Formspree**, or an **Azure Function**):
1. Create a free endpoint (for example, at [web3forms.com](https://web3forms.com/) or [formspree.io](https://formspree.io/)).
2. Add environment variables in GitHub Actions / Azure Static Web Apps Configuration (or `.env.local` for local testing):
   - `NEXT_PUBLIC_FORM_ENDPOINT=https://api.web3forms.com/submit` (or your Formspree/Azure Function URL)
   - `NEXT_PUBLIC_WEB3FORMS_KEY=your-public-access-key` *(only needed for Web3Forms)*
   - `NEXT_PUBLIC_SITE_URL=https://kocarevlaw.com` *(used for canonical & `hreflang` URLs)*

### 3. Adding Additional EU Languages (e.g., `/fr/` or `/de/`)
1. Add the locale code to `LOCALES` and `LOCALE_META` in [`src/i18n/config.ts`](src/i18n/config.ts).
2. Copy [`src/i18n/locales/en.json`](src/i18n/locales/en.json) to `src/i18n/locales/fr.json` and translate the values.
3. Import and register the new dictionary in [`src/i18n/dictionaries.ts`](src/i18n/dictionaries.ts).

---

## Deploying to GitHub & Azure Static Web Apps (Free Tier)

### Step 1: Push the Repository to GitHub
Create an empty repository on GitHub (for example, `kocarevlaw-website`), then run from the project root:

```bash
git init
git add .
git commit -m "Initial commit: Law Office Kocarev multilingual website"
git branch -M main
git remote add origin https://github.com/<YOUR_USERNAME>/kocarevlaw-website.git
git push -u origin main
```

### Step 2: Create the Azure Static Web App
1. Sign in to the [Azure Portal](https://portal.azure.com/).
2. Click **Create a resource** → search for **Static Web App** → click **Create**.
3. Configure the basics:
   - **Subscription / Resource Group:** Select yours or create a new resource group (e.g., `rg-kocarevlaw`).
   - **Name:** `kocarevlaw`
   - **Plan type:** **Free** (for hobby or personal projects).
   - **Deployment details:** Choose **GitHub** and authorize your GitHub account.
   - **Organization / Repository / Branch:** Select `<YOUR_USERNAME>`, `kocarevlaw-website`, and `main`.
4. Configure **Build Details**:
   - **Build Presets:** `Custom`
   - **App location:** `/`
   - **Api location:** *(leave empty)*
   - **Output location:** `out`
5. Click **Review + create** → **Create**.

Azure will automatically add a `.github/workflows/azure-static-web-apps-*.yml` workflow to your GitHub repository and deploy the static `out/` folder on every push to `main`.

### Step 3: Custom Domain & `NEXT_PUBLIC_SITE_URL`
1. In the Azure Portal, open your Static Web App → **Custom domains** → **+ Add** and follow the CNAME / TXT DNS verification steps for `kocarevlaw.com` and `www.kocarevlaw.com`.
2. In **Settings → Environment variables**, set `NEXT_PUBLIC_SITE_URL` to `https://kocarevlaw.com` (and optionally `NEXT_PUBLIC_FORM_ENDPOINT`) and re-run the GitHub Actions workflow so `hreflang` and canonical URLs point to your live domain.
