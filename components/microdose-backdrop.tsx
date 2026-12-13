"use client";

import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";

/**
 * Architectural faint concentric circle + crosshair geometric overlay with subtle scroll rotation/parallax.
 */
export function MicrodoseBackdrop({ dark = false }: { dark?: boolean }) {
  const stroke = dark ? "rgba(255,255,255,0.05)" : "rgba(17,17,20,0.045)";
  const { scrollYProgress } = useScroll();
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 24]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.04, 1.08]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Subtle breathing ambient orb drift */}
      <div className="microdose-mesh-glow absolute -top-24 -left-24 h-[480px] w-[480px] rounded-full bg-[#0099ff]/[0.07] blur-[90px]" />
      <div className="microdose-mesh-glow absolute -top-20 -right-24 h-[460px] w-[460px] rounded-full bg-[#7c3aed]/[0.08] blur-[95px]" />

      <motion.svg
        style={{ rotate, scale }}
        className="h-full w-full will-change-transform"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <circle cx="720" cy="420" r="240" stroke={stroke} strokeWidth="1" />
        <circle cx="720" cy="420" r="430" stroke={stroke} strokeWidth="1" />
        <line x1="0" y1="420" x2="1440" y2="420" stroke={stroke} strokeWidth="1" />
        <line x1="720" y1="0" x2="720" y2="900" stroke={stroke} strokeWidth="1" />
        <line x1="220" y1="0" x2="1220" y2="900" stroke={stroke} strokeWidth="1" />
        <line x1="1220" y1="0" x2="220" y2="900" stroke={stroke} strokeWidth="1" />
        <line x1="290" y1="0" x2="290" y2="900" stroke={stroke} strokeWidth="1" />
        <line x1="1150" y1="0" x2="1150" y2="900" stroke={stroke} strokeWidth="1" />
      </motion.svg>
    </div>
  );
}
