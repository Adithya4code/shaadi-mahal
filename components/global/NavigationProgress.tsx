"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

export default function NavigationProgress() {
  const pathname = usePathname();
  const barRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // 1. Fix Hydration mismatch
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const startProgress = () => {
    const bar = barRef.current;
    if (!bar) return;

    if (timerRef.current) clearTimeout(timerRef.current);

    // Reset
    bar.style.transition = "none";
    bar.style.width = "0%";
    bar.style.opacity = "1";

    // Immediate jump to 30% to show activity
    requestAnimationFrame(() => {
      bar.style.transition = "width 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)";
      bar.style.width = "40%";
    });
  };

  const completeProgress = () => {
    const bar = barRef.current;
    if (!bar) return;

    bar.style.transition = "width 0.3s ease, opacity 0.3s ease 0.4s";
    bar.style.width = "100%";

    timerRef.current = setTimeout(() => {
      bar.style.opacity = "0";
    }, 400);
  };

  useEffect(() => {
    // When the pathname actually changes, finish the bar
    completeProgress();
  }, [pathname]);

  useEffect(() => {
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest("a");

      if (
        anchor &&
        anchor.href &&
        anchor.target !== "_blank" &&
        !e.metaKey &&
        !e.ctrlKey &&
        anchor.origin === window.location.origin && // Internal links only
        anchor.pathname !== window.location.pathname // Only if path is different
      ) {
        startProgress();
      }
    };

    document.addEventListener("click", handleAnchorClick);
    return () => document.removeEventListener("click", handleAnchorClick);
  }, []);

  if (!mounted) return null;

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
          boxShadow: "0 0 8px rgba(201,151,58,0.6)",
        }}
      />
    </div>
  );
}
