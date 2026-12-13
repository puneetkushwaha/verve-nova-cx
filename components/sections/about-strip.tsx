"use client";

import React from "react";
import { motion } from "framer-motion";
import { PARENT_BRAND } from "@/lib/bpo-data";

export function AboutStrip() {
  return (
    <section
      id="about"
      className="relative border-t border-black/[0.05] bg-[#fafafc] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-widest text-[#7c7e88] uppercase">
              About Verve Nova CX
            </p>
            <h2 className="mt-4 text-[28px] leading-[1.2] font-normal tracking-[-0.03em] text-[#111114] sm:text-[36px]">
              Built inside an engineering studio—so your support team understands APIs,
              orders, and customers equally well.
            </h2>
            <p className="mt-5 max-w-xl text-[15.5px] leading-relaxed text-[#5c5e68]">
              Operating from {PARENT_BRAND.location} under{" "}
              <span className="font-medium text-[#111114]">
                {PARENT_BRAND.name} ({PARENT_BRAND.msmeId})
              </span>
              , we replace bloated 25-seat legacy call centers with agile, brand-trained 1 to
              5+ seat pods speaking fluent English &amp; Hindi across global timezones.
            </p>
          </div>

          {/* Founder Signature + Verified MSME Card */}
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between lg:col-span-5 lg:flex-col lg:items-start">
            {PARENT_BRAND.founders.map((founder, i) => (
              <div key={founder.name} className="space-y-1.5">
                <svg
                  viewBox="0 0 180 48"
                  className="h-11 w-40 overflow-visible"
                  fill="none"
                  aria-hidden="true"
                >
                  <motion.path
                    d={founder.signaturePath}
                    stroke="#111114"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0, opacity: 0.3 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.6 }}
                    transition={{
                      duration: 1.1,
                      delay: i * 0.18,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  />
                </svg>
                <p className="text-[14.5px] font-semibold tracking-[-0.01em] text-[#111114]">
                  {founder.name}
                </p>
                <p className="text-[12.5px] text-[#6d6f78]">{founder.role}</p>
              </div>
            ))}

            <div className="rounded-2xl border border-black/[0.06] bg-white px-5 py-4">
              <p className="font-mono text-[11px] font-medium text-[#2563eb]">
                {PARENT_BRAND.msmeId}
              </p>
              <p className="mt-1 text-xs text-[#5c5e68]">
                Verified Noida NCR Operations · English &amp; Hindi Desks
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
