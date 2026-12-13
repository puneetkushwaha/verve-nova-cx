"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { label: "About us", href: "/about" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Services", href: "/services" },
  { label: "Operations", href: "/operations" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [overDark, setOverDark] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);

  useEffect(() => {
    let rafPending = false;

    const measure = () => {
      rafPending = false;
      const darkEls = document.querySelectorAll<HTMLElement>(
        '[data-dark-section="true"], footer'
      );
      let isDark = false;
      const probeY = 44;
      darkEls.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          isDark = true;
        }
      });
      setOverDark((prev) => (prev === isDark ? prev : isDark));
    };

    const scheduleCheck = () => {
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(measure);
      }
    };

    measure();
    window.addEventListener("scroll", scheduleCheck, { passive: true });
    window.addEventListener("resize", scheduleCheck);
    return () => {
      window.removeEventListener("scroll", scheduleCheck);
      window.removeEventListener("resize", scheduleCheck);
    };
  }, [pathname]);

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-8 lg:px-10"
    >
      <div
        className={`mx-auto flex max-w-[1160px] items-center justify-between rounded-full border px-3 py-2 backdrop-blur-2xl transition-colors duration-300 sm:px-4 ${
          overDark
            ? "border-white/12 bg-[#16161b]/80 shadow-[0_12px_40px_rgba(0,0,0,0.45)]"
            : "border-black/[0.07] bg-white/75 shadow-[0_10px_36px_rgba(17,17,20,0.06)]"
        }`}
      >
        {/* Crisp Logo Lockup inside Unified Header */}
        <Link
          href="/"
          className="inline-flex shrink-0 items-center gap-2.5 rounded-full py-1 pl-2 pr-1 transition-opacity hover:opacity-85 md:pr-3"
        >
          <img
            src="/vnt-logo.png"
            alt="Verve Nova CX"
            className="h-7 w-auto object-contain"
          />
          <span className="hidden items-baseline text-[17px] tracking-[-0.03em] md:inline-flex">
            <span
              className={`font-semibold transition-colors ${
                overDark ? "text-white" : "text-[#111114]"
              }`}
            >
              vervenova
            </span>
            <span
              className={`bg-clip-text font-semibold text-transparent ${
                overDark
                  ? "bg-gradient-to-r from-[#38bdf8] to-[#a78bfa]"
                  : "bg-gradient-to-r from-[#0088ff] to-[#7c3aed]"
              }`}
            >
              .cx
            </span>
          </span>
        </Link>

        {/* Clean Centered Nav Links without Numbers */}
        <nav
          aria-label="Primary Navigation"
          onMouseLeave={() => setHoveredHref(null)}
          className="hidden items-center gap-1 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            const highlighted = hoveredHref === item.href || (!hoveredHref && active);

            return (
              <Link
                key={item.href}
                href={item.href}
                onMouseEnter={() => setHoveredHref(item.href)}
                className="relative inline-flex items-center rounded-full px-4 py-2 text-[14px] tracking-[-0.01em] transition-colors"
              >
                {highlighted && (
                  <motion.span
                    layoutId="navbar-pill-hover"
                    transition={{ type: "spring", stiffness: 380, damping: 32, mass: 0.7 }}
                    className={`absolute inset-0 rounded-full ${
                      overDark
                        ? "bg-white/12"
                        : "bg-[#f0f2f8] shadow-[inset_0_0_0_1px_rgba(17,17,20,0.04)]"
                    }`}
                  />
                )}
                <span
                  className={`relative z-10 transition-colors ${
                    overDark
                      ? active
                        ? "font-medium text-white"
                        : "text-white/75 hover:text-white"
                      : active
                        ? "font-medium text-[#111114]"
                        : "text-[#4c4e57] hover:text-[#111114]"
                  }`}
                >
                  {item.label}
                </span>
              </Link>
            );
          })}
        </nav>

        {/* Right Primary CTA + Mobile Trigger */}
        <div className="flex shrink-0 items-center gap-2">
          <Link
            href="/contact"
            className="btn-cobalt inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2 text-[13px] font-medium tracking-[-0.01em] text-white md:px-5 md:py-2.5 md:text-[13.5px]"
          >
            <span>Get in touch</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-90" />
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors md:hidden ${
              overDark
                ? "border-white/15 bg-white/10 text-white"
                : "border-black/10 bg-white/90 text-[#111114]"
            }`}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-3 max-w-[1160px] rounded-3xl border border-black/10 bg-white/95 p-3 shadow-xl backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-2xl px-4 py-3 text-sm font-medium text-[#111114] transition-colors hover:bg-black/5"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
