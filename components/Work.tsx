import ProjectCard from "@/components/ProjectCard";
import SectionHeading from "@/components/ui/SectionHeading";
import { projects } from "@/content/projects";

export default function Work() {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28"
    >
      <SectionHeading
        id="work-heading"
        label="Selected work"
        title="Sites I’ve designed, built and launched."
        intro="From full-stack web apps to client portfolios and brand launches, each one built to get visitors to take the next step."
      />

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:gap-8">
        {projects.map((p, i) => (
          <ProjectCard key={p.slug} project={p} revealDelay={(i % 2) * 120} />
        ))}
      </div>
    </section>
  );
}
