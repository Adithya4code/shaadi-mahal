"use client";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";

// Curtain sweeps DOWN on exit, then reveals on enter from top.
// Both phases are driven by the same key so they stay in sync.
const curtainVariants = {
  // Page is entering: curtain already gone (scaleY=0 from top)
  initial: { scaleY: 1, originY: "0%" },
  animate: {
    scaleY: 0,
    originY: "0%",
    transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1] },
  },
  // Page is exiting: curtain sweeps down to cover
  exit: {
    scaleY: 1,
    originY: "0%",
    transition: { duration: 0.38, ease: [0.76, 0, 0.24, 1] },
  },
};

const contentVariants = {
  initial: { opacity: 0, y: 10 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.35 }, // wait for curtain to lift
  },
  exit: { opacity: 0, y: -6, transition: { duration: 0.2 } },
};

export default function PageTransition({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        variants={contentVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        // Ensure the wrapper never clips the curtain overlay
        style={{ position: "relative", minHeight: "100%" }}
      >
        {children}

        {/* Gold curtain — rendered inside content wrapper so it inherits the key,
            but fixed positioning means it covers the whole viewport */}
        <motion.div
          variants={curtainVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          aria-hidden="true"
          style={{
            position: "fixed",
            inset: 0,
            background: "var(--gold)",
            zIndex: 9999,
            pointerEvents: "none",
            transformOrigin: "top",
          }}
        />
      </motion.div>
    </AnimatePresence>
  );
}
