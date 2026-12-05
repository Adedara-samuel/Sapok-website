import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { phoneDigits, type SiteContent } from "@/lib/content";
import type { Service } from "@/lib/site-content";
import { SapokMark, SapokWordmark } from "@/components/brand/SapokMarks";
import { Marquee } from "./motion";

export default function SiteFooter({ content, services }: { content: SiteContent; services: Service[] }) {
  const c = content.contact;
  const columns = [
    { title: "Services", links: services.map((s) => ({ href: `/services/${s.slug}`, label: s.title })) },
    {
      title: "Company",
      links: [
        { href: "/about", label: "About us" },
        { href: "/work", label: "Our work" },
        { href: "/products", label: "Products" },
        { href: "/industries", label: "Industries" },
        { href: "/insights", label: "Insights" },
        { href: "/contact", label: "Contact" },
      ],
    },
  ];

  return (
    <footer className="relative mt-10 overflow-hidden border-t border-line">
      {/* Giant moving wordmark */}
      <Marquee className="border-b border-line py-8" speed={60}>
        {Array.from({ length: 3 }).map((_, i) => (
          <span key={i} className="flex items-center gap-10 pr-10 font-display text-[clamp(3rem,9vw,7.5rem)] font-extrabold tracking-tight text-paper/[0.06]">
            Let&apos;s build it <SapokMark className="size-[0.8em] opacity-40" />
          </span>
        ))}
      </Marquee>

      <div className="mx-auto grid w-full max-w-7xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.4fr_1fr_0.8fr_1.2fr]">
        <div>
          <SapokWordmark suffix="TECH" className="text-lg" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">{content.company.tagline} A technology and consulting company turning ideas into working software since {content.company.founded}.</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {content.socials.map((s) => (
              <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" className="chip transition hover:border-teal hover:text-teal">
                {s.label} <ArrowUpRight className="size-3" />
              </a>
            ))}
          </div>
        </div>
        {columns.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <p className="eyebrow">{col.title}</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-muted transition hover:text-teal">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <div>
          <p className="eyebrow">Talk to us</p>
          <ul className="mt-4 space-y-3 text-sm">
            <li><a href={`mailto:${c.email}`} className="flex items-start gap-2.5 text-muted transition hover:text-teal"><Mail className="mt-0.5 size-4 shrink-0 text-teal" />{c.email}</a></li>
            <li><a href={`tel:+${phoneDigits(c.phone)}`} className="flex items-start gap-2.5 text-muted transition hover:text-teal"><Phone className="mt-0.5 size-4 shrink-0 text-teal" />{c.phone}</a></li>
            <li className="flex items-start gap-2.5 text-muted"><MapPin className="mt-0.5 size-4 shrink-0 text-teal" />{c.address}</li>
          </ul>
          <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-faint">{c.hours}</p>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-2 px-5 py-6 font-mono text-[11px] uppercase tracking-[0.14em] text-faint sm:flex-row sm:px-8">
          <p>© {new Date().getFullYear()} {content.company.name}. All rights reserved.</p>
          <p className="flex items-center gap-2">
            <span className="relative flex size-2"><span className="absolute inline-flex size-full animate-ping rounded-full bg-teal opacity-70" /><span className="relative inline-flex size-2 rounded-full bg-teal" /></span>
            All systems operational
          </p>
        </div>
      </div>
    </footer>
  );
}
