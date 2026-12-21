/* Structured list blocks: numbered steps and icon card grids. Coordinates are in the 800x500 slide space. */
import { m } from "motion/react";
import type { LucideIcon } from "lucide-react";
import { useDeck } from "./context";
import { INK, SPRING } from "./theme";
import { Card, DrawLine, FadeText, IconBadge } from "./primitives";
import { wrapWords } from "./text";

export interface StepItem {
  icon: LucideIcon;
  text: string;
}

/** Numbered vertical steps joined by a dashed line; a glowing frame then walks through them in order. */
export function NumberedSteps({
  items,
  x = 40,
  y = 84,
  w = 520,
  h = 52,
  dy = 68,
  delay = 0.2,
  stagger = 0.22,
  fontSize = 13.5,
  walk = true,
}: {
  items: StepItem[];
  x?: number;
  y?: number;
  w?: number;
  h?: number;
  dy?: number;
  delay?: number;
  stagger?: number;
  fontSize?: number;
  walk?: boolean;
}) {
  const { tone, reduced, ids } = useDeck();
  const c = tone(66);
  const n = items.length;
  const ys = items.map((_, i) => y + i * dy);
  // Hold on each row, then glide to the next one.
  const frames = ys.flatMap((v) => [v - ys[0], v - ys[0]]);
  const times = frames.map((_, k) => k / (frames.length - 1));
  const walkStart = delay + n * stagger + 0.6;
  const walkDur = n * 1.5;
  return (
    <g>
      {n > 1 && (
        <DrawLine
          x1={x + 28}
          y1={ys[0] + h / 2}
          x2={x + 28}
          y2={ys[n - 1] + h / 2}
          stroke={tone(32)}
          strokeWidth="2"
          strokeDasharray="3 5"
          delay={delay}
          duration={n * stagger + 0.3}
        />
      )}
      {items.map((s, i) => {
        const d = delay + i * stagger;
        const cy = ys[i] + h / 2;
        return (
          <g key={i}>
            <Card x={x} y={ys[i]} w={w} h={h} r={12} delay={d} stroke={tone(28)} fill={tone(5)} />
            <m.g initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ ...SPRING, delay: d + 0.1 }} style={{ transformOrigin: "50% 50%" }}>
              <circle cx={x + 28} cy={cy} r="15" fill={tone(14)} stroke={c} strokeWidth="1.5" />
              <text x={x + 28} y={cy + 5} textAnchor="middle" fill={c} fontSize="13.5" fontWeight="900">
                {i + 1}
              </text>
            </m.g>
            <IconBadge icon={s.icon} x={x + 66} y={cy} size={28} color={c} delay={d + 0.15} ripple={false} />
            <FadeText x={x + 92} y={cy + fontSize * 0.35} fill={INK.text} fontSize={fontSize} delay={d + 0.2}>
              {s.text}
            </FadeText>
          </g>
        );
      })}
      {walk && !reduced && n > 1 && (
        <m.rect
          x={x}
          y={ys[0]}
          width={w}
          height={h}
          rx={12}
          fill="none"
          stroke={c}
          strokeWidth="2"
          filter={`url(#${ids.glow})`}
          initial={{ y: 0, opacity: 0 }}
          animate={{ y: frames, opacity: [0, 1, 1, 0] }}
          transition={{
            y: { duration: walkDur, times, repeat: Infinity, ease: "easeInOut", delay: walkStart },
            opacity: { duration: walkDur, times: [0, 0.04, 0.96, 1], repeat: Infinity, delay: walkStart },
          }}
        />
      )}
    </g>
  );
}

export interface GridItem {
  icon: LucideIcon;
  text: string;
  title?: string;
  color?: string;
}

/** Grid of cards, each with an icon badge, an optional bold title and wrapped text. */
export function IconCardGrid({
  items,
  cols = 2,
  x = 50,
  y = 84,
  w = 340,
  h = 104,
  gapX = 20,
  gapY = 14,
  delay = 0.2,
  stagger = 0.14,
  wrap,
  fontSize = 13.5,
}: {
  items: GridItem[];
  cols?: number;
  x?: number;
  y?: number;
  w?: number;
  h?: number;
  gapX?: number;
  gapY?: number;
  delay?: number;
  stagger?: number;
  /** Maximum characters per text line (default: what fits the card in the monospace lesson font). */
  wrap?: number;
  fontSize?: number;
}) {
  const { tone } = useDeck();
  const lh = fontSize * 1.4;
  const maxChars = wrap ?? Math.floor((w - 92) / (fontSize * 0.6));
  return (
    <g>
      {items.map((it, i) => {
        const left = x + (i % cols) * (w + gapX);
        const top = y + Math.floor(i / cols) * (h + gapY);
        const d = delay + i * stagger;
        const color = it.color ?? tone(62);
        const lines = wrapWords(it.text, maxChars);
        const titleH = it.title ? lh + 2 : 0;
        const first = top + h / 2 - (titleH + lines.length * lh) / 2 + fontSize * 0.95;
        return (
          <g key={i}>
            <Card x={left} y={top} w={w} h={h} r={14} delay={d} stroke={tone(26)} />
            <IconBadge icon={it.icon} x={left + 40} y={top + h / 2} size={44} color={color} delay={d + 0.1} ripple={false} />
            {it.title && (
              <FadeText x={left + 78} y={first} fill={color} fontSize={fontSize + 1} fontWeight="800" delay={d + 0.15}>
                {it.title}
              </FadeText>
            )}
            {lines.map((ln, k) => (
              <FadeText key={k} x={left + 78} y={first + titleH + k * lh} fill={INK.body} fontSize={fontSize} delay={d + 0.2 + k * 0.05}>
                {ln}
              </FadeText>
            ))}
          </g>
        );
      })}
    </g>
  );
}
