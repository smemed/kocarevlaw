"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Shield } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

const STORAGE_KEY = "kocarev_cookie_notice";

interface CookieBannerProps {
  locale: Locale;
  dict: Dictionary;
}

export function CookieBanner({ locale, dict }: CookieBannerProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (!stored) {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  const handleAccept = () => {
    try {
      window.localStorage.setItem(STORAGE_KEY, "acknowledged");
    } catch {
      // Ignore storage errors in restricted environments
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      aria-label={dict.legal.cookieTitle}
      className="fixed bottom-4 left-4 right-4 z-40 mx-auto max-w-4xl rounded-xl border border-slate-700 bg-[#0F172A]/95 p-4 text-slate-200 shadow-2xl backdrop-blur-md sm:p-5"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <Shield
            className="mt-0.5 h-5 w-5 shrink-0 text-[#F59E0B]"
            aria-hidden="true"
          />
          <p className="text-xs leading-relaxed text-slate-200 sm:text-sm">
            {dict.legal.banner.message}{" "}
            <Link
              href={`/${locale}/privacy/#cookies`}
              className="font-medium text-[#F59E0B] underline underline-offset-2 hover:text-white"
            >
              {dict.legal.banner.learnMore}
            </Link>
          </p>
        </div>

        <button
          type="button"
          onClick={handleAccept}
          className="shrink-0 rounded bg-[#B45309] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#D97706] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
        >
          {dict.legal.banner.accept}
        </button>
      </div>
    </aside>
  );
}
