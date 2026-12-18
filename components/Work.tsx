import ProjectCard from "@/components/ProjectCard";
import SectionHeading from "@/components/ui/SectionHeading";
import Rich from "@/components/ui/Rich";
import { projects } from "@/content/projects";
import type { Dictionary } from "@/content/i18n/en";
import { pageHref, type Locale } from "@/lib/i18n";

export default function Work({ t, lang, level = 2 }: { t: Dictionary; lang: Locale; level?: 1 | 2 }) {
  return (
    <section id="work" aria-labelledby="work-heading" className="mx-auto max-w-6xl px-5 sm:px-8">
      {/* No bottom padding: the last project's own padding and the next section's top
          rule close the section, so there is no empty band before Services */}
      <div className="border-t border-hairline pt-20 sm:pt-28">
        <SectionHeading
          id="work-heading"
          level={level}
          title={<Rich text={t.work.title} />}
          intro={t.work.intro}
        />

        {/* Editorial grid: hairlines between columns and rows instead of boxed cards.
            The last project drops its bottom rule (the next section's rule takes its place),
            if it sits alone in its row it also drops the column rule beside it, and if the last row
            has two projects (two columns), the left one drops its bottom rule too. */}
        <div className="mt-12 grid border-t border-hairline md:grid-cols-2 [&>*:last-child]:border-b-0 md:[&>*:last-child:nth-child(odd)]:border-r-0 md:[&>*:nth-last-child(2):nth-child(odd)]:border-b-0">
          {projects.map((p) => (
            <ProjectCard
              key={p.slug}
              slug={p.slug}
              url={p.url}
              href={pageHref(lang, `/work/${p.slug}`)}
              text={t.work.projects[p.slug]}
              t={t}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
