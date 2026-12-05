import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative grid min-h-dvh place-items-center overflow-hidden px-6 text-center">
      <div aria-hidden className="pointer-events-none absolute inset-0 grid place-items-center">
        <span className="spin-slow size-[36rem] rounded-full border border-dashed border-teal/20" />
      </div>
      <div className="relative">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-teal">Error 404</p>
        <h1 className="mt-4 font-display text-[clamp(4rem,14vw,9rem)] font-extrabold leading-none tracking-[-0.04em]">
          Lost<span className="text-teal">.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-md text-lg text-muted">This page doesn&apos;t exist, or it has moved. Let&apos;s get you back to something useful.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="inline-flex items-center gap-2 rounded-full bg-teal px-6 py-3 font-semibold text-ink transition hover:-translate-y-0.5">
            <ArrowLeft className="size-4" /> Back home
          </Link>
          <Link href="/contact" className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 font-semibold transition hover:border-teal hover:text-teal">
            Talk to us
          </Link>
        </div>
      </div>
    </main>
  );
}
