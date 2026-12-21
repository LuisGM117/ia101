/* Animated characters and story blocks: people, robots, chat bubbles and timelines. */
import type { ReactNode } from "react";
import { m } from "motion/react";
import type { LucideIcon } from "lucide-react";
import { useDeck } from "./context";
import { EASE_OUT, INK, SPRING } from "./theme";
import { DrawLine, IconBadge } from "./primitives";

/** Blinking eyes shared by people and robots. */
function Eyes({ x, y, gap, r, color, delay }: { x: number; y: number; gap: number; r: number; color: string; delay: number }) {
  const { reduced } = useDeck();
  return (
    <m.g
      animate={reduced ? undefined : { scaleY: [1, 1, 0.1, 1] }}
      transition={{ duration: 3.6, times: [0, 0.9, 0.95, 1], repeat: Infinity, delay: delay + 0.8 }}
    >
      <circle cx={x - gap} cy={y} r={r} fill={color} />
      <circle cx={x + gap} cy={y} r={r} fill={color} />
    </m.g>
  );
}

/** Head-and-shoulders person. (x, y) is the center of the face. */
export function Person({
  x,
  y,
  s = 1,
  color = "hsl(205,55%,45%)",
  hair = "hsl(25,30%,22%)",
  delay = 0,
  children,
}: {
  x: number;
  y: number;
  s?: number;
  color?: string;
  hair?: string;
  delay?: number;
  children?: ReactNode;
}) {
  const { reduced } = useDeck();
  return (
    <m.g initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ ...SPRING, delay }}>
      <m.g animate={reduced ? undefined : { y: [0, -2, 0] }} transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut", delay }}>
        <path
          d={`M${x - 32 * s},${y + 52 * s} C${x - 32 * s},${y + 26 * s} ${x - 18 * s},${y + 18 * s} ${x},${y + 18 * s} C${x + 18 * s},${y + 18 * s} ${x + 32 * s},${y + 26 * s} ${x + 32 * s},${y + 52 * s} Z`}
          fill={color}
        />
        <circle cx={x} cy={y} r={17 * s} fill="hsl(28,40%,72%)" />
        <path d={`M${x - 17 * s},${y - 2 * s} C${x - 18 * s},${y - 22 * s} ${x + 18 * s},${y - 22 * s} ${x + 17 * s},${y - 2 * s} C${x + 10 * s},${y - 12 * s} ${x - 10 * s},${y - 12 * s} ${x - 17 * s},${y - 2 * s} Z`} fill={hair} />
        <Eyes x={x} y={y + 2 * s} gap={6 * s} r={1.8 * s} color="hsl(220,30%,15%)" delay={delay} />
        <path d={`M${x - 5 * s},${y + 9 * s} Q${x},${y + 12 * s} ${x + 5 * s},${y + 9 * s}`} stroke="hsl(10,35%,40%)" strokeWidth={1.4 * s} fill="none" strokeLinecap="round" />
        {children}
      </m.g>
    </m.g>
  );
}

/** Friendly robot with glowing eyes and a blinking antenna. (x, y) is the center of the face. */
export function Robot({ x, y, s = 1, color, delay = 0 }: { x: number; y: number; s?: number; color?: string; delay?: number }) {
  const { tone, reduced, ids } = useDeck();
  const c = color ?? tone(62);
  return (
    <m.g initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ ...SPRING, delay }}>
      <m.g animate={reduced ? undefined : { y: [0, -2.5, 0] }} transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut", delay }}>
        <line x1={x} y1={y - 18 * s} x2={x} y2={y - 30 * s} stroke={c} strokeWidth={2 * s} />
        <m.circle
          cx={x}
          cy={y - 32 * s}
          r={3.5 * s}
          fill={c}
          filter={`url(#${ids.glow})`}
          animate={reduced ? undefined : { opacity: [1, 0.3, 1] }}
          transition={{ duration: 1.4, repeat: Infinity, delay }}
        />
        <rect x={x - 30 * s} y={y + 22 * s} width={60 * s} height={30 * s} rx={8 * s} fill={INK.panelHi} stroke={c} strokeWidth={1.5 * s} />
        <m.circle
          cx={x}
          cy={y + 36 * s}
          r={4 * s}
          fill={c}
          animate={reduced ? undefined : { opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2, repeat: Infinity, delay: delay + 0.3 }}
        />
        <rect x={x - 20 * s} y={y - 18 * s} width={40 * s} height={34 * s} rx={9 * s} fill={INK.panel} stroke={c} strokeWidth={2 * s} />
        <Eyes x={x} y={y - 3 * s} gap={8 * s} r={3.6 * s} color={c} delay={delay} />
        <line x1={x - 7 * s} y1={y + 8 * s} x2={x + 7 * s} y2={y + 8 * s} stroke={c} strokeWidth={1.6 * s} strokeLinecap="round" />
      </m.g>
    </m.g>
  );
}

/** Chat bubble that shows a typing indicator, then its text. `x` is the tail side edge. */
export function ChatBubble({
  x,
  y,
  w,
  text,
  color,
  side = "left",
  delay = 0,
  fontSize = 13,
}: {
  x: number;
  y: number;
  w: number;
  text: string;
  color: string;
  side?: "left" | "right";
  delay?: number;
  fontSize?: number;
}) {
  const { reduced } = useDeck();
  const left = side === "left" ? x : x - w;
  const cx = left + w / 2;
  const tail =
    side === "left"
      ? `M${x + 10},${y + 30} L${x - 2},${y + 42} L${x + 22},${y + 30} Z`
      : `M${x - 10},${y + 30} L${x + 2},${y + 42} L${x - 22},${y + 30} Z`;
  return (
    <m.g
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ ...SPRING, delay }}
      style={{ transformOrigin: side === "left" ? "0% 100%" : "100% 100%" }}
    >
      <rect x={left} y={y} width={w} height={34} rx={14} fill={color} />
      <path d={tail} fill={color} />
      {!reduced && (
        <m.g initial={{ opacity: 1 }} animate={{ opacity: 0 }} transition={{ delay: delay + 0.7, duration: 0.15 }}>
          {[0, 1, 2].map((i) => (
            <m.circle
              key={i}
              cx={cx - 10 + i * 10}
              cy={y + 17}
              r="3"
              fill="hsla(0,0%,100%,0.85)"
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.12 }}
            />
          ))}
        </m.g>
      )}
      <m.text
        x={cx}
        y={y + 22}
        textAnchor="middle"
        fill="hsl(0,0%,97%)"
        fontSize={fontSize}
        fontWeight="500"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: reduced ? delay : delay + 0.8, duration: 0.3 }}
      >
        {text}
      </m.text>
    </m.g>
  );
}

export interface TimelineItem {
  year: string;
  title: string;
  desc?: string;
  color?: string;
  icon?: LucideIcon;
}

/** Vertical timeline: the line draws itself and each milestone pops in. */
export function Timeline({
  items,
  x = 120,
  y = 104,
  dy = 66,
  delay = 0,
  stagger = 0.28,
  titleSize = 15,
}: {
  items: TimelineItem[];
  x?: number;
  y?: number;
  dy?: number;
  delay?: number;
  stagger?: number;
  titleSize?: number;
}) {
  const { tone, reduced } = useDeck();
  const lastY = y + (items.length - 1) * dy;
  return (
    <g>
      <DrawLine x1={x} y1={y - 10} x2={x} y2={lastY + 10} stroke={tone(35)} strokeWidth="2.5" delay={delay} duration={items.length * stagger + 0.4} />
      {items.map((item, i) => {
        const d = delay + 0.2 + i * stagger;
        const cy = y + i * dy;
        const c = item.color ?? tone(62);
        return (
          <g key={i}>
            {!reduced && (
              <m.circle
                cx={x}
                cy={cy}
                r="7"
                fill="none"
                stroke={c}
                initial={{ opacity: 0 }}
                animate={{ opacity: [0.8, 0], scale: [1, 2.4] }}
                transition={{ duration: 1.2, delay: d + 0.2, ease: "easeOut" }}
              />
            )}
            <m.circle cx={x} cy={cy} r="7" fill={c} stroke={INK.bg} strokeWidth="3" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ ...SPRING, delay: d }} />
            <m.g initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: d + 0.05, ease: EASE_OUT }}>
              <text x={x + 26} y={cy + 5} fill={c} fontSize="14" fontWeight="800">
                {item.year}
              </text>
              {item.icon && <IconBadge icon={item.icon} x={x + 102} y={cy} size={28} color={c} delay={d + 0.1} ripple={false} />}
              <text x={x + (item.icon ? 126 : 96)} y={cy + 5} fill={INK.text} fontSize={titleSize} fontWeight="700">
                {item.title}
              </text>
              {item.desc && (
                <text x={x + (item.icon ? 126 : 96)} y={cy + 24} fill={INK.muted} fontSize="12.5">
                  {item.desc}
                </text>
              )}
            </m.g>
          </g>
        );
      })}
    </g>
  );
}

/** Gentle snowfall across the whole slide (skipped with reduced motion). */
export function Snowfall({ count = 26, color = "hsla(200,80%,90%,0.7)", delay = 0 }: { count?: number; color?: string; delay?: number }) {
  const { reduced } = useDeck();
  if (reduced) return null;
  return (
    <g pointerEvents="none">
      {Array.from({ length: count }).map((_, i) => {
        // Deterministic pseudo-random spread so every render looks the same
        const x = (i * 157) % 800;
        const r = 1.2 + ((i * 7) % 5) * 0.45;
        const dur = 7 + ((i * 13) % 7);
        const drift = ((i % 2 ? 1 : -1) * (10 + ((i * 11) % 24)));
        return (
          <m.circle
            key={i}
            cx={x}
            cy={-10}
            r={r}
            fill={color}
            initial={{ y: 0, x: 0, opacity: 0 }}
            animate={{ y: [0, 530], x: [0, drift, 0], opacity: [0, 1, 1, 0] }}
            transition={{ duration: dur, repeat: Infinity, ease: "linear", delay: delay + ((i * 0.37) % dur) }}
          />
        );
      })}
    </g>
  );
}
