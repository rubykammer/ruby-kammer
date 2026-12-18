import SectionHeading from "@/components/ui/SectionHeading";
import Tag from "@/components/ui/Tag";
import Rich from "@/components/ui/Rich";
import type { Dictionary } from "@/content/i18n/en";

export default function Skills({ t }: { t: Dictionary }) {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="mx-auto max-w-6xl px-5 sm:px-8">
      <div className="border-t border-hairline py-20 sm:py-28">
        <SectionHeading
          id="skills-heading"
          label={t.skills.label}
          title={<Rich text={t.skills.title} />}
        />

        {/* Hairline-ruled rows, group names in the display face */}
        <dl data-reveal-children className="mt-14 divide-y divide-hairline border-y border-hairline">
          {t.skills.groups.map((g) => (
            <div key={g.name} className="grid gap-3 py-6 md:grid-cols-[12rem_1fr] md:items-center md:gap-8">
              <dt className="font-display text-xl leading-none text-ink">{g.name}</dt>
              <dd>
                <ul className="flex flex-wrap gap-2" aria-label={t.a11y.skills.replace("{name}", g.name)}>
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
