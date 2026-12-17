"use client";

import { MotionConfig, motion, useScroll, useSpring } from "framer-motion";
import type { ReactNode } from "react";

// Quien tenga activado «reducir movimiento» en su móvil ve la web sin desplazamientos.
export default function MotionProvider({ children }: { children: ReactNode }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  return (
    <MotionConfig reducedMotion="user">
      {/* Barra que indica cuánto queda de página */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-black"
      />
      {children}
    </MotionConfig>
  );
}
