import Button from "@/components/ui/Button";
import BrandWave from "@/components/BrandWave";
import Rich from "@/components/ui/Rich";
import type { Dictionary } from "@/content/i18n/en";

// Joins short items with a non-breaking space before each "·", so no line starts with one.
const dotted = (items: string[]) => items.join("\u00a0· ");

export default function Hero({ t }: { t: Dictionary }) {
  return (
    <section aria-labelledby="hero-heading" className="mx-auto max-w-6xl px-5 pb-20 pt-6 sm:px-8 sm:pb-24 sm:pt-10">
      {/* Brand area: big wordmark on a rust glow that melts into the page, brand wave underneath */}
      <div className="intro relative isolate flex min-h-[26rem] flex-col px-6 pt-6 sm:min-h-[32rem] sm:px-10 sm:pt-9 lg:min-h-[36rem]">
        {/* the glow bleeds a little past the text column and fades to nothing at every edge */}
        <div className="rust-blend melt absolute -inset-x-5 -inset-y-6 -z-20 sm:-inset-x-8" aria-hidden="true" />
        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/45 bg-black/10 px-3.5 py-1.5 whitespace-nowrap text-[0.6rem] font-bold uppercase tracking-[0.12em] text-white sm:text-xs sm:tracking-[0.16em]">
          <span className="h-2 w-2 shrink-0 rounded-full bg-white" aria-hidden="true" />
          {t.hero.pill}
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

        {/* the studio's promise, in three short steps */}
        <p className="relative z-10 mt-5 max-w-md text-balance text-sm font-semibold text-white/90 sm:mt-6 sm:text-base">
          {dotted(t.hero.promise)}
        </p>

        <BrandWave className="fade-sides absolute inset-x-0 bottom-0 -z-10 h-[42%] w-full" />
      </div>

      {/* Headline and actions */}
      <div className="mt-12 lg:mt-14">
        <h1
          id="hero-heading"
          style={{ "--intro-delay": "180ms" } as React.CSSProperties}
          className="intro font-display text-[2.3rem] font-medium leading-[1.08] tracking-[-0.03em] sm:text-5xl lg:text-[3.6rem]"
        >
          <Rich text={t.hero.title} render={(part) => <span className="iri-text lg:block">{part}</span>} />
        </h1>

        <div
          style={{ "--intro-delay": "320ms" } as React.CSSProperties}
          className="intro mt-8 flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div>
            <p className="max-w-2xl text-pretty text-lg text-ink">
              <Rich text={t.hero.lede} render={(part) => <span className="text-primary">{part}</span>} />
            </p>
            <p className="mt-4 max-w-xl text-balance text-ink-soft">
              {dotted(t.hero.services)}
            </p>
            <p className="mt-3 text-balance text-sm text-ink-muted">
              {dotted(t.hero.location)}
            </p>
          </div>

          <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row">
            <Button href="#work">
              {t.hero.seeWork}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 5v14m0 0l-5-5m5 5l5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Button>
            <Button href="#services" variant="secondary">
              {t.hero.seeServices}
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
