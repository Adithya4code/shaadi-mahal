"use client";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import HeroSection from "@/components/home/HeroSection";
import MarqueeStrip from "@/components/home/MarqueeStrip";
import StoryIntro from "@/components/home/StoryIntro";
import ServicesGrid from "@/components/home/ServicesGrid";
import GalleryTeaser from "@/components/home/GalleryTeaser";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import CTABanner from "@/components/home/CTABanner";

export default function HomePage() {
  useScrollReveal();
  return (
    <>
      <HeroSection />
      <MarqueeStrip />
      <StoryIntro />
      <ServicesGrid />
      <GalleryTeaser />
      <TestimonialsSection />
      <CTABanner />
    </>
  );
}
