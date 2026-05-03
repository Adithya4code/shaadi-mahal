"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: "var(--z-sticky)" as string,
        background: scrolled ? "rgba(13,8,2,0.96)" : "rgba(13,8,2,0.80)",
        backdropFilter: "blur(24px)",
        borderBottom: "1px solid var(--border)",
        transition: "background var(--t-normal)",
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
          style={{
            fontFamily: "var(--font-display), serif",
            fontSize: "20px",
            fontWeight: 300,
            letterSpacing: "0.5px",
            color: "var(--ivory)",
            whiteSpace: "nowrap",
          }}
        >
          Shaadi{" "}
          <em style={{ fontStyle: "italic", color: "var(--gold)" }}>Mahal</em>
        </Link>

        {/* Desktop Links */}
        <div
          style={{ display: "flex", alignItems: "center", gap: "4px" }}
          className="hidden-mobile"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              style={{
                padding: "8px 16px",
                fontSize: "var(--text-micro)",
                letterSpacing: "2.5px",
                textTransform: "uppercase",
                color:
                  pathname === link.href ? "var(--gold)" : "var(--text-dim)",
                borderBottom:
                  pathname === link.href
                    ? "1px solid var(--gold)"
                    : "1px solid transparent",
                transition: "color var(--t-fast), border-color var(--t-fast)",
                fontFamily: "var(--font-body), sans-serif",
              }}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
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

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          style={{
            display: "none",
            flexDirection: "column",
            gap: "5px",
            padding: "8px",
          }}
          className="show-mobile"
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              style={{
                display: "block",
                width: "22px",
                height: "1px",
                background: "var(--gold)",
                transition: "var(--t-fast)",
              }}
            />
          ))}
        </button>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          style={{
            background: "var(--off-black)",
            borderTop: "1px solid var(--border)",
            padding: "24px var(--sec-x-sm)",
          }}
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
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
            onClick={() => setMenuOpen(false)}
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
