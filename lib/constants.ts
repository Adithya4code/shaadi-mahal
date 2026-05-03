// lib/constants.ts — Shaadi Mahal static data
// Single source of truth for all content used across pages.

import { IMAGES } from "./images";
import type {
  ServiceItem,
  Package,
  PackageFeature,
  GalleryImage,
  Testimonial,
  TeamMember,
  Stat,
  Milestone,
} from "@/types";

// ─────────────────────────────────────────────
// SERVICES (10 total)
// ─────────────────────────────────────────────
export const SERVICES: ServiceItem[] = [
  {
    id: "dedicated-planner",
    name: "Dedicated Planner",
    tagline: "Your personal wedding architect, from first call to final vow.",
    description:
      "One dedicated planner assigned to your wedding from the very first conversation. They learn your story, your family, your vision — and translate it all into a celebration that feels unmistakably you. Available seven days a week.",
    imageUrl: IMAGES.SVC_PLANNER,
    imageAlt:
      "Wedding planner consulting with a couple over floral arrangements",
    imageDimensions: { width: 600, height: 700 },
    category: "planning",
  },
  {
    id: "budget-planning",
    name: "Budget Planning",
    tagline: "Clarity over every rupee, so you never have to worry.",
    description:
      "A transparent, itemised budget built around your priorities. We track every expense in real time and find creative ways to stretch your vision further — without sacrificing an ounce of elegance.",
    imageUrl: IMAGES.SVC_BUDGET,
    imageAlt: "Detailed wedding budget planning spreadsheet and documents",
    imageDimensions: { width: 600, height: 400 },
    category: "planning",
  },
  {
    id: "venue-selection",
    name: "Venue Selection",
    tagline:
      "The right space makes the story. We know every room in Bangalore.",
    description:
      "From heritage palaces in Whitefield to lush garden lawns in Sarjapur, we curate a shortlist of venues that match your guest count, aesthetic, and budget. We negotiate on your behalf and handle all logistics.",
    imageUrl: IMAGES.SVC_VENUE,
    imageAlt: "Grand wedding reception hall with golden lighting",
    imageDimensions: { width: 1200, height: 700 },
    category: "planning",
  },
  {
    id: "vendor-coordination",
    name: "Vendor Coordination",
    tagline: "The best artisans in Bangalore, curated and coordinated for you.",
    description:
      "Caterers, photographers, makeup artists, DJ, sound — we manage relationships with 50+ trusted vendors. You meet them, approve them, and never have to chase a deadline again. We handle every contract, every call.",
    imageUrl: IMAGES.SVC_VENDOR,
    imageAlt: "Wedding vendors coordinating setup at an event",
    imageDimensions: { width: 600, height: 600 },
    category: "coordination",
  },
  {
    id: "custom-theme-design",
    name: "Custom Theme Design",
    tagline: "A world built just for your wedding — from mood board to mandap.",
    description:
      "We design your wedding&apos;s complete visual language: colour palette, textile choices, invitation style, table styling, backdrop design. Every element speaks the same language — yours. Inspired by Mughal grandeur and contemporary Indian weddings.",
    imageUrl: IMAGES.SVC_THEME,
    imageAlt:
      "Elegant wedding theme mood board with fabric swatches and florals",
    imageDimensions: { width: 600, height: 700 },
    category: "design",
  },
  {
    id: "premium-florals",
    name: "Premium Florals",
    tagline: "From Hebbal's marigold strings to imported orchid installations.",
    description:
      "Our floral director sources blooms from Bangalore's Hebbal flower market each morning and coordinates exotic imports for Premium packages. Ceiling installations, arched entrances, table centrepieces — everything blooms exactly as you imagined.",
    imageUrl: IMAGES.SVC_FLORALS,
    imageAlt: "Lush floral arch with roses and jasmine at a wedding entrance",
    imageDimensions: { width: 1920, height: 900 },
    category: "florals",
  },
  {
    id: "floral-decor",
    name: "Floral Décor",
    tagline: "The mandap, the stage, every table — alive with flowers.",
    description:
      "Full-venue floral décor across all wedding functions: Mehendi, Haldi, Sangeet, and the main ceremony. Marigold garlands for the mandap, jasmine strings for the entrance, rose petals for the aisle.",
    imageUrl: IMAGES.SVC_FLORAL_ARCH,
    imageAlt: "Floral arch framing the wedding mandap ceremony",
    imageDimensions: { width: 800, height: 1000 },
    category: "florals",
  },
  {
    id: "lighting-design",
    name: "Lighting Design",
    tagline:
      "Fairy lights, chandeliers, and canopy installations that make time stop.",
    description:
      "We design the lighting blueprint for your entire venue — warm fairy light canopies, pin-spot table lighting, dramatic uplighting for the mandap, and ceremony ambience that photographs beautifully at every hour.",
    imageUrl: IMAGES.SVC_LIGHTING,
    imageAlt: "Fairy light canopy illuminating an outdoor wedding reception",
    imageDimensions: { width: 1200, height: 800 },
    category: "design",
  },
  {
    id: "day-of-coordination",
    name: "Day-of Coordination",
    tagline: "You celebrate. We orchestrate every moving piece.",
    description:
      "On your wedding day, our coordinators are on site from sunrise to the last dance. Vendor arrivals, ceremony timing, family management, emergency kit — nothing is left to chance. You experience your wedding; we run it.",
    imageUrl: IMAGES.SVC_COORDINATION,
    imageAlt:
      "Wedding coordinator managing the ceremony setup on the wedding day",
    imageDimensions: { width: 600, height: 600 },
    category: "coordination",
  },
  {
    id: "guest-management",
    name: "Guest Management",
    tagline: "Every guest feels like the most important person in the room.",
    description:
      "Digital RSVP management, seating arrangements, welcome kits, airport transfers, hotel room blocks — we ensure every guest, from your nani to your college friends, has an experience as warm as your wedding itself.",
    imageUrl: IMAGES.SVC_GUESTS,
    imageAlt: "Guests celebrating joyfully at a festive wedding reception",
    imageDimensions: { width: 900, height: 600 },
    category: "coordination",
  },
];

// ─────────────────────────────────────────────
// PACKAGES (3 tiers)
// ─────────────────────────────────────────────
export const PACKAGES: Package[] = [
  {
    id: "Essential",
    tier: "Essential",
    name: "The Essential",
    tagline: "Everything you need, nothing you don't — beautifully done.",
    featured: false,
    imageUrl: IMAGES.SVC_VENUE,
    imageAlt: "Elegant essential wedding setup with clean floral arrangements",
    includes: [
      "Dedicated Planner",
      "Budget Planning",
      "Venue Selection (3 options)",
      "Vendor Coordination (up to 5)",
      "Day-of Coordination (1 coordinator)",
      "Basic Floral Décor — entrance, stage & 5 tables",
    ],
    excludes: [
      "Custom Theme Design",
      "Lighting Design",
      "Guest Management",
      "Premium Florals",
    ],
  },
  {
    id: "Classic",
    tier: "Classic",
    name: "The Classic",
    tagline:
      "The complete wedding experience — elegant, stress-free, unforgettable.",
    featured: true,
    imageUrl: IMAGES.SVC_THEME,
    imageAlt:
      "Classic wedding with full floral décor and custom lighting design",
    includes: [
      "Everything in Essential",
      "Custom Theme Design",
      "Full Floral Décor (entire venue)",
      "Lighting Design",
      "Day-of Coordination (2 coordinators)",
      "Digital Guest Management",
    ],
    excludes: ["Premium Florals (exotic/imported)"],
  },
  {
    id: "Premium",
    tier: "Premium",
    name: "The Premium",
    tagline: "No limits, no compromises — a wedding that becomes a legend.",
    featured: false,
    imageUrl: IMAGES.SVC_FLORALS,
    imageAlt:
      "Premium wedding with imported orchids and full venue floral installations",
    includes: [
      "Everything in Classic",
      "Premium Florals — imported orchids & exotic botanicals",
      "Full Guest Concierge — hotel, airport, gifting",
      "Finance Manager",
      "Full coordinator team (4+)",
      "Complete ceiling floral installations",
    ],
    excludes: [],
  },
];

// ─────────────────────────────────────────────
// PACKAGE COMPARISON TABLE (10 features × 3 tiers)
// ─────────────────────────────────────────────
export const PACKAGE_FEATURES: PackageFeature[] = [
  { name: "Dedicated Planner", essential: true, classic: true, premium: true },
  { name: "Budget Planning", essential: true, classic: true, premium: true },
  {
    name: "Venue Selection",
    essential: "partial",
    classic: true,
    premium: true,
    note: "Essential: 3 options",
  },
  {
    name: "Vendor Coordination",
    essential: "partial",
    classic: true,
    premium: true,
    note: "Essential: up to 5 vendors",
  },
  {
    name: "Custom Theme Design",
    essential: false,
    classic: true,
    premium: true,
  },
  {
    name: "Floral Décor",
    essential: "partial",
    classic: true,
    premium: true,
    note: "Essential: entrance, stage & 5 tables",
  },
  { name: "Lighting Design", essential: false, classic: true, premium: true },
  {
    name: "Day-of Coordination",
    essential: "partial",
    classic: "partial",
    premium: true,
    note: "Essential: 1 | Classic: 2 | Premium: 4+",
  },
  {
    name: "Guest Management",
    essential: false,
    classic: "partial",
    premium: true,
    note: "Classic: digital | Premium: full concierge",
  },
  {
    name: "Premium Florals (imported)",
    essential: false,
    classic: false,
    premium: true,
  },
];

// ─────────────────────────────────────────────
// GALLERY (12 images)
// ─────────────────────────────────────────────
export const GALLERY_IMAGES: GalleryImage[] = [
  {
    id: "G01",
    imageUrl: IMAGES.G01,
    imageAlt: "Grand floral mandap with marigold garlands",
    category: "Mandap",
    caption: "Grand floral mandap · marigold garlands",
    colSpan: 5,
    rowSpan: 7,
  },
  {
    id: "G02",
    imageUrl: IMAGES.G02,
    imageAlt: "Rose and jasmine entrance arch",
    category: "Florals",
    caption: "Rose & jasmine entrance arch",
    colSpan: 4,
    rowSpan: 4,
  },
  {
    id: "G03",
    imageUrl: IMAGES.G03,
    imageAlt: "Fairy light canopy outdoor lawn",
    category: "Lighting",
    caption: "Fairy light canopy · outdoor lawn",
    colSpan: 3,
    rowSpan: 4,
  },
  {
    id: "G04",
    imageUrl: IMAGES.G04,
    imageAlt: "Sacred fire ceremony at dusk",
    category: "Mandap",
    caption: "Sacred fire ceremony · dusk",
    colSpan: 5,
    rowSpan: 5,
  },
  {
    id: "G05",
    imageUrl: IMAGES.G05,
    imageAlt: "Floral arch framing",
    category: "Florals",
    caption: "Floral arch framing",
    colSpan: 4,
    rowSpan: 5,
  },
  {
    id: "G06",
    imageUrl: IMAGES.G06,
    imageAlt: "Reception hall at golden hour",
    category: "Reception",
    caption: "Reception hall · golden hour",
    colSpan: 3,
    rowSpan: 3,
  },
  {
    id: "G07",
    imageUrl: IMAGES.G07,
    imageAlt: "Bride portrait with bokeh florals",
    category: "Couple",
    caption: "Bride portrait · bokeh florals",
    colSpan: 4,
    rowSpan: 4,
  },
  {
    id: "G08",
    imageUrl: IMAGES.G08,
    imageAlt: "Grand reception with family celebration",
    category: "Reception",
    caption: "Grand reception · family celebration",
    colSpan: 5,
    rowSpan: 4,
  },
  {
    id: "G09",
    imageUrl: IMAGES.G09,
    imageAlt: "Candid couple in soft evening light",
    category: "Couple",
    caption: "Candid couple · soft evening light",
    colSpan: 3,
    rowSpan: 4,
  },
  {
    id: "G10",
    imageUrl: IMAGES.G10,
    imageAlt: "Floral centrepiece table styling",
    category: "Florals",
    caption: "Floral centrepiece · table styling",
    colSpan: 4,
    rowSpan: 3,
  },
  {
    id: "G11",
    imageUrl: IMAGES.G11,
    imageAlt: "Celebration crowd with festive energy",
    category: "Reception",
    caption: "Celebration crowd · festive energy",
    colSpan: 5,
    rowSpan: 4,
  },
  {
    id: "G12",
    imageUrl: IMAGES.G12,
    imageAlt: "Venue detail ceremony setup",
    category: "Mandap",
    caption: "Venue detail · ceremony setup",
    colSpan: 3,
    rowSpan: 3,
  },
];

export const GALLERY_CATEGORIES = [
  "All",
  "Mandap",
  "Florals",
  "Lighting",
  "Reception",
  "Couple",
] as const;

// ─────────────────────────────────────────────
// TESTIMONIALS (3 couples)
// ─────────────────────────────────────────────
export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    coupleName: "Priya & Arjun",
    weddingType: "Classic Package · Garden Wedding",
    date: "March 2024",
    quote:
      "Shaadi Mahal didn&apos;t just plan our wedding — they understood our love story and translated it into every flower, every light, every moment. We didn&apos;t have to worry about a single thing.",
    rating: 5,
  },
  {
    id: "t2",
    coupleName: "Meera & Karthik",
    weddingType: "Premium Package · Palace Venue",
    date: "January 2024",
    quote:
      "We gave them a mood board and they returned it as a palace. Our guests still message us about the floral installations. The team was invisible on the day — in the best way possible.",
    rating: 5,
  },
  {
    id: "t3",
    coupleName: "Ananya & Rohan",
    weddingType: "Essential Package · Intimate Ceremony",
    date: "November 2023",
    quote:
      "We had a modest budget and big dreams. Shaadi Mahal made every rupee count and gave us a wedding that felt absolutely luxurious. The florals alone were worth it.",
    rating: 5,
  },
];

// ─────────────────────────────────────────────
// TEAM MEMBERS (About page)
// ─────────────────────────────────────────────
export const TEAM: TeamMember[] = [
  {
    id: "founder",
    name: "Kavitha Nair",
    role: "Founder & Lead Planner",
    bio: "12 years crafting celebrations across Bangalore. Former luxury hotel events director who saw weddings differently.",
    imageUrl: IMAGES.TEAM_FOUNDER,
  },
  {
    id: "florals",
    name: "Sunita Reddy",
    role: "Floral Director",
    bio: "Every morning at Hebbal market. Every bloom chosen by hand. Trained in Mumbai and Kerala's floral traditions.",
    imageUrl: IMAGES.TEAM_FLORALS,
  },
  {
    id: "design",
    name: "Rahul Menon",
    role: "Design Lead",
    bio: "Architect turned wedding designer. Creates visual worlds where Mughal grandeur meets contemporary Indian sensibility.",
    imageUrl: IMAGES.TEAM_DESIGN,
  },
  {
    id: "events",
    name: "Divya Sharma",
    role: "Events Manager",
    bio: "The calm in the storm on every wedding day. 300+ ceremonies coordinated without a single missed cue.",
    imageUrl: IMAGES.TEAM_EVENTS,
  },
];

// ─────────────────────────────────────────────
// STATS (homepage + about)
// ─────────────────────────────────────────────
export const STATS: Stat[] = [
  { value: "500", suffix: "+", label: "Weddings crafted" },
  { value: "12", suffix: "", label: "Years in Bangalore" },
  { value: "50", suffix: "+", label: "Trusted vendors" },
  { value: "4.9", suffix: "★", label: "Average rating" },
];

// ─────────────────────────────────────────────
// MILESTONE TIMELINE (About page)
// ─────────────────────────────────────────────
export const MILESTONES: Milestone[] = [
  {
    year: "2012",
    title: "Founded",
    description:
      "Kavitha starts Shaadi Mahal from a single office in Indiranagar with 3 vendor partners.",
  },
  {
    year: "2015",
    title: "First 100",
    description:
      "Our 100th wedding — a 500-guest celebration at Leela Palace. The floral arch went viral.",
  },
  {
    year: "2018",
    title: "Full Studio",
    description:
      "Expanded to a full in-house design studio. Added floral direction, lighting, and theme teams.",
  },
  {
    year: "2021",
    title: "Through the Rain",
    description:
      "Navigated pandemic weddings with grace — intimate ceremonies that became unexpectedly legendary.",
  },
  {
    year: "2024",
    title: "Next Chapter",
    description:
      "500+ weddings. 12 cities. Same obsession with craft, detail, and the magic of a perfect day.",
  },
];

// ─────────────────────────────────────────────
// MARQUEE ITEMS (scrolling strip)
// ─────────────────────────────────────────────
export const MARQUEE_ITEMS = [
  "Floral Décor",
  "◆",
  "Lighting Design",
  "◆",
  "Mehendi",
  "◆",
  "Venue Selection",
  "◆",
  "Budget Planning",
  "◆",
  "Day-of Coordination",
  "◆",
  "Premium Florals",
  "◆",
  "Custom Themes",
  "◆",
  "Guest Management",
  "◆",
  "Vendor Coordination",
  "◆",
];

// ─────────────────────────────────────────────
// NAV LINKS
// ─────────────────────────────────────────────
export const NAV_LINKS = [
  { label: "Services", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "Packages", href: "/packages" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

// ─────────────────────────────────────────────
// SITE CONFIG
// ─────────────────────────────────────────────
export const SITE = {
  name: "Shaadi Mahal",
  tagline: "Where love becomes a legend.",
  location: "Indiranagar, Bangalore 560038",
  phone: "+91 98765 43210",
  email: "hello@shaadimahal.in",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "919876543210",
  instagram: "https://instagram.com/shaadimahal",
  founded: "2012",
};
