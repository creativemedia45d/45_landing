"use client";

import React, { useRef, useSyncExternalStore } from "react";
import { motion, useInView } from "framer-motion";
import { AnimationProvider, useSite } from "./AnimationProvider";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { InteractiveModals } from "./InteractiveModals";
import { PrimaryCta } from "./PrimaryCta";
import { CrosshairMarker } from "./TechnicalOverlay";
import { ServicesBook } from "./ServicesBook";
import { CONTACT_EMAIL } from "@/lib/site";
import {
  PROCESS_STEPS,
  SERVICE_DIVISIONS,
  type ServiceDivision,
} from "@/data/servicesContent";

const PROJECT_CTA_LABEL = "Start Your Project";
const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Grows a small text link's tap area to at least 44px tall with an invisible
 * pseudo-element, so it is easy to hit on touch screens without moving anything.
 */
const TOUCH_HIT = "relative after:absolute after:-inset-x-2 after:-inset-y-3.5 after:content-['']";

/** Fades and lifts its content into place the first time it scrolls into view. */
function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const { prefersReducedMotion } = useSite();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.7, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

function Eyebrow({ children, tone = "light" }: { children: React.ReactNode; tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <div className="mb-4 flex items-center gap-3">
      <CrosshairMarker variant={dark ? "gold" : "dark"} size={14} />
      <span
        className={`font-mono text-xs tracking-[0.12em] uppercase ${
          dark ? "text-[var(--color-gold-bright)]" : "text-[var(--color-charcoal)]/75"
        }`}
      >
        {children}
      </span>
    </div>
  );
}

/* ─────────────────────── Selected division ⇄ URL hash ───────────────────────
 * The selected tab lives in the URL hash (#creative-media / #technology-solutions),
 * so footer links and shared URLs open the right division. */

type DivisionId = ServiceDivision["id"];
const DEFAULT_DIVISION: DivisionId = "creative-media";
const HASH_SET_EVENT = "services:hash-set";

function subscribeHash(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  window.addEventListener(HASH_SET_EVENT, onChange);
  return () => {
    window.removeEventListener("hashchange", onChange);
    window.removeEventListener(HASH_SET_EVENT, onChange);
  };
}

function divisionFromHash(hash: string): DivisionId {
  return SERVICE_DIVISIONS.find((d) => d.id === hash)?.id ?? DEFAULT_DIVISION;
}

function useSelectedDivision(): [DivisionId, (id: DivisionId) => void] {
  const selected = useSyncExternalStore(
    subscribeHash,
    () => divisionFromHash(window.location.hash.slice(1)),
    () => DEFAULT_DIVISION
  );
  const select = (id: DivisionId) => {
    window.history.replaceState(null, "", `#${id}`);
    window.dispatchEvent(new Event(HASH_SET_EVENT));
  };
  return [selected, select];
}

/* ───────────────────────────── Hero ───────────────────────────── */

function ServicesHero() {
  return (
    <section
      id="services-hero"
      className="relative bg-[var(--color-ivory)] paper-grain pt-28 pb-10 text-[var(--color-charcoal)] sm:pt-32 lg:pt-36 lg:pb-14"
    >
      <Reveal className="relative z-10 mx-auto grid max-w-[1440px] grid-cols-1 items-end gap-6 px-6 md:px-10 lg:grid-cols-12 lg:gap-12 lg:px-14">
        <div className="lg:col-span-7">
          <Eyebrow>Our Expertise / 45°</Eyebrow>
          <h1 className="font-display font-extrabold uppercase leading-[1.02] tracking-[-0.03em] text-[clamp(2rem,8vw,3rem)] lg:text-[clamp(2.6rem,4.2vw,4.1rem)]">
            <span className="block">Two worlds.</span>
            <span className="block">One direction.</span>
          </h1>
        </div>
        <div className="lg:col-span-5">
          <p className="border-l-2 border-[var(--color-gold)]/70 pl-5 text-sm leading-relaxed text-[var(--color-charcoal)]/80 sm:text-base">
            Creative expression and technical execution, working together. Explore our capabilities
            built to help businesses and creators move forward.
          </p>
        </div>
      </Reveal>
    </section>
  );
}

/* ─────────────────────────── Services explorer ─────────────────────────── */

/** Every service lives in the 45° Services Book: see ServicesBook.tsx. */
function ServicesExplorer() {
  const { prefersReducedMotion } = useSite();
  const [selectedId, selectDivision] = useSelectedDivision();

  return (
    <section
      id="services-explorer"
      className="relative bg-[var(--color-ivory)] paper-grain pb-16 text-[var(--color-charcoal)] sm:pb-20 lg:pb-24"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <Reveal delay={0.08}>
          <ServicesBook
            divisions={SERVICE_DIVISIONS}
            selected={selectedId}
            onSelect={selectDivision}
            reduced={prefersReducedMotion}
          />
        </Reveal>
      </div>
    </section>
  );
}

/* ──────────────────────────── Process ──────────────────────────── */

function ProcessSection() {
  const { prefersReducedMotion } = useSite();
  const railRef = useRef<HTMLOListElement>(null);
  const railInView = useInView(railRef, { once: true, amount: 0.3 });

  return (
    <section
      id="process"
      className="relative overflow-hidden bg-[var(--color-charcoal)] py-14 text-[var(--color-ivory)] sm:py-16 lg:py-20"
    >
      <div className="pointer-events-none absolute inset-0 architectural-grid-dark opacity-60" aria-hidden="true" />
      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <Reveal className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between md:gap-10">
          <div>
            <Eyebrow tone="dark">How we work</Eyebrow>
            <h2 className="text-balance font-display font-bold uppercase leading-[1] tracking-[-0.025em] text-[clamp(1.6rem,5.5vw,2.2rem)] lg:text-[clamp(2rem,2.8vw,2.7rem)]">
              One process. Four steps.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[var(--color-ivory)]/70">
            The same clear path for creative and technical projects, from first brief to launch.
          </p>
        </Reveal>

        <ol ref={railRef} className="relative mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-5">
          <span className="pointer-events-none absolute left-0 right-0 top-0 hidden h-px bg-[var(--color-ivory)]/15 lg:block" aria-hidden="true" />
          <motion.span
            className="pointer-events-none absolute left-0 right-0 top-0 hidden h-px origin-left bg-[var(--color-gold)] lg:block"
            aria-hidden="true"
            initial={{ scaleX: prefersReducedMotion ? 1 : 0 }}
            animate={railInView ? { scaleX: 1 } : undefined}
            transition={{ duration: 1.6, ease: EASE }}
          />
          {PROCESS_STEPS.map((step, i) => (
            <li key={step.number} className="relative lg:pt-6">
              <span
                className="absolute -top-[5px] left-0 hidden h-[11px] w-[11px] rounded-full border-2 border-[var(--color-gold)] bg-[var(--color-charcoal)] lg:block"
                aria-hidden="true"
              />
              <Reveal delay={i * 0.08} className="h-full">
                <div className="h-full rounded-xl border border-[var(--color-ivory)]/12 bg-white/[0.03] p-5 transition-colors duration-300 hover:border-[var(--color-gold)]/50">
                  <span className="font-mono text-xs text-[var(--color-gold)]">{step.number}</span>
                  <h3 className="mt-2 font-display text-base font-bold uppercase tracking-[-0.01em] sm:text-lg">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-ivory)]/70">{step.detail}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ─────────────────────────── Final CTA ─────────────────────────── */

function FinalCta() {
  return (
    <section
      id="start-your-project"
      className="relative bg-[var(--color-ivory)] paper-grain py-14 text-[var(--color-charcoal)] sm:py-16 lg:py-20"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <Reveal>
          <div className="grid grid-cols-1 items-end gap-8 rounded-3xl border border-[var(--color-charcoal)]/14 bg-white/55 p-7 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-14">
            <div className="lg:col-span-8">
              <Eyebrow>Let&apos;s talk</Eyebrow>
              <h2 className="text-balance font-display font-extrabold uppercase leading-[1] tracking-[-0.03em] text-[clamp(1.8rem,6.5vw,2.6rem)] lg:text-[clamp(2.3rem,3.4vw,3.4rem)]">
                Let&apos;s give your next idea a direction.
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-[var(--color-charcoal)]/75 sm:text-base">
                Whether it&apos;s a creative project, a digital product or something entirely different,
                let&apos;s make it happen.
              </p>
            </div>
            <div className="flex flex-col items-start gap-4 lg:col-span-4 lg:items-end">
              <PrimaryCta label={PROJECT_CTA_LABEL} topic="Services enquiry" className="whitespace-nowrap" />
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className={`${TOUCH_HIT} break-all font-mono text-xs text-[var(--color-charcoal)]/60 transition-colors hover:text-[#8A6D32]`}
              >
                or email {CONTACT_EMAIL}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function ServicesPage() {
  return (
    <AnimationProvider>
      <div className="relative min-h-screen w-full overflow-x-clip">
        <Navbar />
        <main>
          <ServicesHero />
          <ServicesExplorer />
          <ProcessSection />
          <FinalCta />
        </main>
        <Footer />
        <InteractiveModals />
      </div>
    </AnimationProvider>
  );
}
