import Image from "next/image";
import { TESTIMONIALS } from "@/lib/constants";
import { IMAGES } from "@/lib/images";

export default function TestimonialsSection() {
  return (
    <section
      style={{
        position: "relative",
        padding: "var(--sec-y) 0",
        overflow: "hidden",
        background: "var(--charcoal-2)",
      }}
    >
      {/* Background image with dark overlay */}
      <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
        <Image
          src={IMAGES.BG_TESTIMONIALS}
          alt=""
          fill
          sizes="100vw"
          style={{ objectFit: "cover", opacity: 0.12 }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "var(--charcoal-2)",
            opacity: 0.85,
          }}
        />
      </div>

      <div
        style={{
          position: "relative",
          zIndex: 1,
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
            Love Stories
          </div>
          <h2
            data-reveal
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "var(--text-h1)",
              fontWeight: 300,
              color: "var(--ivory)",
            }}
          >
            From the couples
            <br />
            <em style={{ color: "var(--gold)", fontStyle: "italic" }}>
              we've served.
            </em>
          </h2>
        </div>

        {/* Cards */}
        <div
          data-reveal-stagger
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "28px",
          }}
        >
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="card-glass"
              style={{
                padding: "40px 32px",
                position: "relative",
                borderRadius: "var(--radius-md)",
              }}
            >
              {/* Giant quote mark */}
              <div
                style={{
                  position: "absolute",
                  top: "20px",
                  right: "24px",
                  fontFamily: "var(--font-display)",
                  fontSize: "96px",
                  lineHeight: 1,
                  color: "rgba(201,151,58,0.08)",
                  fontWeight: 300,
                  userSelect: "none",
                  pointerEvents: "none",
                }}
              >
                "
              </div>

              {/* Stars */}
              <div
                style={{ display: "flex", gap: "4px", marginBottom: "20px" }}
              >
                {Array.from({ length: t.rating }).map((_, i) => (
                  <span
                    key={i}
                    style={{ color: "var(--gold)", fontSize: "14px" }}
                  >
                    ★
                  </span>
                ))}
              </div>

              {/* Quote */}
              <p
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "18px",
                  fontWeight: 300,
                  fontStyle: "italic",
                  color: "var(--ivory)",
                  lineHeight: 1.65,
                  marginBottom: "28px",
                }}
              >
                "{t.quote}"
              </p>

              {/* Divider */}
              <div
                style={{
                  height: "1px",
                  background: "var(--border)",
                  marginBottom: "20px",
                }}
              />

              {/* Attribution */}
              <div>
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "17px",
                    color: "var(--gold-light)",
                    fontWeight: 300,
                  }}
                >
                  {t.coupleName}
                </div>
                <div
                  style={{
                    fontSize: "var(--text-caption)",
                    letterSpacing: "2px",
                    textTransform: "uppercase",
                    color: "var(--text-dimmer)",
                    marginTop: "4px",
                    fontFamily: "var(--font-body)",
                  }}
                >
                  {t.weddingType} · {t.date}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) { [data-reveal-stagger] { grid-template-columns: 1fr !important; max-width: 540px; margin: 0 auto; } }
      `}</style>
    </section>
  );
}
