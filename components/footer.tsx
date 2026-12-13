import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PARENT_BRAND } from "@/lib/bpo-data";

export function Footer() {
  return (
    <footer
      data-dark-section="true"
      className="relative bg-[#0d0d10] text-white"
    >
      <div className="mx-auto max-w-[1380px] px-5 pt-20 pb-12 sm:px-8 lg:px-12">
        {/* Clean Microdose-aligned pre-footer CTA */}
        <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-16 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 className="text-4xl font-normal tracking-[-0.03em] text-white sm:text-5xl lg:text-[54px] lg:leading-[1.06]">
              Ready to build your dedicated support team?
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="btn-cobalt inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium text-white"
            >
              Get in touch
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <a
              href={PARENT_BRAND.parentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-6 py-3.5 text-sm text-white/80 transition-colors hover:border-white/30 hover:text-white"
            >
              Verve Nova Tech
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Footer Columns */}
        <div className="grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-xl tracking-[-0.03em] text-white"
            >
              <img
                src="/vnt-logo.png"
                alt="Verve Nova CX logo"
                className="h-5 w-auto object-contain"
              />
              <span>
                <span className="font-semibold">vervenova</span>
                <span className="bg-gradient-to-r from-[#38bdf8] to-[#a78bfa] bg-clip-text font-medium text-transparent">
                  .cx
                </span>
              </span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-white/60">
              Managed Customer Experience, D2C Voice/WhatsApp BPO, and Tier-1/Tier-2
              Technical Support Pods in {PARENT_BRAND.location}.
            </p>
            <p className="font-mono text-xs text-white/45">
              MSME Reg: {PARENT_BRAND.msmeId}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-medium tracking-wider text-white/45 uppercase">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              <li>
                <Link href="/about" className="hover:text-white">
                  About us
                </Link>
              </li>
              <li>
                <Link href="/case-studies" className="hover:text-white">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/operations" className="hover:text-white">
                  Operations
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-medium tracking-wider text-white/45 uppercase">
              Capabilities
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              <li>
                <Link href="/services#omnichannel-cx" className="hover:text-white">
                  Omnichannel D2C &amp; Voice CX
                </Link>
              </li>
              <li>
                <Link href="/services#tech-support" className="hover:text-white">
                  Tier-1 &amp; Tier-2 Tech Support
                </Link>
              </li>
              <li>
                <Link href="/services#back-office-ops" className="hover:text-white">
                  Back-Office &amp; CRM Ops
                </Link>
              </li>
              <li>
                <Link href="/services#white-label-bpo" className="hover:text-white">
                  White-Label Pods
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-medium tracking-wider text-white/45 uppercase">
              Contact &amp; Desks
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-white/75">
              {PARENT_BRAND.departmentEmails.map((item) => (
                <li
                  key={item.email}
                  className="flex items-center justify-between gap-2 text-[13px]"
                >
                  <span className="text-[11px] text-white/40">{item.role}</span>
                  <a href={`mailto:${item.email}`} className="hover:text-white">
                    {item.email}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a href={PARENT_BRAND.phoneHref} className="hover:text-white">
                  {PARENT_BRAND.phone}
                </a>
              </li>
              <li className="text-white/55">{PARENT_BRAND.location}</li>
              <li>
                <a
                  href={PARENT_BRAND.parentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-white/70 hover:text-white"
                >
                  vervenovatech.com
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal bottom bar */}
        <div className="flex flex-col justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/45 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {PARENT_BRAND.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-white">
              Privacy &amp; NDA Policy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Service Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
