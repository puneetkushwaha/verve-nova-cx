import React from "react";
import Link from "next/link";
import Script from "next/script";
import { MicrodoseBackdrop } from "@/components/microdose-backdrop";
import { SelectedWork } from "@/components/sections/selected-work";
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "CX & BPO Playbooks | D2C Support, SaaS Tech Desk & White-Label Pods",
  description:
    "Explore Verve Nova CX workflow playbooks across D2C COD confirmation, Tier-1/Tier-2 SaaS tech support, healthcare scheduling, and white-label agency operations.",
  path: "/case-studies",
});

export default function CaseStudiesPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Case Studies", path: "/case-studies" },
  ]);

  return (
    <>
      <Script
        id="cases-breadcrumb"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />

      <section className="microdose-mesh relative overflow-hidden pt-36 pb-16 lg:pt-44">
        <MicrodoseBackdrop />
        <div className="relative z-10 mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-12">
          <p className="text-xs font-medium tracking-widest text-[#7c7e88] uppercase">
            Selected Work
          </p>
          <h1 className="mt-6 max-w-4xl text-[40px] leading-[1.06] font-normal tracking-[-0.035em] text-[#111114] sm:text-[58px]">
            Measurable outcomes across every support queue.
          </h1>
          <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-[#5c5e68]">
            Real operational metrics across Indian D2C commerce, B2B SaaS engineering helpdesks,
            clinic bookings, and white-label international agency shifts.
          </p>
        </div>
      </section>

      <SelectedWork />

      <section className="bg-[#fafafc] pb-20">
        <div className="mx-auto max-w-[1160px] px-5 text-center sm:px-8 lg:px-12">
          <Link
            href="/contact"
            className="btn-cobalt inline-flex items-center justify-center rounded-full px-8 py-4 text-sm font-medium text-white"
          >
            Launch your 1-week pilot pod
          </Link>
        </div>
      </section>
    </>
  );
}
