import SectionHeading from "@/components/ui/SectionHeading";
import Rich from "@/components/ui/Rich";
import type { Dictionary } from "@/content/i18n/en";

// The package text is in content/i18n/en.ts and it.ts (services). Prices live here.

// Prices are hidden for now. Set to true to show them again
// (prices, "from", "/month" and the VAT / extras line underneath).
const SHOW_PRICES = false;

// Same order as services.packages in the language files; the middle one is highlighted.
const packagePrices: { price: string; from?: boolean; popular?: boolean }[] = [
  { price: "€950" },
  { price: "€2,400", popular: true },
  { price: "€4,500", from: true },
];

// Same order as services.extras in the language files.
const extraPrices: { price: string; monthly?: boolean }[] = [{ price: "€1,200" }, { price: "€90", monthly: true }];

const label = "text-xs font-bold uppercase tracking-[0.16em]";

function Check({ className = "" }: { className?: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true" className={`mt-[0.2rem] shrink-0 ${className}`}>
      <path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Services({ t }: { t: Dictionary }) {
  const s = t.services;
  const packages = s.packages.map((p, i) => ({ ...p, ...packagePrices[i] }));
  const extras = s.extras.map((e, i) => ({ ...e, ...extraPrices[i] }));

  return (
    <section id="services" aria-labelledby="services-heading" className="mx-auto max-w-6xl px-5 sm:px-8">
      <div className="border-t border-hairline py-20 sm:py-28">
        <SectionHeading
          id="services-heading"
          label={SHOW_PRICES ? s.labelWithPrices : s.label}
          title={<Rich text={s.title} />}
          intro={s.intro}
        />

        {/* Main packages: the middle one is highlighted. Two across on tablets, with the
            last one spanning the full row, then three across on desktops. */}
        <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:items-stretch">
          {packages.map((p, i) => (
            <li
              key={p.name}
              data-reveal
              style={{ "--reveal-delay": `${i * 100}ms` } as React.CSSProperties}
              className={`relative flex flex-col rounded-card p-7 sm:p-8 ${
                i === packages.length - 1 && packages.length % 2 === 1 ? "md:col-span-2 lg:col-span-1" : ""
              } ${
                p.popular ? "rust-blend text-white shadow-soft" : "ring-1 ring-hairline"
              }`}
            >
              {p.popular && (
                <span className="absolute -top-3 left-7 inline-flex items-center gap-1.5 rounded-full bg-bg px-3 py-1 text-[0.7rem] font-bold uppercase tracking-[0.12em] text-accent ring-1 ring-accent/50 sm:left-8">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                  {s.popular}
                </span>
              )}

              <h3 className="text-2xl">{p.name}</h3>

              {SHOW_PRICES && (
                <p className="mt-3 flex items-baseline gap-2">
                  {p.from && <span className="text-sm text-ink-soft">{s.from}</span>}
                  <span className="font-display text-5xl font-semibold leading-none">{p.price}</span>
                </p>
              )}
              <p className={`mt-3 ${label} ${p.popular ? "text-white" : "text-secondary"}`}>
                <span className="sr-only">{t.a11y.time} </span>
                {p.time}
              </p>

              <ul
                className={`mt-6 space-y-2.5 border-t pt-6 ${
                  p.popular ? "border-white/25 text-white" : "border-hairline text-ink-soft"
                }`}
                aria-label={t.a11y.includes.replace("{name}", p.name)}
              >
                {p.includes.map((item) => (
                  <li key={item} className="flex gap-3">
                    <Check className={p.popular ? "text-white" : "text-secondary"} />
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>

        {/* Smaller services: name beside the text only when the card is wide enough
            (one card per row on small tablets, two per row on desktops) */}
        <ul className="mt-6 grid gap-6 md:grid-cols-2">
          {extras.map((e, i) => (
            <li
              key={e.name}
              data-reveal
              style={{ "--reveal-delay": `${i * 100}ms` } as React.CSSProperties}
              className="flex flex-col gap-4 rounded-card p-7 ring-1 ring-hairline sm:flex-row sm:items-start sm:gap-6 sm:p-8 md:flex-col md:gap-4 lg:flex-row lg:gap-6"
            >
              <div className="shrink-0 sm:w-48 md:w-auto lg:w-44">
                <h3 className="text-xl leading-tight">{e.name}</h3>
                {SHOW_PRICES && (
                  <p className="mt-2 flex items-baseline">
                    <span className="font-display text-3xl font-semibold leading-none text-ink">{e.price}</span>
                    {e.monthly && <span className="text-sm text-ink-soft">{s.perMonth}</span>}
                  </p>
                )}
                <p className={`mt-2 ${label} text-secondary`}>
                  <span className="sr-only">{t.a11y.time} </span>
                  {e.time}
                </p>
              </div>
              <p className="text-ink-soft sm:pt-1 md:pt-0 lg:pt-1">{e.text}</p>
            </li>
          ))}
        </ul>

        {SHOW_PRICES && (
        <p className="mx-auto mt-10 max-w-3xl text-balance text-center text-sm text-ink-muted">
          {s.priceNote}{" "}
          {s.priceExtras.map((x, i) => (
            <span key={x}>
              <span className="whitespace-nowrap">{x}</span>
              {i < s.priceExtras.length - 1 ? <>&nbsp;· </> : "."}
            </span>
          ))}
        </p>
        )}
      </div>
    </section>
  );
}
