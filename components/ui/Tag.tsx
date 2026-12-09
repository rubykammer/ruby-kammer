export default function Tag({ children }: { children: React.ReactNode }) {
  return (
    <li className="rounded-full border border-secondary/25 bg-secondary/[0.06] px-2.5 py-1 text-xs font-bold text-ink-soft">
      {children}
    </li>
  );
}
