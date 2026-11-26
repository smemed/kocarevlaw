"use client";

import { useState } from "react";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { SITE_CONFIG } from "@/config/site";
import { BrandMark } from "./BrandMark";
import { LegalModal } from "./LegalModal";

interface FooterProps {
  locale: Locale;
  dict: Dictionary;
}

export function Footer({ locale, dict }: FooterProps) {
  const [modalMode, setModalMode] = useState<"privacy" | "cookie" | null>(null);

  return (
    <>
      <footer className="border-t border-slate-800 bg-[#0F172A] text-slate-300">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            {/* Brand & Bar Disclosure */}
            <div className="md:col-span-6">
              <div className="flex items-center gap-3">
                <BrandMark className="h-9 w-9" />
                <div>
                  <p className="font-serif text-lg font-semibold tracking-wider text-white">
                    {dict.nav.brand}{" "}
                    <span className="text-xs font-medium tracking-widest text-[#F59E0B] uppercase">
                      | {dict.nav.est}
                    </span>
                  </p>
                  <p className="text-xs text-slate-400">{dict.contact.officeName}</p>
                </div>
              </div>

              <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-300">
                {dict.footer.tagline}
              </p>

              <p className="mt-4 max-w-lg text-xs leading-relaxed text-slate-400">
                {dict.footer.barDisclosure}
              </p>
            </div>

            {/* Navigation */}
            <div className="md:col-span-3">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-[#F59E0B]">
                {dict.footer.quickLinksTitle}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link href={`/${locale}/#hero`} className="transition hover:text-white">
                    {dict.nav.home}
                  </Link>
                </li>
                <li>
                  <Link href={`/${locale}/#about`} className="transition hover:text-white">
                    {dict.nav.about}
                  </Link>
                </li>
                <li>
                  <Link
                    href={`/${locale}/#practice-areas`}
                    className="transition hover:text-white"
                  >
                    {dict.nav.practiceAreas}
                  </Link>
                </li>
                <li>
                  <Link
                    href={`/${locale}/#contact`}
                    className="transition hover:text-white"
                  >
                    {dict.nav.contact}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Legal & Compliance */}
            <div className="md:col-span-3">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-[#F59E0B]">
                {dict.footer.legalTitle}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link
                    href={`/${locale}/privacy/`}
                    className="transition hover:text-white"
                  >
                    {dict.footer.privacyLink}
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setModalMode("privacy")}
                    className="text-left transition hover:text-white"
                  >
                    {dict.legal.privacyTitle}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setModalMode("cookie")}
                    className="text-left transition hover:text-white"
                  >
                    {dict.footer.cookieLink}
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 border-t border-slate-800 pt-8 text-xs leading-relaxed text-slate-400">
            <p>{dict.footer.disclaimer}</p>
            <p className="mt-3 text-slate-300">
              &copy; {SITE_CONFIG.brand.foundedYear}&ndash;{new Date().getFullYear()}{" "}
              {dict.footer.copyright}
            </p>
          </div>
        </div>
      </footer>

      <LegalModal
        open={modalMode !== null}
        mode={modalMode ?? "privacy"}
        onClose={() => setModalMode(null)}
        dict={dict}
      />
    </>
  );
}
