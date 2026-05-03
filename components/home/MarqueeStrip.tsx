"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { MARQUEE_ITEMS } from "@/lib/constants";

export default function MarqueeStrip() {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!trackRef.current) return;
    const track = trackRef.current;
    const totalW = track.scrollWidth / 2;

    const tween = gsap.to(track, {
      x: -totalW,
      duration: 28,
      ease: "none",
      repeat: -1,
      modifiers: {
        x: gsap.utils.unitize((x) => parseFloat(x) % totalW),
      },
    });

    // Pause on hover
    track.addEventListener("mouseenter", () => tween.pause());
    track.addEventListener("mouseleave", () => tween.play());

    return () => {
      tween.kill();
    };
  }, []);

  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS]; // duplicate for seamless loop

  return (
    <div
      style={{
        background: "var(--burgundy)",
        borderTop: "1px solid rgba(201,151,58,0.2)",
        borderBottom: "1px solid rgba(201,151,58,0.2)",
        padding: "18px 0",
        overflow: "hidden",
      }}
    >
      <div
        ref={trackRef}
        style={{
          display: "flex",
          whiteSpace: "nowrap",
          willChange: "transform",
        }}
      >
        {items.map((item, i) => (
          <span
            key={i}
            style={{
              display: "inline-block",
              padding: item === "◆" ? "0 20px" : "0 32px",
              fontSize: item === "◆" ? "8px" : "var(--text-caption)",
              letterSpacing: item === "◆" ? "0" : "3px",
              textTransform: "uppercase",
              color: item === "◆" ? "var(--marigold)" : "var(--gold-light)",
              fontFamily: "var(--font-body), sans-serif",
              fontWeight: 400,
              flexShrink: 0,
            }}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
