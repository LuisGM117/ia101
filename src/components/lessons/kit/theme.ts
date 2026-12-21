/** Shared motion and color tokens for animated lessons. */

/** Smooth "ease out expo"-like curve used for entrances. */
export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/** Springy pop for badges, nodes and cards. */
export const SPRING = { type: "spring", stiffness: 260, damping: 20 } as const;

/** Neutral palette for the dark lesson canvas. */
export const INK = {
  bg: "hsl(0,0%,6.5%)",
  panel: "hsl(0,0%,10%)",
  panelHi: "hsl(0,0%,13%)",
  stroke: "hsl(0,0%,22%)",
  text: "hsl(0,0%,90%)",
  body: "hsl(0,0%,78%)",
  muted: "hsl(0,0%,62%)",
  dim: "hsl(0,0%,45%)",
  good: "hsl(140,65%,55%)",
  bad: "hsl(0,70%,60%)",
  warn: "hsl(45,90%,60%)",
} as const;

/** Builds an HSL color helper for a lesson accent hue. */
export function makeTone(hue: number, sat: number) {
  return (lightness = 58, alpha = 1, hueShift = 0) =>
    `hsla(${hue + hueShift}, ${sat}%, ${lightness}%, ${alpha})`;
}

export type Tone = ReturnType<typeof makeTone>;
