"use client";
import { useTheme } from "@/context/ThemeContext";
import { motion, AnimatePresence } from "framer-motion";

export default function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const isLight = theme === "light";

  return (
    <motion.button
      onClick={toggle}
      aria-label={`Switch to ${isLight ? "dark" : "light"} mode`}
      initial={false}
      whileHover="hover"
      style={{
        position: "fixed",
        bottom: "28px",
        left: "28px",
        zIndex: "var(--z-modal)" as string,
        display: "flex",
        alignItems: "center",
        gap: "10px",
        padding: "10px 16px 10px 12px",
        borderRadius: "var(--radius-full)",
        border: "1px solid var(--border)",
        background: "var(--bg-card)",
        boxShadow: "var(--shadow-card)",
        cursor: "pointer",
        overflow: "hidden",
      }}
    >
      {/* Pill track */}
      <div
        style={{
          position: "relative",
          width: "36px",
          height: "20px",
          borderRadius: "var(--radius-full)",
          background: isLight ? "var(--gold)" : "rgba(201,151,58,0.15)",
          border: "1px solid var(--border)",
          flexShrink: 0,
          transition: "background 0.35s var(--ease-gold)",
        }}
      >
        <motion.div
          animate={{ x: isLight ? 17 : 1 }}
          transition={{ type: "spring", stiffness: 500, damping: 35 }}
          style={{
            position: "absolute",
            top: "2px",
            width: "14px",
            height: "14px",
            borderRadius: "50%",
            background: isLight ? "#FAF7F2" : "var(--gold)",
          }}
        />
      </div>

      {/* Label with icon swap */}
      <div
        style={{
          position: "relative",
          height: "16px",
          overflow: "hidden",
          minWidth: "52px",
        }}
      >
        <AnimatePresence mode="wait" initial={false}>
          {isLight ? (
            <motion.span
              key="light-label"
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -16, opacity: 0 }}
              transition={{ duration: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                display: "flex",
                alignItems: "center",
                gap: "5px",
                fontSize: "10px",
                letterSpacing: "1.5px",
                textTransform: "uppercase",
                fontFamily: "var(--font-body)",
                color: "var(--text-dim)",
                whiteSpace: "nowrap",
              }}
            >
              <svg
                width="11"
                height="11"
                viewBox="0 0 24 24"
                fill="none"
                stroke="var(--gold)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" />
                <line x1="12" y1="21" x2="12" y2="23" />
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                <line x1="1" y1="12" x2="3" y2="12" />
                <line x1="21" y1="12" x2="23" y2="12" />
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
              </svg>
              Light
            </motion.span>
          ) : (
            <motion.span
              key="dark-label"
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -16, opacity: 0 }}
              transition={{ duration: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                display: "flex",
                alignItems: "center",
                gap: "5px",
                fontSize: "10px",
                letterSpacing: "1.5px",
                textTransform: "uppercase",
                fontFamily: "var(--font-body)",
                color: "var(--text-dim)",
                whiteSpace: "nowrap",
              }}
            >
              <svg
                width="11"
                height="11"
                viewBox="0 0 24 24"
                fill="none"
                stroke="var(--gold)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
              Dark
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </motion.button>
  );
}
