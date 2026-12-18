import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import Rich from "@/components/ui/Rich";
import type { Dictionary } from "@/content/i18n/en";

export default function About({ t, level = 2 }: { t: Dictionary; level?: 1 | 2 }) {
  return (
    <section id="about" aria-labelledby="about-heading" className="mx-auto max-w-6xl px-5 sm:px-8">
      <div className="grid items-center gap-12 border-t border-hairline py-20 sm:py-28 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        {/* Ruby's round portrait; capped at 17rem so the 552px photo stays sharp on retina screens */}
        <div className="relative mx-auto aspect-square w-full max-w-[15rem] overflow-hidden rounded-full ring-4 ring-white/90 shadow-soft sm:max-w-[17rem]">
          <Image
            src="/about/ruby-round.jpg"
            alt={t.about.photoAlt}
            fill
            sizes="(min-width: 640px) 272px, 240px"
            className="object-cover"
          />
        </div>

        <div>
          <SectionHeading id="about-heading" title={t.about.title} level={level} />

          <div className="mt-6 space-y-5 text-lg text-ink-soft">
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
