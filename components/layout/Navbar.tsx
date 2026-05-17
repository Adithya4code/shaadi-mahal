"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_LINKS } from "@/lib/constants";

export default function Navbar() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const [pillStyle, setPillStyle] = useState({ left: 0, width: 0 });
  const [mounted, setMounted] = useState(false);

  const navRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const lastScrollY = useRef(0);

  useEffect(() => {
    setMounted(true);

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Always show navbar at the very top of the page
      if (currentScrollY < 10) {
        setVisible(true);
      }
      // Scrolling down: hide header
      else if (currentScrollY > lastScrollY.current && currentScrollY > 72) {
        setVisible(false);
        setMenuOpen(false); // Close mobile menu if they scroll down
      }
      // Scrolling up: reveal header
      else if (currentScrollY < lastScrollY.current) {
        setVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mounted) return;

    const activeKey = hoveredLink ?? pathname;
    const currentElement = linkRefs.current[activeKey];
    const parentNav = navRef.current;

    if (currentElement && parentNav) {
      const elRect = currentElement.getBoundingClientRect();
      const navRect = parentNav.getBoundingClientRect();
      setPillStyle({
        left: elRect.left - navRect.left,
        width: elRect.width,
      });
    }
  }, [hoveredLink, pathname, mounted]);

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: "var(--z-sticky, 100)" as any,
        // Moves the entire navbar up/down instantly with hardware-accelerated transforms
        transform: visible ? "translateY(0%)" : "translateY(-100%)",
        transition: "transform 0.3s cubic-bezier(0.25, 1, 0.5, 1)",
      }}
    >
      {/* Clean, Static Solid/Semi-solid Background with NO flashing blur changes */}
      <div
        style={{
          background: "var(--bg-navbar, #0a0a0a)",
          borderBottom: "1px solid var(--border, rgba(255,255,255,0.08))",
        }}
      >
        <nav
          ref={navRef}
          style={{
            maxWidth: "var(--max-width, 1440px)",
            margin: "0 auto",
            padding: "0 var(--sec-x, 2rem)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: "72px",
            position: "relative",
          }}
        >
          {/* Logo */}
          <Link
            href="/"
            style={{
              fontFamily: "var(--font-display), serif",
              fontSize: "22px",
              fontWeight: 300,
              color: "var(--text-full, #fff)",
              letterSpacing: "0.5px",
              position: "relative",
              zIndex: 10,
              textDecoration: "none",
            }}
          >
            Shaadi{" "}
            <motion.em
              style={{
                fontStyle: "italic",
                color: "var(--gold, #c9973a)",
                display: "inline-block",
              }}
              whileHover={{ scale: 1.04 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
            >
              Mahal
            </motion.em>
          </Link>

          {/* Desktop Navigation Links */}
          <div
            className="hidden-mobile"
            style={{
              display: "flex",
              alignItems: "center",
              position: "relative",
            }}
            onMouseLeave={() => setHoveredLink(null)}
          >
            {/* Sliding Pill Highlight Effect */}
            {mounted && pillStyle.width > 0 && (
              <motion.div
                animate={{ left: pillStyle.left, width: pillStyle.width }}
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
                style={{
                  position: "absolute",
                  top: "50%",
                  transform: "translateY(-50%)",
                  height: "36px",
                  borderRadius: "var(--radius-full, 9999px)",
                  background: hoveredLink
                    ? "var(--glass, rgba(255,255,255,0.03))"
                    : "rgba(201,151,58,0.06)",
                  border: hoveredLink
                    ? "1px solid var(--border, rgba(255,255,255,0.1))"
                    : "1px solid rgba(201,151,58,0.15)",
                  backdropFilter: "blur(4px)",
                  pointerEvents: "none",
                  zIndex: 0,
                  willChange: "left, width",
                }}
              />
            )}

            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  ref={(el) => {
                    linkRefs.current[link.href] = el;
                  }}
                  onMouseEnter={() => setHoveredLink(link.href)}
                  style={{
                    position: "relative",
                    zIndex: 1,
                    padding: "10px 20px",
                    fontSize: "var(--text-micro, 10px)",
                    letterSpacing: "2.5px",
                    textTransform: "uppercase",
                    fontFamily: "var(--font-body), sans-serif",
                    color: active
                      ? "var(--gold, #c9973a)"
                      : hoveredLink === link.href
                        ? "var(--text-full, #fff)"
                        : "var(--text-dim, rgba(255,255,255,0.6))",
                    transition: "color 0.25s ease",
                    whiteSpace: "nowrap",
                    textDecoration: "none",
                  }}
                >
                  {link.label}

                  {/* Clean Visual Dot Marker */}
                  {active && (
                    <motion.div
                      layoutId="navActiveDot"
                      style={{
                        position: "absolute",
                        bottom: "0px",
                        left: "50%",
                        transform: "translateX(-50%)",
                        width: "4px",
                        height: "4px",
                        borderRadius: "50%",
                        background: "var(--gold, #c9973a)",
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 28,
                      }}
                    />
                  )}
                </Link>
              );
            })}

            {/* Accent Action CTA */}
            <motion.div
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              style={{ marginLeft: "16px", position: "relative", zIndex: 1 }}
            >
              <Link
                href="/contact"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "10px 22px",
                  background: "var(--gold, #c9973a)",
                  color: "var(--bg-hero, #0a0a0a)",
                  borderRadius: "var(--radius-full, 9999px)",
                  fontSize: "10px",
                  fontWeight: 600,
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                  fontFamily: "var(--font-body), sans-serif",
                  boxShadow: "0 4px 14px rgba(201,151,58,0.2)",
                  whiteSpace: "nowrap",
                  textDecoration: "none",
                }}
              >
                <span style={{ fontSize: "8px" }}>◆</span>
                Get a Quote
              </Link>
            </motion.div>
          </div>

          {/* Mobile Hamburger Handle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            className="show-mobile"
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              display: "flex",
              flexDirection: "column",
              gap: "6px",
              padding: "12px",
              position: "relative",
              zIndex: 100,
            }}
          >
            <motion.span
              animate={{ rotate: menuOpen ? 45 : 0, y: menuOpen ? 7 : 0 }}
              style={{
                display: "block",
                width: "24px",
                height: "1px",
                background: "var(--gold, #c9973a)",
                transformOrigin: "center",
              }}
            />
            <motion.span
              animate={{ opacity: menuOpen ? 0 : 1, scaleX: menuOpen ? 0 : 1 }}
              style={{
                display: "block",
                width: "24px",
                height: "1px",
                background: "var(--gold, #c9973a)",
                transformOrigin: "center",
              }}
            />
            <motion.span
              animate={{ rotate: menuOpen ? -45 : 0, y: menuOpen ? -7 : 0 }}
              style={{
                display: "block",
                width: "24px",
                height: "1px",
                background: "var(--gold, #c9973a)",
                transformOrigin: "center",
              }}
            />
          </button>
        </nav>
      </div>

      {/* Expanded Mobile Menu Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.25, 1, 0.5, 1] }}
            style={{
              background: "var(--bg-navbar, rgba(10, 10, 10, 0.95))",
              backdropFilter: "blur(32px)",
              WebkitBackdropFilter: "blur(32px)",
              borderBottom: "1px solid var(--border, rgba(255,255,255,0.1))",
              overflow: "hidden",
            }}
          >
            <div style={{ padding: "16px var(--sec-x, 2rem) 32px" }}>
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04, duration: 0.25 }}
                >
                  <Link
                    href={link.href}
                    style={{
                      display: "block",
                      padding: "16px 0",
                      fontSize: "11px",
                      letterSpacing: "3px",
                      textTransform: "uppercase",
                      color:
                        pathname === link.href
                          ? "var(--gold, #c9973a)"
                          : "var(--text-dim, rgba(255,255,255,0.6))",
                      borderBottom:
                        "1px solid var(--border, rgba(255,255,255,0.05))",
                      fontFamily: "var(--font-body), sans-serif",
                      textDecoration: "none",
                    }}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: NAV_LINKS.length * 0.04 + 0.1 }}
                style={{ marginTop: "24px" }}
              >
                <Link
                  href="/contact"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px",
                    padding: "14px 24px",
                    background: "var(--gold, #c9973a)",
                    color: "var(--bg-hero, #0a0a0a)",
                    borderRadius: "var(--radius-full, 9999px)",
                    fontSize: "10px",
                    fontWeight: 600,
                    letterSpacing: "2px",
                    textTransform: "uppercase",
                    fontFamily: "var(--font-body), sans-serif",
                    textDecoration: "none",
                    boxShadow: "0 4px 14px rgba(201,151,58,0.15)",
                  }}
                >
                  <span style={{ fontSize: "8px" }}>◆</span> Get a Quote
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
