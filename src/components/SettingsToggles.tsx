import { ThemeToggle } from "@/components/ThemeToggle";
import { LanguageToggle } from "@/components/LanguageToggle";
import { cn } from "@/lib/utils";

/**
 * Theme + language buttons.
 * - "floating": fixed in the top-left corner (roadmap and 404 pages).
 * - "inline": laid out inside a header, so it never covers other controls.
 */
export function SettingsToggles({ variant = "floating" }: { variant?: "floating" | "inline" }) {
  return (
    <div className={cn("flex gap-2", variant === "floating" ? "fixed top-6 left-6 z-50 flex-col" : "items-center")}>
      <ThemeToggle className={variant === "inline" ? "w-9 h-9" : undefined} />
      <LanguageToggle className={variant === "inline" ? "w-9 h-9" : undefined} />
    </div>
  );
}
