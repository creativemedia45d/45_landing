"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { BrandMark } from "./TechnicalOverlay";

export function Footer() {
  const pathname = usePathname();
  const router = useRouter();

  const goTo = (href: string) => {
    const [path, id] = href.split("#");
    if (pathname !== path) {
      router.push(href);
      return;
    }
    if (!id) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      // Record the hash so on-page state keyed to it (e.g. the Services tabs) updates too.
      window.history.replaceState(null, "", `#${id}`);
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    }
  };

  return (
    <footer className="relative bg-[var(--color-charcoal)] text-[var(--color-ivory)] border-t border-[var(--color-ivory)]/12">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5 space-y-4">
            <Link href="/" aria-label="45 degrees home">
              <BrandMark inverted />
            </Link>
            <p className="font-mono text-xs tracking-[0.08em] text-[var(--color-ivory)]/70">
              Creative Media × Technology Solutions
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-[var(--color-ivory)]/60">
              We study every angle, find the right trajectory and take ideas further.
            </p>
            <div className="pt-2 space-y-1">
              <p className="font-mono text-[11px] tracking-[0.1em] text-[var(--color-gold)]">
                Direct Email
              </p>
              <a
                href="mailto:creativemedia45d@gmail.com"
                className="inline-block break-all font-mono text-xs sm:text-sm normal-case text-[var(--color-ivory)]/80 hover:text-[var(--color-gold)] transition-colors"
              >
                creativemedia45d@gmail.com
              </a>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="font-mono text-[11px] tracking-[0.1em] text-[var(--color-gold)]">
              Navigation
            </p>
            <ul className="space-y-2 font-mono text-xs tracking-[0.04em]">
              {[
                { label: "Home", href: "/" },
                { label: "Services", href: "/services" },
                { label: "Selected Work", href: "/work" },
                { label: "About", href: "/about" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      goTo(link.href);
                    }}
                    className="text-[var(--color-ivory)]/75 hover:text-[var(--color-gold)] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-6">
            <div className="space-y-3">
              <p className="font-mono text-[11px] tracking-[0.1em] text-[var(--color-gold)]">
                Practice Areas
              </p>
              <div className="space-y-2.5">
                <Link
                  href="/services#creative-media"
                  onClick={(e) => {
                    e.preventDefault();
                    goTo("/services#creative-media");
                  }}
                  className="block font-mono text-xs tracking-[0.04em] text-[var(--color-ivory)]/75 hover:text-[var(--color-gold)] transition-colors"
                >
                  01 / Creative Media &rarr;
                </Link>
                <Link
                  href="/services#technology-solutions"
                  onClick={(e) => {
                    e.preventDefault();
                    goTo("/services#technology-solutions");
                  }}
                  className="block font-mono text-xs tracking-[0.04em] text-[var(--color-ivory)]/75 hover:text-[var(--color-gold)] transition-colors"
                >
                  02 / Technology Solutions &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[var(--color-ivory)]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="font-mono text-[11px] tracking-[0.06em] text-[var(--color-ivory)]/50">
            © 2026 45° — All trajectories reserved.
          </p>

          <div className="flex flex-wrap items-center gap-6 font-mono text-[11px] tracking-[0.06em]">
            <Link
              href="/privacy-policy"
              className="text-[var(--color-ivory)]/65 hover:text-[var(--color-gold)] transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="text-[var(--color-ivory)]/65 hover:text-[var(--color-gold)] transition-colors"
            >
              Terms &amp; Conditions
            </Link>
            <button
              type="button"
              onClick={() =>
                window.dispatchEvent(new CustomEvent("open-cookie-banner"))
              }
              className="text-[var(--color-ivory)]/65 hover:text-[var(--color-gold)] transition-colors cursor-pointer"
            >
              Cookie Settings
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
