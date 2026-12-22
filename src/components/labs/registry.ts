import { lazy, type ComponentType, type LazyExoticComponent } from "react";

/** Interactive labs shown under a lesson, by concept id. Loaded on demand, like the lessons. */
export const lessonLabs: Record<string, LazyExoticComponent<ComponentType> | undefined> = {
  "4-1-1": lazy(() => import("./TemperatureLab").then((m) => ({ default: m.TemperatureLab }))),
};
