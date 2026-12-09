import Pill from "@/components/ui/Pill";

type SectionHeadingProps = {
  id: string; // id for the <h2>, used by aria-labelledby on the section
  label: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
};

/** Pill label + H2 + optional intro, shared by every section. */
export default function SectionHeading({ id, label, title, intro }: SectionHeadingProps) {
  return (
    <div className="max-w-3xl" data-reveal>
      <Pill>{label}</Pill>
      <h2 id={id} className="mt-5 text-4xl sm:text-5xl">
        {title}
      </h2>
      {intro && <p className="mt-5 text-lg text-ink-soft">{intro}</p>}
    </div>
  );
}
