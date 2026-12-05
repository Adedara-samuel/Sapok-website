import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { getContent } from "@/lib/site-content";
import { Button } from "@/components/ui/button";
import { CtaBand, WorkCard } from "@/components/site/blocks";
import { SectionHead, sectionY, shell } from "@/components/site/SectionHead";
import { MaskedLines, Reveal, Stagger, StaggerItem } from "@/components/site/motion";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getContent()).caseStudies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const w = (await getContent()).caseStudies.find((x) => x.slug === slug);
  return w ? { title: `${w.client}: case study`, description: w.summary, alternates: { canonical: `/work/${w.slug}` } } : {};
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const content = await getContent();
  const w = content.caseStudies.find((x) => x.slug === slug);
  if (!w) notFound();
  const more = content.caseStudies.filter((x) => x.slug !== w.slug).slice(0, 2);

  return (
    <>
      <header className={`${shell} pb-12 pt-36 md:pt-44`}>
        <Reveal>
          <Link href="/work" className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-muted hover:text-teal">
            <ArrowLeft className="size-4 transition group-hover:-translate-x-1" /> All work
          </Link>
        </Reveal>
        <Reveal delay={0.05} className="mt-8 flex flex-wrap gap-2">
          <span className="chip border-teal/40 text-teal">{w.kind}</span>
          <span className="chip">{w.sector}</span>
          <span className="chip">{w.year}</span>
        </Reveal>
        <p className="mt-6 font-mono text-sm text-teal">{w.client}</p>
        <h1 className="mt-2 max-w-5xl font-display text-[clamp(2.2rem,5.5vw,4.6rem)] font-extrabold leading-[1.02] tracking-[-0.03em]">
          <MaskedLines lines={[w.title]} />
        </h1>
        <Reveal delay={0.2} className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{w.summary}</Reveal>
        {w.link && (
          <Reveal delay={0.3} className="mt-8">
            <Button asChild size="lg"><a href={w.link} target="_blank" rel="noopener noreferrer">Visit the live site <ArrowUpRight /></a></Button>
          </Reveal>
        )}
      </header>

      {/* Visual */}
      <Reveal className={shell}>
        <div className="panel glow-border relative grid h-[320px] place-items-center overflow-hidden sm:h-[420px]">
          <div aria-hidden className="grid-floor absolute inset-0" />
          <div aria-hidden className="spin-slow absolute size-[520px] rounded-full border border-dashed border-teal/20" />
          <div aria-hidden className="absolute size-80 rounded-full bg-teal-deep/20 blur-3xl" />
          {w.logo ? (
            <span className={`relative grid place-items-center overflow-hidden rounded-[28px] shadow-2xl shadow-black/50 ${w.kind === "Our product" ? "size-40" : "h-40 w-80 bg-white p-8"}`}>
              <img src={w.logo} alt={w.client} className={w.kind === "Our product" ? "size-full object-cover" : "max-h-full max-w-full object-contain"} />
            </span>
          ) : (
            <span className="relative font-display text-5xl font-extrabold">{w.client}</span>
          )}
        </div>
      </Reveal>

      <section className={`${shell} ${sectionY} grid gap-6 lg:grid-cols-2`}>
        <Reveal className="panel p-8 sm:p-10">
          <p className="eyebrow text-coral">The challenge</p>
          <p className="mt-4 text-lg leading-relaxed text-paper/85">{w.challenge}</p>
        </Reveal>
        <Reveal delay={0.1} className="panel p-8 sm:p-10">
          <p className="eyebrow text-teal">What we did</p>
          <p className="mt-4 text-lg leading-relaxed text-paper/85">{w.solution}</p>
        </Reveal>
      </section>

      {w.features.length > 0 && (
        <section className={`${shell} pb-20`}>
          <SectionHead tag="what we delivered" title="Built feature" highlight="by feature." />
          <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {w.features.map((f) => (
              <StaggerItem key={f} className="panel spotlight flex items-start gap-3 p-6">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-teal text-ink"><Check className="size-3.5" strokeWidth={3} /></span>
                <span className="font-medium">{f}</span>
              </StaggerItem>
            ))}
          </Stagger>
          {w.stack.length > 0 && (
            <Reveal className="mt-10 flex flex-wrap items-center gap-2">
              <span className="eyebrow mr-2">Built with</span>
              {w.stack.map((t) => <span key={t} className="chip">{t}</span>)}
            </Reveal>
          )}
        </section>
      )}

      {more.length > 0 && (
        <section className={`${shell} ${sectionY}`}>
          <SectionHead tag="more work" title="Keep" highlight="exploring." />
          <Stagger className="grid gap-5 md:grid-cols-2">
            {more.map((m) => <StaggerItem key={m.slug}><WorkCard w={m} /></StaggerItem>)}
          </Stagger>
        </section>
      )}
      <CtaBand title="Want something like this?" highlight="Let's talk." />
    </>
  );
}
