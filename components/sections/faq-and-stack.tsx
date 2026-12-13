"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { BlurReveal, ScaleBlurCard } from "@/components/motion-primitives";
import { BPO_FAQS, SHIFT_REGIONS, TOOL_STACK } from "@/lib/bpo-data";

export function OperationsAndFaq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="operations" className="bg-[#fafafc] py-20 lg:py-28">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-12">
        {/* Global Shifts & Supported Helpdesk Stack */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <BlurReveal className="lg:col-span-5">
            <p className="text-xs font-medium tracking-widest text-[#7c7e88] uppercase">
              Shifts &amp; Stack
            </p>
            <h2 className="mt-3 text-[32px] leading-[1.12] font-normal tracking-[-0.03em] text-[#111114] sm:text-[40px]">
              Global timezones, your existing tools.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#5c5e68]">
              Zero rip-and-replace. Our specialists work directly inside your active CRM,
              helpdesk, Shopify admin, or cloud telephony once access is provisioned.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {TOOL_STACK.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full border border-black/[0.08] bg-white px-3.5 py-1.5 text-xs font-medium text-[#2c2d34] transition-transform duration-200 hover:-translate-y-0.5"
                >
                  {tool}
                </span>
              ))}
            </div>
          </BlurReveal>

          <ScaleBlurCard className="lg:col-span-7">
            <div className="overflow-hidden rounded-[24px] border border-black/[0.08] bg-white shadow-[0_12px_40px_rgba(17,17,20,0.03)]">
              <div className="border-b border-black/[0.06] px-6 py-4">
                <p className="text-xs font-medium tracking-widest text-[#6d6f78] uppercase">
                  Active Shift Windows · Hub: Noida, Delhi NCR
                </p>
              </div>
              <div className="divide-y divide-black/[0.06]">
                {SHIFT_REGIONS.map((item) => (
                  <div
                    key={item.region}
                    className="grid grid-cols-1 gap-2 px-6 py-4 transition-colors hover:bg-[#fafafc] sm:grid-cols-3 sm:items-center"
                  >
                    <div>
                      <p className="text-sm font-medium text-[#111114]">{item.region}</p>
                      <p className="text-xs text-[#6d6f78]">{item.languages}</p>
                    </div>
                    <p className="bg-gradient-to-r from-[#2563eb] to-[#7c3aed] bg-clip-text font-mono text-xs font-medium text-transparent">
                      {item.window}
                    </p>
                    <p className="text-xs text-[#5c5e68]">{item.focus}</p>
                  </div>
                ))}
              </div>
            </div>
          </ScaleBlurCard>
        </div>

        {/* Smooth Framer Motion FAQ Accordion */}
        <div className="mt-24 border-t border-black/[0.08] pt-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <BlurReveal className="lg:col-span-4">
              <h2 className="text-[32px] leading-[1.1] font-normal tracking-[-0.03em] text-[#111114] sm:text-[40px]">
                Common questions.
              </h2>
              <p className="mt-3 text-[15px] text-[#5c5e68]">
                Everything founders and CX leads ask before starting a dedicated pod.
              </p>
            </BlurReveal>

            <div className="divide-y divide-black/[0.08] lg:col-span-8">
              {BPO_FAQS.map((faq, idx) => {
                const isOpen = openIdx === idx;
                return (
                  <div key={faq.q} className="py-5">
                    <button
                      type="button"
                      onClick={() => setOpenIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 text-left"
                    >
                      <span className="text-[16.5px] font-medium tracking-[-0.01em] text-[#111114]">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#6d6f78] transition-transform duration-300 ${
                          isOpen ? "rotate-180 text-[#111114]" : ""
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="pt-3 pr-8 text-[14.5px] leading-relaxed text-[#5c5e68]">
                            {faq.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
