type SectionHeadingProps = {
  id: string; // id for the heading, used by aria-labelledby on the section
  title: React.ReactNode;
  intro?: React.ReactNode;
  /** 1 when the section opens its own page (that page's only <h1>), 2 inside a longer page */
  level?: 1 | 2;
};

/** Section title and optional intro, left-aligned like the body text. */
export default function SectionHeading({ id, title, intro, level = 2 }: SectionHeadingProps) {
  const Heading = level === 1 ? "h1" : "h2";
  return (
    <div className="max-w-3xl">
      <Heading id={id} className="text-[2rem] sm:text-5xl">
        {title}
      </Heading>
      {intro && <p className="mt-5 max-w-2xl text-lg text-ink-soft">{intro}</p>}
    </div>
  );
}
