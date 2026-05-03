// RevealOnScroll.tsx
// Uses IntersectionObserver only — no GSAP, no Lenis, no scroll event listeners.
// Animations are pure CSS transitions, triggered once when the element enters
// the viewport. Zero impact on scroll performance.
//
// Usage:
//   <RevealOnScroll>                    fade up (default)
//   <RevealOnScroll direction="left">
//   <RevealOnScroll direction="scale">
//   <RevealOnScroll stagger>            staggers direct children

"use client";
import { useEffect, useRef } from "react";
import { JSX } from "react/jsx-dev-runtime";

type Direction = "up" | "left" | "right" | "scale";

interface Props {
  children: React.ReactNode;
  direction?: Direction;
  stagger?: boolean;
  delay?: number; // ms base delay
  duration?: number; // ms (default 550)
  threshold?: number; // 0–1, how much must be visible (default 0.12)
  className?: string;
  style?: React.CSSProperties;
  as?: keyof JSX.IntrinsicElements;
}

const HIDDEN: Record<Direction, string> = {
  up: "translateY(28px)",
  left: "translateX(-28px)",
  right: "translateX(28px)",
  scale: "scale(0.94)",
};

export default function RevealOnScroll({
  children,
  direction = "up",
  stagger = false,
  delay = 0,
  duration = 550,
  threshold = 0.12,
  className,
  style,
  as: Tag = "div",
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const targets = stagger ? (Array.from(el.children) as HTMLElement[]) : [el];

    const ease = "cubic-bezier(0.22, 1, 0.36, 1)"; // snappy ease-out

    targets.forEach((t, i) => {
      const d = delay + (stagger ? i * 70 : 0);
      t.style.opacity = "0";
      t.style.transform = HIDDEN[direction];
      t.style.transition = `opacity ${duration}ms ${ease} ${d}ms, transform ${duration}ms ${ease} ${d}ms`;
      t.style.willChange = "opacity, transform";
    });

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        targets.forEach((t, i) => {
          const cleanup =
            delay + duration + (stagger ? targets.length * 70 : 0);
          t.style.opacity = "1";
          t.style.transform = "none";
          setTimeout(() => {
            t.style.willChange = "auto";
          }, cleanup);
        });
        observer.disconnect();
      },
      { threshold },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [direction, stagger, delay, duration, threshold]);

  return (
    // @ts-expect-error dynamic tag
    <Tag ref={ref} className={className} style={style}>
      {children}
    </Tag>
  );
}
