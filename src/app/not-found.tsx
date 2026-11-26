import Link from "next/link";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#0F172A] px-6 py-16 text-center text-[#F8FAFC]">
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#F59E0B]">
        404 — Page Not Found / Страницата не е пронајдена
      </p>
      <h1 className="mt-4 font-serif text-4xl font-semibold tracking-tight text-white sm:text-5xl">
        Law Office Kocarev
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-300">
        The requested page could not be found. Please choose your preferred language below.
        <br />
        Бараната страница не постои. Изберете јазик подолу.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/en/"
          className="rounded bg-[#B45309] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#D97706]"
        >
          English Homepage
        </Link>
        <Link
          href="/mk/"
          className="rounded border border-slate-600 px-5 py-2.5 text-sm font-medium text-slate-100 transition hover:border-slate-400 hover:bg-white/5"
        >
          Македонска Почетна
        </Link>
      </div>
    </div>
  );
}
