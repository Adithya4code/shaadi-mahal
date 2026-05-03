"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { IMAGES } from "@/lib/images";
import { STATS } from "@/lib/constants";

gsap.registerPlugin(ScrollTrigger);

function CountUp({ value, suffix = "" }: { value: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const numeric = parseFloat(value);
    if (isNaN(numeric) || !ref.current) return;

    const obj = { val: 0 };
    const isDecimal = value.includes(".");

    gsap.to(obj, {
      val: numeric,
      duration: 2,
      ease: "power2.out",
      scrollTrigger: { trigger: ref.current, start: "top 85%", once: true },
      onUpdate: () => {
        if (ref.current) {
          ref.current.textContent = isDecimal
            ? obj.val.toFixed(1) + suffix
            : Math.floor(obj.val) + suffix;
        }
      },
    });
  }, [value, suffix]);

  return (
    <span
      ref={ref}
      style={{
        fontFamily: "var(--font-display)",
        fontSize: "clamp(40px, 5vw, 64px)",
        fontWeight: 300,
        color: "var(--gold)",
      }}
    >
      0{suffix}
    </span>
  );
}

export default function StoryIntro() {
  return (
    <section
      style={{
        background: "var(--charcoal)",
        padding: "var(--sec-y) 0",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          maxWidth: "var(--max-width)",
          margin: "0 auto",
          padding: "0 var(--sec-x)",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "80px",
            alignItems: "center",
          }}
        >
          {/* Left — Image */}
          <div data-reveal="left" style={{ position: "relative" }}>
            <div
              style={{
                borderRadius: "var(--radius-lg)",
                overflow: "hidden",
                aspectRatio: "4/5",
              }}
            >
              <Image
                src={IMAGES.HERO_MANDAP}
                alt="Sacred wedding ceremony at dusk — Shaadi Mahal"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{ objectFit: "cover" }}
              />
            </div>
            {/* Gold accent box */}
            <div
              style={{
                position: "absolute",
                bottom: "-24px",
                right: "-24px",
                width: "160px",
                height: "160px",
                border: "1px solid var(--gold)",
                borderRadius: "var(--radius-md)",
                zIndex: -1,
              }}
            />
            {/* Floating badge */}
            <div
              style={{
                position: "absolute",
                top: "24px",
                left: "-20px",
                background: "var(--burgundy)",
                border: "1px solid rgba(201,151,58,0.3)",
                borderRadius: "var(--radius-md)",
                padding: "16px 20px",
                boxShadow: "var(--shadow-gold)",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "32px",
                  fontWeight: 300,
                  color: "var(--gold)",
                  lineHeight: 1,
                }}
              >
                500+
              </div>
              <div
                style={{
                  fontSize: "9px",
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                  color: "var(--text-dim)",
                  marginTop: "4px",
                  fontFamily: "var(--font-body)",
                }}
              >
                Weddings
              </div>
            </div>
          </div>

          {/* Right — Copy + Stats */}
          <div>
            <div className="ornament" data-reveal>
              Our Story
            </div>

            <h2
              data-reveal
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "var(--text-h1)",
                fontWeight: 300,
                lineHeight: 1.08,
                marginBottom: "24px",
                color: "var(--ivory)",
              }}
            >
              Twelve years of
              <br />
              <em style={{ color: "var(--gold)", fontStyle: "italic" }}>
                crafting legend.
              </em>
            </h2>

            <p
              data-reveal
              style={{
                fontSize: "var(--text-small)",
                color: "var(--text-dim)",
                lineHeight: 1.85,
                marginBottom: "16px",
              }}
            >
              Shaadi Mahal was born from a single belief: that a wedding is not
              an event — it is the opening chapter of a love story that will be
              told for generations. We plan, design, and orchestrate every
              element so the two of you can be fully present for the most
              important day of your lives.
            </p>
            <p
              data-reveal
              style={{
                fontSize: "var(--text-small)",
                color: "var(--text-dim)",
                lineHeight: 1.85,
                marginBottom: "48px",
              }}
            >
              From intimate ceremonies in a garden to grand palace receptions
              for a thousand guests — we bring the same obsessive attention to
              detail, the same warmth, and the same standard of excellence to
              every celebration.
            </p>

            {/* Stats */}
            <div
              data-reveal-stagger
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(2, 1fr)",
                gap: "32px",
              }}
            >
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <CountUp value={stat.value} suffix={stat.suffix} />
                  <div
                    style={{
                      fontSize: "var(--text-caption)",
                      letterSpacing: "2px",
                      textTransform: "uppercase",
                      color: "var(--text-dimmer)",
                      fontFamily: "var(--font-body)",
                      marginTop: "4px",
                    }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Responsive */}
      <style>{`
        @media (max-width: 768px) {
          #story-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
        }
      `}</style>
    </section>
  );
}
