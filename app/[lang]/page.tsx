import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteShell from "@/components/SiteShell";
import Hero from "@/components/Hero";
import Work from "@/components/Work";
import Contact from "@/components/Contact";
import { getDictionary, hasLocale, pageHref } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { CONTACT_EMAIL, founder, LINKEDIN_URL, siteUrl, studioName } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { meta } = getDictionary(lang);
  return pageMetadata({ lang, path: "", title: meta.title, description: meta.description, absolute: true });
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);

  // Tells search engines who the studio is (shown in Google's business details).
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: studioName,
    description: t.meta.description,
    url: siteUrl + pageHref(lang),
    email: CONTACT_EMAIL,
    founder: { "@type": "Person", name: founder },
    areaServed: "Worldwide",
    knowsLanguage: ["en", "it"],
    sameAs: [LINKEDIN_URL],
  };

  return (
    <SiteShell lang={lang} path="">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero t={t} servicesHref={pageHref(lang, "/services")} />
      <Work t={t} lang={lang} />
      <Contact t={t} />
    </SiteShell>
  );
}
