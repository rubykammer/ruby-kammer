import Button from "@/components/ui/Button";
import BrandWave from "@/components/BrandWave";
import Rich from "@/components/ui/Rich";
import type { Dictionary } from "@/content/i18n/en";

// Joins short items with a non-breaking space before each "·", so no line starts with one.
const dotted = (items: string[]) => items.join("\u00a0· ");

export default function Hero({ t, servicesHref }: { t: Dictionary; servicesHref: string }) {
  return (
    <section aria-labelledby="hero-heading" className="mx-auto max-w-6xl px-5 pb-20 pt-6 sm:px-8 sm:pb-24 sm:pt-10">
      {/* Brand area, shown as a website mid-build: a browser window on a placeholder address,
          the wordmark selected like in a design tool, Ruby's cursor beside it, a typing
          caret after the promise and the brand wave drawing itself in. Decorative only. */}
      <div className="overflow-hidden rounded-card shadow-soft ring-1 ring-ink/10">
        {/* browser bar */}
        <div className="flex items-center gap-3 border-b border-black/[0.06] bg-surface px-3.5 py-2.5" aria-hidden="true">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          </div>
          <div className="flex min-w-0 flex-1 items-center gap-1.5 rounded-sm bg-bg px-2.5 py-1 text-[0.7rem] text-surface-ink/60 ring-1 ring-black/[0.06] sm:max-w-sm">
            {/* a small spinner: the page is still being worked on */}
            <span className="build-spin h-2.5 w-2.5 shrink-0 rounded-full border-[1.5px] border-surface-ink/20 border-t-primary" />
            <span className="truncate">www.yourbestwebsite.com</span>
          </div>
          <span className="ml-auto hidden rounded-full bg-primary/10 px-2.5 py-0.5 text-[0.7rem] font-bold text-primary sm:inline">
            {t.hero.draft}
          </span>
        </div>

        <div className="relative isolate flex min-h-[26rem] flex-col px-6 pt-6 sm:min-h-[32rem] sm:px-10 sm:pt-9 lg:min-h-[36rem]">
          <div className="rust-blend absolute inset-0 -z-20" aria-hidden="true" />

          {/* The wordmark repeats the studio name, which the nav already gives screen readers */}
          {/* z-20 keeps Ruby's cursor (inside this block) above the promise line below */}
          <div className="relative z-20 mt-6 w-fit sm:mt-10" aria-hidden="true">
            <p className="pr-14 font-display text-[clamp(3.4rem,9vw,7.2rem)] font-bold lowercase leading-[0.9] tracking-[-0.05em] text-white sm:pr-20">
              second{" "}
              <span className="relative whitespace-nowrap">
                take
                {/* small "studio" tag pinned to the top-right of "take" */}
                <span className="click-pop absolute left-full top-1/2 ml-1.5 -translate-y-1/2 sm:top-[0.16em] sm:translate-y-0 rounded-full border-2 border-white px-2 py-0.5 text-[0.14em] font-semibold leading-none tracking-normal sm:ml-2.5">
                  studio
                </span>
              </span>
            </p>

            {/* design-tool selection around the wordmark, with a handle on each corner */}
            <div className="pointer-events-none absolute -inset-x-3 -inset-y-2.5 border border-white/80 sm:-inset-x-4 sm:-bottom-3 sm:-top-8">
              <span className="absolute -left-[5px] -top-[5px] h-2.5 w-2.5 border border-white bg-rust" />
              <span className="absolute -right-[5px] -top-[5px] h-2.5 w-2.5 border border-white bg-rust" />
              <span className="absolute -bottom-[5px] -left-[5px] h-2.5 w-2.5 border border-white bg-rust" />
              <span className="absolute -bottom-[5px] -right-[5px] h-2.5 w-2.5 border border-white bg-rust" />
            </div>

            {/* Ruby's cursor: roams the card and clicks at each stop (see globals.css) */}
            <div className="cursor-float pointer-events-none absolute -bottom-9 right-2 flex items-start sm:-bottom-10 sm:right-6">
              {/* click ripple, centred on the arrow's tip */}
              <span className="click-ripple absolute left-[3px] top-[1.5px] h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white" />
              <svg width="18" height="18" viewBox="0 0 24 24" className="click-press origin-top-left drop-shadow-sm">
                <path d="M4 2l16 9-7 2-3 7z" fill="#7c3aed" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
              </svg>
              <span className="mt-3.5 -ml-0.5 rounded-full bg-primary px-2 py-0.5 text-[0.7rem] font-bold text-white shadow-soft">
                Ruby
              </span>
            </div>
          </div>

          <p className="relative z-10 mt-8 max-w-md text-balance text-sm font-semibold text-white/90 sm:mt-10 sm:text-base">
            {/* highlights when the cursor clicks it, like selected text */}
            <span className="click-select rounded-sm">{t.hero.promise}</span>
            {/* text caret, as if the line is still being typed */}
            <span className="caret-blink ml-0.5 inline-block h-[1.1em] w-[2px] translate-y-[0.2em] bg-white" aria-hidden="true" />
          </p>

          <BrandWave className="wave-draw fade-sides absolute inset-x-0 bottom-0 -z-10 h-[42%] w-full" />
        </div>
      </div>

      {/* Headline and actions */}
      <div className="mt-12 lg:mt-14">
        <h1
          id="hero-heading"
          className="max-w-4xl font-display text-[2.3rem] font-medium leading-[1.08] tracking-[-0.03em] sm:text-5xl lg:text-[3.6rem]"
        >
          {t.hero.title}
        </h1>

        <div className="mt-8 flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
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
            <Button href={servicesHref} variant="secondary">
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
