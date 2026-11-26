import { Clock, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import type { Dictionary } from "@/i18n/dictionaries";
import { ContactForm } from "./ContactForm";

interface ContactSectionProps {
  dict: Dictionary;
}

export function ContactSection({ dict }: ContactSectionProps) {
  return (
    <section
      id="contact"
      className="border-t border-slate-200 bg-[#F8FAFC] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B45309]">
            {dict.contact.eyebrow}
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl">
            {dict.contact.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#334155]">
            {dict.contact.subtitle}
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Office Details + Map */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-white p-7 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#B45309]">
                {dict.contact.officeLabel}
              </p>
              <h3 className="mt-1 font-serif text-xl font-semibold text-[#0F172A]">
                {dict.contact.officeName}
              </h3>

              <dl className="mt-6 space-y-5 text-sm">
                <div>
                  <dt className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <MapPin
                      className="h-4 w-4 shrink-0 text-[#B45309]"
                      aria-hidden="true"
                    />
                    <span>{dict.contact.addressLabel}</span>
                  </dt>
                  <dd className="mt-1 pl-6.5 leading-relaxed text-[#0F172A]">
                    {dict.contact.address}
                  </dd>
                </div>

                <div>
                  <dt className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <Phone
                      className="h-4 w-4 shrink-0 text-[#B45309]"
                      aria-hidden="true"
                    />
                    <span>{dict.contact.phoneLabel}</span>
                  </dt>
                  <dd className="mt-1 pl-6.5">
                    <a
                      href={SITE_CONFIG.contact.phoneHref}
                      className="font-medium text-[#0F172A] transition hover:text-[#B45309]"
                    >
                      {SITE_CONFIG.contact.phone}
                    </a>
                  </dd>
                </div>

                <div>
                  <dt className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <Mail
                      className="h-4 w-4 shrink-0 text-[#B45309]"
                      aria-hidden="true"
                    />
                    <span>{dict.contact.emailLabel}</span>
                  </dt>
                  <dd className="mt-1 pl-6.5">
                    <a
                      href={`mailto:${SITE_CONFIG.contact.email}`}
                      className="break-all font-medium text-[#0F172A] transition hover:text-[#B45309]"
                    >
                      {SITE_CONFIG.contact.email}
                    </a>
                  </dd>
                </div>

                <div>
                  <dt className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <Clock
                      className="h-4 w-4 shrink-0 text-[#B45309]"
                      aria-hidden="true"
                    />
                    <span>{dict.contact.hoursLabel}</span>
                  </dt>
                  <dd className="mt-1 pl-6.5 text-[#334155]">
                    {dict.contact.hoursValue}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Embedded OpenStreetMap for DTC Mavrovka */}
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
              <div className="aspect-[16/10] w-full bg-slate-100">
                <iframe
                  title={dict.contact.mapTitle}
                  src={SITE_CONFIG.office.osmEmbedUrl}
                  loading="lazy"
                  className="h-full w-full border-0"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 px-4 py-3 text-xs font-medium">
                <a
                  href={SITE_CONFIG.office.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#0F172A] transition hover:text-[#B45309]"
                >
                  <span>{dict.contact.openGoogleMaps}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={SITE_CONFIG.office.osmViewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#334155] transition hover:text-[#B45309]"
                >
                  <span>{dict.contact.openOsm}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right column: Consultation Form */}
          <div className="lg:col-span-7">
            <ContactForm dict={dict} />
          </div>
        </div>
      </div>
    </section>
  );
}
