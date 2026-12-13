import React, { Suspense } from "react";
import Script from "next/script";
import { MicrodoseBackdrop } from "@/components/microdose-backdrop";
import { ContactForm } from "@/components/contact-form";
import { PARENT_BRAND } from "@/lib/bpo-data";
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Contact Verve Nova CX | Dedicated Support & BPO Inquiry",
  description:
    "Discuss a 1 to 5+ seat customer experience, WhatsApp/Voice BPO, or Tier-1/Tier-2 tech support pod with Verve Nova CX in Noida, Delhi NCR.",
  path: "/contact",
});

export default function ContactPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ]);

  return (
    <>
      <Script
        id="contact-breadcrumb"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />

      <section className="microdose-mesh relative min-h-screen overflow-hidden pt-36 pb-24 lg:pt-44">
        <MicrodoseBackdrop />
        <div className="relative z-10 mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium tracking-widest text-[#7c7e88] uppercase">
                Contact · {PARENT_BRAND.location}
              </p>
              <h1 className="mt-6 text-[38px] leading-[1.08] font-normal tracking-[-0.035em] text-[#111114] sm:text-[50px]">
                Tell us about your support queue.
              </h1>
              <p className="mt-4 text-[16px] leading-relaxed text-[#5c5e68]">
                Whether you need a single bilingual D2C specialist for WhatsApp &amp; voice
                confirmations or a multi-shift tech support team, share your workflow and we’ll
                propose a clear Statement of Work and onboarding schedule.
              </p>

              <div className="mt-8 space-y-3 rounded-2xl border border-black/[0.06] bg-white/75 p-5 text-sm text-[#4c4e57] backdrop-blur-sm">
                <p>
                  <span className="font-medium text-[#111114]">Parent Studio:</span>{" "}
                  {PARENT_BRAND.name}
                </p>
                <p>
                  <span className="font-medium text-[#111114]">MSME Registry:</span>{" "}
                  {PARENT_BRAND.msmeId}
                </p>
                <p>
                  <span className="font-medium text-[#111114]">Operations Hub:</span>{" "}
                  {PARENT_BRAND.location}
                </p>
              </div>

              <div className="mt-4 rounded-2xl border border-black/[0.06] bg-white/75 p-5 backdrop-blur-sm">
                <p className="text-[11px] font-medium tracking-widest text-[#7c7e88] uppercase">
                  Direct Email Desks
                </p>
                <div className="mt-3 divide-y divide-black/[0.05]">
                  {PARENT_BRAND.departmentEmails.map((item) => (
                    <a
                      key={item.email}
                      href={`mailto:${item.email}`}
                      className="flex items-center justify-between gap-2 py-2 text-xs text-[#4c4e57] transition-colors hover:text-[#2563eb]"
                    >
                      <span className="text-[#7c7e88]">{item.role}</span>
                      <span className="font-medium text-[#111114]">{item.email}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="h-96 rounded-[26px] border border-black/10 bg-white/70 p-8" />
                }
              >
                <ContactForm />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
