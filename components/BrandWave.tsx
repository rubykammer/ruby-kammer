/**
 * The brand wave for the rust cards, drawn in SVG (no image files, no filters).
 *
 * A dotted white line (the first sketch of an idea) above five thin, parallel lines in
 * the brand colours (the same idea, taken on board and refined): a "second take".
 * Kept quiet on purpose: thin lines that stay the same weight at every screen size,
 * in the lower part of the card, clear of the text. Decorative only.
 */

// One gentle wave across a wide, short box; every line is this path moved down.
const wave = "M0 190C220 190 360 80 620 90S980 200 1200 140";

const lines = ["#ffffff", "#c4b5fd", "#93c5fd", "#f9a8d4", "#fde68a"];
const STEP = 16; // gap between lines, in drawing units

export default function BrandWave({ className = "" }: { className?: string }) {
  return (
    <div className={className} aria-hidden="true">
      {/* "none" stretches the wave to the card; non-scaling strokes keep the lines thin */}
      <svg viewBox="0 0 1200 300" preserveAspectRatio="none" focusable="false" className="absolute inset-0 h-full w-full">
        <g fill="none" vectorEffect="non-scaling-stroke">
          {/* first take: a loose dotted sketch of the line */}
          <path
            d={wave}
            stroke="#ffffff"
            strokeWidth="1.5"
            strokeDasharray="1 9"
            strokeLinecap="round"
            opacity="0.55"
            vectorEffect="non-scaling-stroke"
            transform="translate(0 -34)"
          />
          {/* second take: the same line, refined into the brand colours */}
          {lines.map((colour, i) => (
            <path
              key={colour}
              d={wave}
              stroke={colour}
              strokeWidth="3"
              opacity={i === 0 ? 0.9 : 0.85}
              vectorEffect="non-scaling-stroke"
              transform={`translate(0 ${i * STEP})`}
            />
          ))}
        </g>
      </svg>
    </div>
  );
}
