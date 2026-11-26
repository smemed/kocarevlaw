"use client";

import { useEffect } from "react";
import { X } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries";

interface LegalModalProps {
  open: boolean;
  mode: "privacy" | "cookie";
  onClose: () => void;
  dict: Dictionary;
}

export function LegalModal({ open, mode, onClose, dict }: LegalModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#B45309]">
              {dict.legal.lastUpdated}
            </p>
            <h2
              id="legal-modal-title"
              className="mt-1 font-serif text-xl font-semibold text-[#0F172A] sm:text-2xl"
            >
              {mode === "privacy" ? dict.legal.privacyTitle : dict.legal.cookieTitle}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={dict.legal.closeModal}
            className="rounded-lg p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-[#0F172A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 space-y-5 text-sm leading-relaxed text-[#334155]">
          {mode === "privacy" ? (
            <>
              <p>{dict.legal.privacyIntro}</p>
              {dict.legal.privacySections.map((section) => (
                <div key={section.heading}>
                  <h3 className="font-semibold text-[#0F172A]">{section.heading}</h3>
                  <p className="mt-1">{section.body}</p>
                </div>
              ))}
            </>
          ) : (
            <>
              <p>{dict.legal.cookieIntro}</p>
              <p>{dict.legal.cookieDetails}</p>
            </>
          )}
        </div>

        <div className="mt-6 flex justify-end border-t border-slate-200 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded bg-[#0F172A] px-5 py-2 text-sm font-medium text-white transition hover:bg-slate-800"
          >
            {dict.legal.closeModal}
          </button>
        </div>
      </div>
    </div>
  );
}
