import type { Metadata } from "next";
import { getContent } from "@/lib/site-content";
import { ClientMarquee, CtaBand, PageHero, Testimonials, WorkCard } from "@/components/site/blocks";
import { SectionHead, sectionY, shell } from "@/components/site/SectionHead";
import { Reveal, Stagger, StaggerItem } from "@/components/site/motion";

export const metadata: Metadata = {
  title: "Our work",
  description: "Case studies of websites, platforms and products SAPOK TECH has designed and built for clients and for ourselves.",
  alternates: { canonical: "/work" },
};

export default async function WorkPage() {
  const content = await getContent();
  const client = content.caseStudies.filter((w) => w.kind === "Client project");
  const ours = content.caseStudies.filter((w) => w.kind === "Our product");
  return (
    <>
      <PageHero tag="our work" title="Ideas we've turned" highlight="into reality." intro="Real projects for real businesses, and products we build and run ourselves. Every one designed, engineered and launched by our team." />
      <ClientMarquee clients={content.clients} />

      {client.length > 0 && (
        <section className={`${shell} ${sectionY}`}>
          <SectionHead tag="client projects" title="Built for" highlight="our clients." />
          <Stagger className="grid gap-5 md:grid-cols-2">
            {client.map((w) => <StaggerItem key={w.slug}><WorkCard w={w} large /></StaggerItem>)}
          </Stagger>
        </section>
      )}

      {ours.length > 0 && (
        <section className={`${shell} ${sectionY}`}>
          <SectionHead tag="our products" title="Built and run" highlight="by us." intro="We use the same standards on our own products as on client work, and running them teaches us what keeps software healthy." />
          <Stagger className="grid gap-5 md:grid-cols-2">
            {ours.map((w) => <StaggerItem key={w.slug}><WorkCard w={w} large /></StaggerItem>)}
          </Stagger>
        </section>
      )}

      {content.clients.length > 0 && (
        <section className={`${shell} ${sectionY}`}>
          <SectionHead tag="clients" title="Businesses that" highlight="trust us." />
          <Stagger className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {content.clients.map((c) => {
              const inner = (
                <>
                  <span className="grid h-24 place-items-center overflow-hidden rounded-2xl bg-white p-4">
                    {c.logo ? <img src={c.logo} alt={c.name} className="size-full object-contain transition duration-500 group-hover:scale-105" loading="lazy" /> : <span className="font-display font-bold text-[#052019]">{c.name}</span>}
                  </span>
                  <span className="mt-4 block font-semibold">{c.name}</span>
                  <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-muted">{c.sector}</span>
                </>
              );
              return (
                <StaggerItem key={c.name}>
                  {c.link ? (
                    <a href={c.link} target="_blank" rel="noopener noreferrer" className="panel spotlight group block p-4 transition hover:-translate-y-1 hover:border-teal/40">{inner}</a>
                  ) : (
                    <div className="panel spotlight group p-4">{inner}</div>
                  )}
                </StaggerItem>
              );
            })}
          </Stagger>
        </section>
      )}

      {content.testimonials.length > 0 && (
        <section className={`${shell} ${sectionY}`}>
          <SectionHead tag="client voices" title="In their" highlight="own words." />
          <Testimonials items={content.testimonials} />
        </section>
      )}

      <Reveal className={`${shell} text-center text-sm text-faint`}>Want to see something specific? Ask us for a demo of similar work during your consultation.</Reveal>
      <CtaBand title="Your project" highlight="could be next." />
    </>
  );
}
