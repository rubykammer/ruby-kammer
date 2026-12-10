import SectionHeading from "@/components/ui/SectionHeading";
import GlassRibbon from "@/components/GlassRibbon";
import { byline, founder, studioName } from "@/lib/site";

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="mx-auto max-w-6xl px-5 sm:px-8">
      <div data-reveal className="grid items-center gap-12 border-t border-hairline py-20 sm:py-28 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <div className="relative mx-auto w-full max-w-[17rem] sm:max-w-sm md:max-w-none">
          {/* soft offset frame behind the tile */}
          <div
            className="absolute -bottom-3 -right-3 h-full w-full rounded-card border border-secondary/30"
            aria-hidden="true"
          />
          {/* Brand tile (no photo): the studio monogram on rust with the glass ribbon */}
          <div
            className="relative isolate aspect-[4/5] overflow-hidden rounded-card bg-rust shadow-soft"
            aria-hidden="true"
          >
            <span className="absolute left-7 top-6 font-display text-8xl font-bold lowercase leading-none tracking-[-0.06em] text-white sm:text-9xl">
              st
            </span>
            <GlassRibbon id="about-ribbon" className="absolute inset-x-0 bottom-0 -z-10 h-[70%] w-full" />
          </div>
        </div>

        <div>
          <SectionHeading
            id="about-heading"
            label="About"
            align="left"
            title={
              <>
                About <em>the studio.</em>
              </>
            }
          />
          <p className="mt-3 text-sm font-bold uppercase tracking-[0.16em] text-ink-muted">{byline}</p>

          <div className="mt-6 space-y-5 text-lg text-ink-soft">
            <p>
              <span className="text-ink">{studioName}</span> is the web design studio of {founder}. I
              design and build websites and web apps for small businesses, creatives and hospitality
              brands, using Claude Code to go from idea to live site in weeks, not months.
            </p>
            <p>
              I’ve spent five years working remotely with luxury travel brands and an electric-boat
              startup, so I know what it takes to turn visitors into customers. I work in English and
              Italian, from Trentino.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
