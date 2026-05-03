"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { NAV_LINKS } from "@/lib/constants";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: "var(--z-sticky)" as string,
        background: scrolled ? "rgba(13,8,2,0.97)" : "rgba(13,8,2,0.82)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderBottom: "1px solid var(--border)",
        transition: "background 0.3s ease",
      }}
    >
      <nav
        style={{
          maxWidth: "var(--max-width)",
          margin: "0 auto",
          padding: "0 var(--sec-x)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: "64px",
        }}
      >
        {/* Logo */}
        <Link
          href="/"
          prefetch
          style={{
            fontFamily: "var(--font-display), serif",
            fontSize: "20px",
            fontWeight: 300,
            letterSpacing: "0.5px",
            color: "var(--ivory)",
          }}
        >
          Shaadi{" "}
          <em style={{ fontStyle: "italic", color: "var(--gold)" }}>Mahal</em>
        </Link>

        {/* Desktop links */}
        <div
          className="hidden-mobile"
          style={{ display: "flex", alignItems: "center", gap: "4px" }}
        >
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                prefetch
                style={{
                  padding: "8px 16px",
                  fontSize: "var(--text-micro)",
                  letterSpacing: "2.5px",
                  textTransform: "uppercase",
                  color: active ? "var(--gold)" : "var(--text-dim)",
                  borderBottom: `1px solid ${active ? "var(--gold)" : "transparent"}`,
                  transition: "color 0.15s ease, border-color 0.15s ease",
                  fontFamily: "var(--font-body), sans-serif",
                }}
                onMouseEnter={(e) => {
                  if (!active) e.currentTarget.style.color = "var(--ivory)";
                }}
                onMouseLeave={(e) => {
                  if (!active) e.currentTarget.style.color = "var(--text-dim)";
                }}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/contact"
            prefetch
            className="btn-primary"
            style={{
              marginLeft: "16px",
              padding: "10px 24px",
              fontSize: "9px",
            }}
          >
            Get a Quote
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          className="show-mobile"
          style={{
            display: "none",
            flexDirection: "column",
            gap: "5px",
            padding: "8px",
            cursor: "pointer",
            border: "none",
            background: "none",
          }}
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              style={{
                display: "block",
                width: "22px",
                height: "1px",
                background: "var(--gold)",
                transition: "0.2s ease",
              }}
            />
          ))}
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          style={{
            background: "rgba(13,8,2,0.98)",
            borderTop: "1px solid var(--border)",
            padding: "20px var(--sec-x-sm) 28px",
          }}
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              prefetch
              style={{
                display: "block",
                padding: "14px 0",
                fontSize: "var(--text-micro)",
                letterSpacing: "3px",
                textTransform: "uppercase",
                color:
                  pathname === link.href ? "var(--gold)" : "var(--text-dim)",
                borderBottom: "1px solid var(--border)",
                fontFamily: "var(--font-body), sans-serif",
              }}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            prefetch
            className="btn-primary"
            style={{ display: "inline-flex", marginTop: "20px" }}
          >
            Get a Quote
          </Link>
        </div>
      )}
    </header>
  );
}
