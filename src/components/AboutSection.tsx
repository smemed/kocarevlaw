import { Award, GraduationCap, Landmark, Languages } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries";

interface AboutSectionProps {
  dict: Dictionary;
}

export function AboutSection({ dict }: AboutSectionProps) {
  return (
    <section id="about" className="border-b border-slate-200 bg-[#F8FAFC] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B45309]">
            {dict.about.eyebrow}
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl">
            {dict.about.title}
          </h2>
        </div>

        {/* Three Generations of Legal Tradition */}
        <div className="mt-12 rounded-xl border border-slate-200 bg-white p-7 shadow-sm sm:p-8">
          <div className="flex flex-col gap-2 border-b border-slate-200 pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#B45309]">
                <Landmark className="h-4 w-4" aria-hidden="true" />
                <span>{dict.about.generationsEyebrow}</span>
              </div>
              <h3 className="mt-1.5 font-serif text-2xl font-semibold text-[#0F172A]">
                {dict.about.generationsTitle}
              </h3>
            </div>
            <p className="max-w-xl text-sm text-[#334155]">
              {dict.about.generationsSubtitle}
            </p>
          </div>

          <div className="mt-7 grid gap-6 md:grid-cols-3">
            {dict.about.generations.map((gen, idx) => (
              <article
                key={gen.name}
                className={`flex flex-col justify-between rounded-lg border p-6 ${
                  idx === 0
                    ? "border-[#B45309]/40 bg-[#F8FAFC]"
                    : "border-slate-200 bg-[#F8FAFC]"
                }`}
              >
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#B45309]">
                    {gen.era}
                  </p>
                  <h4 className="mt-2 font-serif text-xl font-semibold text-[#0F172A]">
                    {gen.name}
                  </h4>
                  <p className="mt-1 text-xs font-semibold text-[#334155]">
                    {gen.role}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#334155]">
                    {gen.bio}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-200 pt-4">
                  {gen.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="rounded bg-white px-2.5 py-1 text-[11px] font-medium text-[#0F172A] ring-1 ring-slate-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Heritage + Attorney Summary + Languages */}
          <div className="space-y-8 lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-white p-7 shadow-sm">
              <h3 className="font-serif text-xl font-semibold text-[#0F172A]">
                {dict.about.heritageTitle}
              </h3>
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-[#334155] sm:text-base">
                {dict.about.heritageParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-[#0F172A] p-7 text-slate-100 shadow-sm">
              <div className="flex items-start gap-3">
                <Award className="mt-0.5 h-5 w-5 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F59E0B]">
                    {dict.about.profileEyebrow}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-semibold text-white">
                    {dict.about.attorneyName}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-slate-300">
                    {dict.about.attorneyTitle}
                  </p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                {dict.about.attorneyBio}
              </p>

              <div className="mt-6 border-t border-slate-700/80 pt-5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
                  <Languages className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
                  <span>{dict.about.languagesTitle}</span>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {dict.about.languages.map((language) => (
                    <span
                      key={language}
                      className="rounded-full border border-slate-600 bg-slate-800/80 px-3 py-1 text-xs font-medium text-slate-100"
                    >
                      {language}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right column: Verified Timeline & Education */}
          <div className="space-y-8 lg:col-span-7">
            {/* Timeline */}
            <div className="rounded-xl border border-slate-200 bg-white p-7 shadow-sm sm:p-8">
              <h3 className="font-serif text-xl font-semibold text-[#0F172A]">
                {dict.about.timelineTitle}
              </h3>

              <ol className="relative mt-6 space-y-6 border-l border-slate-200 pl-6">
                {dict.about.timeline.map((step) => (
                  <li key={step.year} className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[29px] top-1.5 h-3 w-3 rounded-full border-2 border-white bg-[#B45309] ring-2 ring-[#B45309]/25"
                    />
                    <span className="inline-block rounded bg-[#FEF3C7] px-2.5 py-0.5 text-xs font-bold tracking-wider text-[#B45309]">
                      {step.year}
                    </span>
                    <h4 className="mt-1.5 text-base font-semibold text-[#0F172A]">
                      {step.title}
                    </h4>
                    <p className="mt-1 text-sm leading-relaxed text-[#334155]">
                      {step.description}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            {/* Education */}
            <div className="rounded-xl border border-slate-200 bg-white p-7 shadow-sm sm:p-8">
              <div className="flex items-center gap-2.5">
                <GraduationCap className="h-5 w-5 text-[#B45309]" aria-hidden="true" />
                <h3 className="font-serif text-xl font-semibold text-[#0F172A]">
                  {dict.about.educationTitle}
                </h3>
              </div>

              <div className="mt-5 grid gap-4">
                {dict.about.education.map((edu) => (
                  <div
                    key={edu.degree}
                    className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 transition-colors hover:border-[#B45309]/50"
                  >
                    <h4 className="text-sm font-semibold text-[#0F172A] sm:text-base">
                      {edu.degree}
                    </h4>
                    <p className="mt-1 text-sm font-medium text-[#334155]">
                      {edu.institution}
                    </p>
                    <p className="mt-0.5 text-xs font-medium uppercase tracking-wider text-[#B45309]">
                      {edu.location}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
