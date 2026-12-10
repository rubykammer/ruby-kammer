/**
 * An iridescent glass ribbon for the brand cards, drawn in SVG (no image files).
 *
 * Two layers, for speed: a soft layer (out-of-focus ribbon, light spots and the ribbon's
 * glow) blurred with a CSS filter, which the graphics chip handles, and a sharp layer on
 * top: a faint see-through body with rainbow colour and thin white highlights along its
 * edges, the way light catches clear glass. No SVG filters or blend modes: those are slow
 * to draw on phones. Decorative only.
 */

const front = "M-60 470C120 250 260 130 470 150S820 300 930 400 1120 560 1260 470";
const back = "M-80 560C180 430 330 520 560 470S900 380 1280 520";

const svgProps = {
  viewBox: "0 0 1200 560",
  preserveAspectRatio: "xMidYMax slice",
  "aria-hidden": true,
  focusable: false,
  className: "absolute inset-0 h-full w-full",
} as const;

function Rainbow({ id }: { id: string }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2="1" y2="0.25">
      <stop offset="0" stopColor="#f0abfc" />
      <stop offset="0.18" stopColor="#c4b5fd" />
      <stop offset="0.36" stopColor="#93c5fd" />
      <stop offset="0.5" stopColor="#ffffff" />
      <stop offset="0.62" stopColor="#a78bfa" />
      <stop offset="0.78" stopColor="#f9a8d4" />
      <stop offset="0.9" stopColor="#fde68a" />
      <stop offset="1" stopColor="#bbf7d0" />
    </linearGradient>
  );
}

// `id` keeps the gradient ids unique when the ribbon appears more than once.
export default function GlassRibbon({ className = "", id = "ribbon" }: { className?: string; id?: string }) {
  const softId = `${id}-iri-soft`;
  const sharpId = `${id}-iri`;
  const iri = `url(#${sharpId})`;

  return (
    <div className={className} aria-hidden="true">
      {/* soft layer: blurred as a whole by CSS */}
      <svg {...svgProps} style={{ filter: "blur(12px)" }}>
        <defs>
          <Rainbow id={softId} />
        </defs>
        <g fill="none" strokeLinecap="round">
          <circle cx="1060" cy="330" r="60" fill="#fff" opacity="0.09" />
          <circle cx="300" cy="420" r="30" fill="#fff" opacity="0.1" />
          <path d={back} stroke={`url(#${softId})`} strokeWidth="56" opacity="0.45" />
          <path d={front} stroke={`url(#${softId})`} strokeWidth="96" opacity="0.3" />
        </g>
      </svg>

      {/* sharp layer */}
      <svg {...svgProps}>
        <defs>
          <Rainbow id={sharpId} />
        </defs>
        <g fill="none" strokeLinecap="round">
          {/* faint see-through body, colour gathering at the edges */}
          <path d={front} stroke={iri} strokeWidth="60" opacity="0.16" />
          <path d={front} stroke={iri} strokeWidth="14" opacity="0.35" transform="translate(0 -22)" />
          <path d={front} stroke={iri} strokeWidth="9" opacity="0.75" transform="translate(0 -22)" />
          <path d={front} stroke={iri} strokeWidth="12" opacity="0.3" transform="translate(0 21)" />
          <path d={front} stroke={iri} strokeWidth="7" opacity="0.6" transform="translate(0 21)" />
          <path d={front} stroke={iri} strokeWidth="6" opacity="0.35" transform="translate(0 4)" />

          {/* white edge highlights */}
          <path d={front} stroke="#fff" strokeWidth="2.5" opacity="0.95" transform="translate(0 -29)" />
          <path d={front} stroke="#fff" strokeWidth="1.5" opacity="0.6" transform="translate(0 -12)" />
          <path d={front} stroke="#fff" strokeWidth="2" opacity="0.6" transform="translate(0 28)" />
        </g>
      </svg>
    </div>
  );
}
