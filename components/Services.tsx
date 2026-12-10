import SectionHeading from "@/components/ui/SectionHeading";

// All package text and prices live here: edit freely.

// Prices are hidden for now. Set to true to show them again
// (prices, "from", "/month" and the VAT / extras line underneath).
const SHOW_PRICES = false;

type Package = {
  name: string;
  price: string;
  from?: boolean; // shows a small "from" before the price
  time: string;
  includes: string[];
  popular?: boolean;
};

const packages: Package[] = [
  {
    name: "Landing Page",
    price: "€950",
    time: "1–2 weeks",
    includes: [
      "One page, designed and built",
      "Mobile-first and fast",
      "Contact or booking button",
      "Basic SEO",
    ],
  },
  {
    name: "Website",
    price: "€2,400",
    time: "3–4 weeks",
    popular: true,
    includes: [
      "5–7 pages",
      "Custom UI design, from wireframes to final",
      "Italian / English option",
      "SEO and Google Analytics",
    ],
  },
  {
    name: "Web App",
    price: "€4,500",
    from: true,
    time: "4–8 weeks",
    includes: [
      "Logins and accounts",
      "Database and admin area",
      "Payments (Stripe)",
      "AI features and chat",
    ],
  },
];

const extras: { name: string; price: string; unit?: string; time: string; text: string }[] = [
  {
    name: "UX Redesign",
    price: "€1,200",
    time: "2 weeks",
    text: "A review of your current site, then a redesign of the key pages so visitors find what they need.",
  },
  {
    name: "Care plan",
    price: "€90",
    unit: "/month",
    time: "Ongoing",
    text: "Hosting, updates, security and 1 hour of small edits each month.",
  },
];

const label = "text-xs font-bold uppercase tracking-[0.16em]";

function Check({ className = "" }: { className?: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true" className={`mt-[0.2rem] shrink-0 ${className}`}>
      <path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-heading" className="mx-auto max-w-6xl px-5 sm:px-8">
      <div className="border-t border-hairline py-20 sm:py-28">
        <SectionHeading
          id="services-heading"
          label={SHOW_PRICES ? "Services & prices" : "Services"}
          title={
            <>
              What I can <em>build for you.</em>
            </>
          }
          intro="Every project starts with a free call and a written quote, so you know exactly what you’re getting, and when, before anything begins."
        />

        {/* Main packages: the middle one is highlighted */}
        <ul className="mt-14 grid gap-6 lg:grid-cols-3 lg:items-stretch">
          {packages.map((p, i) => (
            <li
              key={p.name}
              data-reveal
              style={{ "--reveal-delay": `${i * 100}ms` } as React.CSSProperties}
              className={`relative flex flex-col rounded-card p-7 sm:p-8 ${
                p.popular ? "bg-rust text-white shadow-soft" : "ring-1 ring-hairline"
              }`}
            >
              {p.popular && (
                <span className="absolute -top-3 left-7 inline-flex items-center gap-1.5 rounded-full bg-bg px-3 py-1 text-[0.7rem] font-bold uppercase tracking-[0.12em] text-accent ring-1 ring-accent/50 sm:left-8">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                  Most popular
                </span>
              )}

              <h3 className="text-2xl">{p.name}</h3>

              {SHOW_PRICES && (
                <p className="mt-3 flex items-baseline gap-2">
                  {p.from && <span className="text-sm text-ink-soft">from</span>}
                  <span className="font-display text-5xl font-semibold leading-none">{p.price}</span>
                </p>
              )}
              <p className={`mt-3 ${label} ${p.popular ? "text-white" : "text-secondary"}`}>
                <span className="sr-only">Time: </span>
                {p.time}
              </p>

              <ul
                className={`mt-6 space-y-2.5 border-t pt-6 ${
                  p.popular ? "border-white/25 text-white" : "border-hairline text-ink-soft"
                }`}
                aria-label={`${p.name} includes`}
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

        {/* Smaller services */}
        <ul className="mt-6 grid gap-6 md:grid-cols-2">
          {extras.map((e, i) => (
            <li
              key={e.name}
              data-reveal
              style={{ "--reveal-delay": `${i * 100}ms` } as React.CSSProperties}
              className="flex flex-col gap-4 rounded-card p-7 ring-1 ring-hairline sm:flex-row sm:items-start sm:gap-6 sm:p-8"
            >
              <div className="shrink-0 sm:w-48">
                <h3 className="text-xl leading-tight">{e.name}</h3>
                {SHOW_PRICES && (
                  <p className="mt-2 flex items-baseline">
                    <span className="font-display text-3xl font-semibold leading-none text-ink">{e.price}</span>
                    {e.unit && <span className="text-sm text-ink-soft">{e.unit}</span>}
                  </p>
                )}
                <p className={`mt-2 ${label} text-secondary`}>
                  <span className="sr-only">Time: </span>
                  {e.time}
                </p>
              </div>
              <p className="text-ink-soft sm:pt-1">{e.text}</p>
            </li>
          ))}
        </ul>

        {SHOW_PRICES && (
        <p className="mx-auto mt-10 max-w-3xl text-balance text-center text-sm text-ink-muted">
          Prices in euro, VAT not applicable (Italian flat-rate regime). Extras:{" "}
          <span className="whitespace-nowrap">extra language €350</span>&nbsp;·{" "}
          <span className="whitespace-nowrap">extra page €250</span>&nbsp;·{" "}
          <span className="whitespace-nowrap">copywriting €80/page</span>&nbsp;·{" "}
          <span className="whitespace-nowrap">extra work €45/hour</span>.
        </p>
        )}
      </div>
    </section>
  );
}
