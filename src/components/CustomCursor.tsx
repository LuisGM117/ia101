import { useEffect, useRef, useState } from "react";

const INTERACTIVE = "a, button, label, [role='checkbox'], [role='button']";
const FINE_POINTER = "(hover: hover) and (pointer: fine)";
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

/**
 * Decorative cursor (dot + trailing ring). Only enabled on mouse devices and when the
 * user hasn't asked for reduced motion; otherwise the native cursor is kept.
 */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia(FINE_POINTER);
    const reduced = window.matchMedia(REDUCED_MOTION);
    const update = () => setEnabled(fine.matches && !reduced.matches);
    update();
    fine.addEventListener("change", update);
    reduced.addEventListener("change", update);
    return () => {
      fine.removeEventListener("change", update);
      reduced.removeEventListener("change", update);
    };
  }, []);

  return enabled ? <CursorLayers /> : null;
}

function CursorLayers() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    document.documentElement.classList.add("has-custom-cursor");

    const pos = { x: 0, y: 0 };
    const ringPos = { x: 0, y: 0 };
    let visible = false;
    let pressed = false;
    let hovering = false;
    let raf = 0;

    const placeDot = () => {
      dot.style.transform = `translate(${pos.x}px, ${pos.y}px) translate(-50%, -50%) scale(${pressed ? 0.6 : 1})`;
    };

    const setRingSize = () => {
      const size = pressed ? 20 : hovering ? 44 : 32;
      ring.style.width = `${size}px`;
      ring.style.height = `${size}px`;
    };

    // The ring eases toward the pointer; the loop stops once it has caught up.
    const animate = () => {
      ringPos.x += (pos.x - ringPos.x) * 0.35;
      ringPos.y += (pos.y - ringPos.y) * 0.35;
      ring.style.transform = `translate(${ringPos.x}px, ${ringPos.y}px) translate(-50%, -50%)`;
      if (Math.abs(pos.x - ringPos.x) > 0.1 || Math.abs(pos.y - ringPos.y) > 0.1) {
        raf = requestAnimationFrame(animate);
      } else {
        raf = 0;
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      if (!visible) {
        visible = true;
        ringPos.x = pos.x;
        ringPos.y = pos.y;
        dot.style.opacity = "1";
        ring.style.opacity = "1";
      }
      placeDot();
      if (!raf) raf = requestAnimationFrame(animate);
    };

    const onMouseDown = () => {
      pressed = true;
      placeDot();
      setRingSize();
    };

    const onMouseUp = () => {
      pressed = false;
      placeDot();
      setRingSize();
    };

    const onMouseLeave = () => {
      visible = false;
      dot.style.opacity = "0";
      ring.style.opacity = "0";
    };

    const onMouseOver = (e: MouseEvent) => {
      if (!(e.target as Element | null)?.closest?.(INTERACTIVE)) return;
      hovering = true;
      setRingSize();
      ring.style.borderColor = "hsl(var(--primary) / 0.6)";
      dot.style.background = "hsl(var(--primary))";
    };

    const onMouseOut = (e: MouseEvent) => {
      if (!(e.target as Element | null)?.closest?.(INTERACTIVE)) return;
      hovering = false;
      setRingSize();
      ring.style.borderColor = "hsl(var(--primary) / 0.3)";
      dot.style.background = "hsl(var(--primary) / 0.9)";
    };

    document.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mousedown", onMouseDown);
    document.addEventListener("mouseup", onMouseUp);
    document.documentElement.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseover", onMouseOver);
    document.addEventListener("mouseout", onMouseOut);

    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("has-custom-cursor");
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("mouseup", onMouseUp);
      document.documentElement.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseover", onMouseOver);
      document.removeEventListener("mouseout", onMouseOut);
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9999] opacity-0"
        style={{
          width: "6px",
          height: "6px",
          borderRadius: "50%",
          background: "hsl(var(--primary) / 0.9)",
          // No transform transition: the dot must track the pointer exactly.
          transition: "opacity 0.3s, background 0.2s",
          willChange: "transform",
        }}
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9998] opacity-0"
        style={{
          width: "32px",
          height: "32px",
          borderRadius: "50%",
          border: "1.5px solid hsl(var(--primary) / 0.3)",
          transition: "opacity 0.3s, width 0.3s ease-out, height 0.3s ease-out, border-color 0.2s",
          willChange: "transform",
        }}
      />
    </>
  );
}
