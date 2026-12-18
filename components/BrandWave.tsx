/**
 * The brand wave for the rust cards, drawn in SVG (no image files, no filters).
 *
 * A thin dashed white line (the first sketch of an idea) sits above a set of clean,
 * flat bands in the brand colours (the same idea, taken on board and refined): a
 * "second take". Flat fills only, so it is crisp and quick to draw on phones.
 * Decorative only.
 */

// One gentle wave; every band is this path moved down, so they stay parallel.
const wave = "M-60 400C160 400 300 220 560 230S920 410 1260 290";

// Top to bottom. Each band is drawn a little thinner than the step, leaving a hairline of rust between.
const bands = ["#ffffff", "#c4b5fd", "#93c5fd", "#f9a8d4", "#fde68a"];
const STEP = 22;
const WIDTH = 16;

export default function BrandWave({ className = "" }: { className?: string }) {
  return (
    <div className={className} aria-hidden="true">
      <svg
        viewBox="0 0 1200 560"
        preserveAspectRatio="xMidYMax slice"
        focusable="false"
        className="absolute inset-0 h-full w-full"
      >
        <g fill="none">
          {/* first take: a loose dashed sketch of the line */}
          <path
            d={wave}
            stroke="#ffffff"
            strokeWidth="2"
            strokeDasharray="2 12"
            strokeLinecap="round"
            opacity="0.7"
            transform="translate(0 -48)"
          />
          {/* second take: the same line, refined into the brand colours */}
          {bands.map((colour, i) => (
            <path key={colour} d={wave} stroke={colour} strokeWidth={WIDTH} transform={`translate(0 ${i * STEP})`} />
          ))}
        </g>
      </svg>
    </div>
  );
}
