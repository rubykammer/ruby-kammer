import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import BrandWave from "@/components/BrandWave";
import Rich from "@/components/ui/Rich";
import type { Dictionary } from "@/content/i18n/en";

export default function About({ t }: { t: Dictionary }) {
  return (
    <section id="about" aria-labelledby="about-heading" className="mx-auto max-w-6xl px-5 sm:px-8">
      <div data-reveal-children className="grid items-center gap-12 border-t border-hairline py-20 sm:py-28 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <div className="relative mx-auto w-full max-w-[17rem] sm:max-w-sm md:max-w-none">
          {/* soft offset frame behind the tile */}
          <div
            className="absolute -bottom-3 -right-3 h-full w-full rounded-card border border-secondary/30"
            aria-hidden="true"
          />
          {/* Brand tile: Ruby's round portrait on the rust glow, the brand wave underneath */}
          <div className="relative isolate flex aspect-[4/5] justify-center overflow-hidden rounded-card rust-blend shadow-soft">
            {/* capped at 17rem so the 552px photo stays sharp on retina screens */}
            <div className="relative mt-[12%] aspect-square w-[70%] max-w-[17rem] self-start overflow-hidden rounded-full ring-4 ring-white/90 shadow-soft">
              <Image
                src="/about/ruby-round.jpg"
                alt={t.about.photoAlt}
                fill
                sizes="(min-width: 768px) 272px, 70vw"
                className="object-cover"
              />
            </div>
            <BrandWave className="absolute inset-x-0 bottom-0 -z-10 h-[34%] w-full" />
          </div>
        </div>

        <div>
          <SectionHeading
            id="about-heading"
            label={t.about.label}
            align="left"
            title={<Rich text={t.about.title} />}
          />
          <p className="mt-3 text-sm font-bold uppercase tracking-[0.16em] text-ink-muted">{t.about.byline}</p>

          <div data-reveal-children className="mt-6 space-y-5 text-lg text-ink-soft">
            {t.about.paragraphs.map((text) => (
              <p key={text}>
                <Rich text={text} render={(part) => <span className="text-ink">{part}</span>} />
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
