import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";

// Shows /public/ruby.jpg once it exists; until then, a neutral "RK" tile.
const hasPortrait = existsSync(path.join(process.cwd(), "public", "ruby.jpg"));

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28"
    >
      <div data-reveal className="grid items-center gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <div className="relative mx-auto w-full max-w-[17rem] sm:max-w-sm md:max-w-none">
          {/* soft offset frame behind the portrait */}
          <div
            className="absolute -bottom-3 -right-3 h-full w-full rounded-card border border-secondary/30"
            aria-hidden="true"
          />
          <div className="relative aspect-[4/5] overflow-hidden rounded-card bg-bg-light shadow-soft ring-1 ring-white/10">
            {hasPortrait ? (
              <Image
                src="/ruby.jpg"
                alt="Portrait of Ruby Kammer"
                fill
                sizes="(min-width: 1152px) 420px, (min-width: 768px) 40vw, (min-width: 640px) 384px, 272px"
                className="object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center" role="img" aria-label="Ruby Kammer">
                <span className="text-7xl font-black tracking-tight text-ink-muted" aria-hidden="true">
                  RK
                </span>
              </div>
            )}
          </div>
        </div>

        <div>
          <SectionHeading id="about-heading" label="About" title="Hi, I’m Ruby." />
          <div className="mt-6 space-y-5 text-lg text-ink-soft">
            <p>
              I build websites, landing pages and content that get people to take the next step, and
              I use AI to do it faster.
            </p>
            <p>
              For five years I’ve worked remotely for luxury travel brands and an electric-boat
              startup, running social media, website content and customer communication end to end.
              In 2026 I completed <span className="text-ink">SheCodes AI Pro</span>, building and
              launching web products with Claude Code.
            </p>
            <p>
              I’m also a professional actor, so I’m comfortable on camera and presenting ideas.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
