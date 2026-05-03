"use client";
import Image from "next/image";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useEnquiryModal } from "@/context/EnquiryModalContext";
import { SERVICES } from "@/lib/constants";

const CATEGORY_COLORS: Record<string, string> = {
  planning: "pill-gold",
  design: "pill-mar",
  florals: "pill-sage",
  coordination: "pill-burg",
};

export default function ServicesPage() {
  useScrollReveal();
  const { open } = useEnquiryModal();

  return (
    <>
      {/* ── Page Hero ── */}
      <section
        style={{
          background: "var(--off-black)",
          padding: "calc(var(--sec-y) * 1.1) var(--sec-x) var(--sec-y)",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: "var(--max-width)", margin: "0 auto" }}>
          <div
            className="ornament"
            data-reveal
            style={{ justifyContent: "center" }}
          >
            What We Do
          </div>
          <h1
            data-reveal
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "var(--text-h1)",
              fontWeight: 300,
              color: "var(--ivory)",
              lineHeight: 1.08,
              marginBottom: "20px",
            }}
          >
            Every detail,
            <br />
            <em style={{ color: "var(--gold)", fontStyle: "italic" }}>
              handled with love.
            </em>
          </h1>
          <p
            data-reveal
            style={{
              fontSize: "var(--text-small)",
              color: "var(--text-dim)",
              maxWidth: "500px",
              margin: "0 auto",
              lineHeight: 1.85,
            }}
          >
            Ten core services, each perfected over 12 years and 500+
            celebrations. From the first budget meeting to the last dance —
            we're with you every step.
          </p>

          {/* Category filter pills */}
          <div
            data-reveal
            style={{
              display: "flex",
              gap: "10px",
              justifyContent: "center",
              flexWrap: "wrap",
              marginTop: "36px",
            }}
          >
            {["planning", "design", "florals", "coordination"].map((cat) => (
              <a
                key={cat}
                href={`#${cat}`}
                className={`pill ${CATEGORY_COLORS[cat]}`}
                style={{
                  cursor: "pointer",
                  textDecoration: "none",
                  padding: "6px 18px",
                  fontSize: "var(--text-caption)",
                }}
              >
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── Services — Alternating Split ── */}
      <section
        style={{ background: "var(--charcoal)", padding: "var(--sec-y) 0" }}
      >
        {SERVICES.map((svc, i) => {
          const isEven = i % 2 === 0;
          return (
            <div
              key={svc.id}
              id={svc.id}
              style={{
                maxWidth: "var(--max-width)",
                margin: "0 auto",
                padding: `${i === 0 ? "0" : "80px"} var(--sec-x) 80px`,
              }}
            >
              {/* Category anchor */}
              <div
                id={svc.category}
                style={{
                  position: "relative",
                  top: "-80px",
                  visibility: "hidden",
                }}
              />

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "72px",
                  alignItems: "center",
                  direction: isEven ? "ltr" : "rtl",
                }}
              >
                {/* Image */}
                <div
                  data-reveal={isEven ? "left" : "right"}
                  style={{ direction: "ltr", position: "relative" }}
                >
                  <div
                    style={{
                      borderRadius: "var(--radius-lg)",
                      overflow: "hidden",
                      aspectRatio: "4/5",
                      position: "relative",
                    }}
                  >
                    <Image
                      src={svc.imageUrl}
                      alt={svc.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      style={{
                        objectFit: "cover",
                        transition: "transform 0.7s var(--ease-gold)",
                      }}
                      onMouseEnter={(e) =>
                        ((e.currentTarget as HTMLImageElement).style.transform =
                          "scale(1.04)")
                      }
                      onMouseLeave={(e) =>
                        ((e.currentTarget as HTMLImageElement).style.transform =
                          "scale(1)")
                      }
                    />
                    {/* Subtle vignette */}
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        boxShadow: "inset 0 0 60px rgba(13,8,2,0.3)",
                        borderRadius: "var(--radius-lg)",
                      }}
                    />
                  </div>

                  {/* Gold corner accent */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: isEven ? "-20px" : "auto",
                      top: isEven ? "auto" : "-20px",
                      right: isEven ? "-20px" : "auto",
                      left: isEven ? "auto" : "-20px",
                      width: "100px",
                      height: "100px",
                      border: "1px solid rgba(201,151,58,0.3)",
                      borderRadius: "var(--radius-md)",
                      zIndex: -1,
                    }}
                  />

                  {/* Service number */}
                  <div
                    style={{
                      position: "absolute",
                      top: isEven ? "auto" : "-16px",
                      bottom: isEven ? "-16px" : "auto",
                      left: isEven ? "24px" : "auto",
                      right: isEven ? "auto" : "24px",
                      fontFamily: "var(--font-display)",
                      fontSize: "72px",
                      fontWeight: 300,
                      color: "rgba(201,151,58,0.12)",
                      lineHeight: 1,
                      userSelect: "none",
                      pointerEvents: "none",
                    }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </div>
                </div>

                {/* Copy */}
                <div style={{ direction: "ltr" }}>
                  <div
                    style={{
                      marginBottom: "20px",
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                    }}
                  >
                    <span className={`pill ${CATEGORY_COLORS[svc.category]}`}>
                      {svc.category}
                    </span>
                    <span
                      style={{
                        fontSize: "var(--text-caption)",
                        color: "var(--text-dimmer)",
                        letterSpacing: "2px",
                        textTransform: "uppercase",
                        fontFamily: "var(--font-body)",
                      }}
                    >
                      Service {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h2
                    data-reveal={isEven ? "right" : "left"}
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "var(--text-h2)",
                      fontWeight: 300,
                      color: "var(--ivory)",
                      lineHeight: 1.1,
                      marginBottom: "16px",
                    }}
                  >
                    {svc.name}
                  </h2>

                  <p
                    data-reveal
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "18px",
                      fontStyle: "italic",
                      color: "var(--gold-light)",
                      lineHeight: 1.5,
                      marginBottom: "24px",
                      fontWeight: 300,
                    }}
                  >
                    "{svc.tagline}"
                  </p>

                  <p
                    data-reveal
                    style={{
                      fontSize: "var(--text-small)",
                      color: "var(--text-dim)",
                      lineHeight: 1.9,
                      marginBottom: "36px",
                    }}
                  >
                    {svc.description}
                  </p>

                  <div
                    data-reveal
                    style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}
                  >
                    <button
                      onClick={() => open(`Services — ${svc.name}`)}
                      className="btn-primary"
                    >
                      Enquire About This
                    </button>
                  </div>
                </div>
              </div>

              {/* Divider between services (not after last) */}
              {i < SERVICES.length - 1 && (
                <div
                  style={{
                    height: "1px",
                    marginTop: "80px",
                    background:
                      "linear-gradient(90deg, transparent, rgba(201,151,58,0.15), transparent)",
                  }}
                />
              )}
            </div>
          );
        })}
      </section>

      {/* ── Bottom CTA ── */}
      <section
        style={{
          background: "var(--charcoal-2)",
          borderTop: "1px solid var(--border)",
          padding: "80px var(--sec-x)",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: "600px", margin: "0 auto" }}>
          <div
            className="ornament"
            data-reveal
            style={{ justifyContent: "center" }}
          >
            Begin
          </div>
          <h2
            data-reveal
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(32px,4vw,56px)",
              fontWeight: 300,
              color: "var(--ivory)",
              marginBottom: "16px",
            }}
          >
            Seen what you need?
            <br />
            <em style={{ color: "var(--gold)", fontStyle: "italic" }}>
              Let's talk.
            </em>
          </h2>
          <p
            data-reveal
            style={{
              fontSize: "var(--text-small)",
              color: "var(--text-dim)",
              lineHeight: 1.8,
              marginBottom: "36px",
            }}
          >
            Every service can be included in a custom package. Tell us your
            story — we'll design the perfect plan around it.
          </p>
          <div
            data-reveal
            style={{
              display: "flex",
              gap: "16px",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <button
              onClick={() => open("Services Bottom CTA")}
              className="btn-primary"
              style={{ padding: "16px 40px" }}
            >
              Send an Enquiry
            </button>
            <a
              href="/packages"
              className="btn-ghost"
              style={{ padding: "15px 40px" }}
            >
              View Packages
            </a>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) {
          [style*="grid-template-columns: 1fr 1fr"] {
            grid-template-columns: 1fr !important;
            direction: ltr !important;
            gap: 40px !important;
          }
        }
      `}</style>
    </>
  );
}
