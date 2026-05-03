"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { PACKAGES, PACKAGE_FEATURES } from "@/lib/constants";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useEnquiryModal } from "@/context/EnquiryModalContext";
import type { InclusionStatus } from "@/types";

function InclusionIcon({ status }: { status: InclusionStatus }) {
  if (status === true)
    return <span style={{ color: "var(--gold)", fontSize: "16px" }}>✓</span>;
  if (status === "partial")
    return (
      <span style={{ color: "var(--marigold)", fontSize: "13px" }}>◐</span>
    );
  return (
    <span style={{ color: "var(--text-faint)", fontSize: "16px" }}>—</span>
  );
}

export default function PackagesPage() {
  useScrollReveal();
  const { open } = useEnquiryModal();

  return (
    <>
      {/* Hero */}
      <section
        style={{
          background: "var(--off-black)",
          padding: "calc(var(--sec-y)*1.1) var(--sec-x) var(--sec-y)",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: "var(--max-width)", margin: "0 auto" }}>
          <div
            className="ornament"
            data-reveal
            style={{ justifyContent: "center" }}
          >
            Our Packages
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
            Choose your
            <br />
            <em style={{ color: "var(--gold)", fontStyle: "italic" }}>
              celebration.
            </em>
          </h1>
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
            Three thoughtfully designed packages. Every tier delivers the same
            obsessive standard of care — the scope simply grows with your
            vision.
          </p>
        </div>
      </section>

      {/* Package Cards */}
      <section
        style={{
          background: "var(--charcoal)",
          padding: "var(--sec-y) var(--sec-x)",
        }}
      >
        <div style={{ maxWidth: "var(--max-width)", margin: "0 auto" }}>
          <div
            data-reveal-stagger
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3,1fr)",
              gap: "24px",
              alignItems: "start",
            }}
          >
            {PACKAGES.map((pkg) => (
              <motion.div
                key={pkg.id}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
                style={{
                  position: "relative",
                  borderRadius: "var(--radius-lg)",
                  border: `1px solid ${pkg.featured ? "var(--gold)" : "var(--border)"}`,
                  background: pkg.featured
                    ? "rgba(201,151,58,0.06)"
                    : "var(--glass)",
                  overflow: "hidden",
                }}
              >
                {/* Featured badge */}
                {pkg.featured && (
                  <div
                    style={{
                      position: "absolute",
                      top: "20px",
                      right: "20px",
                      background: "var(--gold)",
                      color: "var(--off-black)",
                      fontSize: "8px",
                      letterSpacing: "2px",
                      textTransform: "uppercase",
                      fontFamily: "var(--font-body)",
                      fontWeight: 500,
                      padding: "4px 12px",
                      borderRadius: "var(--radius-full)",
                    }}
                  >
                    Most Popular
                  </div>
                )}

                <div style={{ padding: "40px 32px" }}>
                  {/* Tier label */}
                  <div className="label" style={{ marginBottom: "8px" }}>
                    {pkg.tier}
                  </div>
                  <h2
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "32px",
                      fontWeight: 300,
                      color: "var(--ivory)",
                      marginBottom: "12px",
                    }}
                  >
                    {pkg.name}
                  </h2>
                  <p
                    style={{
                      fontSize: "var(--text-small)",
                      color: "var(--text-dim)",
                      lineHeight: 1.75,
                      marginBottom: "32px",
                    }}
                  >
                    {pkg.tagline}
                  </p>

                  {/* Divider */}
                  <div
                    style={{
                      height: "1px",
                      background: "var(--border)",
                      marginBottom: "28px",
                    }}
                  />

                  {/* Includes */}
                  <div style={{ marginBottom: "24px" }}>
                    <div
                      style={{
                        fontSize: "var(--text-caption)",
                        letterSpacing: "2px",
                        textTransform: "uppercase",
                        color: "var(--text-dimmer)",
                        fontFamily: "var(--font-body)",
                        marginBottom: "14px",
                      }}
                    >
                      Includes
                    </div>
                    {pkg.includes.map((item) => (
                      <div
                        key={item}
                        style={{
                          display: "flex",
                          gap: "10px",
                          alignItems: "flex-start",
                          marginBottom: "10px",
                        }}
                      >
                        <span
                          style={{
                            color: "var(--gold)",
                            fontSize: "14px",
                            marginTop: "1px",
                            flexShrink: 0,
                          }}
                        >
                          ✓
                        </span>
                        <span
                          style={{
                            fontSize: "var(--text-small)",
                            color: "var(--text-dim)",
                            lineHeight: 1.5,
                          }}
                        >
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Excludes */}
                  {pkg.excludes.length > 0 && (
                    <div style={{ marginBottom: "32px" }}>
                      <div
                        style={{
                          fontSize: "var(--text-caption)",
                          letterSpacing: "2px",
                          textTransform: "uppercase",
                          color: "var(--text-dimmer)",
                          fontFamily: "var(--font-body)",
                          marginBottom: "14px",
                        }}
                      >
                        Not included
                      </div>
                      {pkg.excludes.map((item) => (
                        <div
                          key={item}
                          style={{
                            display: "flex",
                            gap: "10px",
                            alignItems: "flex-start",
                            marginBottom: "10px",
                          }}
                        >
                          <span
                            style={{
                              color: "var(--text-faint)",
                              fontSize: "14px",
                              marginTop: "1px",
                              flexShrink: 0,
                            }}
                          >
                            —
                          </span>
                          <span
                            style={{
                              fontSize: "var(--text-small)",
                              color: "var(--text-dimmer)",
                              lineHeight: 1.5,
                            }}
                          >
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* CTA */}
                  <button
                    onClick={() => open(`Package — ${pkg.tier}`)}
                    className={pkg.featured ? "btn-primary" : "btn-ghost"}
                    style={{ width: "100%", justifyContent: "center" }}
                  >
                    Get Started
                  </button>
                </div>

                {/* Bottom accent line on featured */}
                {pkg.featured && (
                  <div
                    style={{
                      height: "3px",
                      background:
                        "linear-gradient(90deg, transparent, var(--gold), transparent)",
                    }}
                  />
                )}
              </motion.div>
            ))}
          </div>

          {/* Not sure CTA */}
          <div
            data-reveal
            style={{
              textAlign: "center",
              marginTop: "48px",
              padding: "36px",
              borderRadius: "var(--radius-md)",
              border: "1px solid var(--border)",
              background: "var(--glass)",
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "22px",
                fontWeight: 300,
                color: "var(--ivory)",
                marginBottom: "8px",
              }}
            >
              Not sure which package is right for you?
            </p>
            <p
              style={{
                fontSize: "var(--text-small)",
                color: "var(--text-dim)",
                marginBottom: "20px",
              }}
            >
              Tell us your vision and budget — we'll recommend the perfect fit.
            </p>
            <button
              onClick={() => open("Package — Not sure yet")}
              className="btn-primary"
            >
              Talk to Our Planner
            </button>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section
        style={{
          background: "var(--charcoal-2)",
          padding: "var(--sec-y) var(--sec-x)",
        }}
      >
        <div style={{ maxWidth: "var(--max-width)", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "56px" }}>
            <div
              className="ornament"
              data-reveal
              style={{ justifyContent: "center" }}
            >
              Compare
            </div>
            <h2
              data-reveal
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "var(--text-h2)",
                fontWeight: 300,
                color: "var(--ivory)",
              }}
            >
              Feature comparison
            </h2>
          </div>

          <div
            data-reveal
            style={{
              overflowX: "auto",
              borderRadius: "var(--radius-md)",
              border: "1px solid var(--border)",
            }}
          >
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                minWidth: "600px",
              }}
            >
              {/* Header */}
              <thead>
                <tr style={{ borderBottom: "1px solid var(--border)" }}>
                  <th
                    style={{
                      padding: "20px 24px",
                      textAlign: "left",
                      fontSize: "var(--text-caption)",
                      letterSpacing: "2px",
                      textTransform: "uppercase",
                      color: "var(--text-dimmer)",
                      fontFamily: "var(--font-body)",
                      fontWeight: 400,
                      width: "40%",
                    }}
                  >
                    Feature
                  </th>
                  {["Essential", "Classic", "Premium"].map((tier, i) => (
                    <th
                      key={tier}
                      style={{
                        padding: "20px 24px",
                        textAlign: "center",
                        fontFamily: "var(--font-display)",
                        fontSize: "18px",
                        fontWeight: 300,
                        color: i === 1 ? "var(--gold)" : "var(--ivory)",
                      }}
                    >
                      {tier}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {PACKAGE_FEATURES.map((feature, i) => (
                  <tr
                    key={feature.name}
                    style={{
                      borderBottom:
                        i < PACKAGE_FEATURES.length - 1
                          ? "1px solid rgba(201,151,58,0.08)"
                          : "none",
                      background:
                        i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.015)",
                    }}
                  >
                    <td style={{ padding: "16px 24px" }}>
                      <span
                        style={{
                          fontSize: "var(--text-small)",
                          color: "var(--text-full)",
                        }}
                      >
                        {feature.name}
                      </span>
                      {feature.note && (
                        <span
                          style={{
                            display: "block",
                            fontSize: "11px",
                            color: "var(--text-dimmer)",
                            marginTop: "2px",
                          }}
                        >
                          {feature.note}
                        </span>
                      )}
                    </td>
                    <td style={{ padding: "16px 24px", textAlign: "center" }}>
                      <InclusionIcon status={feature.essential} />
                    </td>
                    <td
                      style={{
                        padding: "16px 24px",
                        textAlign: "center",
                        background: "rgba(201,151,58,0.03)",
                      }}
                    >
                      <InclusionIcon status={feature.classic} />
                    </td>
                    <td style={{ padding: "16px 24px", textAlign: "center" }}>
                      <InclusionIcon status={feature.premium} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Legend */}
          <div
            data-reveal
            style={{
              display: "flex",
              gap: "28px",
              justifyContent: "center",
              marginTop: "24px",
              flexWrap: "wrap",
            }}
          >
            {[
              { icon: "✓", color: "var(--gold)", label: "Included" },
              {
                icon: "◐",
                color: "var(--marigold)",
                label: "Partially included (see note)",
              },
              { icon: "—", color: "var(--text-faint)", label: "Not included" },
            ].map(({ icon, color, label }) => (
              <div
                key={label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  fontSize: "var(--text-caption)",
                  color: "var(--text-dimmer)",
                  fontFamily: "var(--font-body)",
                }}
              >
                <span style={{ color, fontSize: "14px" }}>{icon}</span> {label}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section
        style={{
          background: "var(--burgundy)",
          padding: "80px var(--sec-x)",
          textAlign: "center",
          borderTop: "1px solid rgba(201,151,58,0.2)",
        }}
      >
        <div style={{ maxWidth: "640px", margin: "0 auto" }}>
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
            Ready to begin?
          </h2>
          <p
            data-reveal
            style={{
              fontSize: "var(--text-small)",
              color: "var(--blush)",
              lineHeight: 1.8,
              marginBottom: "36px",
            }}
          >
            Fill in a quick enquiry and our lead planner will call you within 24
            hours to walk you through the right package for your celebration.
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
              onClick={() => open("Packages Bottom CTA")}
              className="btn-primary"
              style={{ padding: "16px 40px" }}
            >
              Send Enquiry
            </button>
            <Link
              href="/contact"
              className="btn-ghost"
              style={{
                padding: "15px 40px",
                borderColor: "rgba(232,197,176,0.3)",
                color: "var(--blush)",
              }}
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 1024px) {
          [data-reveal-stagger] { grid-template-columns: 1fr !important; max-width: 540px; margin: 0 auto; }
        }
      `}</style>
    </>
  );
}
