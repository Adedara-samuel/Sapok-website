import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { formatDate, getContent, readingMinutes } from "@/lib/site-content";
import { CtaBand, InsightCard, PageHero } from "@/components/site/blocks";
import { shell } from "@/components/site/SectionHead";
import { Reveal, Stagger, StaggerItem } from "@/components/site/motion";

export const metadata: Metadata = {
  title: "Insights",
  description: "Practical guides on building products, online payments in Nigeria, AI for business, websites, admin panels and keeping software online.",
  alternates: { canonical: "/insights" },
};

export default async function InsightsPage() {
  const { insights } = await getContent();
  const sorted = [...insights].sort((a, b) => b.date.localeCompare(a.date));
  const [lead, ...rest] = sorted;
  return (
    <>
      <PageHero tag="insights" title="Ideas, guides" highlight="and lessons learned." intro="Plain-language advice from building products for businesses: what to build first, how to take payments safely, where AI pays off, and how to keep it all running." />
      {lead && (
        <section className={`${shell} pb-10`}>
          <Reveal>
            <Link href={`/insights/${lead.slug}`} className="panel spotlight glow-border group grid gap-8 overflow-hidden p-8 transition hover:border-teal/40 md:p-12 lg:grid-cols-[1.4fr_1fr] lg:items-end">
              <div>
                <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em]">
                  <span className="rounded-full bg-teal px-2.5 py-1 text-ink">Latest</span>
                  <span className="text-teal">{lead.category}</span>
                </p>
                <h2 className="mt-5 font-display text-3xl font-extrabold leading-tight tracking-tight transition group-hover:text-teal md:text-4xl">{lead.title}</h2>
              </div>
              <div>
                <p className="text-lg leading-relaxed text-muted">{lead.excerpt}</p>
                <p className="mt-6 flex items-center gap-4 text-sm text-faint">
                  <time dateTime={lead.date}>{formatDate(lead.date)}</time>
                  <span className="flex items-center gap-1.5"><Clock className="size-3.5" />{readingMinutes(lead.body)} min read</span>
                  <ArrowRight className="ml-auto size-5 text-teal transition group-hover:translate-x-1" />
                </p>
              </div>
            </Link>
          </Reveal>
        </section>
      )}
      <section className={`${shell} pb-10`}>
        <Stagger className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((a) => <StaggerItem key={a.slug}><InsightCard a={a} /></StaggerItem>)}
        </Stagger>
      </section>
      <CtaBand title="Have a question" highlight="about your project?" text="Every idea is different. Tell us yours and we'll give you honest, practical advice." cta="Ask us" />
    </>
  );
}
