import SectionHeading from "@/components/ui/SectionHeading";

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

const steps = [
  {
    title: "Brief",
    text: "I start from the customer: what should they do next, and what’s stopping them?",
    icon: (
      // target
      <svg {...iconProps}>
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1.2" fill="currentColor" />
      </svg>
    ),
  },
  {
    title: "Build fast with Claude Code",
    text: "First version in hours, not weeks.",
    icon: (
      // code brackets + spark
      <svg {...iconProps}>
        <path d="M8 7l-5 5 5 5M16 7l5 5-5 5" />
        <path d="M13 5l-2 14" />
      </svg>
    ),
  },
  {
    title: "Test & refine",
    text: "Landing page variants, A/B tests, copy that answers objections.",
    icon: (
      // two variants side by side
      <svg {...iconProps}>
        <rect x="3" y="4" width="7.5" height="16" rx="1.5" />
        <rect x="13.5" y="4" width="7.5" height="16" rx="1.5" />
        <path d="M5.5 15h2.5M16 9h2.5M16 12h2.5" />
      </svg>
    ),
  },
  {
    title: "Launch & measure",
    text: "Deploy, track, improve.",
    icon: (
      // rising chart
      <svg {...iconProps}>
        <path d="M3 20h18" />
        <path d="M5 16l4.5-4.5 3.5 3L19 8" />
        <path d="M15 8h4v4" />
      </svg>
    ),
  },
];

export default function HowIWork() {
  return (
    <section
      id="how-i-work"
      aria-labelledby="how-heading"
      className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28"
    >
      <SectionHeading
        id="how-heading"
        label="Process"
        title="How I work with AI."
        intro="Claude Code takes care of the build, so more of my time goes into the customer, the copy and the testing."
      />

      <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s, i) => (
          <li
            key={s.title}
            data-reveal
            style={{ "--reveal-delay": `${i * 100}ms` } as React.CSSProperties}
            className="relative flex flex-col rounded-card border border-white/[0.07] bg-bg-light/50 p-6 shadow-soft"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-secondary/10 text-secondary ring-1 ring-secondary/25">
                {s.icon}
              </span>
              <span className="text-sm font-black tracking-tight text-ink-muted" aria-hidden="true">
                0{i + 1}
              </span>
            </div>
            <h3 className="mt-6 text-xl">
              <span className="sr-only">Step {i + 1}: </span>
              {s.title}
            </h3>
            <p className="mt-2 text-ink-soft">{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
