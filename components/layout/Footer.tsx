"use client";

import Link from "next/link";
import { NAV_LINKS, SITE } from "@/lib/constants";

export default function Footer() {
  return (
    <footer
      style={{
        background: "var(--off-black)",
        borderTop: "1px solid var(--border)",
        paddingTop: "64px",
        paddingBottom: "40px",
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
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "48px",
            marginBottom: "56px",
          }}
        >
          {/* Brand */}
          <div>
            <div
              style={{
                fontFamily: "var(--font-display), serif",
                fontSize: "28px",
                fontWeight: 300,
                marginBottom: "12px",
              }}
            >
              Shaadi{" "}
              <em style={{ fontStyle: "italic", color: "var(--gold)" }}>
                Mahal
              </em>
            </div>
            <p
              style={{
                fontSize: "var(--text-small)",
                color: "var(--text-dim)",
                lineHeight: 1.85,
                maxWidth: "260px",
                marginBottom: "20px",
              }}
            >
              {SITE.tagline}
              <br />
              Bangalore's finest wedding studio since {SITE.founded}.
            </p>
            <div className="ornament" style={{ marginBottom: 0 }}>
              Est. 2012
            </div>
          </div>

          {/* Navigation */}
          <div>
            <div className="label" style={{ marginBottom: "20px" }}>
              Explore
            </div>
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  display: "block",
                  marginBottom: "12px",
                  fontSize: "var(--text-small)",
                  color: "var(--text-dim)",
                  transition: "color var(--t-fast)",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = "var(--gold)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "var(--text-dim)")
                }
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Contact */}
          <div>
            <div className="label" style={{ marginBottom: "20px" }}>
              Get in Touch
            </div>
            <p
              style={{
                fontSize: "var(--text-small)",
                color: "var(--text-dim)",
                lineHeight: 1.85,
                marginBottom: "8px",
              }}
            >
              {SITE.location}
            </p>
            <a
              href={`mailto:${SITE.email}`}
              style={{
                display: "block",
                fontSize: "var(--text-small)",
                color: "var(--gold)",
                marginBottom: "8px",
              }}
            >
              {SITE.email}
            </a>
            <a
              href={`tel:${SITE.phone}`}
              style={{
                display: "block",
                fontSize: "var(--text-small)",
                color: "var(--text-dim)",
                marginBottom: "20px",
              }}
            >
              {SITE.phone}
            </a>
            <a
              href={`https://wa.me/${SITE.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              style={{ fontSize: "9px", padding: "10px 20px" }}
            >
              WhatsApp Us
            </a>
          </div>

          {/* Quote CTA */}
          <div>
            <div className="label" style={{ marginBottom: "20px" }}>
              Begin Your Story
            </div>
            <p
              style={{
                fontSize: "var(--text-small)",
                color: "var(--text-dim)",
                lineHeight: 1.85,
                marginBottom: "24px",
              }}
            >
              Every great wedding starts with a single conversation. Let's have
              ours.
            </p>
            <Link href="/contact" className="btn-ghost">
              Send an Enquiry
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            borderTop: "1px solid var(--border)",
            paddingTop: "28px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "12px",
          }}
        >
          <p
            style={{
              fontSize: "var(--text-caption)",
              color: "var(--text-dimmer)",
              letterSpacing: "1px",
            }}
          >
            © {new Date().getFullYear()} Shaadi Mahal. All rights reserved.
          </p>
          <p
            style={{
              fontSize: "var(--text-caption)",
              color: "var(--text-dimmer)",
              fontStyle: "italic",
              fontFamily: "var(--font-display), serif",
            }}
          >
            "Where love becomes a legend."
          </p>
        </div>
      </div>
    </footer>
  );
}
