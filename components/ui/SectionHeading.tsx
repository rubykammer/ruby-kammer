type SectionHeadingProps = {
  id: string; // id for the <h2>, used by aria-labelledby on the section
  title: React.ReactNode;
  intro?: React.ReactNode;
};

/** Section title and optional intro, left-aligned like the body text. */
export default function SectionHeading({ id, title, intro }: SectionHeadingProps) {
  return (
    <div className="max-w-3xl">
      <h2 id={id} className="text-[2rem] sm:text-5xl">
        {title}
      </h2>
      {intro && <p className="mt-5 max-w-2xl text-lg text-ink-soft">{intro}</p>}
    </div>
  );
}
