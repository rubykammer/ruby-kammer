import BrowserFrame from "@/components/ui/BrowserFrame";
import Tag from "@/components/ui/Tag";
import type { Dictionary, ProjectText } from "@/content/i18n/en";

const pill =
  "inline-flex items-center gap-2 rounded-full border border-ink/35 px-4 py-2 text-sm font-bold text-ink transition-colors hover:border-primary hover:text-primary";

export default function ProjectCard({
  slug,
  url,
  text,
  t,
  revealDelay = 0,
}: {
  slug: string;
  url: string;
  text: ProjectText;
  t: Dictionary;
  revealDelay?: number;
}) {
  const { name, badge, summary, built, role, tags, note, howItWorks } = text;

  return (
    <article
      data-reveal
      style={{ "--reveal-delay": `${revealDelay}ms` } as React.CSSProperties}
      // Hairline grid: line under every project, and a vertical line between the two columns.
      className="flex h-full flex-col border-b border-hairline py-10 md:py-12 md:odd:border-r md:odd:pr-10 md:even:pl-10 lg:odd:pr-12 lg:even:pl-12"
    >
      <BrowserFrame
        src={`/work/${slug}.png`}
        alt={t.a11y.homepageOf.replace("{name}", name)}
        url={url}
        badge={
          badge && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-bg/90 px-3 py-1.5 text-[0.7rem] font-bold uppercase tracking-[0.12em] text-accent ring-1 ring-accent/40 backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              {badge}
            </span>
          )
        }
      />

      <div className="flex flex-1 flex-col pt-8">
        <h3 className="text-2xl sm:text-[1.9rem]">{name}</h3>
        <p className="mt-4 text-ink-soft">{summary}</p>

        <dl className="mt-6 space-y-4 text-[0.95rem]">
          <div>
            <dt className="text-xs font-bold uppercase tracking-[0.16em] text-secondary">{t.work.whatIBuilt}</dt>
            <dd className="mt-1 text-ink">{built}</dd>
          </div>
          <div>
            <dt className="text-xs font-bold uppercase tracking-[0.16em] text-secondary">{t.work.myRole}</dt>
            <dd className="mt-1 text-ink">{role}</dd>
          </div>
        </dl>

        <ul className="mt-6 flex flex-wrap gap-2" aria-label={t.a11y.builtWith}>
          {tags.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </ul>

        {note && <p className="mt-4 text-sm text-ink-muted">{note}</p>}

        {howItWorks && (
          <details className="group mt-6">
            <summary className={`${pill} w-fit cursor-pointer list-none [&::-webkit-details-marker]:hidden`}>
              {t.work.howItWorks}
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="shrink-0 transition-transform duration-200 group-open:rotate-180"
              >
                <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </summary>
            <dl className="mt-4 divide-y divide-hairline border-y border-hairline text-sm">
              {howItWorks.map(([label, text]) => (
                <div key={label} className="grid gap-1 py-3 sm:grid-cols-[6rem_1fr] sm:gap-4">
                  <dt className="font-display text-sm font-medium leading-tight text-ink">{label}</dt>
                  <dd className="text-ink-soft">{text}</dd>
                </div>
              ))}
            </dl>
          </details>
        )}

        <div className="mt-auto pt-8">
          <a href={url} target="_blank" rel="noopener noreferrer" className={pill}>
            {t.work.visit}
            <span className="sr-only">
              : {name} {t.a11y.newTab}
            </span>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M7 17L17 7M9 7h8v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>
    </article>
  );
}
