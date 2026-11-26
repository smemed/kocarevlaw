/**
 * Centralized site configuration for Law Office Kocarev.
 * Update contact details, domain URL, or serverless form endpoints here.
 */

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://kocarevlaw.com";

export const SITE_CONFIG = {
  brand: {
    shortName: "KOCAREV LAW",
    foundedYear: 1967,
    /** Dynamic heritage years calculated at build time (2026 - 1967 = 59) */
    heritageYears: new Date().getFullYear() - 1967,
  },
  contact: {
    /**
     * Primary email address.
     * To switch to your custom domain later, replace the string below with:
     * "pavel@kocarevlaw.com"
     */
    email: "kocarevpavel@hotmail.com",
    phone: "+389 71 269 462",
    phoneHref: "tel:+38971269462",
    /**
     * Optional serverless form endpoint (e.g. Web3Forms, Formspree, or Azure Function).
     * Leave empty to use the built-in client-side validation + pre-filled email fallback.
     * Example Web3Forms: "https://api.web3forms.com/submit"
     */
    formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "",
    /** Optional Web3Forms public access key if using Web3Forms */
    web3FormsAccessKey: process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "",
  },
  office: {
    /** Coordinates for DTC Mavrovka, Bul. Krste Misirkov No. 11, Skopje */
    latitude: 42.0003,
    longitude: 21.4385,
    osmEmbedUrl:
      "https://www.openstreetmap.org/export/embed.html?bbox=21.4340%2C41.9978%2C21.4430%2C42.0028&layer=mapnik&marker=42.0003%2C21.4385",
    osmViewUrl:
      "https://www.openstreetmap.org/?mlat=42.0003&mlon=21.4385#map=17/42.0003/21.4385",
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=42.0003,21.4385",
  },
} as const;
