import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteShell from "@/components/SiteShell";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Contact from "@/components/Contact";
import { getDictionary, hasLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/services">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return pageMetadata({ lang, path: "/services", ...getDictionary(lang).pages.services });
}

export default async function ServicesPage({ params }: PageProps<"/[lang]/services">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <SiteShell lang={lang} path="/services">
      <Services t={t} level={1} />
      <Process t={t} />
      <Contact t={t} />
    </SiteShell>
  );
}
