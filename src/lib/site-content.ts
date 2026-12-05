import "server-only";
import { cache } from "react";
import { defaultContent, slugify, type SiteContent } from "./content";
import { store } from "./store";

/** Site content, read once per request however many components ask for it. */
export const getContent = cache(() => store().getContent());

export type Service = SiteContent["services"][number] & { slug: string };

/**
 * Services with their page slug. Content saved before service pages existed has no
 * intro/features, so those fall back to the default copy for the same service.
 */
export function servicesOf(c: SiteContent): Service[] {
  return c.services.map((s) => {
    const slug = slugify(s.title);
    const base = defaultContent.services.find((d) => slugify(d.title) === slug);
    return {
      ...s,
      slug,
      intro: s.intro || base?.intro || s.body,
      features: s.features.length ? s.features : (base?.features ?? []),
      deliverables: s.deliverables.length ? s.deliverables : (base?.deliverables ?? []),
    };
  });
}

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://sapoktech.xyz").replace(/\/$/, "");

/** "2026-12-05" → "5 December 2026" */
export function formatDate(iso: string) {
  const d = new Date(`${iso}T00:00:00Z`);
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

export function readingMinutes(text: string) {
  return Math.max(2, Math.round(text.split(/\s+/).length / 220));
}
