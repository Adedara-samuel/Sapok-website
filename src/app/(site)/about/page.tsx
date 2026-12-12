import type { Metadata } from "next";
import { Compass, Eye, Gem, Handshake, Lightbulb, ShieldCheck } from "lucide-react";
import { getContent } from "@/lib/site-content";
import { SapokMark } from "@/components/brand/SapokMarks";
import { ClientMarquee, CtaBand, PageHero, ProcessTimeline, StatsBand } from "@/components/site/blocks";
import { SectionHead, sectionY, shell } from "@/components/site/SectionHead";
import { Reveal, Stagger, StaggerItem } from "@/components/site/motion";
import IdeaMolecule from "@/components/site/IdeaMolecule";

export const metadata: Metadata = {
  title: "About us",
  description: "SAPOK TECH is a technology and consulting company that turns ideas into working technology. Our story, mission, vision, values and founder.",
  alternates: { canonical: "/about" },
};

const VALUE_ICONS = [Gem, ShieldCheck, Lightbulb, Handshake];

export default async function AboutPage() {
  const content = await getContent();
  const { company, about } = content;
  const initials = company.owner.split(" ").map((w) => w[0]).slice(0, 2).join("");
  return (
    <>
      <PageHero tag="about us" title="An all-round" highlight="technology partner." intro={about.heading} />

      {/* The idea behind SAPOK: small ideas bonding like atoms */}
      <section className={`${shell} pb-4`}>
        <SectionHead tag="why we exist" title={content.idea.heading} highlight={content.idea.highlight} />
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <Reveal className="space-y-5 text-lg leading-relaxed text-paper/85">
            {content.idea.paragraphs.map((p, i, all) => (
              <p key={i} className={i === all.length - 1 && all.length > 1 ? "border-l-2 border-teal pl-5 font-display text-xl font-bold text-paper" : undefined}>{p}</p>
            ))}
          </Reveal>
          <IdeaMolecule />
        </div>
      </section>

      {/* Where we are going, then how we get there */}
      <section className={`${shell} ${sectionY} grid gap-6 md:grid-cols-2`}>
        <Reveal className="panel spotlight p-8 sm:p-10">
          <span className="grid size-12 place-items-center rounded-2xl bg-coral/10 text-coral"><Eye className="size-6" /></span>
          <h2 className="mt-6 font-display text-3xl font-extrabold">Our vision</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">{content.vision}</p>
        </Reveal>
        <Reveal delay={0.1} className="panel spotlight p-8 sm:p-10">
          <span className="grid size-12 place-items-center rounded-2xl bg-teal/10 text-teal"><Compass className="size-6" /></span>
          <h2 className="mt-6 font-display text-3xl font-extrabold">Our mission</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">{content.mission}</p>
        </Reveal>
      </section>

      {/* Story + founder */}
      <section className={`${shell} grid gap-6 pb-20 lg:grid-cols-[1.4fr_1fr]`}>
        <Reveal className="panel p-8 sm:p-10">
          <p className="eyebrow text-teal">Our story</p>
          <div className="mt-5 space-y-5 text-lg leading-relaxed text-paper/85">
            {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
          </div>
          <div className="mt-8 flex flex-wrap gap-2">
            <span className="chip">Founded {company.founded}</span>
            <span className="chip">{content.contact.address.split(",").slice(-2).join(",").trim()}</span>
            <span className="chip">{company.tagline}</span>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="panel glow-border relative flex flex-col justify-between overflow-hidden p-8">
          <div aria-hidden className="spin-slow absolute -right-24 -top-24 size-72 rounded-full border border-dashed border-teal/25" />
          <div className="relative">
            <p className="eyebrow text-teal">Leadership</p>
            <div className="mt-6 grid size-24 place-items-center rounded-3xl bg-gradient-to-br from-teal to-teal-deep font-display text-3xl font-extrabold text-ink">{initials}</div>
            <h2 className="mt-6 font-display text-2xl font-bold">{company.owner}</h2>
            <p className="text-teal">{company.ownerTitle}</p>
          </div>
          <p className="relative mt-8 text-muted">“If you can think it, we can build it. Our job is to make sure the result goes beyond what our clients imagined.”</p>
        </Reveal>
      </section>

      <StatsBand stats={content.stats} />

      <section className={`${shell} ${sectionY}`}>
        <SectionHead tag="our values" title="What we" highlight="stand for." />
        <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {content.values.map((v, i) => {
            const Icon = VALUE_ICONS[i % VALUE_ICONS.length];
            return (
              <StaggerItem key={v.title} className="panel spotlight group p-7">
                <span className="grid size-12 place-items-center rounded-2xl bg-teal/10 text-teal transition duration-500 group-hover:rotate-6 group-hover:scale-110"><Icon className="size-6" /></span>
                <h3 className="mt-5 font-display text-xl font-bold">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{v.body}</p>
              </StaggerItem>
            );
          })}
        </Stagger>
      </section>

      <section className={`${shell} ${sectionY}`}>
        <SectionHead tag="how we work" title="From idea" highlight="to impact." />
        <ProcessTimeline steps={content.process} />
      </section>

      <ClientMarquee clients={content.clients} />
      <CtaBand title="Let's build" highlight="something great together." />
      <div aria-hidden className="sr-only"><SapokMark /></div>
    </>
  );
}
