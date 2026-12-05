import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, X } from "lucide-react";
import { getContent } from "@/lib/site-content";
import { Button } from "@/components/ui/button";
import { CtaBand, PageHero } from "@/components/site/blocks";
import { INDUSTRY_ICONS } from "@/components/site/icons";
import { shell } from "@/components/site/SectionHead";
import { Reveal } from "@/components/site/motion";

export const metadata: Metadata = {
  title: "Industries",
  description: "Technology for healthcare, real estate, retail and e-commerce, education, finance and cooperatives, faith communities, manufacturing and service businesses.",
  alternates: { canonical: "/industries" },
};

export default async function IndustriesPage() {
  const { industries } = await getContent();
  return (
    <>
      <PageHero tag="industries" title="Technology shaped" highlight="around your sector." intro="We have built for hospitals, property companies, manufacturers, schools, cooperatives and faith communities. Here are the problems we solve in each, and what we build to solve them." />

      {/* Jump bar */}
      <nav aria-label="Industries" className="sticky top-20 z-30 mb-6">
        <div className={shell}>
          <ul className="panel flex gap-1 overflow-x-auto p-1.5 text-sm [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {industries.map((ind) => {
              const Icon = INDUSTRY_ICONS[ind.icon];
              return (
                <li key={ind.slug} className="shrink-0">
                  <a href={`#${ind.slug}`} className="flex items-center gap-2 rounded-full px-4 py-2 text-muted transition hover:bg-raised hover:text-paper">
                    <Icon className="size-4 text-teal" /> {ind.name}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>

      <div className={`${shell} space-y-6 pb-10`}>
        {industries.map((ind, n) => {
          const Icon = INDUSTRY_ICONS[ind.icon];
          return (
            <Reveal as="section" key={ind.slug} className="panel spotlight scroll-mt-40 overflow-hidden" >
              <div id={ind.slug} className="grid gap-8 p-7 sm:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
                <div>
                  <div className="flex items-center gap-4">
                    <span className="grid size-14 place-items-center rounded-2xl bg-teal/10 text-teal"><Icon className="size-7" strokeWidth={1.6} /></span>
                    <span className="font-mono text-xs text-faint">{String(n + 1).padStart(2, "0")} / {String(industries.length).padStart(2, "0")}</span>
                  </div>
                  <h2 className="mt-6 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{ind.name}</h2>
                  <p className="mt-4 text-lg leading-relaxed text-muted">{ind.summary}</p>
                  <Button asChild className="mt-8">
                    <Link href={`/contact?idea=${encodeURIComponent(`A ${ind.name.toLowerCase()} solution`)}`}>Talk about your {ind.name.toLowerCase()} project <ArrowRight /></Link>
                  </Button>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl border border-line bg-ink/50 p-6">
                    <p className="eyebrow text-coral">The problem</p>
                    <ul className="mt-4 space-y-3 text-sm">
                      {ind.problems.map((p) => <li key={p} className="flex gap-2.5 text-muted"><X className="mt-0.5 size-4 shrink-0 text-coral" />{p}</li>)}
                    </ul>
                  </div>
                  <div className="rounded-3xl border border-teal/30 bg-teal/[0.06] p-6">
                    <p className="eyebrow text-teal">What we build</p>
                    <ul className="mt-4 space-y-3 text-sm">
                      {ind.solutions.map((s) => <li key={s} className="flex gap-2.5"><Check className="mt-0.5 size-4 shrink-0 text-teal" />{s}</li>)}
                    </ul>
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
      <CtaBand title="Don't see your industry?" highlight="We'll learn it fast." text="Every sector has its own way of working. Tell us how yours runs, and we'll design technology around it." />
    </>
  );
}
