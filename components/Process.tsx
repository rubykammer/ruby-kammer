import SectionHeading from "@/components/ui/SectionHeading";
import Rich from "@/components/ui/Rich";
import type { Dictionary } from "@/content/i18n/en";

const iconProps = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

// Same order as process.steps in the language files.
const icons = [
  // speech bubble
  <svg key="call" {...iconProps}>
    <path d="M4 5h16a1 1 0 011 1v10a1 1 0 01-1 1h-9l-5 4v-4H4a1 1 0 01-1-1V6a1 1 0 011-1z" />
    <path d="M8 10h8M8 13h5" />
  </svg>,
  // document with a tick
  <svg key="quote" {...iconProps}>
    <path d="M6 3h8l4 4v14H6z" />
    <path d="M14 3v4h4" />
    <path d="M9 14l2 2 4-4" />
  </svg>,
  // code brackets
  <svg key="build" {...iconProps}>
    <path d="M8 7l-5 5 5 5M16 7l5 5-5 5" />
    <path d="M13 5l-2 14" />
  </svg>,
  // rocket
  <svg key="launch" {...iconProps}>
    <path d="M12 3c3.5 2 5 5.5 5 9l-2.5 3h-5L7 12c0-3.5 1.5-7 5-9z" />
    <circle cx="12" cy="9.5" r="1.6" />
    <path d="M9.5 15L7 19l3-1M14.5 15l2.5 4-3-1M12 17v4" />
  </svg>,
];

export default function Process({ t }: { t: Dictionary }) {
  return (
    <section id="process" aria-labelledby="process-heading" className="mx-auto max-w-6xl px-5 sm:px-8">
      <div className="border-t border-hairline py-20 sm:py-28">
        <SectionHeading
          id="process-heading"
          label={t.process.label}
          title={<Rich text={t.process.title} />}
          intro={t.process.intro}
        />

        {/* Columns split by hairlines; large iridescent numerals */}
        <ol className="mt-14 grid border-y border-hairline sm:grid-cols-2 lg:grid-cols-4">
          {t.process.steps.map((s, i) => (
            <li
              key={s.title}
              data-reveal
              style={{ "--reveal-delay": `${i * 100}ms` } as React.CSSProperties}
              className="flex flex-col border-b border-hairline py-8 last:border-b-0 sm:px-7 sm:odd:border-r sm:[&:nth-child(n+3)]:border-b-0 lg:border-b-0 lg:border-r lg:last:border-r-0 lg:first:pl-0 lg:last:pr-0"
            >
              <div className="flex items-end justify-between">
                <span className="iri-text font-display text-5xl font-bold leading-none" aria-hidden="true">
                  0{i + 1}
                </span>
                <span className="text-secondary">{icons[i]}</span>
              </div>
              <h3 className="mt-6 text-xl">
                <span className="sr-only">
                  {t.a11y.step} {i + 1}:{" "}
                </span>
                {s.title}
              </h3>
              <p className="mt-2 text-ink-soft">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
