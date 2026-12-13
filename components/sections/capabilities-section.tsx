"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { BlurReveal } from "@/components/motion-primitives";
import { CAPABILITIES } from "@/lib/bpo-data";

const EASE_MICRODOSE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function CapabilitiesSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = CAPABILITIES[activeIdx];

  return (
    <section
      id="services"
      data-dark-section="true"
      className="relative overflow-hidden bg-[#0e0e11] py-24 text-white lg:py-32"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-12">
        <BlurReveal>
          <p className="text-xs font-medium tracking-widest text-white/45 uppercase">
            Services
          </p>
          <h2 className="mt-3 text-[42px] leading-[1.06] font-normal tracking-[-0.035em] text-white sm:text-[54px]">
            Capabilities
          </h2>
        </BlurReveal>

        {/* Clean unnumbered selector tabs */}
        <div className="mt-10 flex flex-wrap gap-2.5">
          {CAPABILITIES.map((cap, idx) => {
            const active = idx === activeIdx;
            return (
              <button
                key={cap.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`relative inline-flex items-center rounded-full px-5 py-2.5 text-[13.5px] transition-colors ${
                  active
                    ? "font-medium text-[#111114]"
                    : "border border-white/15 bg-white/[0.04] text-white/75 hover:border-white/30 hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="capabilities-active-tab"
                    transition={{ type: "spring", stiffness: 360, damping: 32, mass: 0.7 }}
                    className="absolute inset-0 rounded-full bg-white"
                  />
                )}
                <span className="relative z-10">{cap.shortTitle}</span>
              </button>
            );
          })}
        </div>

        {/* Animated Microdose 2-Column Split */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 12, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
            transition={{ duration: 0.34, ease: EASE_MICRODOSE }}
            className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center"
          >
            <div className="lg:col-span-6">
              <h3 className="text-2xl font-normal tracking-[-0.025em] text-white sm:text-3xl">
                {current.title}
              </h3>
              <p className="mt-4 max-w-lg text-[15.5px] leading-[1.6] text-white/65">
                {current.description}
              </p>

              <ul className="mt-8 space-y-3.5">
                {current.deliverables.map((item, i) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.28,
                      delay: i * 0.035,
                      ease: EASE_MICRODOSE,
                    }}
                    className="flex items-center gap-3.5 text-[15px] text-white/90"
                  >
                    <Check className="h-4 w-4 shrink-0 text-white/60" />
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.38, ease: EASE_MICRODOSE }}
                className="rounded-[28px] bg-[#fafafc] p-7 text-[#111114] shadow-[0_30px_80px_rgba(0,0,0,0.45)] sm:p-9"
              >
                <div className="border-b border-black/[0.08] pb-5">
                  <p className="text-[11px] font-medium tracking-widest text-[#6d6f78] uppercase">
                    Workflow Preview
                  </p>
                  <p className="mt-1 text-base font-semibold tracking-tight text-[#111114]">
                    {current.previewSubtitle}
                  </p>
                </div>

                <div className="mt-5 space-y-3">
                  {current.previewRows.map((row, idx) => (
                    <motion.div
                      key={row.label}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.28,
                        delay: 0.06 + idx * 0.04,
                        ease: EASE_MICRODOSE,
                      }}
                      className="flex items-center justify-between gap-4 rounded-2xl border border-black/[0.06] bg-white px-4 py-3.5"
                    >
                      <div>
                        <p className="text-[13.5px] font-medium text-[#111114]">
                          {row.label}
                        </p>
                        <p className="text-[11.5px] text-[#6d6f78]">{row.value}</p>
                      </div>
                      <span className="shrink-0 text-[12px] font-medium text-[#2563eb]">
                        {row.status}
                      </span>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3 border-t border-black/[0.08] pt-5">
                  <div className="rounded-2xl bg-[#f1f2f6] p-4">
                    <p className="text-[11px] text-[#6d6f78]">Target SLA</p>
                    <p className="mt-1 text-base font-semibold text-[#111114]">
                      {current.slaStat}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-[#f1f2f6] p-4">
                    <p className="text-[11px] text-[#6d6f78]">Deployment</p>
                    <p className="mt-1 text-base font-semibold text-[#111114]">
                      {current.shiftStat}
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
