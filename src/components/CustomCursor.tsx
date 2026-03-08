import { useEffect, useRef } from "react";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });
  const visible = useRef(false);
  const clicking = useRef(false);
  const hovering = useRef(false);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const onMouseMove = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY };
      dot.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
      if (!visible.current) {
        visible.current = true;
        dot.style.opacity = "1";
        ring.style.opacity = "1";
      }
    };

    const onMouseDown = () => {
      clicking.current = true;
      dot.style.transform = `translate(${pos.current.x}px, ${pos.current.y}px) translate(-50%, -50%) scale(0.6)`;
      ring.style.width = "20px";
      ring.style.height = "20px";
    };

    const onMouseUp = () => {
      clicking.current = false;
      dot.style.transform = `translate(${pos.current.x}px, ${pos.current.y}px) translate(-50%, -50%) scale(1)`;
      ring.style.width = hovering.current ? "44px" : "32px";
      ring.style.height = hovering.current ? "44px" : "32px";
    };

    const onMouseEnterInteractive = () => {
      hovering.current = true;
      ring.style.width = "44px";
      ring.style.height = "44px";
      ring.style.borderColor = "hsl(25 100% 50% / 0.6)";
      dot.style.background = "hsl(25 100% 50%)";
    };

    const onMouseLeaveInteractive = () => {
      hovering.current = false;
      ring.style.width = "32px";
      ring.style.height = "32px";
      ring.style.borderColor = "hsl(25 100% 50% / 0.3)";
      dot.style.background = "hsl(25 100% 50% / 0.9)";
    };

    const onMouseLeave = () => {
      visible.current = false;
      dot.style.opacity = "0";
      ring.style.opacity = "0";
    };

    // Animate ring following with lerp (higher = snappier)
    let raf: number;
    const animate = () => {
      ringPos.current.x += (pos.current.x - ringPos.current.x) * 0.35;
      ringPos.current.y += (pos.current.y - ringPos.current.y) * 0.35;
      ring.style.transform = `translate(${ringPos.current.x}px, ${ringPos.current.y}px) translate(-50%, -50%)`;
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);

    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mousedown", onMouseDown);
    document.addEventListener("mouseup", onMouseUp);
    document.addEventListener("mouseleave", onMouseLeave);

    // Use event delegation instead of per-element listeners
    const onMouseOverDelegate = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest?.("a, button, label, input, [role='checkbox'], [role='button']");
      if (target) onMouseEnterInteractive();
    };
    const onMouseOutDelegate = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest?.("a, button, label, input, [role='checkbox'], [role='button']");
      if (target) onMouseLeaveInteractive();
    };

    document.addEventListener("mouseover", onMouseOverDelegate);
    document.addEventListener("mouseout", onMouseOutDelegate);

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("mouseup", onMouseUp);
      document.removeEventListener("mouseleave", onMouseLeave);
      observer.disconnect();
      document.querySelectorAll(interactiveSelectors).forEach((el) => {
        el.removeEventListener("mouseenter", onMouseEnterInteractive);
        el.removeEventListener("mouseleave", onMouseLeaveInteractive);
      });
    };
  }, []);

  return (
    <>
      {/* Dot */}
      <div
        ref={dotRef}
        className="pointer-events-none fixed top-0 left-0 z-[9999] opacity-0"
        style={{
          width: "6px",
          height: "6px",
          borderRadius: "50%",
          background: "hsl(25 100% 50% / 0.9)",
          transition: "opacity 0.3s, transform 0.15s ease-out, background 0.2s",
          willChange: "transform",
        }}
      />
      {/* Ring */}
      <div
        ref={ringRef}
        className="pointer-events-none fixed top-0 left-0 z-[9998] opacity-0"
        style={{
          width: "32px",
          height: "32px",
          borderRadius: "50%",
          border: "1.5px solid hsl(25 100% 50% / 0.3)",
          transition: "opacity 0.3s, width 0.3s ease-out, height 0.3s ease-out, border-color 0.2s",
          willChange: "transform",
        }}
      />
    </>
  );
}
