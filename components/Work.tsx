import ProjectCard from "@/components/ProjectCard";
import SectionHeading from "@/components/ui/SectionHeading";
import Rich from "@/components/ui/Rich";
import { projects } from "@/content/projects";
import type { Dictionary } from "@/content/i18n/en";

export default function Work({ t }: { t: Dictionary }) {
  return (
    <section id="work" aria-labelledby="work-heading" className="mx-auto max-w-6xl px-5 sm:px-8">
      <div className="border-t border-hairline py-20 sm:py-28">
        <SectionHeading
          id="work-heading"
          label={t.work.label}
          title={<Rich text={t.work.title} />}
          intro={t.work.intro}
        />

        {/* Editorial grid: hairlines between columns and rows instead of boxed cards */}
        <div className="mt-14 grid border-t border-hairline md:grid-cols-2">
          {projects.map((p, i) => (
            <ProjectCard
              key={p.slug}
              slug={p.slug}
              url={p.url}
              text={t.work.projects[p.slug]}
              t={t}
              revealDelay={(i % 2) * 120}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
