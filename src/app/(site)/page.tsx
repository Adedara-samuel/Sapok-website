import Link from "next/link";
import { ArrowRight, Gem, Handshake, Lightbulb, ShieldCheck } from "lucide-react";
import { getContent, servicesOf } from "@/lib/site-content";
import { Button } from "@/components/ui/button";
import HeroBuilder from "@/components/site/HeroBuilder";
import ProductOrbit from "@/components/site/ProductOrbit";
import { SectionHead, sectionY, shell } from "@/components/site/SectionHead";
import { ClientMarquee, CtaBand, InsightCard, ProcessTimeline, ServiceCard, StatsBand, Testimonials, WorkCard } from "@/components/site/blocks";
import { INDUSTRY_ICONS } from "@/components/site/icons";
import { Marquee, Reveal, Stagger, StaggerItem } from "@/components/site/motion";

const VALUE_ICONS = [Gem, ShieldCheck, Lightbulb, Handshake];
const STACK = ["Next.js", "React", "TypeScript", "Node.js", "React Native", "Tauri", "Tailwind CSS", "MongoDB", "PostgreSQL", "Paystack", "Vercel", "AI assistants", "Realtime", "REST APIs"];

export default async function Home() {
  const content = await getContent();
  const services = servicesOf(content);
  const featured = content.caseStudies.filter((w) => w.featured).slice(0, 3);
  const work = featured.length ? featured : content.caseStudies.slice(0, 3);
  const insights = [...content.insights].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);

  return (
    <>
      <HeroBuilder content={content} />
      <ClientMarquee clients={content.clients} />
      <StatsBand stats={content.stats} />

      {/* Services */}
      <section className={`${shell} ${sectionY}`}>
        <SectionHead
          n={1}
          tag="what we do"
          title="Everything your idea needs,"
          highlight="under one roof."
          intro="Strategy, design, engineering, payments, AI and support: one accountable team from the first conversation to long after launch."
          action={<Button asChild variant="outline"><Link href="/services">All services <ArrowRight /></Link></Button>}
        />
        <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <StaggerItem key={s.slug}><ServiceCard s={s} i={i} /></StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* Why us: bento */}
      <section className={`${shell} ${sectionY}`}>
        <SectionHead n={2} tag="why sapok tech" title="We don't just deliver." highlight="We make clients smile." intro={content.mission} />
        <div className="grid gap-5 lg:grid-cols-3">
          <Reveal className="panel spotlight glow-border relative overflow-hidden p-8 lg:row-span-2">
            <p className="eyebrow text-teal">End to end</p>
            <h3 className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight">From a sentence to a live product.</h3>
            <p className="mt-3 text-muted">Bring a sketch, a voice note or a half-formed idea. We shape it, build it, launch it and stay to grow it.</p>
            <ol className="relative mt-10 space-y-4">
              <span aria-hidden className="absolute bottom-4 left-[19px] top-4 w-px overflow-hidden bg-line"><span className="shimmer block h-full w-full" /></span>
              {content.process.map((p, i) => (
                <li key={p.title} className="relative flex items-center gap-4">
                  <span className="relative z-10 grid size-10 place-items-center rounded-xl border border-teal/40 bg-ink font-mono text-xs text-teal">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-display font-semibold">{p.title}</span>
                </li>
              ))}
            </ol>
          </Reveal>
          {content.values.slice(0, 4).map((v, i) => {
            const Icon = VALUE_ICONS[i % VALUE_ICONS.length];
            return (
              <Reveal key={v.title} delay={0.08 * i} className="panel spotlight group p-7">
                <span className="grid size-12 place-items-center rounded-2xl bg-teal/10 text-teal transition duration-500 group-hover:rotate-6 group-hover:scale-110"><Icon className="size-6" /></span>
                <h3 className="mt-5 font-display text-xl font-bold">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{v.body}</p>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Industries */}
      {content.industries.length > 0 && (
        <section className={`${shell} ${sectionY}`}>
          <SectionHead
            n={3}
            tag="industries"
            title="Built for the way"
            highlight="your sector works."
            intro="Every industry has its own records, rules and customers. We start from how work really happens in yours."
            action={<Button asChild variant="outline"><Link href="/industries">Explore industries <ArrowRight /></Link></Button>}
          />
          <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {content.industries.map((ind) => {
              const Icon = INDUSTRY_ICONS[ind.icon];
              return (
                <StaggerItem key={ind.slug}>
                  <Link href={`/industries#${ind.slug}`} className="panel spotlight group flex h-full flex-col p-6 transition duration-500 hover:-translate-y-1 hover:border-teal/40">
                    <span className="flex items-center justify-between">
                      <Icon className="size-7 text-teal transition duration-500 group-hover:scale-110" strokeWidth={1.6} />
                      <ArrowRight className="size-4 -translate-x-2 text-teal opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" />
                    </span>
                    <h3 className="mt-5 font-display text-lg font-bold">{ind.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{ind.summary}</p>
                  </Link>
                </StaggerItem>
              );
            })}
          </Stagger>
        </section>
      )}

      {/* Work */}
      {work.length > 0 && (
        <section className={`${shell} ${sectionY}`}>
          <SectionHead
            n={4}
            tag="selected work"
            title="Ideas we've already"
            highlight="brought to life."
            action={<Button asChild variant="outline"><Link href="/work">All work <ArrowRight /></Link></Button>}
          />
          <Stagger className="grid gap-5 lg:grid-cols-3">
            {work.map((w) => <StaggerItem key={w.slug}><WorkCard w={w} /></StaggerItem>)}
          </Stagger>
        </section>
      )}

      {/* Products */}
      {content.products.length > 0 && (
        <section className={`${shell} ${sectionY}`}>
          <SectionHead
            n={5}
            tag="our products"
            title="One company."
            highlight="A growing ecosystem."
            intro="Besides building for clients, we build and run our own products, so we know what it takes to operate software, not just ship it."
            action={<Button asChild variant="outline"><Link href="/products">All products <ArrowRight /></Link></Button>}
          />
          <ProductOrbit products={content.products} />
        </section>
      )}

      {/* Technology ticker */}
      <section aria-label="Technologies" className="border-y border-line py-8">
        <Marquee speed={45}>
          {STACK.map((t) => (
            <span key={t} className="flex items-center gap-8 pr-8 font-display text-2xl font-bold tracking-tight text-paper/40 transition hover:text-teal md:text-3xl">
              {t}<span className="size-2 rotate-45 bg-teal/60" />
            </span>
          ))}
        </Marquee>
      </section>

      {/* Process */}
      <section className={`${shell} ${sectionY}`}>
        <SectionHead n={6} tag="how we work" title="A clear path" highlight="from idea to launch." intro="You see progress at every step, and you always know what happens next." />
        <ProcessTimeline steps={content.process} />
      </section>

      {content.testimonials.length > 0 && (
        <section className={`${shell} ${sectionY}`}>
          <SectionHead tag="client voices" title="Don't take our word" highlight="for it." />
          <Testimonials items={content.testimonials} />
        </section>
      )}

      {/* Insights */}
      {insights.length > 0 && (
        <section className={`${shell} ${sectionY}`}>
          <SectionHead
            n={7}
            tag="insights"
            title="Ideas, guides"
            highlight="and lessons learned."
            action={<Button asChild variant="outline"><Link href="/insights">All insights <ArrowRight /></Link></Button>}
          />
          <Stagger className="grid gap-5 md:grid-cols-3">
            {insights.map((a) => <StaggerItem key={a.slug}><InsightCard a={a} /></StaggerItem>)}
          </Stagger>
        </section>
      )}

      <CtaBand />
    </>
  );
}
