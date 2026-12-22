/* Slowed-down motion for lesson slides. Lessons import `m` and `animate` from here, not from "motion/react". */
import { createElement, type FunctionComponent } from "react";
import { animate as motionAnimate, m as motionM } from "motion/react";

/** Pace of every slide animation: 1 = as written in the lessons, higher = slower. */
export const PACE = 1.35;

/** Stretches a time (in seconds) by the global pace. */
export const paced = (seconds: number) => seconds * PACE;

const TIME_KEYS = new Set(["duration", "delay", "repeatDelay", "visualDuration", "delayChildren", "staggerChildren"]);

/**
 * Stretches all the times of a transition, including per-property ones ({ opacity: { ... } }).
 * Everything scales by the same factor, so choreographies stay in sync.
 */
export function paceTransition<T>(transition: T): T {
  if (!transition || typeof transition !== "object") return transition;
  const src = transition as Record<string, unknown>;
  const out: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(src)) {
    if (typeof value === "number" && TIME_KEYS.has(key)) out[key] = paced(value);
    else if (value && typeof value === "object" && !Array.isArray(value)) out[key] = paceTransition(value);
    else out[key] = value;
  }
  // A spring has no duration: the same motion, PACE times slower, needs k / PACE² and c / PACE.
  if (src.type === "spring" && src.duration === undefined && src.visualDuration === undefined) {
    out.stiffness = ((src.stiffness as number | undefined) ?? 100) / PACE ** 2;
    out.damping = ((src.damping as number | undefined) ?? 10) / PACE;
  }
  return out as T;
}

function pacedTag<P extends object>(tag: FunctionComponent<P>, name: string): FunctionComponent<P> {
  const Paced: FunctionComponent<P> = (props) => {
    const { transition } = props as { transition?: unknown };
    return createElement(tag, transition ? { ...props, transition: paceTransition(transition) } : props);
  };
  Paced.displayName = `paced.${name}`;
  return Paced;
}

/** The SVG tags the lessons animate, with every `transition` slowed down by PACE. */
export const m = {
  circle: pacedTag(motionM.circle as FunctionComponent<React.ComponentProps<typeof motionM.circle>>, "circle"),
  g: pacedTag(motionM.g as FunctionComponent<React.ComponentProps<typeof motionM.g>>, "g"),
  line: pacedTag(motionM.line as FunctionComponent<React.ComponentProps<typeof motionM.line>>, "line"),
  path: pacedTag(motionM.path as FunctionComponent<React.ComponentProps<typeof motionM.path>>, "path"),
  rect: pacedTag(motionM.rect as FunctionComponent<React.ComponentProps<typeof motionM.rect>>, "rect"),
  text: pacedTag(motionM.text as FunctionComponent<React.ComponentProps<typeof motionM.text>>, "text"),
};

/** Motion's `animate` for values and motion values, slowed down by PACE. */
export const animate = ((subject: never, keyframes: never, options?: object) =>
  motionAnimate(subject, keyframes, paceTransition(options) as never)) as typeof motionAnimate;
