type PillProps = {
  children: React.ReactNode;
  className?: string;
};

/** Small uppercase label with a coloured dot. */
export default function Pill({ children, className = "" }: PillProps) {
  return (
    <span
      className={`inline-flex w-fit items-center gap-2 rounded-full border border-secondary/25 bg-secondary/[0.06] px-3.5 py-1.5 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-ink-soft sm:text-xs ${className}`}
    >
      <span className="h-2 w-2 shrink-0 rounded-full bg-secondary" aria-hidden="true" />
      {children}
    </span>
  );
}
