import React from "react";
import Link from "next/link";
import Script from "next/script";
import { ShieldCheck, CheckCircle2, ArrowRight } from "lucide-react";
import { MicrodoseBackdrop } from "@/components/microdose-backdrop";
import { AboutStrip } from "@/components/sections/about-strip";
import { PARENT_BRAND } from "@/lib/bpo-data";
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About Verve Nova CX | Leadership, Governance & Noida Operations",
  description:
    "Meet the leadership and governance behind Verve Nova CX & BPO — an MSME-registered (UDYAM-UP-10-0047070) customer experience and engineering-backed support division in Noida, Delhi NCR.",
  path: "/about",
});

const PRINCIPLES = [
  {
    title: "Small Pods Over Call-Center Factories",
    desc: "We never pack 40 agents onto shared noisy floors with script fatigue. Every client gets a tightly managed 1 to 5+ seat pod calibrated specifically to their brand voice.",
  },
  {
    title: "Engineering Inside the Same Roof",
    desc: "When your CX desk sits beside senior full-stack and AI engineers, technical tickets, Shopify order edge-cases, and CRM automations get solved in minutes instead of weeks.",
  },
  {
    title: "Zero Long-Term Lock-Ins",
    desc: "Prove fit in a 1-week pilot before scaling. Transparent per-seat monthly agreements with mutual NDA governance from Day 1.",
  },
];

export default function AboutPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "About us", path: "/about" },
  ]);

  return (
    <>
      <Script
        id="about-breadcrumb"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />

      <section className="microdose-mesh relative overflow-hidden pt-36 pb-20 lg:pt-44 lg:pb-24">
        <MicrodoseBackdrop />
        <div className="relative z-10 mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-12">
          <p className="text-xs font-medium tracking-widest text-[#7c7e88] uppercase">
            About Verve Nova CX
          </p>
          <h1 className="mt-6 max-w-4xl text-[40px] leading-[1.06] font-normal tracking-[-0.035em] text-[#111114] sm:text-[58px]">
            A modern CX &amp; BPO division built by engineers.
          </h1>
          <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-[#5c5e68]">
            {PARENT_BRAND.cxBrand} is the dedicated Managed Customer Experience &amp; BPO arm
            of{" "}
            <span className="font-medium text-[#111114]">{PARENT_BRAND.name}</span>{" "}
            (MSME Udyam Registered: {PARENT_BRAND.msmeId}), operating out of{" "}
            {PARENT_BRAND.location}.
          </p>
        </div>
      </section>

      <AboutStrip />

      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-12">
          <h2 className="text-[32px] font-normal tracking-[-0.03em] text-[#111114] sm:text-[40px]">
            Why growing teams switch to Verve Nova CX.
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {PRINCIPLES.map((item, idx) => (
              <div
                key={item.title}
                className="rounded-[24px] border border-black/[0.07] bg-[#fafafc] p-7"
              >
                <span className="font-mono text-xs text-[#7c3aed]">0{idx + 1}</span>
                <h3 className="mt-3 text-xl font-medium tracking-tight text-[#111114]">
                  {item.title}
                </h3>
                <p className="mt-3 text-[14.5px] leading-relaxed text-[#5c5e68]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 flex flex-col justify-between gap-6 rounded-[28px] bg-[#0e0e11] p-8 text-white sm:flex-row sm:items-center sm:p-10" data-dark-section="true">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs text-emerald-400">
                <ShieldCheck className="h-4 w-4" />
                Verified Entity · {PARENT_BRAND.msmeId}
              </div>
              <h3 className="text-2xl font-normal tracking-tight">
                Strict mutual NDA &amp; role-scoped access for every seat.
              </h3>
              <p className="max-w-xl text-sm text-white/65">
                Start with a 1-seat, 1-week pilot to evaluate response times, tone, and
                escalation discipline.
              </p>
            </div>
            <Link
              href="/contact"
              className="btn-cobalt inline-flex shrink-0 items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium text-white"
            >
              Book pilot call
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
