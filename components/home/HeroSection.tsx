"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
import { IMAGES } from "@/lib/images";
import { useEnquiryModal } from "@/context/EnquiryModalContext";

export default function HeroSection() {
  const { open } = useEnquiryModal();
  const containerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // Staggered entrance
      tl.fromTo(imgRef.current, { scale: 1.12 }, { scale: 1, duration: 1.8 }, 0)
        .fromTo(
          headRef.current,
          { opacity: 0, y: 48 },
          { opacity: 1, y: 0, duration: 1.1 },
          0.3,
        )
        .fromTo(
          subRef.current,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.9 },
          0.55,
        )
        .fromTo(
          ctaRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8 },
          0.75,
        );

      // Subtle parallax on scroll
      gsap.to(imgRef.current, {
        yPercent: 18,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      style={{
        position: "relative",
        height: "100svh",
        minHeight: "640px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        background: "var(--off-black)",
      }}
    >
      {/* Background image */}
      <div
        ref={imgRef}
        style={{ position: "absolute", inset: "-10%", zIndex: 0 }}
      >
        <Image
          src={IMAGES.HERO_MAIN}
          alt="Grand wedding mandap with marigold florals — Shaadi Mahal Bangalore"
          fill
          priority
          sizes="100vw"
          style={{ objectFit: "cover", objectPosition: "center" }}
        />
        {/* Gradient overlays */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to bottom, rgba(13,8,2,0.35) 0%, rgba(13,8,2,0.55) 50%, rgba(13,8,2,0.88) 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse at center, transparent 30%, rgba(13,8,2,0.5) 100%)",
          }}
        />
      </div>

      {/* Content */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          textAlign: "center",
          padding: "0 var(--sec-x)",
          maxWidth: "900px",
        }}
      >
        <div
          className="ornament"
          style={{ justifyContent: "center", marginBottom: "28px" }}
        >
          Wedding Planners · Bangalore
        </div>

        <h1
          ref={headRef}
          style={{
            fontFamily: "var(--font-display), serif",
            fontSize: "var(--text-hero)",
            fontWeight: 300,
            lineHeight: 1.02,
            letterSpacing: "-0.5px",
            marginBottom: "28px",
            background:
              "linear-gradient(145deg, var(--ivory) 20%, var(--gold-light) 55%, var(--ivory) 90%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          Where love becomes
          <br />
          <em
            style={{
              fontStyle: "italic",
              WebkitTextFillColor: "var(--gold)",
              color: "var(--gold)",
            }}
          >
            a legend.
          </em>
        </h1>

        <p
          ref={subRef}
          style={{
            fontSize: "clamp(15px, 1.5vw, 18px)",
            color: "var(--text-dim)",
            lineHeight: 1.7,
            maxWidth: "520px",
            margin: "0 auto 40px",
          }}
        >
          Bangalore's finest wedding management studio — crafting celebrations
          that live forever in the hearts of those who were there.
        </p>

        <div
          ref={ctaRef}
          style={{
            display: "flex",
            gap: "16px",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <button
            onClick={() => open("Hero CTA")}
            className="btn-primary"
            style={{ padding: "16px 36px" }}
          >
            Begin Your Story
          </button>
          <Link
            href="/gallery"
            className="btn-ghost"
            style={{ padding: "15px 36px" }}
          >
            View Our Work
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: "absolute",
          bottom: "36px",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "8px",
          zIndex: 1,
        }}
      >
        <span
          style={{
            fontSize: "9px",
            letterSpacing: "3px",
            textTransform: "uppercase",
            color: "var(--text-dimmer)",
            fontFamily: "var(--font-body)",
          }}
        >
          Scroll
        </span>
        <div
          style={{
            width: "1px",
            height: "48px",
            background: "linear-gradient(to bottom, var(--gold), transparent)",
            animation: "scrollPulse 2s ease-in-out infinite",
          }}
        />
      </div>

      <style>{`
        @keyframes scrollPulse {
          0%, 100% { opacity: 0.3; transform: scaleY(0.8); }
          50% { opacity: 1; transform: scaleY(1); }
        }
      `}</style>
    </section>
  );
}
