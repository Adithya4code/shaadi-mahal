"use client";
import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  // 1. Add mounted state
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // 2. Check for touch devices or SSR immediately
    if (typeof window === "undefined") return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    // 3. Signal that we are ready to render on the client
    setMounted(true);

    document.body.style.cursor = "none";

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

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as Element;
      if (target.closest("a, button")) isHovering = true;
    };

    const onMouseOut = (e: MouseEvent) => {
      const target = e.target as Element;
      if (target.closest("a, button")) isHovering = false;
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onMouseOver, { passive: true });
    document.addEventListener("mouseout", onMouseOut, { passive: true });

    const tick = () => {
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;

      if (dotRef.current) {
        dotRef.current.style.translate = `${mx - 4}px ${my - 4}px`;
      }
      if (ringRef.current) {
        const scale = isHovering ? 1.8 : 1;
        ringRef.current.style.translate = `${rx - 20}px ${ry - 20}px`;
        ringRef.current.style.scale = `${scale}`;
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

  // 4. IMPORTANT: If not mounted, return null so the server
  // and the initial client pass both render NOTHING.
  if (!mounted) return null;

  return (
    <>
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
          zIndex: 9999,
          pointerEvents: "none",
          willChange: "translate",
        }}
      />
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
          zIndex: 9999,
          pointerEvents: "none",
          willChange: "translate, scale",
          transition: "scale 0.18s ease",
        }}
      />
    </>
  );
}
