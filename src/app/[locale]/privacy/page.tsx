import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ShieldCheck, Cookie } from "lucide-react";
import {
  DEFAULT_LOCALE,
  isValidLocale,
  LOCALE_META,
  LOCALES,
  type Locale,
} from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { SITE_CONFIG } from "@/config/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const resolvedLocale: Locale = isValidLocale(locale) ? locale : DEFAULT_LOCALE;
  const dict = getDictionary(resolvedLocale);

  const languages: Record<string, string> = {};
  for (const loc of LOCALES) {
    languages[LOCALE_META[loc].htmlLang] = `/${loc}/privacy/`;
  }
  languages["x-default"] = `/${DEFAULT_LOCALE}/privacy/`;

  return {
    title: dict.meta.privacyTitle,
    description: dict.meta.privacyDescription,
    alternates: {
      canonical: `/${resolvedLocale}/privacy/`,
      languages,
    },
  };
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const dict = getDictionary(locale);

  return (
    <section className="bg-[#F8FAFC] py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Link
          href={`/${locale}/`}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#B45309] transition hover:text-[#0F172A]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{dict.legal.backHome}</span>
        </Link>

        <div className="mt-6 rounded-xl border border-slate-200 bg-white p-8 shadow-sm sm:p-12">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0F172A] text-[#F59E0B]">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B45309]">
                {dict.legal.lastUpdated}
              </p>
              <h1 className="font-serif text-2xl font-semibold text-[#0F172A] sm:text-3xl">
                {dict.legal.privacyTitle}
              </h1>
            </div>
          </div>

          <p className="mt-6 text-base leading-relaxed text-[#334155]">
            {dict.legal.privacyIntro}
          </p>

          <div className="mt-8 space-y-6 border-t border-slate-200 pt-8">
            {dict.legal.privacySections.map((section) => (
              <div key={section.heading}>
                <h2 className="font-serif text-lg font-semibold text-[#0F172A]">
                  {section.heading}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#334155]">
                  {section.body}
                </p>
              </div>
            ))}
          </div>

          <div
            id="cookies"
            className="mt-10 rounded-lg border border-slate-200 bg-[#F8FAFC] p-6"
          >
            <div className="flex items-center gap-2.5">
              <Cookie className="h-5 w-5 text-[#B45309]" aria-hidden="true" />
              <h2 className="font-serif text-lg font-semibold text-[#0F172A]">
                {dict.legal.cookieTitle}
              </h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#334155]">
              {dict.legal.cookieIntro}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#334155]">
              {dict.legal.cookieDetails}
            </p>
          </div>

          <div className="mt-8 border-t border-slate-200 pt-6 text-sm text-[#334155]">
            <p className="font-medium text-[#0F172A]">{dict.contact.officeName}</p>
            <p className="mt-1">{dict.contact.address}</p>
            <p className="mt-1">
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="font-medium text-[#B45309] hover:underline"
              >
                {SITE_CONFIG.contact.email}
              </a>{" "}
              &bull;{" "}
              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="font-medium text-[#0F172A] hover:underline"
              >
                {SITE_CONFIG.contact.phone}
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
