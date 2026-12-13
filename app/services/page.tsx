import React from "react";
import Script from "next/script";
import { MicrodoseBackdrop } from "@/components/microdose-backdrop";
import { CapabilitiesSection } from "@/components/sections/capabilities-section";
import { PricingSection } from "@/components/sections/pricing-section";
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "BPO & CX Services | Voice, WhatsApp, Tech Support & White-Label Pods",
  description:
    "Explore full-stack CX outsourcing from Verve Nova CX: Inbound/Outbound Voice, WhatsApp Business Commerce, COD RTO Verification, Tier-1/Tier-2 Tech Support, and Back-Office Ops.",
  path: "/services",
});

export default function ServicesPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
  ]);

  return (
    <>
      <Script
        id="services-breadcrumb"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />

      <section className="microdose-mesh relative overflow-hidden pt-36 pb-16 lg:pt-44">
        <MicrodoseBackdrop />
        <div className="relative z-10 mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-12">
          <p className="text-xs font-medium tracking-widest text-[#7c7e88] uppercase">
            Capabilities &amp; Pricing
          </p>
          <h1 className="mt-6 max-w-4xl text-[40px] leading-[1.06] font-normal tracking-[-0.035em] text-[#111114] sm:text-[58px]">
            Four specialized CX &amp; BPO divisions built for speed.
          </h1>
          <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-[#5c5e68]">
            Choose a dedicated single seat or scale into a coordinated multi-seat support
            pod scoped to your channels and hours.
          </p>
        </div>
      </section>

      <CapabilitiesSection />
      <PricingSection />
    </>
  );
}
