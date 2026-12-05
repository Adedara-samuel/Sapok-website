import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getContent, servicesOf } from "@/lib/site-content";
import { Button } from "@/components/ui/button";
import { CtaBand, PageHero, ProcessTimeline, ServiceCard } from "@/components/site/blocks";
import { SectionHead, sectionY, shell } from "@/components/site/SectionHead";
import { Stagger, StaggerItem } from "@/components/site/motion";

export const metadata: Metadata = {
  title: "Services",
  description: "Tech consulting, websites and web apps, mobile and desktop apps, enterprise systems, payments, AI and automation, branding, cloud hosting and support.",
  alternates: { canonical: "/services" },
};

export default async function ServicesPage() {
  const content = await getContent();
  const services = servicesOf(content);
  return (
    <>
      <PageHero tag="services" title="One team for" highlight="every part of your idea." intro="Pick a single service or let us take it from strategy to launch and beyond. Either way, you get senior thinking, clean engineering and a team that stays.">
        <Button asChild size="lg"><Link href="/contact">Start a project <ArrowRight /></Link></Button>
        <Button asChild size="lg" variant="outline"><Link href="/work">See our work</Link></Button>
      </PageHero>
      <section className={`${shell} pb-20`}>
        <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => <StaggerItem key={s.slug}><ServiceCard s={s} i={i} /></StaggerItem>)}
        </Stagger>
      </section>
      <section className={`${shell} ${sectionY}`}>
        <SectionHead tag="how we deliver" title="The same proven path," highlight="whatever we build." />
        <ProcessTimeline steps={content.process} />
      </section>
      <CtaBand />
    </>
  );
}
