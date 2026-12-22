import type { CSSProperties } from "react";

/** [cx, cy, radius, seconds per pulse, delay] */
const NODES = [
  [85, 75, 3.5, 2.8, 0],
  [70, 115, 3, 3.4, 0.5],
  [78, 155, 3.5, 2.2, 1.1],
  [90, 195, 2.5, 3.8, 0.3],
  [105, 90, 2.5, 3.1, 1.8],
  [95, 135, 2, 2.6, 0.7],
  [100, 210, 2, 4.2, 2],
  [115, 170, 2.5, 2.9, 1.4],
  [215, 75, 3.5, 3.2, 0.4],
  [230, 115, 3, 2.5, 1.2],
  [222, 155, 3.5, 3.6, 0.8],
  [210, 195, 2.5, 2.3, 1.6],
  [195, 90, 2.5, 3, 0.2],
  [205, 135, 2, 3.9, 1],
  [200, 210, 2, 2.7, 2.2],
  [185, 170, 2.5, 3.3, 0.6],
  [150, 60, 4, 2, 0],
  [150, 110, 5, 2.4, 0.6],
  [150, 160, 4.5, 2.8, 1.2],
  [150, 210, 3.5, 3.2, 1.8],
  [150, 280, 4, 1.8, 0],
];

/** [cx, cy, radius, dx, dy, seconds, delay] */
const SPARKS = [
  [150, 35, 1.5, -20, -25, 2.5, 0],
  [150, 35, 1, 15, -30, 3, 0.8],
  [150, 35, 1.2, 0, -28, 2.8, 1.5],
  [50, 130, 1.2, -25, -10, 3.2, 0.3],
  [55, 100, 1, -28, -15, 2.6, 1.2],
  [60, 170, 1.3, -22, 8, 3.5, 2],
  [45, 145, 0.8, -30, 5, 2.9, 0.6],
  [250, 130, 1.2, 25, -10, 3.2, 0.5],
  [245, 100, 1, 28, -15, 2.6, 1.8],
  [240, 170, 1.3, 22, 8, 3.5, 1],
  [255, 145, 0.8, 30, 5, 2.9, 2.4],
  [150, 60, 1, -12, -20, 2.2, 0.4],
  [150, 60, 0.8, 14, -18, 2.7, 1.6],
  [150, 110, 1.2, -18, -12, 3.1, 0.9],
  [150, 110, 0.9, 16, 10, 2.4, 2.1],
  [150, 258, 1, -10, 20, 2.3, 0.7],
  [150, 258, 1.2, 12, 22, 2.8, 1.4],
  [150, 258, 0.8, 0, 25, 3.3, 2.5],
];

/** [x1, y1, x2, y2, stroke width, seconds, delay] */
const SIGNALS = [
  [85, 75, 150, 60, 2, 2.5, 0],
  [215, 75, 150, 60, 2, 2.5, 0.3],
  [70, 115, 150, 110, 2, 3, 0.8],
  [230, 115, 150, 110, 2, 3, 1.1],
  [78, 155, 150, 160, 2, 2.8, 1.6],
  [222, 155, 150, 160, 2, 2.8, 1.9],
  [90, 195, 150, 210, 2, 3.2, 2.4],
  [210, 195, 150, 210, 2, 3.2, 2.7],
  [85, 75, 115, 170, 1.5, 4, 0.5],
  [215, 75, 185, 170, 1.5, 4, 1.5],
  [105, 90, 150, 160, 1.5, 3.5, 2],
  [195, 90, 150, 160, 1.5, 3.5, 3],
];

/** Folds of the brain, grouped by [stroke width, opacity]. */
const FOLDS: [number, number, string[]][] = [
  [1.3, 0.75, [
    "M68 80 Q90 68 110 80 Q128 92 135 110",
    "M58 115 Q82 100 105 115 Q125 130 132 150",
    "M62 155 Q85 140 108 155 Q128 168 135 185",
    "M232 80 Q210 68 190 80 Q172 92 165 110",
    "M242 115 Q218 100 195 115 Q175 130 168 150",
    "M238 155 Q215 140 192 155 Q172 168 165 185",
  ]],
  [1.3, 0.6, [
    "M72 195 Q92 182 112 195 Q130 208 138 225",
    "M228 195 Q208 182 188 195 Q170 208 162 225",
  ]],
  [1, 0.4, [
    "M75 95 Q88 88 100 95",
    "M65 135 Q80 128 95 135",
    "M70 175 Q85 168 100 175",
    "M225 95 Q212 88 200 95",
    "M235 135 Q220 128 205 135",
    "M230 175 Q215 168 200 175",
  ]],
];

const OUTLINE = [
  "M150 35 C120 35 95 45 78 62 C60 80 50 105 50 130 C50 148 55 165 65 178 C58 190 54 203 58 216 C62 232 78 245 100 252 C112 256 128 258 150 258",
  "M150 35 C180 35 205 45 222 62 C240 80 250 105 250 130 C250 148 245 165 235 178 C242 190 246 203 242 216 C238 232 222 245 200 252 C188 256 172 258 150 258",
];

const COLOR = "hsl(var(--primary))";
const vars = (values: Record<string, string>) => values as CSSProperties;
const layer = { viewBox: "0 0 300 300", fill: "none", xmlns: "http://www.w3.org/2000/svg", className: "absolute inset-0 w-full h-full overflow-visible" };

/**
 * Animated brain. It is drawn in layers so that it stays smooth at any size: blur filters are only used
 * in the two layers whose drawing never changes, and everything that moves glows with a gradient instead.
 */
const BrainVector = ({ className = "" }: { className?: string }) => (
  <div className={`relative ${className}`} aria-hidden="true">
    {/* Still drawing: painted once. */}
    <svg {...layer}>
      <defs>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <radialGradient id="brainAmbient">
          <stop offset="0" stopColor={COLOR} stopOpacity="0.16" />
          <stop offset="0.7" stopColor={COLOR} stopOpacity="0.12" />
          <stop offset="1" stopColor={COLOR} stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="150" cy="140" rx="106" ry="101" fill="url(#brainAmbient)" />
      <g stroke={COLOR} strokeLinecap="round" filter="url(#glow)">
        {FOLDS.map(([width, opacity, paths]) => (
          <g key={`${width}-${opacity}`} strokeWidth={width} opacity={opacity}>
            {paths.map((d) => (
              <path key={d} d={d} />
            ))}
          </g>
        ))}
        {/* Brainstem and tiny sparks at the top */}
        <path d="M150 258 L150 275 M142 268 L158 268" strokeWidth="1.8" />
        <path d="M130 50 L132 45 L128 48 L131 43 M170 50 L168 45 L172 48 L169 43" strokeWidth="0.8" opacity="0.5" />
      </g>
      {SIGNALS.map(([x1, y1, x2, y2, width]) => (
        <line key={`${x1}-${y1}-${x2}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke={COLOR} strokeWidth={width / 4} opacity="0.2" />
      ))}
    </svg>

    {/* Outline: the browser fades the finished picture, without painting it again. */}
    <svg {...layer} className={`${layer.className} animate-pulse will-change-[opacity]`} style={{ animationDuration: "5s" }}>
      <g stroke={COLOR} strokeWidth="1.8" strokeLinecap="round" filter="url(#glow)">
        {OUTLINE.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
    </svg>

    {/* Everything that moves. No filters here. */}
    <svg {...layer}>
      <defs>
        <radialGradient id="brainHalo">
          <stop offset="0" stopColor={COLOR} stopOpacity="0.75" />
          <stop offset="0.35" stopColor={COLOR} stopOpacity="0.35" />
          <stop offset="1" stopColor={COLOR} stopOpacity="0" />
        </radialGradient>
        <style>{`
          @keyframes nodePulse {
            0%, 100% { opacity: 0.6; transform: scale(1); }
            50% { opacity: 1; transform: scale(1.4); }
          }
          .node-pulse {
            transform-box: fill-box;
            transform-origin: center;
            animation: nodePulse var(--duration) ease-in-out var(--delay) infinite;
          }
          @keyframes sparkFloat {
            0% { opacity: 0; transform: translate(0, 0) scale(1); }
            15% { opacity: 1; }
            100% { opacity: 0; transform: translate(var(--dx), var(--dy)) scale(0); }
          }
          .spark {
            animation: sparkFloat var(--duration) ease-out var(--delay) infinite;
          }
          @keyframes signalTravel {
            0% { stroke-dashoffset: 100; opacity: 0; }
            10% { opacity: 1; }
            90% { opacity: 1; }
            100% { stroke-dashoffset: 0; opacity: 0; }
          }
          .signal-line {
            stroke-dasharray: 8 92;
            stroke-dashoffset: 100;
            animation: signalTravel var(--duration) ease-in-out var(--delay) infinite;
          }
        `}</style>
      </defs>
      {SIGNALS.map(([x1, y1, x2, y2, width, duration, delay]) => (
        <g key={`${x1}-${y1}-${x2}`} stroke={COLOR} strokeLinecap="round" style={vars({ "--duration": `${duration}s`, "--delay": `${delay}s` })}>
          <line x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth={width * 3} strokeOpacity="0.25" className="signal-line" />
          <line x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth={width * 0.8} className="signal-line" />
        </g>
      ))}
      {NODES.map(([cx, cy, r, duration, delay]) => (
        <g key={`${cx}-${cy}`} className="node-pulse" style={vars({ "--duration": `${duration}s`, "--delay": `${delay}s` })}>
          <circle cx={cx} cy={cy} r={r * 3.6} fill="url(#brainHalo)" />
          <circle cx={cx} cy={cy} r={r} fill={COLOR} />
        </g>
      ))}
      {SPARKS.map(([cx, cy, r, dx, dy, duration, delay], i) => (
        <g
          key={i}
          className="spark"
          style={vars({ "--dx": `${dx}px`, "--dy": `${dy}px`, "--duration": `${duration}s`, "--delay": `${delay}s`, transformOrigin: `${cx}px ${cy}px` })}
        >
          <circle cx={cx} cy={cy} r={r * 4} fill="url(#brainHalo)" />
          <circle cx={cx} cy={cy} r={r} fill={COLOR} />
        </g>
      ))}
    </svg>
  </div>
);

export default BrainVector;
