"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { SELECTED_CASE_STUDIES, type CaseStudyItem } from "@/lib/bpo-data";
import { BlurReveal, ScaleBlurCard } from "@/components/motion-primitives";
import { CheckCircle2, Clock3, Globe2, Headphones, ShieldCheck } from "lucide-react";

function CaseVisualPreview({ item }: { item: CaseStudyItem }) {
  const icons = {
    d2c: <Headphones className="h-5 w-5 text-[#111114]" />,
    saas: <ShieldCheck className="h-5 w-5 text-[#111114]" />,
    clinic: <Clock3 className="h-5 w-5 text-[#111114]" />,
    agency: <Globe2 className="h-5 w-5 text-[#111114]" />,
  };

  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.006 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className={`relative overflow-hidden rounded-[26px] bg-gradient-to-br ${item.accentBg} p-6 transition-shadow duration-300 hover:shadow-[0_28px_70px_rgba(17,17,20,0.08)] sm:p-10 lg:p-12`}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(255,255,255,0.7),transparent_55%)]" />

      <div className="relative z-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
        <div className="rounded-2xl border border-black/[0.06] bg-white/88 p-6 shadow-[0_20px_50px_rgba(17,17,20,0.06)] backdrop-blur-md lg:col-span-7">
          <div className="flex items-center justify-between border-b border-black/[0.06] pb-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f1f2f6]">
                {icons[item.previewType]}
              </span>
              <div>
                <p className="text-xs font-medium text-[#6d6f78]">{item.client}</p>
                <p className="text-sm font-semibold text-[#111114]">
                  Dedicated Support Desk
                </p>
              </div>
            </div>
            <span className="rounded-full bg-[#111114] px-3 py-1 text-xs font-medium text-white">
              {item.metricBadge}
            </span>
          </div>

          <ul className="mt-5 space-y-3">
            {item.outcomes.map((outcome) => (
              <li
                key={outcome}
                className="flex items-start gap-2.5 text-[14px] text-[#2c2d34]"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2563eb]" />
                <span>{outcome}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-black/[0.06] bg-[#111114] p-6 text-white shadow-lg lg:col-span-5">
          <p className="text-[11px] font-medium tracking-widest text-white/50 uppercase">
            Channels Covered
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {item.channels.map((ch) => (
              <span
                key={ch}
                className="rounded-full border border-white/15 bg-white/[0.08] px-3 py-1.5 text-xs text-white/90"
              >
                {ch}
              </span>
            ))}
          </div>
          <p className="mt-6 border-t border-white/10 pt-4 text-xs text-white/60">
            Daily QA calibration &amp; SLA reporting under mutual NDA
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export function SelectedWork({ limit }: { limit?: number }) {
  const items = limit ? SELECTED_CASE_STUDIES.slice(0, limit) : SELECTED_CASE_STUDIES;

  return (
    <section id="case-studies" className="bg-[#fafafc] py-20 lg:py-28">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-12">
        <BlurReveal>
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="text-[36px] leading-[1.08] font-normal tracking-[-0.04em] text-[#111114] sm:text-[48px] lg:text-[56px]">
              Selected case studies.
            </h2>
            {limit && (
              <Link
                href="/case-studies"
                className="text-[17px] text-[#5c5e68] underline decoration-[#9ca0ab] underline-offset-[6px] transition-colors hover:text-[#111114]"
              >
                see all
              </Link>
            )}
          </div>
        </BlurReveal>

        <div className="mt-12 space-y-16 lg:mt-16 lg:space-y-20">
          {items.map((item, idx) => (
            <ScaleBlurCard key={item.slug} delay={idx * 0.05}>
              <article className="group">
                <CaseVisualPreview item={item} />

                <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                  <div className="max-w-2xl">
                    <p className="text-[14px] text-[#6d6f78]">{item.client}</p>
                    <h3 className="mt-1 text-[24px] leading-[1.2] font-normal tracking-[-0.025em] text-[#111114] sm:text-[30px]">
                      {item.headline}
                    </h3>
                  </div>
                  <span className="inline-flex w-fit shrink-0 text-[13px] font-medium text-[#6d6f78]">
                    {item.category}
                  </span>
                </div>
              </article>
            </ScaleBlurCard>
          ))}
        </div>
      </div>
    </section>
  );
}
