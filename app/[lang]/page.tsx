import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Work from "@/components/Work";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Skills from "@/components/Skills";
import About from "@/components/About";
import Contact, { Footer } from "@/components/Contact";
import RevealOnScroll from "@/components/RevealOnScroll";
import { getDictionary, hasLocale } from "@/lib/i18n";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:font-bold focus:text-bg"
      >
        {t.a11y.skip}
      </a>
      <div id="top" />
      <Nav lang={lang} t={{ nav: t.nav, a11y: t.a11y }} />
      <main id="main">
        <Hero t={t} />
        <Work t={t} />
        <Services t={t} />
        <Process t={t} />
        <Skills t={t} />
        <About t={t} />
        <Contact t={t} />
      </main>
      <Footer t={t} />
      <RevealOnScroll />
    </>
  );
}
