import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getContent } from "@/lib/site-content";
import { PRODUCT_MARKS } from "@/components/brand/SapokMarks";
import { Button } from "@/components/ui/button";
import ProductOrbit from "@/components/site/ProductOrbit";
import { CtaBand, PageHero } from "@/components/site/blocks";
import { SectionHead, sectionY, shell } from "@/components/site/SectionHead";
import { Stagger, StaggerItem } from "@/components/site/motion";

export const metadata: Metadata = {
  title: "Products",
  description: "SAPOK TECH's own products: Oja (online stores for Nigerian businesses), Sapok OneGrid, SAPOK Pay, SAPOK AI, WITHU, VibeSphere and Overcare IVF.",
  alternates: { canonical: "/products" },
};

const STATUS_TONE = { Live: "bg-teal", "In progress": "bg-coral", "Coming soon": "bg-amber-300" } as const;

export default async function ProductsPage() {
  const { products } = await getContent();
  return (
    <>
      <PageHero tag="products" title="One company." highlight="A growing ecosystem." intro="Besides building for clients, we build and run our own products, from online stores and organisation management to payments, AI and social apps. Running them is how we know what it takes to keep software healthy." />
      <section className={`${shell} pb-20`}>
        <ProductOrbit products={products} />
      </section>
      <section className={`${shell} ${sectionY}`}>
        <SectionHead tag="the line-up" title="Every product," highlight="at a glance." />
        <Stagger className="grid gap-5 md:grid-cols-2">
          {products.map((p) => {
            const Mark = PRODUCT_MARKS[p.mark];
            return (
              <StaggerItem key={p.slug} className="panel spotlight flex h-full flex-col p-7 transition duration-500 hover:-translate-y-1 hover:border-teal/40">
                <div className="flex items-start justify-between gap-4">
                  <span className="grid size-16 place-items-center overflow-hidden rounded-2xl border border-line bg-ink">
                    <Mark className={p.mark === "withu" ? "size-full" : "size-10"} />
                  </span>
                  <span className="chip"><span className={`size-1.5 animate-pulse rounded-full ${STATUS_TONE[p.status]}`} />{p.status}</span>
                </div>
                <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-teal">{p.category}</p>
                <h2 className="mt-1 font-display text-3xl font-extrabold tracking-tight">{p.name}</h2>
                <p className="mt-3 flex-1 leading-relaxed text-muted">{p.summary}</p>
                <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                  {p.features.map((f) => <li key={f} className="flex items-center gap-2 text-sm"><span className="font-mono text-teal">›</span>{f}</li>)}
                </ul>
                <div className="mt-7">
                  {p.link ? (
                    <Button asChild><a href={p.link} target="_blank" rel="noopener noreferrer">Open {p.name} <ArrowUpRight /></a></Button>
                  ) : (
                    <Button asChild variant="outline"><Link href={`/contact?idea=${encodeURIComponent(`Book a demo of ${p.name}`)}`}>Book a demo <ArrowUpRight /></Link></Button>
                  )}
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </section>
      <CtaBand title="Want a product" highlight="of your own?" text="We bring the same product thinking to client work: start small, launch fast, and grow it with real users." />
    </>
  );
}
