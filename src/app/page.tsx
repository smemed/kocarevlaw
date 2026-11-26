import Link from "next/link";

export default function RootRedirectPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#0F172A] px-6 text-center text-[#F8FAFC]">
      <meta httpEquiv="refresh" content="0; url=/en/" />
      <script
        dangerouslySetInnerHTML={{
          __html: "window.location.replace('/en/');",
        }}
      />
      <p className="font-serif text-2xl tracking-wide text-white">
        Law Office Kocarev <span className="text-[#F59E0B]">| Est. 1967</span>
      </p>
      <p className="mt-3 text-sm text-slate-300">
        Redirecting to the English site&hellip;
      </p>
      <div className="mt-6 flex items-center gap-4 text-sm font-medium">
        <Link
          href="/en/"
          className="rounded border border-[#F59E0B]/60 px-4 py-2 text-[#F59E0B] transition hover:bg-[#F59E0B]/10"
        >
          English (/en/)
        </Link>
        <Link
          href="/mk/"
          className="rounded border border-slate-600 px-4 py-2 text-slate-200 transition hover:border-slate-400"
        >
          Македонски (/mk/)
        </Link>
      </div>
    </div>
  );
}
