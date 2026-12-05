"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { SapokMark, SapokWordmark } from "@/components/brand/SapokMarks";
import ThemeToggle from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { EASE } from "./motion";

export const NAV = [
  { href: "/services", label: "Services" },
  { href: "/industries", label: "Industries" },
  { href: "/work", label: "Work" },
  { href: "/products", label: "Products" },
  { href: "/insights", label: "Insights" },
  { href: "/about", label: "About" },
] as const;

type ServiceLink = { slug: string; title: string; body: string };

export default function SiteHeader({ services, email, phone }: { services: ServiceLink[]; email: string; phone: string }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on navigation (adjusting state during render, as React recommends).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
    setMega(false);
  }
  // Lock page scroll while the mobile menu is open.
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  const active = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? "py-2" : "py-4"}`}>
      <div className="relative mx-auto w-full max-w-7xl px-3 sm:px-6" onMouseLeave={() => setMega(false)}>
        <div
          className={`relative flex h-14 items-center justify-between gap-3 rounded-full px-3 transition-all duration-500 sm:px-4 ${
            scrolled ? "border border-line bg-ink/75 shadow-[0_20px_50px_-20px_rgba(0,0,0,.6)] backdrop-blur-xl" : "border border-transparent"
          }`}
        >
          <Link href="/" className="flex items-center gap-2.5" aria-label="SAPOK TECH home">
            <SapokMark className="size-8 transition-transform duration-500 hover:rotate-[360deg]" />
            <SapokWordmark suffix="TECH" className="text-[15px]" />
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1 text-[14px]">
              {NAV.map((item) => (
                <li key={item.href} className="relative" onMouseEnter={() => setMega(item.href === "/services")}>
                  <Link
                    href={item.href}
                    aria-current={active(item.href) ? "page" : undefined}
                    className={`relative flex items-center gap-1 rounded-full px-3.5 py-2 transition-colors ${active(item.href) ? "text-paper" : "text-muted hover:text-paper"}`}
                  >
                    {active(item.href) && <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-raised" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                    {item.label}
                    {item.href === "/services" && <ChevronDown className={`size-3.5 transition-transform duration-300 ${mega ? "rotate-180" : ""}`} />}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Button asChild className="hidden sm:inline-flex">
              <Link href="/contact">
                Start a project <ArrowRight />
              </Link>
            </Button>
            <ThemeToggle />
            <button onClick={() => setOpen(true)} aria-label="Open menu" className="grid size-10 place-items-center rounded-full border border-line transition hover:border-teal hover:text-teal lg:hidden">
              <Menu className="size-4" />
            </button>
          </div>
        </div>

        {/* Services mega menu. Lives outside the blurred header bar: a backdrop blur nested
            inside another one can't see the page, which made the menu look see-through. */}
        <AnimatePresence>
          {mega && (
            <motion.div
              initial={{ y: 10, scale: 0.98 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: 6, scale: 0.98 }}
              transition={{ duration: 0.3, ease: EASE }}
              className="absolute inset-x-3 top-full hidden pt-3 sm:inset-x-6 lg:block"
            >
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="glass grid grid-cols-[1fr_260px] gap-2 p-2"
              >
                  <ul className="grid grid-cols-2 gap-1">
                    {services.map((s, i) => (
                      <motion.li key={s.slug} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.03 * i }}>
                        <Link href={`/services/${s.slug}`} className="group block rounded-2xl border border-transparent p-3.5 transition hover:border-paper/10 hover:bg-paper/[0.05]">
                          <span className="flex items-center gap-2 text-sm font-semibold transition group-hover:text-teal">
                            {s.title} <ArrowRight className="size-3.5 -translate-x-1 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" />
                          </span>
                          <span className="mt-1 line-clamp-2 block text-[13px] leading-snug text-muted">{s.body}</span>
                        </Link>
                      </motion.li>
                    ))}
                  </ul>
                  <div className="relative flex flex-col justify-between overflow-hidden rounded-[22px] border border-paper/10 bg-gradient-to-br from-teal/20 via-paper/[0.04] to-coral/10 p-5 shadow-[inset_0_1px_0_rgb(255_255_255/0.12)]">
                    <div aria-hidden className="spin-slow absolute -right-16 -top-16 size-48 rounded-full border border-dashed border-teal/30" />
                    <div className="relative">
                      <p className="eyebrow text-teal">Not sure what you need?</p>
                      <p className="mt-2 font-display text-lg font-bold leading-snug">Tell us the idea. We&apos;ll shape the plan.</p>
                    </div>
                    <Button asChild size="sm" className="relative mt-6 self-start">
                      <Link href="/contact">Book a consultation <ArrowRight /></Link>
                    </Button>
                  </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <motion.div aria-hidden className="fixed inset-x-0 top-0 h-0.5 origin-left bg-gradient-to-r from-teal via-teal-deep to-coral" style={{ scaleX: progress }} />

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] flex flex-col bg-ink/95 backdrop-blur-2xl lg:hidden"
            initial={{ clipPath: "circle(0% at 92% 5%)" }}
            animate={{ clipPath: "circle(150% at 92% 5%)" }}
            exit={{ clipPath: "circle(0% at 92% 5%)" }}
            transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="flex h-20 items-center justify-between px-5">
              <SapokWordmark suffix="TECH" className="text-[15px]" />
              <button onClick={() => setOpen(false)} aria-label="Close menu" className="grid size-10 place-items-center rounded-full border border-line hover:border-teal hover:text-teal">
                <X className="size-4" />
              </button>
            </div>
            <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-6">
              <ol>
                {[{ href: "/", label: "Home" }, ...NAV, { href: "/contact", label: "Contact" }].map((item, i) => (
                  <motion.li key={item.href} initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.05, ease: EASE }}>
                    <Link href={item.href} className="group flex items-baseline gap-4 border-b border-line py-3.5">
                      <span className="font-mono text-xs text-teal">{String(i + 1).padStart(2, "0")}</span>
                      <span className={`font-display text-3xl font-bold tracking-tight transition group-hover:translate-x-2 group-hover:text-teal ${pathname === item.href ? "text-teal" : ""}`}>{item.label}</span>
                    </Link>
                  </motion.li>
                ))}
              </ol>
            </nav>
            <div className="space-y-3 p-6">
              <Button asChild size="lg" className="w-full">
                <Link href="/contact">Start a project <ArrowRight /></Link>
              </Button>
              <p className="text-center font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                {email} · {phone}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
