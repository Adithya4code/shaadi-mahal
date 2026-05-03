"use client";
import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    document.body.style.cursor = "none";

    // Separate mouse pos from ring pos — avoids reading .style.transform back
    // which forces a style recalc on every frame.
    let mx = 0,
      my = 0;
    let rx = 0,
      ry = 0;
    let isHovering = false;
    let rafId: number;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
    };

    // Event delegation: one listener on document instead of N on every a/button.
    // Also catches dynamically added elements that the old approach missed.
    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as Element;
      if (target.closest("a, button")) {
        isHovering = true;
      }
    };
    const onMouseOut = (e: MouseEvent) => {
      const target = e.target as Element;
      if (target.closest("a, button")) {
        isHovering = false;
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onMouseOver, { passive: true });
    document.addEventListener("mouseout", onMouseOut, { passive: true });

    const tick = () => {
      // Lerp ring toward cursor
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;

      const dot = dotRef.current;
      const ring = ringRef.current;

      if (dot) {
        // Use willChange + translate3d for GPU compositing
        dot.style.translate = `${mx - 4}px ${my - 4}px`;
      }
      if (ring) {
        const scale = isHovering ? 1.8 : 1;
        ring.style.translate = `${rx - 20}px ${ry - 20}px`;
        ring.style.scale = `${scale}`;
      }

      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onMouseOver);
      document.removeEventListener("mouseout", onMouseOut);
      document.body.style.cursor = "";
    };
  }, []);

  return (
    <>
      {/* Dot: instant, no lag */}
      <div
        ref={dotRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "8px",
          height: "8px",
          background: "var(--gold)",
          borderRadius: "50%",
          zIndex: "var(--z-cursor)" as string,
          pointerEvents: "none",
          willChange: "translate",
        }}
      />
      {/* Ring: lagged, scales on hover */}
      <div
        ref={ringRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "40px",
          height: "40px",
          border: "1px solid rgba(201,151,58,0.5)",
          borderRadius: "50%",
          zIndex: "var(--z-cursor)" as string,
          pointerEvents: "none",
          willChange: "translate, scale",
          transition: "scale 0.18s ease", // only animate scale via CSS, translate via JS
        }}
      />
    </>
  );
}
