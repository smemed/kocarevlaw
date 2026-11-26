"use client";

import { useEffect } from "react";
import { LOCALE_META, type Locale } from "@/i18n/config";

export function LocaleLangSync({ locale }: { locale: Locale }) {
  useEffect(() => {
    document.documentElement.lang = LOCALE_META[locale].htmlLang;
  }, [locale]);

  return null;
}
