"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export default function NavigationProgress() {
  const pathname = usePathname();
  const barRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isFirst = useRef(true);

  useEffect(() => {
    if (isFirst.current) {
      isFirst.current = false;
      return;
    }
    const bar = barRef.current;
    if (!bar) return;
    if (timerRef.current) clearTimeout(timerRef.current);
    bar.style.transition = "none";
    bar.style.width = "0%";
    bar.style.opacity = "1";
    requestAnimationFrame(() => {
      bar.style.transition = "width 0.4s var(--ease-soft)";
      bar.style.width = "85%";
    });
    timerRef.current = setTimeout(() => {
      bar.style.transition = "width 0.2s ease, opacity 0.3s ease 0.2s";
      bar.style.width = "100%";
      timerRef.current = setTimeout(() => {
        bar.style.opacity = "0";
      }, 200);
    }, 300);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [pathname]);

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: "2px",
        zIndex: 9999,
        pointerEvents: "none",
      }}
    >
      <div
        ref={barRef}
        style={{
          height: "100%",
          width: "0%",
          opacity: "0",
          background: "linear-gradient(90deg, var(--gold), var(--marigold))",
          boxShadow: "0 0 8px var(--gold)",
        }}
      />
    </div>
  );
}
