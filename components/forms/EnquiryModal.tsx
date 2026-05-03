"use client";
import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useEnquiryModal } from "@/context/EnquiryModalContext";
import EnquiryForm from "./EnquiryForm";

export default function EnquiryModal() {
  const { isOpen, close, source } = useEnquiryModal();

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [close]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={close}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: "var(--z-modal)" as string,
            background: "rgba(13,8,2,0.92)",
            backdropFilter: "blur(12px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 32, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "var(--charcoal-2)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius-lg)",
              padding: "48px",
              width: "100%",
              maxWidth: "640px",
              maxHeight: "90vh",
              overflowY: "auto",
              position: "relative",
            }}
          >
            {/* Close */}
            <button
              onClick={close}
              aria-label="Close"
              style={{
                position: "absolute",
                top: "20px",
                right: "20px",
                width: "36px",
                height: "36px",
                borderRadius: "50%",
                border: "1px solid var(--border)",
                color: "var(--text-dim)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "16px",
                lineHeight: 1,
              }}
            >
              ×
            </button>

            {/* Header */}
            <div style={{ marginBottom: "32px" }}>
              <div className="ornament" style={{ marginBottom: "16px" }}>
                Begin Your Story
              </div>
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(28px,4vw,40px)",
                  fontWeight: 300,
                  color: "var(--ivory)",
                  lineHeight: 1.1,
                }}
              >
                Tell us about your
                <br />
                <em style={{ fontStyle: "italic", color: "var(--gold)" }}>
                  wedding
                </em>
              </h2>
            </div>

            <EnquiryForm
              source={source}
              onSuccess={() => setTimeout(close, 3000)}
              compact
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
