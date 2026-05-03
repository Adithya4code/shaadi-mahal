"use client";
// Removed entirely — AnimatePresence was blocking React's render commit.
// Navigation feedback now comes from the native browser + NProgress bar below.
export default function PageTransition({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
