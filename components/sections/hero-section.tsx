"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { MicrodoseBackdrop } from "@/components/microdose-backdrop";

const EASE_MICRODOSE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const LINE_1 = ["We", "build", "dedicated", "CX", "teams", "for"];
const LINE_2 = ["startups", "and", "enterprises."];

export function HeroSection() {
  return (
    <section className="microdose-mesh relative flex min-h-[90vh] items-center overflow-hidden pt-32 pb-24 lg:pt-40 lg:pb-32">
      <MicrodoseBackdrop />

      <div className="relative z-10 mx-auto w-full max-w-[1160px] px-5 sm:px-8 lg:px-12">
        {/* Microdose muted eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 12, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.5, delay: 0.06, ease: EASE_MICRODOSE }}
          className="mt-9 transform-gpu text-[22px] font-normal tracking-[-0.02em] text-[#6d6f78] sm:text-[28px] lg:text-[32px]"
        >
          Your Managed CX &amp; BPO Partner.
        </motion.p>

        {/* Character/word wave blur-to-sharp contrast sweep matching Microdose Studio */}
        <h1 className="mt-3 max-w-[920px] text-[40px] leading-[1.06] font-normal tracking-[-0.04em] text-[#111114] sm:text-[56px] lg:text-[72px]">
          <span className="block">
            {LINE_1.map((word, idx) => (
              <motion.span
                key={`${word}-${idx}`}
                initial={{ opacity: 0.14, y: 8, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{
                  duration: 0.5,
                  delay: 0.1 + idx * 0.045,
                  ease: EASE_MICRODOSE,
                }}
                className="mr-[0.26em] inline-block transform-gpu will-change-transform"
              >
                {word}
              </motion.span>
            ))}
          </span>
          <span className="block">
            {LINE_2.map((word, idx) => (
              <motion.span
                key={`${word}-${idx}`}
                initial={{ opacity: 0.12, y: 10, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{
                  duration: 0.54,
                  delay: 0.36 + idx * 0.06,
                  ease: EASE_MICRODOSE,
                }}
                className={`mr-[0.26em] inline-block transform-gpu will-change-transform ${
                  idx === 2
                    ? "bg-gradient-to-r from-[#0088ff] via-[#2563eb] to-[#7c3aed] bg-clip-text text-transparent"
                    : "text-[#111114]"
                }`}
              >
                {word}
              </motion.span>
            ))}
          </span>
        </h1>

        {/* 2-line punchy subcopy */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3, ease: EASE_MICRODOSE }}
          className="mt-8 max-w-[600px] transform-gpu space-y-0.5 text-[16px] leading-[1.55] tracking-[-0.01em] sm:text-[17px]"
        >
          <p className="text-[#6d6f78]">
            Verve Nova CX shapes your support workflows, runs omnichannel voice and WhatsApp
            desks, and scales quietly with your team.
          </p>
          <p className="font-medium text-[#111114]">
            We bring clarity and SLA discipline to fast-moving brands.
          </p>
        </motion.div>

        {/* Single clean Microdose CTA */}
        <motion.div
          initial={{ opacity: 0, y: 14, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.38, ease: EASE_MICRODOSE }}
          className="mt-10"
        >
          <Link
            href="/contact"
            className="btn-cobalt inline-flex items-center justify-center rounded-full px-8 py-4 text-[14.5px] font-medium tracking-[-0.01em] text-white"
          >
            Get in touch
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
