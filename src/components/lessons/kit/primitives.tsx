/* Reusable animated SVG building blocks for lessons. All coordinates are in the 800x500 slide space. */
import { useEffect, useState, type ReactNode, type SVGProps } from "react";
import { animate, m, paced } from "./motion";
import type { LucideIcon } from "lucide-react";
import { useDeck } from "./context";
import { EASE_OUT, INK, SPRING } from "./theme";

type TextProps = Omit<SVGProps<SVGTextElement>, "ref" | "children">;

/* ───────────────────────── Text ───────────────────────── */

/** Slide heading with the accent gradient and an underline that draws itself. */
export function SlideTitle({ children, sub }: { children: ReactNode; sub?: ReactNode }) {
  const { ids, tone } = useDeck();
  return (
    <g>
      <m.text
        x="400"
        y="44"
        textAnchor="middle"
        fill={`url(#${ids.grad})`}
        fontSize="24"
        fontWeight="800"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE_OUT }}
      >
        {children}
      </m.text>
      <m.line
        x1="360"
        y1="56"
        x2="440"
        y2="56"
        stroke={tone(60)}
        strokeWidth="2.5"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.25, ease: EASE_OUT }}
      />
      {sub && (
        <m.text
          x="400"
          y="80"
          textAnchor="middle"
          fill={INK.muted}
          fontSize="14"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.35 }}
        >
          {sub}
        </m.text>
      )}
    </g>
  );
}

/** Text that fades and slides into place. */
export function FadeText({
  delay = 0,
  from = 8,
  children,
  ...rest
}: TextProps & { delay?: number; from?: number; children: ReactNode }) {
  return (
    <m.text
      {...(rest as object)}
      initial={{ opacity: 0, y: from }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay, ease: EASE_OUT }}
    >
      {children}
    </m.text>
  );
}

/** Number that counts from `from` to `to`. */
export function CountUp({
  to,
  from = 0,
  delay = 0,
  duration = 1.2,
  decimals = 0,
  prefix = "",
  suffix = "",
  inline = false,
  grouping = false,
  ...rest
}: TextProps & {
  to: number;
  from?: number;
  delay?: number;
  duration?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  /** Render as a <tspan> so the number can sit inside a sentence. */
  inline?: boolean;
  /** Separate thousands with commas (1,800). */
  grouping?: boolean;
}) {
  const { reduced } = useDeck();
  const [value, setValue] = useState(reduced ? to : from);
  useEffect(() => {
    if (reduced) {
      setValue(to);
      return;
    }
    const controls = animate(from, to, { delay, duration, ease: EASE_OUT, onUpdate: setValue });
    return () => controls.stop();
  }, [from, to, delay, duration, reduced]);
  const number = grouping
    ? value.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
    : value.toFixed(decimals);
  const content = `${prefix}${number}${suffix}`;
  return inline ? <tspan {...(rest as SVGProps<SVGTSpanElement>)}>{content}</tspan> : <text {...rest}>{content}</text>;
}

/** Text that types itself character by character. */
export function Typewriter({ text, delay = 0, speed = 28, ...rest }: TextProps & { text: string; delay?: number; speed?: number }) {
  const { reduced } = useDeck();
  const [count, setCount] = useState(reduced ? text.length : 0);
  useEffect(() => {
    if (reduced) {
      setCount(text.length);
      return;
    }
    setCount(0);
    let interval: ReturnType<typeof setInterval> | undefined;
    const start = setTimeout(() => {
      interval = setInterval(() => {
        setCount((c) => {
          if (c >= text.length) {
            clearInterval(interval);
            return c;
          }
          return c + 1;
        });
      }, paced(1000 / speed));
    }, paced(delay) * 1000);
    return () => {
      clearTimeout(start);
      clearInterval(interval);
    };
  }, [text, delay, speed, reduced]);
  return <text {...rest}>{text.slice(0, count)}</text>;
}

/* ───────────────────────── Motion wrappers ───────────────────────── */

type RevealFrom = "up" | "down" | "left" | "right" | "scale" | "fade";
const REVEAL_OFFSETS: Record<RevealFrom, { x?: number; y?: number; scale?: number }> = {
  up: { y: 16 },
  down: { y: -16 },
  left: { x: -24 },
  right: { x: 24 },
  scale: { scale: 0.6 },
  fade: {},
};

/** Group that appears with a slide or pop. */
export function Reveal({ delay = 0, from = "up", spring = false, children }: { delay?: number; from?: RevealFrom; spring?: boolean; children: ReactNode }) {
  return (
    <m.g
      initial={{ opacity: 0, ...REVEAL_OFFSETS[from] }}
      animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      transition={spring ? { ...SPRING, delay } : { duration: 0.6, delay, ease: EASE_OUT }}
    >
      {children}
    </m.g>
  );
}

/** Gentle infinite "breathing" scale (and optional glow) for living elements. */
export function Pulse({ children, scale = 1.06, duration = 2.4, delay = 0 }: { children: ReactNode; scale?: number; duration?: number; delay?: number }) {
  const { reduced } = useDeck();
  return (
    <m.g
      animate={reduced ? undefined : { scale: [1, scale, 1] }}
      transition={{ duration, delay, repeat: Infinity, ease: "easeInOut" }}
    >
      {children}
    </m.g>
  );
}

/* ───────────────────────── Shapes ───────────────────────── */

type PathProps = Omit<SVGProps<SVGPathElement>, "ref">;

/** A path that draws itself. */
export function DrawPath({ delay = 0, duration = 1, ...rest }: PathProps & { delay?: number; duration?: number }) {
  return (
    <m.path
      fill="none"
      strokeLinecap="round"
      {...(rest as object)}
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: 1 }}
      transition={{ pathLength: { duration, delay, ease: EASE_OUT }, opacity: { duration: 0.2, delay } }}
    />
  );
}

/** Straight line that draws itself. */
export function DrawLine({
  x1,
  y1,
  x2,
  y2,
  delay = 0,
  duration = 0.8,
  ...rest
}: Omit<SVGProps<SVGLineElement>, "ref"> & { x1: number; y1: number; x2: number; y2: number; delay?: number; duration?: number }) {
  return (
    <m.line
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      strokeLinecap="round"
      {...(rest as object)}
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: 1 }}
      transition={{ pathLength: { duration, delay, ease: EASE_OUT }, opacity: { duration: 0.2, delay } }}
    />
  );
}

/** Particles that travel along a path forever (signals, data, tokens). */
export function FlowDots({
  path,
  count = 3,
  dur = 2,
  r = 3.5,
  color,
  delay = 0,
  glow = true,
}: {
  path: string;
  count?: number;
  dur?: number;
  r?: number;
  color: string;
  delay?: number;
  glow?: boolean;
}) {
  const { reduced, ids } = useDeck();
  if (reduced) return null;
  return (
    <m.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay, duration: 0.4 }}>
      {Array.from({ length: count }).map((_, i) => {
        const begin = `${paced(delay + (i * dur) / count)}s`;
        return (
          <circle key={i} r={r} fill={color} opacity={0} filter={glow ? `url(#${ids.glow})` : undefined}>
            <animateMotion dur={`${paced(dur)}s`} begin={begin} repeatCount="indefinite" path={path} />
            <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.12;0.85;1" dur={`${paced(dur)}s`} begin={begin} repeatCount="indefinite" />
          </circle>
        );
      })}
    </m.g>
  );
}

/** Rounded panel whose border draws itself, then its content fades in. */
export function Card({
  x,
  y,
  w,
  h,
  r = 14,
  delay = 0,
  stroke,
  fill = INK.panel,
  glow = false,
  children,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  r?: number;
  delay?: number;
  stroke?: string;
  fill?: string;
  glow?: boolean;
  children?: ReactNode;
}) {
  const { tone, ids } = useDeck();
  return (
    <g>
      <m.rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={r}
        fill={fill}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay }}
      />
      <m.rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={r}
        fill="none"
        stroke={stroke ?? tone(40)}
        strokeWidth="1.5"
        filter={glow ? `url(#${ids.glow})` : undefined}
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ pathLength: { duration: 0.9, delay, ease: EASE_OUT }, opacity: { duration: 0.2, delay } }}
      />
      {children && (
        <m.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: delay + 0.3 }}>
          {children}
        </m.g>
      )}
    </g>
  );
}

/** Horizontal bar that grows from the left. */
export function GrowBar({
  x,
  y,
  w,
  h,
  fill,
  delay = 0,
  duration = 1,
  r = 6,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  fill: string;
  delay?: number;
  duration?: number;
  r?: number;
}) {
  return (
    <m.rect
      x={x}
      y={y}
      height={h}
      rx={r}
      fill={fill}
      initial={{ width: 0 }}
      animate={{ width: w }}
      transition={{ duration, delay, ease: EASE_OUT }}
    />
  );
}

/* ───────────────────────── Icons & lists ───────────────────────── */

/** Lucide icon inside a glowing badge that pops in and sends out a ripple. */
export function IconBadge({
  icon: Icon,
  x,
  y,
  size = 40,
  color,
  delay = 0,
  ripple = true,
}: {
  icon: LucideIcon;
  x: number;
  y: number;
  size?: number;
  color?: string;
  delay?: number;
  ripple?: boolean;
}) {
  const { tone, reduced } = useDeck();
  const c = color ?? tone(62);
  const half = size / 2;
  const iconSize = size * 0.52;
  return (
    <g>
      {ripple && !reduced && (
        <m.circle
          cx={x}
          cy={y}
          r={half}
          fill="none"
          stroke={c}
          strokeWidth="1.5"
          initial={{ opacity: 0, scale: 1 }}
          animate={{ opacity: [0.7, 0], scale: [1, 1.7] }}
          transition={{ duration: 2.4, delay: delay + 0.5, repeat: Infinity, repeatDelay: 1.2, ease: "easeOut" }}
        />
      )}
      <m.g initial={{ opacity: 0, scale: 0.3 }} animate={{ opacity: 1, scale: 1 }} transition={{ ...SPRING, delay }}>
        <circle cx={x} cy={y} r={half} fill={INK.panelHi} stroke={c} strokeWidth="1.5" />
        <Icon x={x - iconSize / 2} y={y - iconSize / 2} width={iconSize} height={iconSize} color={c} strokeWidth={2} />
      </m.g>
    </g>
  );
}

export interface ConceptItem {
  icon: LucideIcon;
  text: string;
  color?: string;
}

/** Vertical list of concepts with animated icon badges joined by a line that draws itself. */
export function ConceptList({
  items,
  x = 150,
  y = 110,
  dy = 50,
  delay = 0,
  stagger = 0.16,
  fontSize = 15,
  badge = 34,
}: {
  items: ConceptItem[];
  x?: number;
  y?: number;
  dy?: number;
  delay?: number;
  stagger?: number;
  fontSize?: number;
  badge?: number;
}) {
  const { tone } = useDeck();
  const lastY = y + (items.length - 1) * dy;
  return (
    <g>
      {items.length > 1 && (
        <DrawLine x1={x} y1={y} x2={x} y2={lastY} stroke={tone(35, 0.7)} strokeWidth="2" strokeDasharray="3 5" delay={delay} duration={items.length * stagger + 0.4} />
      )}
      {items.map((item, i) => {
        const d = delay + i * stagger;
        const cy = y + i * dy;
        return (
          <g key={i}>
            <IconBadge icon={item.icon} x={x} y={cy} size={badge} color={item.color} delay={d} ripple={false} />
            <m.text
              x={x + badge / 2 + 16}
              y={cy + fontSize * 0.35}
              fill={INK.body}
              fontSize={fontSize}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: d + 0.1, ease: EASE_OUT }}
            >
              {item.text}
            </m.text>
          </g>
        );
      })}
    </g>
  );
}

/** Closing call to action shown on summary slides. */
export function CompleteCTA({ y = 462, delay = 1.6 }: { y?: number; delay?: number }) {
  const { en, tone, reduced } = useDeck();
  return (
    <m.text
      x="400"
      y={y}
      textAnchor="middle"
      fill={tone(66)}
      fontSize="15"
      fontWeight="700"
      initial={{ opacity: 0, y: 8 }}
      animate={reduced ? { opacity: 1, y: 0 } : { opacity: [0, 1, 0.6, 1], y: 0 }}
      transition={{ y: { duration: 0.6, delay, ease: EASE_OUT }, opacity: { duration: 2.4, delay, repeat: Infinity, repeatType: "reverse" } }}
    >
      {en ? "Mark this concept as completed! ↓" : "¡Marca este concepto como completado! ↓"}
    </m.text>
  );
}

/** Glowing neuron: pops in, then breathes. Put labels inside as children. */
export function Neuron({
  x,
  y,
  r = 40,
  delay = 0,
  color,
  breathe = true,
  children,
}: {
  x: number;
  y: number;
  r?: number;
  delay?: number;
  color?: string;
  breathe?: boolean;
  children?: ReactNode;
}) {
  const { tone, ids, reduced } = useDeck();
  const c = color ?? tone(60);
  return (
    <m.g initial={{ opacity: 0, scale: 0.3 }} animate={{ opacity: 1, scale: 1 }} transition={{ ...SPRING, delay }}>
      <m.circle
        cx={x}
        cy={y}
        r={r}
        fill={tone(11)}
        stroke={c}
        strokeWidth="2.5"
        filter={`url(#${ids.glow})`}
        animate={breathe && !reduced ? { r: [r, r * 1.06, r] } : undefined}
        transition={{ duration: 2.6, delay: delay + 0.6, repeat: Infinity, ease: "easeInOut" }}
      />
      <circle cx={x} cy={y} r={r * 0.7} fill={tone(35, 0.18)} />
      {children}
    </m.g>
  );
}

/** Characters/words that travel along a path forever (symbols, tokens, messages). */
export function FlowGlyphs({
  path,
  glyphs,
  dur = 3,
  color,
  delay = 0,
  fontSize = 16,
  fontWeight = 700,
}: {
  path: string;
  glyphs: string[];
  dur?: number;
  color: string;
  delay?: number;
  fontSize?: number;
  fontWeight?: number;
}) {
  const { reduced } = useDeck();
  if (reduced) return null;
  return (
    <m.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay, duration: 0.4 }}>
      {glyphs.map((g, i) => {
        const begin = `${paced(delay + (i * dur) / glyphs.length)}s`;
        return (
          <text key={i} textAnchor="middle" dy="0.35em" fill={color} fontSize={fontSize} fontWeight={fontWeight} opacity={0}>
            <animateMotion dur={`${paced(dur)}s`} begin={begin} repeatCount="indefinite" path={path} />
            <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.15;0.8;1" dur={`${paced(dur)}s`} begin={begin} repeatCount="indefinite" />
            {g}
          </text>
        );
      })}
    </m.g>
  );
}
