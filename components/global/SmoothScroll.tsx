// SmoothScroll.tsx
// Lenis + GSAP removed — native browser scrolling is faster and more responsive.
// This is now a transparent passthrough wrapper.
// You can also delete this file entirely and remove <SmoothScroll> from your layout.

export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
