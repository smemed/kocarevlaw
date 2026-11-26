"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Mail, Send } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import type { Dictionary } from "@/i18n/dictionaries";
import { LegalModal } from "./LegalModal";

interface ContactFormProps {
  dict: Dictionary;
}

type FormStatus = "idle" | "submitting" | "sent" | "mailtoReady" | "error";

export function ContactForm({ dict }: ContactFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [area, setArea] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<FormStatus>("idle");
  const [mailtoUrl, setMailtoUrl] = useState("");
  const [privacyOpen, setPrivacyOpen] = useState(false);

  const buildMailtoHref = () => {
    const subjectParts = [
      "Legal Consultation Inquiry",
      area ? `— ${area}` : "",
      name ? `(${name})` : "",
    ]
      .filter(Boolean)
      .join(" ");

    const bodyLines = [
      `Name: ${name}`,
      `Email: ${email}`,
      phone ? `Phone: ${phone}` : null,
      area ? `Practice Area: ${area}` : null,
      "",
      "Message:",
      message,
    ]
      .filter((line) => line !== null)
      .join("\n");

    return `mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(
      subjectParts
    )}&body=${encodeURIComponent(bodyLines)}`;
  };

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!name.trim()) {
      nextErrors.name = dict.contact.form.validation.nameRequired;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      nextErrors.email = dict.contact.form.validation.emailInvalid;
    }
    if (message.trim().length < 10) {
      nextErrors.message = dict.contact.form.validation.messageRequired;
    }
    if (!consent) {
      nextErrors.consent = dict.contact.form.validation.consentRequired;
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Ignore bot submissions filling the hidden honeypot field
    if (honeypot) return;

    if (!validate()) return;

    const preparedMailto = buildMailtoHref();
    setMailtoUrl(preparedMailto);

    if (!SITE_CONFIG.contact.formEndpoint) {
      setStatus("mailtoReady");
      return;
    }

    setStatus("submitting");
    try {
      const payload: Record<string, string> = {
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        practiceArea: area,
        message: message.trim(),
      };
      if (SITE_CONFIG.contact.web3FormsAccessKey) {
        payload.access_key = SITE_CONFIG.contact.web3FormsAccessKey;
      }

      const response = await fetch(SITE_CONFIG.contact.formEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setPhone("");
    setArea("");
    setMessage("");
    setConsent(false);
    setErrors({});
    setStatus("idle");
  };

  if (status === "sent" || status === "mailtoReady") {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FEF3C7] text-[#B45309]">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h3 className="mt-5 font-serif text-2xl font-semibold text-[#0F172A]">
          {status === "sent"
            ? dict.contact.form.successTitle
            : dict.contact.form.mailtoReadyTitle}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-[#334155]">
          {status === "sent" ? (
            dict.contact.form.successBody
          ) : (
            <>
              {dict.contact.form.mailtoReadyBody}{" "}
              <span className="font-semibold text-[#0F172A]">
                {SITE_CONFIG.contact.email}
              </span>
              .
            </>
          )}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          {status === "mailtoReady" && (
            <a
              href={mailtoUrl}
              className="inline-flex items-center gap-2 rounded bg-[#B45309] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#D97706]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>{dict.contact.form.mailtoButton}</span>
            </a>
          )}
          <button
            type="button"
            onClick={handleReset}
            className="rounded border border-slate-300 px-4 py-2.5 text-sm font-medium text-[#334155] transition hover:border-slate-400 hover:text-[#0F172A]"
          >
            {dict.contact.form.reset}
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <form
        noValidate
        onSubmit={handleSubmit}
        className="rounded-xl border border-slate-200 bg-white p-7 shadow-sm sm:p-8"
      >
        <h3 className="font-serif text-2xl font-semibold text-[#0F172A]">
          {dict.contact.form.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#334155]">
          {dict.contact.form.subtitle}
        </p>

        {/* Honeypot anti-spam field */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="website-company">Website</label>
          <input
            id="website-company"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="block text-xs font-semibold uppercase tracking-wider text-[#334155]"
            >
              {dict.contact.form.nameLabel} <span className="text-[#B45309]">*</span>
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={dict.contact.form.namePlaceholder}
              className="mt-1.5 w-full rounded-md border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#B45309] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#B45309]/20"
            />
            {errors.name && (
              <p className="mt-1.5 text-xs font-medium text-red-700">{errors.name}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block text-xs font-semibold uppercase tracking-wider text-[#334155]"
            >
              {dict.contact.form.emailLabel} <span className="text-[#B45309]">*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={dict.contact.form.emailPlaceholder}
              className="mt-1.5 w-full rounded-md border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#B45309] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#B45309]/20"
            />
            {errors.email && (
              <p className="mt-1.5 text-xs font-medium text-red-700">{errors.email}</p>
            )}
          </div>
        </div>

        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-phone"
              className="block text-xs font-semibold uppercase tracking-wider text-[#334155]"
            >
              {dict.contact.form.phoneLabel}
            </label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder={dict.contact.form.phonePlaceholder}
              className="mt-1.5 w-full rounded-md border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#B45309] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#B45309]/20"
            />
          </div>

          <div>
            <label
              htmlFor="contact-area"
              className="block text-xs font-semibold uppercase tracking-wider text-[#334155]"
            >
              {dict.contact.form.areaLabel}
            </label>
            <select
              id="contact-area"
              name="area"
              value={area}
              onChange={(e) => setArea(e.target.value)}
              className="mt-1.5 w-full rounded-md border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#B45309] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#B45309]/20"
            >
              <option value="">{dict.contact.form.areaPlaceholder}</option>
              {dict.practiceAreas.areas.map((item) => (
                <option key={item.id} value={item.title}>
                  {item.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-5">
          <label
            htmlFor="contact-message"
            className="block text-xs font-semibold uppercase tracking-wider text-[#334155]"
          >
            {dict.contact.form.messageLabel} <span className="text-[#B45309]">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={dict.contact.form.messagePlaceholder}
            className="mt-1.5 w-full rounded-md border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#B45309] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#B45309]/20"
          />
          {errors.message && (
            <p className="mt-1.5 text-xs font-medium text-red-700">{errors.message}</p>
          )}
        </div>

        <div className="mt-5">
          <label className="flex items-start gap-3 text-xs leading-relaxed text-[#334155]">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#B45309] focus:ring-[#B45309]"
            />
            <span>
              {dict.contact.form.gdprConsentPrefix}{" "}
              <button
                type="button"
                onClick={() => setPrivacyOpen(true)}
                className="font-semibold text-[#B45309] underline underline-offset-2 hover:text-[#0F172A]"
              >
                {dict.contact.form.gdprConsentLink}
              </button>{" "}
              {dict.contact.form.gdprConsentSuffix}
            </span>
          </label>
          {errors.consent && (
            <p className="mt-1.5 text-xs font-medium text-red-700">{errors.consent}</p>
          )}
        </div>

        {status === "error" && (
          <div className="mt-5 rounded-md border border-red-200 bg-red-50 p-4 text-xs text-red-800">
            <p>{dict.contact.form.errorBody}</p>
            <a
              href={mailtoUrl}
              className="mt-2 inline-flex items-center gap-1.5 font-semibold text-red-900 underline"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{dict.contact.form.mailtoButton}</span>
            </a>
          </div>
        )}

        <div className="mt-6">
          <button
            type="submit"
            disabled={status === "submitting"}
            className="inline-flex w-full items-center justify-center gap-2 rounded bg-[#0F172A] px-6 py-3.5 text-sm font-semibold tracking-wide text-white transition hover:bg-[#1E293B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] disabled:opacity-60"
          >
            <Send className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
            <span>
              {status === "submitting"
                ? dict.contact.form.submitting
                : dict.contact.form.submit}
            </span>
          </button>
        </div>
      </form>

      <LegalModal
        open={privacyOpen}
        mode="privacy"
        onClose={() => setPrivacyOpen(false)}
        dict={dict}
      />
    </>
  );
}
