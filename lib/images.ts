"use client";

// lib/images.ts — Shaadi Mahal Image Library
// All sourced from Unsplash (free, commercial use allowed).
// Always use next/image with these URLs.
// Append ?auto=format&fit=crop&w=<width>&q=85 for optimal delivery.

const BASE = "https://images.unsplash.com";

function img(photoId: string, w = 1200) {
  return `${BASE}/${photoId}?auto=format&fit=crop&w=${w}&q=85`;
}

// ── Hero & Global ──────────────────────────────────────────────
export const IMAGES = {
  // Full-screen homepage hero background
  HERO_MAIN: img("photo-1606800052052-a08af7148866", 1920),

  // Homepage second section – large editorial portrait (left of split)
  HERO_MANDAP: img("photo-1583939003579-730e3918a45a", 900),

  // About page hero – tall portrait couple
  HERO_COUPLE: img("photo-1591604466107-ec97de577aff", 800),

  // Contact page background
  HERO_CEREMONY: img("photo-1519741497674-611481863552", 1920),

  // Testimonials section background (heavily blurred dark overlay)
  BG_TESTIMONIALS: img("photo-1622547748225-3fc4abd2cca0", 1920),

  // ── Services ────────────────────────────────────────────────
  SVC_PLANNER: img("photo-1540575467063-178a50c2df87", 600),
  SVC_BUDGET: img("photo-1554224155-6726b3ff858f", 600),
  SVC_VENUE: img("photo-1464366400600-7168b8af9bc3", 1200),
  SVC_VENDOR: img("photo-1519225421980-715cb0215aed", 600),
  SVC_THEME: img("photo-1507089947368-19c1da9775ae", 600),
  SVC_FLORALS: img("photo-1558618666-fcd25c85cd64", 1920),
  SVC_FLORAL_ARCH: img("photo-1519741347686-c1e0aadf4611", 800),
  SVC_LIGHTING: img("photo-1481214110143-ed630356e1bb", 1200),
  SVC_COORDINATION: img("photo-1511795409834-ef04bbd61622", 600),
  SVC_GUESTS: img("photo-1470229722913-7c0e2dbbafd3", 900),

  // ── Gallery ─────────────────────────────────────────────────
  G01: img("photo-1606800052052-a08af7148866", 1200),
  G02: img("photo-1558618666-fcd25c85cd64", 1200),
  G03: img("photo-1481214110143-ed630356e1bb", 1200),
  G04: img("photo-1583939003579-730e3918a45a", 1200),
  G05: img("photo-1519741347686-c1e0aadf4611", 1200),
  G06: img("photo-1464366400600-7168b8af9bc3", 1200),
  G07: img("photo-1591604466107-ec97de577aff", 1200),
  G08: img("photo-1519225421980-715cb0215aed", 1200),
  G09: img("photo-1511795409834-ef04bbd61622", 1200),
  G10: img("photo-1622547748225-3fc4abd2cca0", 1200),
  G11: img("photo-1470229722913-7c0e2dbbafd3", 1200),
  G12: img("photo-1540575467063-178a50c2df87", 1200),

  // ── Team / About ────────────────────────────────────────────
  TEAM_FOUNDER: img("photo-1573496359142-b8d87734a5a2", 400),
  TEAM_FLORALS: img("photo-1580489944761-15a19d654956", 400),
  TEAM_DESIGN: img("photo-1507003211169-0a1dd7228f2d", 400),
  TEAM_EVENTS: img("photo-1531746020798-e6953c6e8e04", 400),
} as const;

export type ImageKey = keyof typeof IMAGES;
