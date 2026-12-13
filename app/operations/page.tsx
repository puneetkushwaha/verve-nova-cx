import React from "react";
import Link from "next/link";
import Script from "next/script";
import { MicrodoseBackdrop } from "@/components/microdose-backdrop";
import { OperationsAndFaq } from "@/components/sections/faq-and-stack";
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Structured Onboarding, Global Shifts & SLA Framework | Verve Nova CX",
  description:
    "See how Verve Nova CX onboards dedicated BPO pods from Noida NCR across agreed shift windows using Zendesk, Intercom, Shopify, and WhatsApp Business.",
  path: "/operations",
});

const TIMELINE = [
  {
    step: "Phase 01",
    title: "Discovery, NDA & Tool Access",
    desc: "We sign a mutual NDA, review your ticket/call patterns, and configure role-scoped logins for Zendesk, Shopify, WhatsApp, or your CRM.",
  },
  {
    step: "Phase 02",
    title: "SOP Calibration & Voice Coaching",
    desc: "Your assigned CX team studies brand tone guidelines, macros, refund policies, and practices with internal QA calibration.",
  },
  {
    step: "Phase 03",
    title: "Managed Go-Live & Reporting",
    desc: "Your pod goes live on agreed channels with regular reporting on First Response Time, resolution logs, and quality notes.",
  },
];

export default function OperationsPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Operations", path: "/operations" },
  ]);

  return (
    <>
      <Script
        id="ops-breadcrumb"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />

      <section className="microdose-mesh relative overflow-hidden pt-36 pb-20 lg:pt-44">
        <MicrodoseBackdrop />
        <div className="relative z-10 mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-12">
          <p className="text-xs font-medium tracking-widest text-[#7c7e88] uppercase">
            Operations &amp; Shifts
          </p>
          <h1 className="mt-6 max-w-4xl text-[40px] leading-[1.06] font-normal tracking-[-0.035em] text-[#111114] sm:text-[58px]">
            Structured onboarding built around your SOPs.
          </h1>
          <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-[#5c5e68]">
            Clear onboarding phases, QA reviews, and bilingual English &amp; Hindi shift
            coordination from Noida, Delhi NCR.
          </p>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {TIMELINE.map((t) => (
              <div
                key={t.step}
                className="rounded-[24px] border border-black/[0.08] bg-white/85 p-7 backdrop-blur-md"
              >
                <span className="font-mono text-xs font-semibold text-[#2563eb]">
                  {t.step}
                </span>
                <h2 className="mt-3 text-xl font-medium text-[#111114]">{t.title}</h2>
                <p className="mt-3 text-[14.5px] leading-relaxed text-[#5c5e68]">
                  {t.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <Link
              href="/contact"
              className="btn-cobalt inline-flex items-center rounded-full px-7 py-3.5 text-sm font-medium text-white"
            >
              Discuss onboarding timeline
            </Link>
          </div>
        </div>
      </section>

      <OperationsAndFaq />
    </>
  );
}
