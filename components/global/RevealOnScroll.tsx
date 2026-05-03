// RevealOnScroll — uses IntersectionObserver for zero scroll-jank reveals.
// No GSAP ScrollTrigger dependency; works standalone or alongside Lenis.
//
// Usage:
//   <RevealOnScroll>              — fade up (default)
//   <RevealOnScroll direction="left">
//   <RevealOnScroll direction="scale">
//   <RevealOnScroll stagger>      — staggers direct children

"use client";
import { JSX, useEffect, useRef } from "react";

type Direction = "up" | "left" | "right" | "scale";

interface Props {
  children: React.ReactNode;
  direction?: Direction;
  stagger?: boolean;
  delay?: number; // ms — base delay before reveal starts
  duration?: number; // ms — animation duration (default 600)
  threshold?: number; // 0–1 — how much of element must be visible (default 0.15)
  className?: string;
  style?: React.CSSProperties;
  as?: keyof JSX.IntrinsicElements;
}

const HIDDEN: Record<Direction, string> = {
  up: "translateY(32px)",
  left: "translateX(-32px)",
  right: "translateX(32px)",
  scale: "scale(0.92)",
};

export default function RevealOnScroll({
  children,
  direction = "up",
  stagger = false,
  delay = 0,
  duration = 600,
  threshold = 0.15,
  className,
  style,
  as: Tag = "div",
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const targets: HTMLElement[] = stagger
      ? (Array.from(el.children) as HTMLElement[])
      : [el];

    const ease = "cubic-bezier(0.25, 0.46, 0.45, 0.94)";

    // Set initial hidden state
    targets.forEach((t, i) => {
      t.style.opacity = "0";
      t.style.transform = HIDDEN[direction];
      t.style.transition = `opacity ${duration}ms ${ease} ${delay + (stagger ? i * 80 : 0)}ms,
                            transform ${duration}ms ${ease} ${delay + (stagger ? i * 80 : 0)}ms`;
      // Prevent layout thrash from querying offsetHeight
      t.style.willChange = "opacity, transform";
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          targets.forEach((t) => {
            t.style.opacity = "1";
            t.style.transform = "none";
            // Clean up willChange after animation completes
            setTimeout(
              () => {
                t.style.willChange = "auto";
              },
              duration + delay + (stagger ? targets.length * 80 : 0),
            );
          });
          observer.unobserve(entry.target);
        });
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
