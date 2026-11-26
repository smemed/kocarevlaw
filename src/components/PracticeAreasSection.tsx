import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Globe2,
  Landmark,
  MapPin,
  Scale,
  ShieldCheck,
} from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

interface PracticeAreasSectionProps {
  locale: Locale;
  dict: Dictionary;
}

const ICONS = {
  globe: Globe2,
  shield: ShieldCheck,
  building: Building2,
  landmark: Landmark,
  mapPin: MapPin,
  scale: Scale,
} as const;

export function PracticeAreasSection({ locale, dict }: PracticeAreasSectionProps) {
  return (
    <section id="practice-areas" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B45309]">
            {dict.practiceAreas.eyebrow}
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl">
            {dict.practiceAreas.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#334155]">
            {dict.practiceAreas.subtitle}
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {dict.practiceAreas.areas.map((area) => {
            const Icon = ICONS[area.icon as keyof typeof ICONS] ?? Scale;
            return (
              <article
                key={area.id}
                className={`flex flex-col justify-between rounded-xl border bg-[#F8FAFC] p-7 transition-shadow hover:shadow-md ${
                  area.featured
                    ? "border-[#B45309]/50 border-t-4 border-t-[#B45309] bg-white shadow-sm"
                    : "border-slate-200"
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-lg ${
                        area.featured
                          ? "bg-[#0F172A] text-[#F59E0B]"
                          : "bg-slate-200/70 text-[#0F172A]"
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>

                    {area.featured && (
                      <span className="rounded-full bg-[#FEF3C7] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#B45309]">
                        {dict.practiceAreas.featuredBadge}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-5 font-serif text-xl font-semibold text-[#0F172A]">
                    {area.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#334155]">
                    {area.summary}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-slate-200 pt-4">
                    {area.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-[#334155] sm:text-sm"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B45309]"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-2">
                  <Link
                    href={`/${locale}/#contact`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#B45309] transition hover:text-[#0F172A]"
                  >
                    <span>{dict.practiceAreas.consultationCta}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
