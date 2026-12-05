import type { MetadataRoute } from "next";
import { getContent, servicesOf, siteUrl } from "@/lib/site-content";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const content = await getContent();
  const now = new Date();
  const pages = ["", "/services", "/industries", "/work", "/products", "/insights", "/about", "/contact"].map((p) => ({
    url: `${siteUrl}${p}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: p === "" ? 1 : 0.8,
  }));
  return [
    ...pages,
    ...servicesOf(content).map((s) => ({ url: `${siteUrl}/services/${s.slug}`, lastModified: now, priority: 0.7 })),
    ...content.caseStudies.map((c) => ({ url: `${siteUrl}/work/${c.slug}`, lastModified: now, priority: 0.7 })),
    ...content.insights.map((a) => ({ url: `${siteUrl}/insights/${a.slug}`, lastModified: new Date(a.date), priority: 0.6 })),
  ];
}
