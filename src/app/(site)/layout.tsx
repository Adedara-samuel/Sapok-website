import { phoneDigits } from "@/lib/content";
import { getContent, servicesOf, siteUrl } from "@/lib/site-content";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import SiteFx from "@/components/site/SiteFx";

export const revalidate = 3600;

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const content = await getContent();
  const services = servicesOf(content);
  const c = content.contact;

  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: content.company.name,
    slogan: content.company.tagline,
    url: siteUrl,
    logo: `${siteUrl}/brand/sapok-tech-logo-dark.png`,
    email: c.email,
    telephone: c.phone,
    address: { "@type": "PostalAddress", streetAddress: c.address, addressCountry: "NG" },
    founder: { "@type": "Person", name: content.company.owner },
    sameAs: content.socials.map((s) => s.href),
  };

  return (
    <>
      {/* Living background: drifting aurora and a slowly moving grid */}
      <div aria-hidden className="aurora" />
      <div aria-hidden className="grid-floor pointer-events-none fixed inset-0 opacity-40" />

      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-teal focus:px-4 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <SiteHeader services={services.map(({ slug, title, body }) => ({ slug, title, body }))} email={c.email} phone={c.phone} />
      <main id="main" className="relative">
        {children}
      </main>
      <SiteFooter content={content} services={services} />
      <SiteFx whatsapp={phoneDigits(c.whatsapp)} assets={content.clients.map((cl) => cl.logo).filter(Boolean)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }} />
    </>
  );
}
