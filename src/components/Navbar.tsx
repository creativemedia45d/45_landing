"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { BrandMark } from "./TechnicalOverlay";
import { PrimaryCta } from "./PrimaryCta";
import { PRIMARY_CTA_LABEL } from "./ctaStyles";
import { useSite } from "./AnimationProvider";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Selected Work", href: "/work" },
  { label: "About", href: "/about" },
];

export function Navbar({ darkHero = false }: {
  /** Set on pages whose #hero is dark and runs up behind the navbar. */
  darkHero?: boolean;
}) {
  const { openContactDrawer } = useSite();
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [overDark, setOverDark] = useState(darkHero);
  const [activeSection, setActiveSection] = useState("hero");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sectionIds = ["hero", "approach", "faq", "contact"];
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 36);
      if (darkHero) {
        // Layout height, not the on-screen box: the hero lags behind the scroll as it's covered.
        const hero = document.getElementById("hero");
        setOverDark(Boolean(hero && hero.offsetTop + hero.offsetHeight - y > 40));
      }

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
  }, [darkHero]);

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

  const isRouteActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  const navLinkClass = (isActive: boolean) =>
    `group relative inline-flex items-center px-2.5 lg:px-3.5 py-1.5 font-sans text-[14px] lg:text-[15px] tracking-[0.02em] whitespace-nowrap transition-colors duration-300 ${
      overDark
        ? isActive
          ? "font-bold text-[var(--color-ivory)]"
          : "font-bold text-[var(--color-ivory)]/70 hover:text-[var(--color-ivory)]"
        : isActive
          ? "font-bold text-[var(--color-charcoal)]"
          : "font-bold text-[var(--color-charcoal)]/60 hover:text-[var(--color-charcoal)]"
    }`;

  return (
    <>
      <header
        data-hero-nav
        className={`fixed top-0 left-0 right-0 z-40 transition-all ${darkHero ? "py-3.5 duration-300" : `duration-500 ${scrolled ? "py-3.5" : "py-5"}`} ${
          overDark
            ? scrolled
              ? "bg-[#0E1014]/75 backdrop-blur-md"
              : "bg-[#0E1014]/0"
            : scrolled
              ? "bg-[var(--color-ivory)]/92 backdrop-blur-md shadow-[0_6px_24px_rgba(23,24,27,0.06)]"
              : "bg-transparent"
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
            <BrandMark
              className={`transition-[filter] duration-300 ${overDark ? "invert hue-rotate-180" : ""}`}
            />
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-1.5 lg:gap-3"
          >
            {NAV_LINKS.map((item) => {
              const isActive = isRouteActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    if (item.href === "/" && pathname === "/") {
                      e.preventDefault();
                      scrollToSection("hero");
                    }
                  }}
                  className={navLinkClass(isActive)}
                >
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => openContactDrawer("Creative × Technology")}
              className="btn-trapezium cta-arrow-trigger hidden md:inline-flex items-center justify-center gap-2 border border-[var(--color-gold)] bg-[var(--color-gold)] px-5 lg:px-7 py-2.5 font-sans text-xs font-semibold tracking-[0.14em] uppercase text-[var(--color-charcoal)] transition-colors duration-300 hover:bg-[var(--color-charcoal)] hover:text-[var(--color-gold)] cursor-pointer whitespace-nowrap"
            >
              <span>{PRIMARY_CTA_LABEL}</span>
              <ArrowUpRight className="cta-arrow-icon h-3.5 w-3.5 flex-shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className={`inline-flex md:hidden h-9 w-9 items-center justify-center rounded-lg hover:text-[var(--color-gold)] transition-colors cursor-pointer ${
                overDark ? "text-[var(--color-ivory)]" : "text-[var(--color-charcoal)]"
              }`}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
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
                  {NAV_LINKS.map((link) => {
                    const isActive =
                      link.href === "/"
                        ? pathname === "/" && activeSection !== "contact"
                        : isRouteActive(link.href);
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={(e) => {
                          setMobileOpen(false);
                          if (link.href === "/" && pathname === "/") {
                            e.preventDefault();
                            scrollToSection("hero");
                          }
                        }}
                        className="group flex w-full items-center py-3 text-left transition-colors cursor-pointer"
                      >
                        <span
                          className={`font-sans text-[17px] transition-colors ${
                            isActive
                              ? "font-bold text-[var(--color-gold)]"
                              : "font-bold text-[var(--color-ivory)]/88 group-hover:text-[var(--color-gold)]"
                          }`}
                        >
                          {link.label}
                        </span>
                      </Link>
                    );
                  })}

                  <button
                    type="button"
                    onClick={() => scrollToSection("contact")}
                    className="group flex w-full items-center py-3 text-left transition-colors cursor-pointer"
                  >
                    <span
                      className={`font-sans text-[17px] transition-colors ${
                        pathname === "/" && activeSection === "contact"
                          ? "font-bold text-[var(--color-gold)]"
                          : "font-bold text-[var(--color-ivory)]/88 group-hover:text-[var(--color-gold)]"
                      }`}
                    >
                      Let&apos;s Connect
                    </span>
                  </button>
                </nav>

                <div className="mt-4 pt-4 border-t border-[var(--color-ivory)]/14 space-y-3">
                  <PrimaryCta className="w-full" onClick={() => setMobileOpen(false)} />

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
