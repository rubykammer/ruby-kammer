import Image from "next/image";

type BrowserFrameProps = {
  src: string;
  alt: string;
  url: string;
  badge?: React.ReactNode; // shown over the top-right corner of the screenshot
  sizes?: string; // image widths; the default fits the two-column work grid
};

/** A simple browser window (three dots + address bar) around a screenshot. */
export default function BrowserFrame({
  src,
  alt,
  url,
  badge,
  sizes = "(min-width: 1152px) 528px, (min-width: 768px) 50vw, 100vw",
}: BrowserFrameProps) {
  const host = new URL(url).host.replace(/^www\./, "");

  return (
    <div className="overflow-hidden rounded-card bg-surface shadow-soft ring-1 ring-black/[0.06]">
      <div className="flex items-center gap-3 border-b border-black/[0.06] px-3.5 py-2.5" aria-hidden="true">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </div>
        <div className="flex min-w-0 flex-1 items-center gap-1.5 rounded-sm bg-white px-2.5 py-1 text-[0.7rem] text-surface-ink/60 ring-1 ring-black/[0.06]">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" className="shrink-0">
            <rect x="5" y="11" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="2.5" />
            <path d="M8 11V8a4 4 0 118 0v3" stroke="currentColor" strokeWidth="2.5" />
          </svg>
          <span className="truncate">{host}</span>
        </div>
      </div>
      <div className="relative">
        <Image
          src={src}
          alt={alt}
          width={1440}
          height={900}
          sizes={sizes}
          className="block h-auto w-full"
        />
        {badge && <div className="absolute right-3 top-3">{badge}</div>}
      </div>
    </div>
  );
}
