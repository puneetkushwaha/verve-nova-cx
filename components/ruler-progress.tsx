"use client";

import React from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";

const TICKS = 34;

function RulerTick({
  index,
  smoothProgress,
}: {
  index: number;
  smoothProgress: MotionValue<number>;
}) {
  const isMajor = index % 5 === 0;
  const center = index / (TICKS - 1);
  const spread = 3.2 / (TICKS - 1);

  const scaleX = useTransform(
    smoothProgress,
    [center - spread, center, center + spread],
    [isMajor ? 0.5 : 0.34, 1, isMajor ? 0.5 : 0.34]
  );

  const opacity = useTransform(
    smoothProgress,
    [center - spread, center, center + spread],
    [isMajor ? 0.36 : 0.2, 0.96, isMajor ? 0.36 : 0.2]
  );

  return (
    <motion.span
      style={{ scaleX, opacity, transformOrigin: "right center" }}
      className="block h-[1.5px] w-7 bg-white will-change-transform"
    />
  );
}

/**
 * Pure GPU-composited MotionValue vernier ruler (zero React re-renders during scroll).
 */
export function RulerProgress() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    mass: 0.4,
    restDelta: 0.0005,
  });

  return (
    <aside
      aria-hidden="true"
      className="pointer-events-none fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-[5px] mix-blend-difference lg:flex"
    >
      {Array.from({ length: TICKS }).map((_, idx) => (
        <RulerTick key={idx} index={idx} smoothProgress={smoothProgress} />
      ))}
    </aside>
  );
}
