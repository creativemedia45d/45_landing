"use client";

import React, { useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { ArrowUpRight, Check, Plus } from "lucide-react";
import { AnimationProvider, useSite } from "./AnimationProvider";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { InteractiveModals } from "./InteractiveModals";
import { PrimaryCta } from "./PrimaryCta";
import { CrosshairMarker } from "./TechnicalOverlay";
import { ServiceVisual } from "./ServiceVisuals";
import { secondaryLinkClass } from "./ctaStyles";
import { CONTACT_EMAIL } from "@/lib/site";
import {
  PROCESS_STEPS,
  SERVICE_DIVISIONS,
  type ServiceDetail,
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

function DivisionTabs({
  selected,
  onSelect,
}: {
  selected: DivisionId;
  onSelect: (id: DivisionId) => void;
}) {
  const { prefersReducedMotion } = useSite();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: React.KeyboardEvent, index: number) => {
    const last = SERVICE_DIVISIONS.length - 1;
    const next =
      e.key === "ArrowRight" ? (index === last ? 0 : index + 1)
      : e.key === "ArrowLeft" ? (index === 0 ? last : index - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    onSelect(SERVICE_DIVISIONS[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <div
      role="tablist"
      aria-label="Service divisions"
      className="grid grid-cols-2 gap-1.5 rounded-2xl border border-[var(--color-charcoal)]/14 bg-white/55 p-1.5 shadow-[0_18px_44px_rgba(23,24,27,0.08)]"
    >
      {SERVICE_DIVISIONS.map((division, i) => {
        const isSelected = division.id === selected;
        return (
          <button
            key={division.id}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            id={division.id}
            type="button"
            role="tab"
            aria-selected={isSelected}
            aria-controls="services-panel"
            tabIndex={isSelected ? 0 : -1}
            onClick={() => onSelect(division.id)}
            onKeyDown={(e) => onKeyDown(e, i)}
            className={`group relative flex min-h-[64px] scroll-mt-28 flex-col items-start justify-center gap-0.5 rounded-xl px-4 py-3 text-left transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)] sm:min-h-[76px] sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-4 cursor-pointer ${
              isSelected ? "" : "hover:bg-[var(--color-charcoal)]/[0.04]"
            }`}
          >
            {isSelected && (
              <motion.span
                layoutId="division-tab-pill"
                className="absolute inset-0 rounded-xl bg-[var(--color-charcoal)] shadow-[0_10px_26px_rgba(23,24,27,0.22)]"
                transition={prefersReducedMotion ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 34 }}
              />
            )}
            <span className="relative flex items-baseline gap-2.5">
              <span
                className={`font-mono text-[11px] transition-colors ${
                  isSelected ? "text-[var(--color-gold-bright)]" : "text-[#8A6D32]"
                }`}
              >
                {division.index}
              </span>
              <span
                className={`font-display text-[13px] font-bold uppercase leading-tight tracking-[-0.005em] transition-colors sm:text-lg ${
                  isSelected
                    ? "text-[var(--color-ivory)]"
                    : "text-[var(--color-charcoal)]/65 group-hover:text-[var(--color-charcoal)]"
                }`}
              >
                {division.label}
              </span>
            </span>
            <span
              className={`relative whitespace-nowrap pl-[1.6rem] font-mono text-[10px] tracking-[0.04em] transition-colors sm:pl-[1.85rem] sm:text-[11px] lg:pl-0 ${
                isSelected ? "text-[var(--color-ivory)]/60" : "text-[var(--color-charcoal)]/45"
              }`}
            >
              {division.services.length} services
            </span>
          </button>
        );
      })}
    </div>
  );
}

function ServiceBadges({ service }: { service: ServiceDetail }) {
  return (
    <>
      {service.highlight && (
        <span className="whitespace-nowrap rounded bg-[var(--color-gold)] px-1.5 py-0.5 font-mono text-[10px] font-semibold tracking-[0.04em] text-[var(--color-charcoal)]">
          {service.highlight}
        </span>
      )}
      {service.comingSoon && (
        <span className="whitespace-nowrap rounded border border-[var(--color-charcoal)]/20 px-1.5 py-0.5 font-mono text-[10px] font-medium tracking-[0.06em] uppercase text-[var(--color-charcoal)]/60">
          Coming soon
        </span>
      )}
    </>
  );
}

function Deliverables({ division, service }: { division: ServiceDivision; service: ServiceDetail }) {
  return (
    <>
      <p className="font-mono text-[11px] tracking-[0.1em] uppercase text-[var(--color-charcoal)]/55">
        {division.deliverablesLabel}
      </p>
      <ul className="mt-2 divide-y divide-[var(--color-charcoal)]/10 border-y border-[var(--color-charcoal)]/10">
        {service.deliverables.map((item) => (
          <li key={item} className="flex items-start gap-3 py-2.5 text-sm text-[var(--color-charcoal)]/85">
            <Check className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-[var(--color-gold)]" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </>
  );
}

function EnquireButton({ service, className = "" }: { service: ServiceDetail; className?: string }) {
  const { openContactDrawer } = useSite();
  return (
    <button
      type="button"
      onClick={() => openContactDrawer(service.title)}
      className={`${secondaryLinkClass} ${TOUCH_HIT} text-[var(--color-charcoal)] hover:text-[#8A6D32] ${className}`}
    >
      <span>{service.comingSoon ? "Register your interest" : "Enquire about this service"}</span>
      <ArrowUpRight className="cta-arrow-icon h-4 w-4" />
    </button>
  );
}

function ServiceCard({
  division,
  service,
  index,
  active,
  expanded,
  onSelect,
}: {
  division: ServiceDivision;
  service: ServiceDetail;
  index: number;
  active: boolean;
  expanded: boolean;
  onSelect: () => void;
}) {
  const { prefersReducedMotion } = useSite();
  const detailsId = `${service.id}-details`;
  // With an odd number of services, the last card spans both columns instead of leaving a gap.
  const spansRow = division.services.length % 2 === 1 && index === division.services.length - 1;

  return (
    <motion.li
      initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: prefersReducedMotion ? 0 : 0.05 + index * 0.035, ease: EASE }}
      className={`group relative flex flex-col rounded-xl border transition-[border-color,background-color,box-shadow,transform] duration-300 ${
        spansRow ? "sm:col-span-2" : ""
      } ${
        active
          ? "border-[var(--color-gold)] bg-white/85 shadow-[0_14px_34px_rgba(23,24,27,0.1)]"
          : "border-[var(--color-charcoal)]/14 bg-white/50 hover:-translate-y-0.5 hover:border-[var(--color-gold)]/55 hover:bg-white/70"
      }`}
    >
      <span
        className={`pointer-events-none absolute left-0 top-4 bottom-4 w-[3px] rounded-r-full bg-[var(--color-gold)] transition-opacity duration-300 ${
          active ? "opacity-100" : "opacity-0"
        }`}
        aria-hidden="true"
      />
      <button
        type="button"
        onClick={onSelect}
        aria-pressed={active}
        aria-controls={detailsId}
        className="flex flex-1 flex-col items-start p-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--color-gold)] rounded-xl sm:p-5 cursor-pointer"
      >
        <span className="flex w-full flex-wrap items-center gap-2">
          <span className="font-mono text-[11px] tracking-[0.06em] text-[#8A6D32]">
            {division.index}.{String(index + 1).padStart(2, "0")}
          </span>
          <ServiceBadges service={service} />
          <Plus
            className={`ml-auto h-4 w-4 flex-shrink-0 text-[var(--color-charcoal)]/50 transition-transform duration-300 lg:hidden ${
              expanded ? "rotate-45" : ""
            }`}
            aria-hidden="true"
          />
        </span>
        <h3 className="mt-2.5 text-balance font-display text-[15px] font-bold uppercase leading-[1.15] tracking-[-0.01em] text-[var(--color-charcoal)] sm:text-base">
          {service.title}
        </h3>
        <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--color-charcoal)]/70 sm:text-sm">
          {service.summary}
        </p>
      </button>

      {/* Below 1024px the details open inside the card; on desktop they show in the side preview. */}
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            id={detailsId}
            key="details"
            initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="overflow-hidden lg:hidden"
          >
            <div className="space-y-4 px-4 pb-5 sm:px-5">
              <ServiceVisual kind={service.visual} animate={!prefersReducedMotion} />
              <div>
                <Deliverables division={division} service={service} />
                <EnquireButton service={service} className="mt-5" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.li>
  );
}

function ServicePreview({ division, service }: { division: ServiceDivision; service: ServiceDetail }) {
  const { prefersReducedMotion } = useSite();
  const ref = useRef<HTMLDivElement>(null);
  const onScreen = useInView(ref, { margin: "120px 0px" });
  const number = `${division.index}.${String(division.services.indexOf(service) + 1).padStart(2, "0")}`;

  return (
    <div ref={ref} className="sticky top-28" aria-live="polite">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={service.id}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
          transition={{ duration: 0.3, ease: EASE }}
        >
          <ServiceVisual kind={service.visual} animate={!prefersReducedMotion && onScreen} />
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs tracking-[0.08em] text-[#8A6D32]">{number}</span>
            <span className="h-px w-8 bg-[var(--color-gold)]/60" />
            <ServiceBadges service={service} />
          </div>
          <h3 className="mt-2 text-balance font-display text-xl font-bold uppercase leading-[1.1] tracking-[-0.015em] text-[var(--color-charcoal)] xl:text-2xl">
            {service.title}
          </h3>
          <div className="mt-4">
            <Deliverables division={division} service={service} />
          </div>
          <EnquireButton service={service} className="mt-6" />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function ServicesExplorer() {
  const { prefersReducedMotion } = useSite();
  const [selectedId, selectDivision] = useSelectedDivision();
  const [activeByDivision, setActiveByDivision] = useState<Record<DivisionId, string>>(() =>
    Object.fromEntries(SERVICE_DIVISIONS.map((d) => [d.id, d.services[0].id])) as Record<DivisionId, string>
  );
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const division = SERVICE_DIVISIONS.find((d) => d.id === selectedId) ?? SERVICE_DIVISIONS[0];
  const activeService =
    division.services.find((s) => s.id === activeByDivision[division.id]) ?? division.services[0];

  const onSelectDivision = (id: DivisionId) => {
    setExpandedId(null);
    selectDivision(id);
  };

  const onSelectService = (serviceId: string) => {
    setActiveByDivision((prev) => ({ ...prev, [division.id]: serviceId }));
    // From 1024px the side preview shows the details, so cards don't expand inline.
    if (window.matchMedia("(min-width: 1024px)").matches) {
      setExpandedId(null);
      return;
    }
    setExpandedId((prev) => (prev === serviceId ? null : serviceId));
  };

  return (
    <section
      id="services-explorer"
      className="relative bg-[var(--color-ivory)] paper-grain pb-16 text-[var(--color-charcoal)] sm:pb-20 lg:pb-24"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <Reveal delay={0.08}>
          <p className="mb-3 font-mono text-[11px] tracking-[0.1em] uppercase text-[var(--color-charcoal)]/55">
            Choose a discipline
          </p>
          <DivisionTabs selected={division.id} onSelect={onSelectDivision} />
        </Reveal>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={division.id}
            id="services-panel"
            role="tabpanel"
            aria-labelledby={division.id}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="mt-10 lg:mt-14"
          >
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end lg:gap-12">
              <h2 className="text-balance font-display font-bold uppercase leading-[1] tracking-[-0.025em] text-[clamp(1.7rem,6vw,2.3rem)] lg:col-span-7 lg:text-[clamp(2.1rem,3.2vw,3.1rem)]">
                {division.heading}
              </h2>
              <p className="border-l-2 border-[var(--color-gold)]/70 pl-5 text-sm leading-relaxed text-[var(--color-charcoal)]/80 sm:text-base lg:col-span-5">
                {division.summary}
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-10 lg:mt-10 lg:grid-cols-12 lg:gap-12">
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7 lg:self-start">
                {division.services.map((service, i) => (
                  <ServiceCard
                    key={service.id}
                    division={division}
                    service={service}
                    index={i}
                    active={service.id === activeService.id}
                    expanded={service.id === expandedId}
                    onSelect={() => onSelectService(service.id)}
                  />
                ))}
              </ul>

              <div className="hidden lg:col-span-5 lg:block">
                <ServicePreview division={division} service={activeService} />
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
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
