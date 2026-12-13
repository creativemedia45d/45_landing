"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { BrandMark } from "./TechnicalOverlay";
import { useSite } from "./AnimationProvider";

export function Navbar() {
  const { openContactDrawer } = useSite();
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("hero");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sectionIds = [
      "hero",
      "domains",
      "work",
      "intersection",
      "approach",
      "about",
      "faq",
      "contact",
    ];
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 36);
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0);

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.getBoundingClientRect().top <= 180) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    if (pathname !== "/") {
      router.push(id === "hero" ? "/" : `/#${id}`);
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <header
        data-hero-nav
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 bg-[#14161A] border-b border-[var(--color-ivory)]/12 ${scrolled
          ? "py-3 shadow-[0_10px_30px_rgba(0,0,0,0.32)]"
          : "py-3.5"
          }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 sm:px-6 md:px-10 lg:px-14">
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("hero");
            }}
            aria-label="45 degrees home"
            className="inline-flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)]"
          >
            <BrandMark inverted />
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-3.5 lg:gap-6"
          >
            {[
              { label: "Domains", id: "domains" },
              { label: "Selected Work", id: "work" },
              { label: "Approach", id: "approach" },
              { label: "About", id: "about" },
              { label: "FAQs", id: "faq" },
            ].map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.id);
                  }}
                  className={`group relative py-1 font-sans text-[12.5px] lg:text-[13px] tracking-[0.02em] whitespace-nowrap transition-colors ${isActive
                    ? "text-[var(--color-ivory)] font-semibold"
                    : "font-medium text-[var(--color-ivory)]/72 hover:text-[var(--color-ivory)]"
                    }`}
                >
                  {item.label}
                  <span
                    className={`absolute left-0 bottom-0 h-[1.5px] bg-[var(--color-gold)] transition-all duration-300 ${isActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                  />
                </a>
              );
            })}

            <Link
              href="/craft-lab"
              className="group relative py-1 font-sans text-[12.5px] lg:text-[13px] font-medium tracking-[0.02em] whitespace-nowrap text-[var(--color-ivory)]/72 hover:text-[var(--color-ivory)] transition-colors"
            >
              Craft Lab
              <span className="absolute left-0 bottom-0 h-[1.5px] w-0 bg-[var(--color-gold)] transition-all duration-300 group-hover:w-full" />
            </Link>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => openContactDrawer("Creative × Technology")}
              className="btn-trapezium cta-arrow-trigger hidden md:inline-flex items-center justify-center gap-2 bg-[var(--color-gold)] px-5 lg:px-7 py-2.5 font-sans text-xs font-semibold tracking-[0.14em] uppercase text-[var(--color-charcoal)] transition-colors duration-300 hover:bg-[var(--color-ivory)] cursor-pointer whitespace-nowrap"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="cta-arrow-icon h-3.5 w-3.5 flex-shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="inline-flex md:hidden h-9 w-9 items-center justify-center rounded-lg text-[var(--color-ivory)] hover:text-[var(--color-gold)] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <div
          className="pointer-events-none absolute bottom-0 left-0 right-0 h-[1.5px] bg-[var(--color-gold)] origin-left transition-transform duration-150 ease-out"
          style={{
            transform: `scaleX(${scrollProgress})`,
            opacity: scrolled ? 1 : 0,
          }}
          aria-hidden="true"
        />
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm md:hidden"
          >
            <motion.div
              initial={{ opacity: 0, x: "100%" }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: "100%" }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-[78vw] max-w-[300px] flex-col overflow-y-auto overscroll-contain rounded-l-2xl border-l border-[var(--color-ivory)]/14 bg-[#14161A] text-[var(--color-ivory)] shadow-[-20px_0_60px_rgba(0,0,0,0.6)]"
            >
              <div className="flex items-center justify-between border-b border-[var(--color-ivory)]/12 px-5 py-3">
                <BrandMark inverted />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[var(--color-ivory)]/80 hover:text-[var(--color-gold)] transition-colors cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="px-5 pt-3 pb-6">
                <nav
                  aria-label="Mobile navigation"
                  className="divide-y divide-[var(--color-ivory)]/8"
                >
                  {[
                    { label: "Domains", id: "domains" },
                    { label: "Selected Work", id: "work" },
                    { label: "Our Approach", id: "approach" },
                    { label: "About 45°", id: "about" },
                    { label: "FAQs", id: "faq" },
                    { label: "Let's Connect", id: "contact" },
                  ].map((link) => {
                    const isActive = activeSection === link.id;
                    return (
                      <button
                        key={link.id}
                        type="button"
                        onClick={() => scrollToSection(link.id)}
                        className="group flex w-full items-center py-3 text-left transition-colors cursor-pointer"
                      >
                        <span
                          className={`font-sans text-[15px] transition-colors ${
                            isActive
                              ? "font-semibold text-[var(--color-gold)]"
                              : "font-medium text-[var(--color-ivory)]/88 group-hover:text-[var(--color-gold)]"
                          }`}
                        >
                          {link.label}
                        </span>
                      </button>
                    );
                  })}

                  <Link
                    href="/craft-lab"
                    onClick={() => setMobileOpen(false)}
                    className="group flex w-full items-center py-3 text-left transition-colors cursor-pointer"
                  >
                    <span className="font-sans text-[15px] font-medium text-[var(--color-ivory)]/88 group-hover:text-[var(--color-gold)] transition-colors">
                      Craft Lab
                    </span>
                  </Link>
                </nav>

                <div className="mt-4 pt-4 border-t border-[var(--color-ivory)]/14 space-y-3">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      openContactDrawer("Creative × Technology");
                    }}
                    className="cta-arrow-trigger w-full flex items-center justify-center gap-2 rounded-lg bg-[var(--color-gold)] px-4 py-3 font-sans text-xs font-semibold tracking-[0.12em] uppercase text-[var(--color-charcoal)] hover:bg-[var(--color-ivory)] transition-colors cursor-pointer"
                  >
                    <span>Start a Conversation</span>
                    <ArrowUpRight className="cta-arrow-icon h-4 w-4" />
                  </button>

                  <div className="pt-0.5 text-center font-mono text-[11px] text-[var(--color-ivory)]/55">
                    <a
                      href="mailto:creativemedia45d@gmail.com"
                      className="block truncate normal-case text-[var(--color-ivory)]/75 hover:text-[var(--color-gold)] transition-colors"
                    >
                      creativemedia45d@gmail.com
                    </a>
                    <span className="mt-1 block">45° Studio</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
