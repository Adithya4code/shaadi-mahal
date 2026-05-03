// types/index.ts — Shaadi Mahal shared types

// ── Enquiry Form ──────────────────────────────────────────────
export type PackageTier = "Essential" | "Classic" | "Premium" | "Not sure yet";

export interface EnquiryFormData {
  name: string;
  phone: string;
  partnerName?: string;
  weddingDate?: string;
  package: PackageTier;
  message?: string;
  source?: string;
}

// ── Services ──────────────────────────────────────────────────
export interface ServiceItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  imageDimensions: { width: number; height: number };
  category: "planning" | "design" | "florals" | "coordination";
}

// ── Packages ──────────────────────────────────────────────────
export type InclusionStatus = true | false | "partial";

export interface PackageFeature {
  name: string;
  essential: InclusionStatus;
  classic: InclusionStatus;
  premium: InclusionStatus;
  note?: string;
}

export interface Package {
  id: PackageTier;
  tier: string;
  name: string;
  tagline: string;
  featured: boolean;
  imageUrl: string;
  imageAlt: string;
  includes: string[];
  excludes: string[];
}

// ── Gallery ───────────────────────────────────────────────────
export type GalleryCategory =
  | "Mandap"
  | "Florals"
  | "Lighting"
  | "Reception"
  | "Couple";

export interface GalleryImage {
  id: string;
  imageUrl: string;
  imageAlt: string;
  category: GalleryCategory;
  caption: string;
  colSpan: number; // out of 12
  rowSpan: number;
}

// ── Testimonials ──────────────────────────────────────────────
export interface Testimonial {
  id: string;
  coupleName: string;
  weddingType: string;
  date: string;
  quote: string;
  rating: number;
}

// ── Team ──────────────────────────────────────────────────────
export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  imageUrl: string;
}

// ── Stats ─────────────────────────────────────────────────────
export interface Stat {
  value: string;
  suffix?: string;
  label: string;
}

// ── Timeline Milestone ────────────────────────────────────────
export interface Milestone {
  year: string;
  title: string;
  description: string;
}
