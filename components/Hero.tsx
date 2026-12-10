import Button from "@/components/ui/Button";
import GlassRibbon from "@/components/GlassRibbon";

export default function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="mx-auto max-w-6xl px-5 pb-20 pt-6 sm:px-8 sm:pb-24 sm:pt-10">
      {/* Brand card: big wordmark on rust, glass ribbon underneath */}
      <div className="relative isolate flex min-h-[26rem] flex-col overflow-hidden rounded-[2rem] bg-rust px-6 pt-6 sm:min-h-[32rem] sm:px-10 sm:pt-9 lg:min-h-[36rem]">
        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/45 bg-black/10 px-3.5 py-1.5 whitespace-nowrap text-[0.6rem] font-bold uppercase tracking-[0.12em] text-white sm:text-xs sm:tracking-[0.16em]">
          <span className="h-2 w-2 shrink-0 rounded-full bg-white" aria-hidden="true" />
          Web design · Development — AI-first
        </span>

        {/* The wordmark repeats the studio name, which the nav already gives screen readers */}
        <p
          aria-hidden="true"
          className="relative z-10 mt-8 pr-14 font-display text-[clamp(3.4rem,9vw,7.2rem)] font-bold lowercase leading-[0.9] tracking-[-0.05em] text-white sm:mt-10 sm:pr-20"
        >
          second{" "}
          <span className="relative whitespace-nowrap">
            take
            {/* small "studio" tag pinned to the top-right of "take" */}
            <span className="absolute left-full top-1/2 ml-1.5 -translate-y-1/2 sm:top-[0.16em] sm:translate-y-0 rounded-full border-2 border-white px-2 py-0.5 text-[0.14em] font-semibold leading-none tracking-normal sm:ml-2.5">
              studio
            </span>
          </span>
        </p>

        <GlassRibbon className="absolute inset-x-0 bottom-0 -z-10 h-[62%] w-full" />
      </div>

      {/* Headline and actions */}
      <div className="mt-12 lg:mt-14">
        <h1
          id="hero-heading"
          className="font-display text-[2.3rem] font-medium leading-[1.08] tracking-[-0.03em] sm:text-5xl lg:text-[3.6rem]"
        >
          Websites and web apps, <span className="iri-text lg:block">designed and built.</span>
        </h1>

        <div className="mt-8 flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div>
            <p className="max-w-xl text-balance text-lg text-ink-soft">
              UI/UX design&nbsp;· Landing pages&nbsp;· Websites&nbsp;· Web apps&nbsp;· Built with Claude Code
            </p>
            <p className="mt-3 text-balance text-sm text-ink-muted">
              Bilingual EN / IT&nbsp;· Based in Trentino, Italy&nbsp;· Working remotely
            </p>
          </div>

          <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row">
            <Button href="#work">
              See my work
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 5v14m0 0l-5-5m5 5l5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Button>
            <Button href="#services" variant="secondary">
              See services
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 5v14m0 0l-5-5m5 5l5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
