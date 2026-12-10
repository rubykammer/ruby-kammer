import SectionHeading from "@/components/ui/SectionHeading";
import Tag from "@/components/ui/Tag";

const groups: { name: string; items: string[] }[] = [
  {
    name: "Design",
    items: ["UI/UX", "Wireframes", "Prototypes", "Responsive design", "Branding (Figma, Canva)"],
  },
  {
    name: "Build",
    items: ["Claude Code", "HTML", "CSS", "JavaScript", "React", "Next.js", "Squarespace"],
  },
  {
    name: "Integrations",
    items: ["Stripe payments", "Supabase databases", "Google sign-in", "AI features (Gemini, Claude)"],
  },
  {
    name: "Launch",
    items: ["Vercel hosting", "SEO", "Google Analytics", "Performance"],
  },
  {
    name: "Languages",
    items: ["English (native)", "Italian (fluent)"],
  },
];

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="mx-auto max-w-6xl px-5 sm:px-8">
      <div className="border-t border-hairline py-20 sm:py-28">
        <SectionHeading
          id="skills-heading"
          label="Skills"
          title={
            <>
              Tools <em>&amp;</em> skills.
            </>
          }
        />

        {/* Hairline-ruled rows, group names in the display face */}
        <dl data-reveal className="mt-14 divide-y divide-hairline border-y border-hairline">
          {groups.map((g) => (
            <div key={g.name} className="grid gap-3 py-6 md:grid-cols-[12rem_1fr] md:items-center md:gap-8">
              <dt className="font-display text-xl leading-none text-ink">{g.name}</dt>
              <dd>
                <ul className="flex flex-wrap gap-2" aria-label={`${g.name} skills`}>
                  {g.items.map((item) => (
                    <Tag key={item}>{item}</Tag>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
