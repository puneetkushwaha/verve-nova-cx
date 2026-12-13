"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { MicrodoseBackdrop } from "@/components/microdose-backdrop";
import { BlurReveal, ScaleBlurCard } from "@/components/motion-primitives";
import { PRICING_DATA } from "@/lib/bpo-data";

const EASE_MICRODOSE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function PricingSection() {
  const [tier, setTier] = useState<"nanodose" | "microdose">("microdose");
  const activePlan = PRICING_DATA.monthly[tier];

  return (
    <section
      id="pricing"
      className="microdose-mesh relative overflow-hidden py-24 lg:py-32"
    >
      <MicrodoseBackdrop />

      <div className="relative z-10 mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-12">
        <BlurReveal className="text-center">
          <p className="text-xs font-medium tracking-widest text-[#7c7e88] uppercase">
            Pricing
          </p>
          <h2 className="mt-3 text-[36px] leading-[1.08] font-normal tracking-[-0.035em] text-[#111114] sm:text-[48px]">
            Simple, transparent pod pricing.
          </h2>
        </BlurReveal>

        <div className="mt-14 grid grid-cols-1 gap-7 lg:grid-cols-2 lg:items-stretch">
          {/* Left Card: Microdose Animated Gradient Ring tuned to VNT Logo Colors */}
          <ScaleBlurCard className="flex">
            <div className="microdose-popular-ring flex w-full flex-col">
              <div className="rounded-t-[24px] py-1.5 text-center text-[11px] font-semibold tracking-widest text-white uppercase">
                MOST POPULAR
              </div>
              <div className="microdose-popular-inner flex flex-1 flex-col justify-between p-7 sm:p-9">
                <div>
                  <h3 className="text-[28px] font-normal tracking-[-0.025em] text-[#111114]">
                    Monthly Engagement
                  </h3>
                  <p className="mt-2 min-h-[44px] text-[14.5px] leading-relaxed text-[#5c5e68]">
                    {activePlan.subtitle}
                  </p>

                  {/* Microdose Spring Segmented Tab Pill Switcher */}
                  <div className="mt-6 grid grid-cols-2 rounded-full bg-[#f1f2f6] p-1">
                    {(["nanodose", "microdose"] as const).map((key) => {
                      const active = tier === key;
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setTier(key)}
                          className={`relative rounded-full px-4 py-2.5 text-[13px] font-medium transition-colors ${
                            active
                              ? "text-[#111114]"
                              : "text-[#6d6f78] hover:text-[#111114]"
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="pricing-segment-pill"
                              transition={{
                                type: "spring",
                                stiffness: 400,
                                damping: 32,
                              }}
                              className="absolute inset-0 rounded-full bg-white shadow-sm"
                            />
                          )}
                          <span className="relative z-10">
                            {PRICING_DATA.monthly[key].tabLabel}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.ul
                      key={tier}
                      initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      exit={{ opacity: 0, y: -6, filter: "blur(4px)" }}
                      transition={{ duration: 0.25, ease: EASE_MICRODOSE }}
                      className="mt-7 space-y-3.5"
                    >
                      {activePlan.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-3 text-[14.5px] text-[#2c2d34]"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2563eb]" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </motion.ul>
                  </AnimatePresence>
                </div>

                <div className="mt-9">
                  <Link
                    href={`/contact?plan=${tier}`}
                    className="btn-cobalt flex w-full items-center justify-center rounded-full px-6 py-4 text-[14.5px] font-medium text-white"
                  >
                    Get in touch
                  </Link>
                </div>
              </div>
            </div>
          </ScaleBlurCard>

          {/* Right Card: Custom Project / Enterprise Desk */}
          <ScaleBlurCard delay={0.08} className="flex">
            <div className="flex w-full flex-col justify-between rounded-[26px] border border-black/[0.08] bg-white/90 p-7 shadow-[0_20px_50px_rgba(17,17,20,0.05)] backdrop-blur-md sm:p-9">
              <div>
                <h3 className="mt-2 text-[28px] font-normal tracking-[-0.025em] text-[#111114]">
                  Custom Desk
                </h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#5c5e68]">
                  {PRICING_DATA.custom.subtitle}
                </p>

                <ul className="mt-8 space-y-3.5">
                  {PRICING_DATA.custom.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-3 text-[14.5px] text-[#2c2d34]"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#111114]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-9">
                <Link
                  href="/contact?plan=enterprise"
                  className="flex w-full items-center justify-center rounded-full bg-[#111114] px-6 py-4 text-[14.5px] font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#27272c]"
                >
                  Get in touch
                </Link>
              </div>
            </div>
          </ScaleBlurCard>
        </div>
      </div>
    </section>
  );
}
