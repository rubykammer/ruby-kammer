type SectionHeadingProps = {
  id: string; // id for the <h2>, used by aria-labelledby on the section
  label: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  align?: "center" | "left";
};

/**
 * Small uppercase label + large serif H2 + optional intro, shared by every section.
 * Centred, no box; the label in soft peach and any <em> in iridescent text.
 */
export default function SectionHeading({ id, label, title, intro, align = "center" }: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <div className={centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"} data-reveal-children>
      <p className="text-xs font-bold uppercase tracking-[0.22em] text-secondary">{label}</p>
      <h2 id={id} className="mt-4 text-[2rem] sm:text-5xl">
        {title}
      </h2>
      {intro && <p className={`mt-5 text-lg text-ink-soft ${centered ? "mx-auto max-w-2xl" : ""}`}>{intro}</p>}
    </div>
  );
}
