import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock } from "lucide-react";
import { formatDate, getContent, readingMinutes, siteUrl } from "@/lib/site-content";
import { SapokMark } from "@/components/brand/SapokMarks";
import { CtaBand, InsightCard, Prose } from "@/components/site/blocks";
import { SectionHead, sectionY, shell } from "@/components/site/SectionHead";
import { MaskedLines, Reveal, Stagger, StaggerItem } from "@/components/site/motion";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getContent()).insights.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = (await getContent()).insights.find((x) => x.slug === slug);
  return a ? { title: a.title, description: a.excerpt, alternates: { canonical: `/insights/${a.slug}` }, openGraph: { type: "article", publishedTime: a.date } } : {};
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const content = await getContent();
  const a = content.insights.find((x) => x.slug === slug);
  if (!a) notFound();
  const more = content.insights.filter((x) => x.slug !== a.slug).sort((x, y) => y.date.localeCompare(x.date)).slice(0, 3);

  return (
    <>
      <article>
        <header className="mx-auto w-full max-w-3xl px-5 pb-10 pt-36 sm:px-8 md:pt-44">
          <Reveal>
            <Link href="/insights" className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-muted hover:text-teal">
              <ArrowLeft className="size-4 transition group-hover:-translate-x-1" /> All insights
            </Link>
          </Reveal>
          <Reveal delay={0.05} className="mt-8 flex flex-wrap items-center gap-4 font-mono text-[11px] uppercase tracking-[0.14em]">
            <span className="text-teal">{a.category}</span>
            <time dateTime={a.date} className="text-faint">{formatDate(a.date)}</time>
            <span className="flex items-center gap-1.5 text-faint"><Clock className="size-3.5" />{readingMinutes(a.body)} min read</span>
          </Reveal>
          <h1 className="mt-5 font-display text-[clamp(2rem,4.8vw,3.6rem)] font-extrabold leading-[1.06] tracking-[-0.03em]">
            <MaskedLines lines={[a.title]} />
          </h1>
          <Reveal delay={0.2} className="mt-6 text-xl leading-relaxed text-muted">{a.excerpt}</Reveal>
          <Reveal delay={0.3} className="mt-8 flex items-center gap-3 border-y border-line py-4">
            <span className="grid size-10 place-items-center rounded-full border border-line bg-surface"><SapokMark className="size-6" /></span>
            <span className="text-sm"><span className="block font-semibold">{content.company.name}</span><span className="text-muted">Insights team</span></span>
          </Reveal>
        </header>
        <Reveal className="mx-auto w-full max-w-3xl px-5 sm:px-8">
          <Prose text={a.body} />
        </Reveal>
      </article>

      {more.length > 0 && (
        <section className={`${shell} ${sectionY}`}>
          <SectionHead tag="keep reading" title="More" highlight="insights." />
          <Stagger className="grid gap-5 md:grid-cols-3">
            {more.map((m) => <StaggerItem key={m.slug}><InsightCard a={m} /></StaggerItem>)}
          </Stagger>
        </section>
      )}
      <CtaBand />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Article", headline: a.title, description: a.excerpt, datePublished: a.date, url: `${siteUrl}/insights/${a.slug}`, author: { "@type": "Organization", name: content.company.name }, publisher: { "@type": "Organization", name: content.company.name } }).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
