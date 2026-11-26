import Link from "next/link";
import { ArrowRight, Scale } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

interface HeroSectionProps {
  locale: Locale;
  dict: Dictionary;
}

export function HeroSection({ locale, dict }: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-[#0F172A] text-[#F8FAFC]"
    >
      {/* Subtle architectural background geometry */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 80% 20%, rgba(180, 83, 9, 0.35), transparent 45%), linear-gradient(to right, rgba(148, 163, 184, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.08) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 64px 64px, 64px 64px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Primary editorial column */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#F59E0B]/40 bg-[#1E293B]/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F59E0B]">
              <Scale className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{dict.hero.badge}</span>
            </div>

            <h1 className="mt-6 font-serif text-3xl font-semibold leading-tight tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
              {dict.hero.headline}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {dict.hero.subheadline}
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link
                href={`/${locale}/#contact`}
                className="inline-flex items-center justify-center gap-2 rounded bg-[#B45309] px-6 py-3.5 text-sm font-semibold tracking-wide text-white shadow-sm transition hover:bg-[#D97706] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F172A]"
              >
                <span>{dict.hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href={`/${locale}/#practice-areas`}
                className="inline-flex items-center justify-center rounded border border-slate-500 bg-transparent px-6 py-3.5 text-sm font-semibold tracking-wide text-slate-100 transition hover:border-[#F59E0B] hover:text-[#F59E0B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
              >
                {dict.hero.secondaryCta}
              </Link>
            </div>
          </div>

          {/* Right-side Executive Dossier Card */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-slate-700/80 bg-[#1E293B]/80 p-7 shadow-2xl backdrop-blur-sm sm:p-8">
              <div className="border-b border-slate-700/80 pb-5">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F59E0B]">
                  {dict.hero.dossierEyebrow}
                </p>
                <p className="mt-2 font-serif text-2xl font-semibold text-white">
                  {dict.hero.dossierName}
                </p>
                <p className="mt-1 text-sm font-medium text-slate-300">
                  {dict.hero.dossierRole}
                </p>
              </div>

              <dl className="mt-6 space-y-4">
                {dict.hero.dossierItems.map((item) => (
                  <div
                    key={item.label}
                    className="border-l-2 border-[#B45309] pl-4"
                  >
                    <dt className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      {item.label}
                    </dt>
                    <dd className="mt-0.5 text-sm font-medium text-slate-100">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
