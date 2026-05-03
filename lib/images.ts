// lib/images.ts — Shaadi Mahal Image Library
// All images served locally from /public/images for optimal performance
// Faster load times, no external dependencies, instant delivery

export const IMAGES = {
  // ── Hero & Global ──────────────────────────────────────────────
  HERO_MAIN: "/images/hero/hero_main.jpg",
  HERO_MANDAP: "/images/hero/hero_mandap.jpg",
  HERO_COUPLE: "/images/hero/hero_couple.jpg",
  HERO_CEREMONY: "/images/hero/hero_ceremony.jpg",
  BG_TESTIMONIALS: "/images/hero/bg_testimonials.jpg",

  // ── Services ────────────────────────────────────────────────
  SVC_PLANNER: "/images/services/svc_planner.jpg",
  SVC_BUDGET: "/images/services/svc_budget.jpg",
  SVC_VENUE: "/images/services/svc_venue.jpg",
  SVC_VENDOR: "/images/services/svc_vendor.jpg",
  SVC_THEME: "/images/services/svc_theme.jpg",
  SVC_FLORALS: "/images/services/svc_florals.jpg",
  SVC_FLORAL_ARCH: "/images/services/svc_floral_arch.jpg",
  SVC_LIGHTING: "/images/services/svc_lighting.jpg",
  SVC_COORDINATION: "/images/services/svc_coordination.jpg",
  SVC_GUESTS: "/images/services/svc_guests.jpg",

  // ── Gallery ─────────────────────────────────────────────────
  G01: "/images/gallery/g01.jpg",
  G02: "/images/gallery/g02.jpg",
  G03: "/images/gallery/g03.jpg",
  G04: "/images/gallery/g04.jpg",
  G05: "/images/gallery/g05.jpg",
  G06: "/images/gallery/g06.jpg",
  G07: "/images/gallery/g07.jpg",
  G08: "/images/gallery/g08.jpg",
  G09: "/images/gallery/g09.jpg",
  G10: "/images/gallery/g10.jpg",
  G11: "/images/gallery/g11.jpg",
  G12: "/images/gallery/g12.jpg",

  // ── Team / About ────────────────────────────────────────────
  TEAM_FOUNDER: "/images/about/team_founder.jpg",
  TEAM_FLORALS: "/images/about/team_florals.jpg",
  TEAM_DESIGN: "/images/about/team_design.jpg",
  TEAM_EVENTS: "/images/about/team_events.jpg",
} as const;

export type ImageKey = keyof typeof IMAGES;
