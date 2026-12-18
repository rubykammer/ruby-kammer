import SectionHeading from "@/components/ui/SectionHeading";
import type { Dictionary } from "@/content/i18n/en";

export default function Process({ t }: { t: Dictionary }) {
  return (
    <section id="process" aria-labelledby="process-heading" className="mx-auto max-w-6xl px-5 sm:px-8">
      <div className="border-t border-hairline py-20 sm:py-28">
        <SectionHeading id="process-heading" title={t.process.title} />

        {/* A plain numbered list: number and title on one line, the detail underneath */}
        <ol className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2">
          {t.process.steps.map((s, i) => (
            <li key={s.title} className="border-t border-hairline pt-6">
              <h3 className="text-xl">
                <span className="mr-3 text-ink-muted">{i + 1}.</span>
                {s.title}
              </h3>
              <p className="mt-2 max-w-md text-ink-soft">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
