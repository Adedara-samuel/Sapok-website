import Link from "next/link";
import { ArrowRight, ArrowUpRight, Clock, Quote } from "lucide-react";
import type { SiteContent } from "@/lib/content";
import { formatDate, readingMinutes, type Service } from "@/lib/site-content";
import { Button } from "@/components/ui/button";
import { serviceIcon } from "./icons";
import { Counter, Marquee, MaskedLines, Reveal, Stagger, StaggerItem } from "./motion";
import { sectionY, shell } from "./SectionHead";

type Content = SiteContent;
type CaseStudy = Content["caseStudies"][number];
type Insight = Content["insights"][number];

/* ------------------------------------------------------------------ */

/** Inner-page hero: code-voice eyebrow, masked headline, ambient orbit rings. */
export function PageHero({ tag, title, highlight, intro, children }: { tag: string; title: string; highlight?: string; intro: string; children?: React.ReactNode }) {
  return (
    <header className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 size-[34rem] opacity-60 md:-right-20">
        <div className="spin-slow absolute inset-0 rounded-full border border-dashed border-teal/20" />
        <div className="spin-rev absolute inset-16 rounded-full border border-teal/10" />
        <div className="absolute inset-32 rounded-full bg-teal-deep/10 blur-3xl" />
      </div>
      <div className={`${shell} relative pb-16 pt-36 md:pb-24 md:pt-44`}>
        <Reveal className="mb-6 flex items-center gap-3 font-mono text-[12px] text-muted">
          <span className="text-teal">{"//"}</span>
          <span className="uppercase tracking-[0.2em]">{tag}</span>
          <span className="relative flex size-2"><span className="absolute inline-flex size-full animate-ping rounded-full bg-teal opacity-70" /><span className="relative inline-flex size-2 rounded-full bg-teal" /></span>
        </Reveal>
        <h1 className="max-w-5xl font-display text-[clamp(2.5rem,6.5vw,5.4rem)] font-extrabold leading-[1] tracking-[-0.035em]">
          <MaskedLines lines={highlight ? [title, highlight] : [title]} highlightLast={!!highlight} />
        </h1>
        <Reveal delay={0.25} className="mt-7 max-w-2xl text-lg leading-relaxed text-muted">{intro}</Reveal>
        {children ? <Reveal delay={0.35} className="mt-9 flex flex-wrap gap-3">{children}</Reveal> : null}
      </div>
    </header>
  );
}

/** Closing call to action with a rotating gradient border. */
export function CtaBand({ title = "Have an idea?", highlight = "Let's make it real.", text = "Tell us what you want to build. We'll reply within one working day with questions, a rough plan and the next step.", cta = "Start a project", href = "/contact" }: { title?: string; highlight?: string; text?: string; cta?: string; href?: string }) {
  return (
    <section className={`${shell} ${sectionY}`}>
      <Reveal className="cta-ring relative overflow-hidden rounded-[32px] p-px">
        <div className="relative overflow-hidden rounded-[31px] bg-surface px-6 py-16 text-center sm:px-12 md:py-24">
          <div aria-hidden className="grid-floor absolute inset-0 opacity-60" />
          <div aria-hidden className="absolute left-1/2 top-1/2 size-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-teal-deep/15 blur-3xl" />
          <div className="relative">
            <h2 className="mx-auto max-w-3xl font-display text-[clamp(2.2rem,5.5vw,4.4rem)] font-extrabold leading-[1.02] tracking-[-0.03em]">
              <MaskedLines lines={[title, highlight]} highlightLast />
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-muted sm:text-lg">{text}</p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Button asChild size="lg"><Link href={href}>{cta} <ArrowRight /></Link></Button>
              <Button asChild size="lg" variant="outline"><Link href="/work">See our work</Link></Button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */

export function StatsBand({ stats }: { stats: Content["stats"] }) {
  if (!stats.length) return null;
  return (
    <section className="border-y border-line bg-surface/40">
      <Stagger as="div" className={`${shell} grid grid-cols-2 divide-line py-12 md:grid-cols-4 md:divide-x`}>
        {stats.map((s) => (
          <StaggerItem key={s.label} className="px-4 py-4 text-center">
            <Counter value={s.value} suffix={s.suffix} className="block font-display text-5xl font-extrabold tracking-tight text-gradient md:text-6xl" />
            <span className="mt-2 block font-mono text-[11px] uppercase tracking-[0.18em] text-muted">{s.label}</span>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}

export function ClientMarquee({ clients }: { clients: Content["clients"] }) {
  if (!clients.length) return null;
  return (
    <section aria-label="Clients" className="py-10">
      <p className="mb-6 text-center font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Trusted by growing businesses across Nigeria</p>
      <Marquee speed={30}>
        {[...clients, ...clients].map((c, i) => (
          <span key={i} className="mx-4 flex h-20 w-48 items-center justify-center gap-3 rounded-2xl border border-line bg-white/95 px-5 shadow-sm transition hover:-translate-y-1">
            {c.logo ? <img src={c.logo} alt={c.name} className="max-h-12 max-w-full object-contain" loading="lazy" /> : <span className="font-display font-bold text-[#052019]">{c.name}</span>}
          </span>
        ))}
      </Marquee>
    </section>
  );
}

/* ------------------------------------------------------------------ */

export function ServiceCard({ s, i }: { s: Service; i: number }) {
  const Icon = serviceIcon(s.title);
  return (
    <Link href={`/services/${s.slug}`} className="panel spotlight group relative flex h-full flex-col overflow-hidden p-7 transition duration-500 hover:-translate-y-1.5 hover:border-teal/40">
      <span aria-hidden className="absolute right-6 top-5 font-mono text-[11px] text-faint">{String(i + 1).padStart(2, "0")}</span>
      <span className="grid size-12 place-items-center rounded-2xl bg-teal/10 text-teal transition duration-500 group-hover:scale-110 group-hover:bg-teal group-hover:text-ink">
        <Icon className="size-6" strokeWidth={1.7} />
      </span>
      <h3 className="mt-6 font-display text-xl font-bold tracking-tight">{s.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{s.body}</p>
      <div className="mt-5 flex flex-wrap gap-1.5">
        {s.tags.map((t) => <span key={t} className="chip text-[10px]">{t}</span>)}
      </div>
      <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-teal">
        Explore <ArrowRight className="size-4 transition group-hover:translate-x-1" />
      </span>
    </Link>
  );
}

export function WorkCard({ w, large = false }: { w: CaseStudy; large?: boolean }) {
  return (
    <Link href={`/work/${w.slug}`} className="panel spotlight group flex h-full flex-col overflow-hidden transition duration-500 hover:-translate-y-1.5 hover:border-teal/40">
      <div className={`relative grid place-items-center overflow-hidden border-b border-line bg-gradient-to-br from-raised via-surface to-ink ${large ? "h-72" : "h-56"}`}>
        <div aria-hidden className="grid-floor absolute inset-0 opacity-70" />
        <div aria-hidden className="absolute size-56 rounded-full bg-teal-deep/20 blur-3xl transition duration-700 group-hover:scale-125" />
        {w.logo ? (
          <span className={`relative grid place-items-center overflow-hidden rounded-3xl shadow-2xl shadow-black/40 transition duration-700 group-hover:scale-105 group-hover:-rotate-2 ${w.kind === "Our product" ? "size-28" : "h-28 w-56 bg-white p-5"}`}>
            <img src={w.logo} alt={w.client} className={w.kind === "Our product" ? "size-full object-cover" : "max-h-full max-w-full object-contain"} loading="lazy" />
          </span>
        ) : (
          <span className="relative font-display text-3xl font-extrabold">{w.client}</span>
        )}
        <span className="chip absolute left-4 top-4 bg-ink/70 backdrop-blur">{w.kind}</span>
      </div>
      <div className="flex flex-1 flex-col p-7">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-teal">{w.client} · {w.sector}</p>
        <h3 className={`mt-2 font-display font-bold leading-snug tracking-tight ${large ? "text-2xl" : "text-xl"}`}>{w.title}</h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{w.summary}</p>
        <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-teal">
          Read the case study <ArrowUpRight className="size-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}

export function InsightCard({ a }: { a: Insight }) {
  return (
    <Link href={`/insights/${a.slug}`} className="panel spotlight group flex h-full flex-col p-7 transition duration-500 hover:-translate-y-1.5 hover:border-teal/40">
      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em]">
        <span className="text-teal">{a.category}</span>
        <span className="flex items-center gap-1.5 text-faint"><Clock className="size-3.5" />{readingMinutes(a.body)} min</span>
      </div>
      <h3 className="mt-4 font-display text-xl font-bold leading-snug tracking-tight transition group-hover:text-teal">{a.title}</h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{a.excerpt}</p>
      <div className="mt-6 flex items-center justify-between border-t border-line pt-4 text-sm">
        <time dateTime={a.date} className="text-faint">{formatDate(a.date)}</time>
        <ArrowRight className="size-4 text-teal transition group-hover:translate-x-1" />
      </div>
    </Link>
  );
}

/* ------------------------------------------------------------------ */

export function ProcessTimeline({ steps }: { steps: Content["process"] }) {
  return (
    <Stagger as="ol" className="relative grid gap-5 md:grid-cols-5">
      <span aria-hidden className="absolute left-0 right-0 top-7 hidden h-px overflow-hidden bg-line md:block">
        <span className="shimmer block h-full w-full" />
      </span>
      {steps.map((p, i) => (
        <StaggerItem as="li" key={p.title} className="group relative">
          <span className="relative z-10 grid size-14 place-items-center rounded-2xl border border-line bg-ink font-mono text-sm text-teal transition duration-500 group-hover:-translate-y-1 group-hover:border-teal group-hover:bg-teal group-hover:text-ink">
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className="mt-5 font-display text-lg font-bold">{p.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{p.body}</p>
        </StaggerItem>
      ))}
    </Stagger>
  );
}

export function Testimonials({ items }: { items: Content["testimonials"] }) {
  if (!items.length) return null;
  return (
    <Stagger className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {items.map((t) => (
        <StaggerItem key={t.name} className="panel spotlight flex flex-col p-7">
          <Quote className="size-8 text-teal" />
          <blockquote className="mt-4 flex-1 text-lg leading-relaxed">{t.quote}</blockquote>
          <p className="mt-6 border-t border-line pt-4 text-sm"><span className="block font-semibold">{t.name}</span><span className="text-muted">{t.role}</span></p>
        </StaggerItem>
      ))}
    </Stagger>
  );
}

/** Renders article text: blank line = paragraph, "## " = heading, "- " lines = bullet list. */
export function Prose({ text }: { text: string }) {
  const blocks = text.replace(/\r/g, "").split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean);
  return (
    <div className="space-y-6 text-[17px] leading-[1.8] text-paper/85">
      {blocks.map((b, i) => {
        if (b.startsWith("## ")) return <h2 key={i} className="pt-6 font-display text-2xl font-bold tracking-tight text-paper sm:text-3xl">{b.slice(3)}</h2>;
        const rows = b.split("\n");
        if (rows.every((r) => r.trim().startsWith("- ")))
          return (
            <ul key={i} className="space-y-3">
              {rows.map((r) => (
                <li key={r} className="flex gap-3"><span className="mt-3 size-1.5 shrink-0 rotate-45 bg-teal" />{r.trim().slice(2)}</li>
              ))}
            </ul>
          );
        return <p key={i}>{b}</p>;
      })}
    </div>
  );
}
