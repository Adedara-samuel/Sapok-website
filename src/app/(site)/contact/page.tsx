import type { Metadata } from "next";
import { ArrowUpRight, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { phoneDigits } from "@/lib/content";
import { getContent, servicesOf } from "@/lib/site-content";
import ContactForm from "@/components/site/ContactForm";
import { PageHero } from "@/components/site/blocks";
import { shell } from "@/components/site/SectionHead";
import { Reveal, Stagger, StaggerItem } from "@/components/site/motion";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell SAPOK TECH about your idea. Send a message, call, or chat on WhatsApp. We reply within one working day.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const content = await getContent();
  const c = content.contact;
  const wa = `https://wa.me/${phoneDigits(c.whatsapp)}?text=${encodeURIComponent("Hello SAPOK TECH, I have an idea I'd like to bring to life.")}`;
  const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c.address)}`;
  const channels = [
    { icon: Mail, label: "Email", value: c.email, href: `mailto:${c.email}` },
    { icon: Phone, label: "Call", value: c.phone, href: `tel:+${phoneDigits(c.phone)}` },
    { icon: MessageCircle, label: "WhatsApp", value: c.whatsapp, href: wa, external: true },
    { icon: MapPin, label: "Visit", value: c.address, href: map, external: true },
  ];

  return (
    <>
      <PageHero tag="contact" title="Tell us the idea." highlight="We'll make it real." intro="Send a message, call or WhatsApp. Every enquiry reaches us directly, and we usually reply within one working day." />
      <section className={`${shell} grid gap-6 pb-24 lg:grid-cols-[1.25fr_0.75fr]`}>
        <Reveal><ContactForm services={servicesOf(content).map(({ slug, title }) => ({ slug, title }))} /></Reveal>
        <div className="space-y-3">
          <Stagger className="space-y-3">
            {channels.map((item) => (
              <StaggerItem key={item.label}>
                <a href={item.href} target={item.external ? "_blank" : undefined} rel={item.external ? "noopener noreferrer" : undefined} className="panel spotlight group flex items-center gap-4 p-4 transition hover:border-teal/50">
                  <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-teal/10 text-teal transition group-hover:bg-teal group-hover:text-ink"><item.icon className="size-5" /></span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-muted">{item.label}</span>
                    <span className="block break-words text-sm font-medium">{item.value}</span>
                  </span>
                  <ArrowUpRight className="size-4 shrink-0 text-muted transition group-hover:rotate-45 group-hover:text-teal" />
                </a>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal delay={0.2} className="panel p-5">
            <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted"><Clock className="size-4 text-teal" />{c.hours}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {content.socials.map((s) => (
                <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" className="chip transition hover:border-teal hover:text-teal">{s.label}</a>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.3} className="panel p-5">
            <p className="eyebrow text-teal">What happens next</p>
            <ol className="mt-4 space-y-3 text-sm text-muted">
              <li><span className="mr-2 font-mono text-teal">01</span>We read your idea and reply, usually within a day.</li>
              <li><span className="mr-2 font-mono text-teal">02</span>A call to understand your goals, users and budget.</li>
              <li><span className="mr-2 font-mono text-teal">03</span>A clear proposal: scope, timeline and cost.</li>
            </ol>
          </Reveal>
        </div>
      </section>
    </>
  );
}
