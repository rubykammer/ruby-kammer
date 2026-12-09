import SectionHeading from "@/components/ui/SectionHeading";
import Tag from "@/components/ui/Tag";

const groups: { name: string; items: string[] }[] = [
  {
    name: "Web",
    items: ["HTML", "CSS", "JavaScript", "React", "Next.js", "Squarespace", "Responsive design", "SEO"],
  },
  {
    name: "AI",
    items: ["Claude Code", "Claude", "ChatGPT", "Runway", "Prompting", "AI integration"],
  },
  {
    name: "Growth",
    items: ["Landing pages", "CRO", "Meta ads", "Email marketing (Mailchimp, Brevo, ConvertKit)"],
  },
  {
    name: "Content",
    items: ["Social media", "Copywriting", "Short-form video", "Branding (Figma, Canva)"],
  },
  {
    name: "Languages",
    items: ["English (native)", "Italian (fluent)"],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28"
    >
      <SectionHeading id="skills-heading" label="Skills" title="Tools & skills." />

      <dl data-reveal className="mt-12 divide-y divide-white/[0.07] rounded-card border border-white/[0.07] bg-bg-light/50 px-6 shadow-soft sm:px-8">
        {groups.map((g) => (
          <div key={g.name} className="grid gap-3 py-6 md:grid-cols-[10rem_1fr] md:items-baseline md:gap-8">
            <dt className="text-sm font-bold uppercase tracking-[0.14em] text-secondary">{g.name}</dt>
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
    </section>
  );
}
