"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { LOCALES, LOCALE_META, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { BrandMark } from "./BrandMark";

interface NavbarProps {
  locale: Locale;
  dict: Dictionary;
}

export function Navbar({ locale, dict }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const getLocaleHref = (targetLocale: Locale) => {
    if (!pathname) return `/${targetLocale}/`;
    const segments = pathname.split("/").filter(Boolean);
    if (segments.length > 0 && (LOCALES as readonly string[]).includes(segments[0])) {
      segments[0] = targetLocale;
      return `/${segments.join("/")}/`;
    }
    return `/${targetLocale}/`;
  };

  const navLinks = [
    { href: `/${locale}/#hero`, label: dict.nav.home },
    { href: `/${locale}/#about`, label: dict.nav.about },
    { href: `/${locale}/#practice-areas`, label: dict.nav.practiceAreas },
    { href: `/${locale}/#contact`, label: dict.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#0F172A]/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href={`/${locale}/`}
          className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F172A]"
          onClick={() => setMobileOpen(false)}
        >
          <BrandMark className="h-9 w-9 shrink-0 transition-transform duration-200 group-hover:scale-105" />
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-serif text-base font-semibold tracking-wider text-white sm:text-lg">
                {dict.nav.brand}
              </span>
              <span className="hidden h-3.5 w-px bg-slate-600 sm:inline-block" />
              <span className="hidden text-xs font-medium tracking-widest text-[#F59E0B] uppercase sm:inline-block">
                {dict.nav.est}
              </span>
            </div>
            <span className="text-[11px] tracking-wide text-slate-400 sm:hidden">
              {dict.nav.est}
            </span>
          </div>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
          <ul className="flex items-center gap-7">
            {navLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm font-medium text-slate-200 transition-colors hover:text-[#F59E0B] focus:outline-none focus-visible:text-[#F59E0B]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4 border-l border-slate-700 pl-6">
            <div
              role="group"
              aria-label={dict.nav.languageLabel}
              className="flex items-center rounded border border-slate-700 bg-slate-900/80 p-0.5 text-xs font-semibold"
            >
              {LOCALES.map((loc) => {
                const active = loc === locale;
                return (
                  <Link
                    key={loc}
                    href={getLocaleHref(loc)}
                    hrefLang={LOCALE_META[loc].htmlLang}
                    aria-current={active ? "page" : undefined}
                    className={`rounded-sm px-2.5 py-1 tracking-wider transition-colors ${
                      active
                        ? "bg-[#B45309] text-white"
                        : "text-slate-300 hover:text-white"
                    }`}
                  >
                    {LOCALE_META[loc].code}
                  </Link>
                );
              })}
            </div>

            <Link
              href={`/${locale}/#contact`}
              className="rounded bg-[#B45309] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#D97706] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
            >
              {dict.nav.scheduleCta}
            </Link>
          </div>
        </nav>

        {/* Mobile controls */}
        <div className="flex items-center gap-3 md:hidden">
          <div
            role="group"
            aria-label={dict.nav.languageLabel}
            className="flex items-center rounded border border-slate-700 bg-slate-900/80 p-0.5 text-xs font-semibold"
          >
            {LOCALES.map((loc) => {
              const active = loc === locale;
              return (
                <Link
                  key={loc}
                  href={getLocaleHref(loc)}
                  hrefLang={LOCALE_META[loc].htmlLang}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-sm px-2 py-1 tracking-wider transition-colors ${
                    active ? "bg-[#B45309] text-white" : "text-slate-300 hover:text-white"
                  }`}
                >
                  {LOCALE_META[loc].code}
                </Link>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? dict.nav.menuClose : dict.nav.menuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded border border-slate-700 text-slate-200 transition hover:border-slate-500 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-slate-800 bg-[#0F172A] px-4 pb-6 pt-4 md:hidden"
        >
          <ul className="space-y-1">
            {navLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-md px-3 py-2.5 text-base font-medium text-slate-200 transition hover:bg-slate-800 hover:text-[#F59E0B]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 border-t border-slate-800 pt-4">
            <Link
              href={`/${locale}/#contact`}
              onClick={() => setMobileOpen(false)}
              className="block w-full rounded bg-[#B45309] px-4 py-3 text-center text-sm font-semibold uppercase tracking-wider text-white transition hover:bg-[#D97706]"
            >
              {dict.hero.primaryCta}
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
