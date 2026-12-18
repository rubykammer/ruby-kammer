import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteShell from "@/components/SiteShell";
import Contact from "@/components/Contact";
import BrowserFrame from "@/components/ui/BrowserFrame";
import Button from "@/components/ui/Button";
import { projects } from "@/content/projects";
import { getDictionary, hasLocale, locales, pageHref, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { siteUrl, studioName } from "@/lib/site";

// One page per project and language, built ahead of time.
export function generateStaticParams() {
  return locales.flatMap((lang) => projects.map((p) => ({ lang, slug: p.slug })));
}

function findProject(lang: string, slug: string) {
  if (!hasLocale(lang)) return null;
  const project = projects.find((p) => p.slug === slug);
  return project ? { lang: lang as Locale, project } : null;
}

export async function generateMetadata({ params }: PageProps<"/[lang]/work/[slug]">): Promise<Metadata> {
  const { lang: raw, slug } = await params;
  const found = findProject(raw, slug);
  if (!found) return {};
  const t = getDictionary(found.lang);
  const text = t.work.projects[slug];
  return pageMetadata({
    lang: found.lang,
    path: `/work/${slug}`,
    title: `${text.name}: ${t.pages.caseStudy}`,
    description: text.summary,
  });
}

export default async function ProjectPage({ params }: PageProps<"/[lang]/work/[slug]">) {
  const { lang: raw, slug } = await params;
  const found = findProject(raw, slug);
  if (!found) notFound();
  const { lang, project } = found;
  const t = getDictionary(lang);
  const { name, badge, summary, built, role, tags, note, howItWorks } = t.work.projects[slug];
  const others = projects.filter((p) => p.slug !== slug);

  // Breadcrumbs for Google: Home › Work › this project
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: studioName, item: siteUrl + pageHref(lang) },
      { "@type": "ListItem", position: 2, name: t.nav.links.work, item: siteUrl + pageHref(lang, "/work") },
      { "@type": "ListItem", position: 3, name, item: siteUrl + pageHref(lang, `/work/${slug}`) },
    ],
  };

  return (
    <SiteShell lang={lang} path={`/work/${slug}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article aria-labelledby="project-heading" className="mx-auto max-w-6xl px-5 pb-20 pt-12 sm:px-8 sm:pb-28 sm:pt-16">
        <a
          href={pageHref(lang, "/work")}
          className="text-sm font-bold text-ink-soft transition-colors hover:text-primary"
        >
          ← {t.work.allWork}
        </a>

        <header className="mt-6 max-w-3xl">
          {badge && <p className="text-sm font-semibold text-secondary">{badge}</p>}
          <h1 id="project-heading" className="mt-2 text-[2.2rem] sm:text-6xl">
            {name}
          </h1>
          <p className="mt-5 text-lg text-ink-soft">{summary}</p>
        </header>

        <div className="mt-12">
          <BrowserFrame
            src={`/work/${slug}.png`}
            alt={t.a11y.homepageOf.replace("{name}", name)}
            url={project.url}
            sizes="(min-width: 1152px) 1088px, 100vw"
          />
        </div>

        <div className="mt-12 grid gap-12 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-20">
          <dl className="space-y-6 text-lg">
            <div>
              <dt className="font-semibold text-secondary">{t.work.whatIBuilt}</dt>
              <dd className="mt-1 text-ink">{built}</dd>
            </div>
            <div>
              <dt className="font-semibold text-secondary">{t.work.myRole}</dt>
              <dd className="mt-1 text-ink">{role}</dd>
            </div>
            <div>
              <dt className="font-semibold text-secondary">{t.a11y.builtWith}</dt>
              <dd className="mt-1 text-ink">{tags.join(", ")}</dd>
              {note && <dd className="mt-1 text-base text-ink-muted">{note}</dd>}
            </div>
          </dl>

          <div>
            {howItWorks && (
              <>
                <h2 className="text-2xl">{t.work.howItWorks}</h2>
                <dl className="mt-4 divide-y divide-hairline border-y border-hairline text-sm">
                  {howItWorks.map(([label, text]) => (
                    <div key={label} className="grid gap-1 py-3 sm:grid-cols-[6rem_1fr] sm:gap-4">
                      <dt className="font-display text-sm font-medium leading-tight text-ink">{label}</dt>
                      <dd className="text-ink-soft">{text}</dd>
                    </div>
                  ))}
                </dl>
              </>
            )}
            <div className={howItWorks ? "mt-8" : ""}>
              <Button href={project.url} target="_blank" rel="noopener noreferrer">
                {t.work.visit}
                <span className="sr-only">
                  : {name} {t.a11y.newTab}
                </span>
              </Button>
            </div>
          </div>
        </div>
      </article>

      <section aria-labelledby="more-heading" className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="border-t border-hairline py-16 sm:py-20">
          <h2 id="more-heading" className="text-2xl sm:text-3xl">
            {t.work.moreWork}
          </h2>
          <ul className="mt-6 grid gap-x-10 border-t border-hairline md:grid-cols-3">
            {others.map((p) => (
              <li key={p.slug} className="border-b border-hairline py-5">
                <a href={pageHref(lang, `/work/${p.slug}`)} className="group block">
                  <span className="font-display text-lg text-ink transition-colors group-hover:text-primary">
                    {t.work.projects[p.slug].name}
                  </span>
                  <span className="mt-1 block text-sm text-ink-soft">{t.work.projects[p.slug].summary}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Contact t={t} />
    </SiteShell>
  );
}
