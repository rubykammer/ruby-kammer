import BrowserFrame from "@/components/ui/BrowserFrame";
import Tag from "@/components/ui/Tag";
import type { Project } from "@/content/projects";

export default function ProjectCard({
  project,
  revealDelay = 0,
}: {
  project: Project;
  revealDelay?: number;
}) {
  const { slug, name, url, status, summary, built, role, tags, howItWorks } = project;

  return (
    <article
      data-reveal
      style={{ "--reveal-delay": `${revealDelay}ms` } as React.CSSProperties}
      className="flex h-full flex-col rounded-card border border-white/[0.07] bg-bg-light/50 p-4 shadow-soft sm:p-5">
      <BrowserFrame
        src={`/work/${slug}.png`}
        alt={`Homepage of ${name}`}
        url={url}
        badge={
          status === "wip" && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-bg/90 px-3 py-1.5 text-[0.7rem] font-bold uppercase tracking-[0.12em] text-accent shadow-soft ring-1 ring-accent/40 backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              Work in progress
            </span>
          )
        }
      />

      <div className="flex flex-1 flex-col px-1 pt-6 sm:px-2">
        <h3 className="text-2xl sm:text-[1.7rem]">{name}</h3>
        <p className="mt-3 text-ink-soft">{summary}</p>

        <dl className="mt-5 space-y-4 text-[0.95rem]">
          <div>
            <dt className="text-xs font-bold uppercase tracking-[0.14em] text-ink-muted">What I built</dt>
            <dd className="mt-1 text-ink">{built}</dd>
          </div>
          <div>
            <dt className="text-xs font-bold uppercase tracking-[0.14em] text-ink-muted">My role</dt>
            <dd className="mt-1 text-ink">{role}</dd>
          </div>
        </dl>

        {howItWorks && (
          <details className="group mt-5 rounded-xl border border-white/10 bg-bg/40">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-xl px-4 py-3 text-sm font-bold text-ink hover:text-primary [&::-webkit-details-marker]:hidden">
              How it works
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="shrink-0 transition-transform duration-200 group-open:rotate-180"
              >
                <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </summary>
            <dl className="space-y-3 border-t border-white/10 px-4 py-4 text-sm">
              {howItWorks.map(([label, text]) => (
                <div key={label} className="grid gap-1 sm:grid-cols-[5.5rem_1fr] sm:gap-3">
                  <dt className="font-bold text-secondary">{label}</dt>
                  <dd className="text-ink-soft">{text}</dd>
                </div>
              ))}
            </dl>
          </details>
        )}

        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tools">
          {tags.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </ul>

        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto inline-flex w-fit items-center gap-1.5 pt-6 font-bold text-primary hover:text-primary-hover"
        >
          Visit site
          <span className="sr-only">: {name} (opens in a new tab)</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M7 17L17 7M9 7h8v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>
    </article>
  );
}
