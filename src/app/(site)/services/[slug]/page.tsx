import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, PackageCheck } from "lucide-react";
import { getContent, servicesOf, siteUrl } from "@/lib/site-content";
import { Button } from "@/components/ui/button";
import { CtaBand, PageHero, ServiceCard, WorkCard } from "@/components/site/blocks";
import { serviceIcon } from "@/components/site/icons";
import { SectionHead, sectionY, shell } from "@/components/site/SectionHead";
import { Reveal, Stagger, StaggerItem } from "@/components/site/motion";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return servicesOf(await getContent()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = servicesOf(await getContent()).find((x) => x.slug === slug);
  return s ? { title: s.title, description: s.body, alternates: { canonical: `/services/${s.slug}` } } : {};
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const content = await getContent();
  const services = servicesOf(content);
  const index = services.findIndex((x) => x.slug === slug);
  if (index < 0) notFound();
  const s = services[index];
  const Icon = serviceIcon(s.title);
  const others = services.filter((x) => x.slug !== s.slug).slice(0, 4);
  // Case studies whose stack or summary mentions this service's tags
  const related = content.caseStudies.filter((w) => s.tags.some((t) => [...w.stack, w.summary].join(" ").toLowerCase().includes(t.toLowerCase()))).slice(0, 2);

  return (
    <>
      <PageHero tag={`service ${String(index + 1).padStart(2, "0")}`} title={s.title} intro={s.body}>
        <Button asChild size="lg"><Link href={`/contact?service=${s.slug}`}>Discuss your project <ArrowRight /></Link></Button>
        <Button asChild size="lg" variant="outline"><Link href="/services">All services</Link></Button>
      </PageHero>

      <section className={`${shell} grid gap-10 pb-20 lg:grid-cols-[1.3fr_1fr]`}>
        <Reveal className="panel spotlight p-8 sm:p-10">
          <span className="grid size-14 place-items-center rounded-2xl bg-teal/10 text-teal"><Icon className="size-7" strokeWidth={1.6} /></span>
          <p className="mt-6 text-lg leading-relaxed text-paper/85 sm:text-xl">{s.intro}</p>
          <div className="mt-6 flex flex-wrap gap-2">{s.tags.map((t) => <span key={t} className="chip">{t}</span>)}</div>
        </Reveal>
        <Reveal delay={0.1} className="panel glow-border p-8">
          <p className="eyebrow flex items-center gap-2 text-teal"><PackageCheck className="size-4" /> What you receive</p>
          <ul className="mt-6 space-y-4">
            {s.deliverables.map((d) => (
              <li key={d} className="flex items-start gap-3">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-teal text-ink"><Check className="size-3.5" strokeWidth={3} /></span>
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {s.features.length > 0 && (
        <section className={`${shell} ${sectionY}`}>
          <SectionHead tag="what's included" title="Everything it takes" highlight="to do it properly." />
          <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {s.features.map((f, i) => (
              <StaggerItem key={f} className="panel spotlight group flex items-start gap-4 p-6">
                <span className="font-mono text-sm text-teal">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-medium transition group-hover:translate-x-1">{f}</span>
              </StaggerItem>
            ))}
          </Stagger>
        </section>
      )}

      {related.length > 0 && (
        <section className={`${shell} ${sectionY}`}>
          <SectionHead tag="related work" title="See it" highlight="in action." />
          <Stagger className="grid gap-5 md:grid-cols-2">
            {related.map((w) => <StaggerItem key={w.slug}><WorkCard w={w} /></StaggerItem>)}
          </Stagger>
        </section>
      )}

      <section className={`${shell} ${sectionY}`}>
        <SectionHead tag="explore more" title="Often combined" highlight="with." />
        <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {others.map((o) => <StaggerItem key={o.slug}><ServiceCard s={o} i={services.indexOf(o)} /></StaggerItem>)}
        </Stagger>
      </section>

      <CtaBand title={`Ready to start your`} highlight={`${s.title.toLowerCase()} project?`} cta="Discuss your project" href={`/contact?service=${s.slug}`} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Service", name: s.title, description: s.intro, provider: { "@type": "Organization", name: content.company.name, url: siteUrl }, areaServed: "NG" }).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
