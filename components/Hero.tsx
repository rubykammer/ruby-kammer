import Pill from "@/components/ui/Pill";
import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="mx-auto flex max-w-6xl flex-col items-start px-5 pb-24 pt-16 sm:px-8 sm:pb-32 sm:pt-24 lg:pt-32"
    >
      <Pill>Web · Content · Growth — AI-first</Pill>

      <h1
        id="hero-heading"
        className="mt-7 max-w-5xl text-[2.6rem] sm:text-6xl lg:text-7xl"
      >
        Websites &amp; content that turn{" "}
        <span className="block text-accent">visitors into customers.</span>
      </h1>

      <p className="mt-6 max-w-2xl text-lg text-ink-soft sm:text-xl">
        Landing pages · CRO · Social &amp; email · Built with Claude Code
      </p>

      <div className="mt-10 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
        <Button href="#work">See my work</Button>
        <Button href="/Ruby_Kammer_CV.pdf" variant="secondary" download>
          Download CV
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M12 4v11m0 0l-4.5-4.5M12 15l4.5-4.5M5 20h14"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Button>
      </div>

      <p className="mt-8 text-sm text-ink-muted">
        Bilingual EN / IT · Based in Trento, Italy · Remote
      </p>
    </section>
  );
}
