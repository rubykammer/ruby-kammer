import ProjectCard from "@/components/ProjectCard";
import SectionHeading from "@/components/ui/SectionHeading";
import { projects } from "@/content/projects";

export default function Work() {
  return (
    <section id="work" aria-labelledby="work-heading" className="mx-auto max-w-6xl px-5 sm:px-8">
      <div className="border-t border-hairline py-20 sm:py-28">
        <SectionHeading
          id="work-heading"
          label="Selected work"
          title={
            <>
              Sites and apps I’ve designed, built <em>and launched.</em>
            </>
          }
          intro="From full-stack web apps to client portfolios and brand launches, each one built to get visitors to take the next step."
        />

        {/* Editorial grid: hairlines between columns and rows instead of boxed cards */}
        <div className="mt-14 grid border-t border-hairline md:grid-cols-2">
          {projects.map((p, i) => (
            <ProjectCard key={p.slug} project={p} revealDelay={(i % 2) * 120} />
          ))}
        </div>
      </div>
    </section>
  );
}
