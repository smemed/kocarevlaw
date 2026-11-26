import { notFound } from "next/navigation";
import { isValidLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { SITE_CONFIG, SITE_URL } from "@/config/site";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { PracticeAreasSection } from "@/components/PracticeAreasSection";
import { ContactSection } from "@/components/ContactSection";

export default async function LocaleHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const dict = getDictionary(locale);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LegalService",
    name: "Law Office Kocarev (Адвокатска Канцеларија Коцарев)",
    url: `${SITE_URL}/${locale}/`,
    foundingDate: String(SITE_CONFIG.brand.foundedYear),
    telephone: SITE_CONFIG.contact.phone,
    email: SITE_CONFIG.contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Bul. Krste Misirkov No. 11, DTC Mavrovka, Lamela C 1/10",
      addressLocality: "Skopje",
      postalCode: "1000",
      addressCountry: "MK",
    },
    areaServed: ["North Macedonia", "European Union"],
    availableLanguage: ["Macedonian", "English", "French", "Bulgarian", "Croatian"],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HeroSection locale={locale} dict={dict} />
      <AboutSection dict={dict} />
      <PracticeAreasSection locale={locale} dict={dict} />
      <ContactSection dict={dict} />
    </>
  );
}
