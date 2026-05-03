"use client";
import Image from "next/image";
import Link from "next/link";
import { SERVICES } from "@/lib/constants";

const PREVIEW = SERVICES.slice(0, 6);

export default function ServicesGrid() {
  return (
    <section
      style={{ background: "var(--charcoal-2)", padding: "var(--sec-y) 0" }}
    >
      <div
        style={{
          maxWidth: "var(--max-width)",
          margin: "0 auto",
          padding: "0 var(--sec-x)",
        }}
      >
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "64px" }}>
          <div
            className="ornament"
            data-reveal
            style={{ justifyContent: "center" }}
          >
            What We Offer
          </div>
          <h2
            data-reveal
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "var(--text-h1)",
              fontWeight: 300,
              color: "var(--ivory)",
              marginBottom: "20px",
            }}
          >
            Every detail,
            <br />
            <em style={{ color: "var(--gold)", fontStyle: "italic" }}>
              orchestrated.
            </em>
          </h2>
          <p
            data-reveal
            style={{
              fontSize: "var(--text-small)",
              color: "var(--text-dim)",
              maxWidth: "480px",
              margin: "0 auto",
              lineHeight: 1.8,
            }}
          >
            From the first phone call to the last dance — we design, manage, and
            deliver every element of your celebration.
          </p>
        </div>

        {/* Grid */}
        <div
          data-reveal-stagger
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "24px",
          }}
        >
          {PREVIEW.map((svc) => (
            <Link
              key={svc.id}
              href={`/services#${svc.id}`}
              className="card-glass"
              style={{
                display: "block",
                overflow: "hidden",
                borderRadius: "var(--radius-md)",
                textDecoration: "none",
                position: "relative",
                aspectRatio: "4/3",
              }}
            >
              {/* Image */}
              <Image
                src={svc.imageUrl}
                alt={svc.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                style={{
                  objectFit: "cover",
                  transition: "transform 0.6s var(--ease-gold)",
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLImageElement).style.transform =
                    "scale(1.06)")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLImageElement).style.transform =
                    "scale(1)")
                }
              />
              {/* Overlay */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(to top, rgba(13,8,2,0.92) 0%, rgba(13,8,2,0.2) 60%, transparent 100%)",
                }}
              />
              {/* Text */}
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  padding: "24px",
                }}
              >
                <span
                  className="pill pill-gold"
                  style={{ marginBottom: "8px", display: "inline-block" }}
                >
                  {svc.category}
                </span>
                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "22px",
                    fontWeight: 300,
                    color: "var(--ivory)",
                    marginBottom: "6px",
                  }}
                >
                  {svc.name}
                </h3>
                <p
                  style={{
                    fontSize: "12px",
                    color: "var(--text-dim)",
                    lineHeight: 1.5,
                  }}
                >
                  {svc.tagline}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div data-reveal style={{ textAlign: "center", marginTop: "48px" }}>
          <Link href="/services" className="btn-ghost">
            View All 10 Services
          </Link>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) { [data-reveal-stagger] { grid-template-columns: repeat(2,1fr) !important; } }
        @media (max-width: 640px)  { [data-reveal-stagger] { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}
