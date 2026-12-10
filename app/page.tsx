import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Work from "@/components/Work";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Skills from "@/components/Skills";
import About from "@/components/About";
import Contact, { Footer } from "@/components/Contact";
import RevealOnScroll from "@/components/RevealOnScroll";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:font-bold focus:text-bg"
      >
        Skip to content
      </a>
      <div id="top" />
      <Nav />
      <main id="main">
        <Hero />
        <Work />
        <Services />
        <Process />
        <Skills />
        <About />
        <Contact />
      </main>
      <Footer />
      <RevealOnScroll />
    </>
  );
}
