"use client";
import { useState, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { GALLERY_IMAGES, GALLERY_CATEGORIES } from "@/lib/constants";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import type { GalleryCategory } from "@/types";

export default function GalleryPage() {
  useScrollReveal();
  const [activeCategory, setActiveCategory] = useState<"All" | GalleryCategory>(
    "All",
  );
  const [lightbox, setLightbox] = useState<string | null>(null);

  const filtered =
    activeCategory === "All"
      ? GALLERY_IMAGES
      : GALLERY_IMAGES.filter((img) => img.category === activeCategory);

  const lightboxImg = GALLERY_IMAGES.find((img) => img.id === lightbox);

  const closeLightbox = useCallback(() => setLightbox(null), []);

  return (
    <>
      {/* Hero */}
      <section
        style={{
          background: "var(--off-black)",
          padding: "calc(var(--sec-y) * 1.1) var(--sec-x) var(--sec-y)",
          maxWidth: "var(--max-width)",
          margin: "0 auto",
          textAlign: "center",
        }}
      >
        <div
          className="ornament"
          data-reveal
          style={{ justifyContent: "center" }}
        >
          Our Portfolio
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
          Moments that
          <br />
          <em style={{ color: "var(--gold)", fontStyle: "italic" }}>
            became legend.
          </em>
        </h1>
        <p
          data-reveal
          style={{
            fontSize: "var(--text-small)",
            color: "var(--text-dim)",
            maxWidth: "460px",
            margin: "0 auto",
            lineHeight: 1.8,
          }}
        >
          Every image here is a real wedding we planned, designed, and delivered
          — in Bangalore and beyond.
        </p>
      </section>

      {/* Filter tabs */}
      <div
        style={{
          position: "sticky",
          top: "64px",
          zIndex: 90,
          background: "rgba(13,8,2,0.92)",
          backdropFilter: "blur(16px)",
          borderBottom: "1px solid var(--border)",
          padding: "0 var(--sec-x)",
        }}
      >
        <div
          style={{
            maxWidth: "var(--max-width)",
            margin: "0 auto",
            display: "flex",
            gap: "4px",
            overflowX: "auto",
            padding: "12px 0",
            scrollbarWidth: "none",
          }}
        >
          {GALLERY_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{
                flexShrink: 0,
                padding: "8px 20px",
                borderRadius: "var(--radius-full)",
                border: "1px solid",
                borderColor:
                  activeCategory === cat ? "var(--gold)" : "var(--border)",
                background:
                  activeCategory === cat
                    ? "rgba(201,151,58,0.12)"
                    : "transparent",
                color:
                  activeCategory === cat ? "var(--gold)" : "var(--text-dim)",
                fontSize: "var(--text-caption)",
                letterSpacing: "2px",
                textTransform: "uppercase",
                fontFamily: "var(--font-body)",
                transition: "all var(--t-fast)",
                cursor: "pointer",
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Masonry grid */}
      <section
        style={{
          background: "var(--charcoal)",
          padding: "var(--sec-y) var(--sec-x)",
        }}
      >
        <div style={{ maxWidth: "var(--max-width)", margin: "0 auto" }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
              style={{
                columns: "3",
                columnGap: "16px",
              }}
            >
              {filtered.map((img, i) => (
                <motion.div
                  key={img.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: i * 0.06,
                    ease: [0.25, 0.46, 0.45, 0.94],
                  }}
                  onClick={() => setLightbox(img.id)}
                  style={{
                    breakInside: "avoid",
                    marginBottom: "16px",
                    borderRadius: "var(--radius-md)",
                    overflow: "hidden",
                    cursor: "zoom-in",
                    position: "relative",
                    display: "block",
                  }}
                >
                  <div style={{ position: "relative", width: "100%" }}>
                    <Image
                      src={img.imageUrl}
                      alt={img.imageAlt}
                      width={600}
                      height={i % 3 === 0 ? 750 : i % 3 === 1 ? 480 : 600}
                      style={{
                        width: "100%",
                        height: "auto",
                        display: "block",
                        transition: "transform 0.5s var(--ease-gold)",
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
                    {/* Hover overlay */}
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        background:
                          "linear-gradient(to top, rgba(13,8,2,0.8) 0%, transparent 55%)",
                        opacity: 0,
                        transition: "opacity var(--t-normal)",
                      }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.opacity = "1")
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.opacity = "0")
                      }
                    >
                      <div
                        style={{
                          position: "absolute",
                          bottom: "16px",
                          left: "16px",
                          right: "16px",
                        }}
                      >
                        <span
                          className="pill pill-gold"
                          style={{
                            marginBottom: "6px",
                            display: "inline-block",
                          }}
                        >
                          {img.category}
                        </span>
                        <p style={{ fontSize: "13px", color: "var(--ivory)" }}>
                          {img.caption}
                        </p>
                      </div>
                      <div
                        style={{
                          position: "absolute",
                          top: "50%",
                          left: "50%",
                          transform: "translate(-50%,-50%)",
                          color: "var(--gold)",
                          fontSize: "24px",
                        }}
                      >
                        ⊕
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && lightboxImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeLightbox}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 300,
              background: "rgba(13,8,2,0.97)",
              backdropFilter: "blur(20px)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "24px",
            }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
              onClick={(e) => e.stopPropagation()}
              style={{
                position: "relative",
                maxWidth: "900px",
                width: "100%",
                borderRadius: "var(--radius-lg)",
                overflow: "hidden",
              }}
            >
              <Image
                src={lightboxImg.imageUrl.replace("w=1200", "w=1800")}
                alt={lightboxImg.imageAlt}
                width={900}
                height={600}
                style={{ width: "100%", height: "auto", display: "block" }}
              />
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  padding: "24px 28px",
                  background:
                    "linear-gradient(to top, rgba(13,8,2,0.92) 0%, transparent 100%)",
                }}
              >
                <span
                  className="pill pill-gold"
                  style={{ marginBottom: "8px", display: "inline-block" }}
                >
                  {lightboxImg.category}
                </span>
                <p style={{ fontSize: "14px", color: "var(--ivory)" }}>
                  {lightboxImg.caption}
                </p>
              </div>
              {/* Close */}
              <button
                onClick={closeLightbox}
                style={{
                  position: "absolute",
                  top: "16px",
                  right: "16px",
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  background: "rgba(13,8,2,0.7)",
                  border: "1px solid var(--border)",
                  color: "var(--ivory)",
                  fontSize: "18px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                ×
              </button>
            </motion.div>

            {/* Prev / Next */}
            {["prev", "next"].map((dir) => {
              const idx = filtered.findIndex((i) => i.id === lightbox);
              const target =
                dir === "prev" ? filtered[idx - 1] : filtered[idx + 1];
              if (!target) return null;
              return (
                <button
                  key={dir}
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightbox(target.id);
                  }}
                  style={{
                    position: "fixed",
                    top: "50%",
                    transform: "translateY(-50%)",
                    [dir === "prev" ? "left" : "right"]: "24px",
                    width: "48px",
                    height: "48px",
                    borderRadius: "50%",
                    background: "rgba(13,8,2,0.6)",
                    border: "1px solid var(--border)",
                    color: "var(--gold)",
                    fontSize: "20px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {dir === "prev" ? "‹" : "›"}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 1024px) { div[style*="columns: 3"] { columns: 2 !important; } }
        @media (max-width: 640px)  { div[style*="columns: 3"] { columns: 1 !important; } }
      `}</style>
    </>
  );
}
