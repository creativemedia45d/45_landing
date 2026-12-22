"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { animate, motion, motionValue, useInView, useMotionValue, useTransform, type MotionValue } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useSite } from "./AnimationProvider";
import { BrushHighlightStroke } from "./TechnicalOverlay";
import { ServiceVisual } from "./ServiceVisuals";
import { secondaryLinkClass } from "./ctaStyles";
import type { ServiceDetail, ServiceDivision } from "@/data/servicesContent";

/**
 * The 45° Services Book: the whole services explorer as one bound book.
 *
 * Its order, as "stops":
 * - cover
 * - contents
 * - Chapter 01, Creative Media: an opener, then one spread per service
 * - Chapter 02, Technology Solutions: an opener, then one spread per service
 * - colophon
 *
 * On desktop every stop is a two-page spread. Service spreads alternate the
 * plate (the service's illustration) and the text between the left and right
 * pages. On phones every stop is a single page.
 *
 * Pages turn in 3D around the spine. Jumping from the contents or the page
 * rail riffles through the pages in between. The chapter being read is kept
 * in the URL hash (#creative-media / #technology-solutions), so links into
 * the page open the right chapter.
 *
 * Text pages are always rendered, so every service stays in the document.
 * Plates and photos render only near the open spread.
 */

type DivisionId = ServiceDivision["id"];
const CREATIVE = "creative-media" satisfies DivisionId;
const TURN_EASE = [0.66, 0, 0.3, 1] as const;

/**
 * Paper stocks, all drawn from the brand's cream, ivory, charcoal and gold.
 * The front and back matter is printed on ivory. Creative Media is printed on
 * a warm champagne parchment; Technology Solutions on deep graphite, with
 * ivory type and bright-gold accents.
 */
const TONES = {
  ivory: { bg: "#F4EADC", ink: "text-[var(--color-charcoal)]", dark: false },
  parchment: { bg: "#ECDEC6", ink: "text-[var(--color-charcoal)]", dark: false },
  graphite: { bg: "#1F2024", ink: "text-[var(--color-ivory)]", dark: true },
  charcoal: { bg: "#17191D", ink: "text-[var(--color-ivory)]", dark: true },
  board: { bg: "#1A1B1F", ink: "text-[var(--color-ivory)]", dark: true },
} as const;
type Tone = keyof typeof TONES;
type Side = "left" | "right" | "single";

const pad2 = (n: number) => String(n).padStart(2, "0");
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/* ───────────────────────────── structure ───────────────────────────── */

type Stop =
  | { kind: "cover" }
  | { kind: "contents" }
  | { kind: "chapter"; division: ServiceDivision }
  | { kind: "service"; division: ServiceDivision; service: ServiceDetail; index: number }
  | { kind: "end" };

function buildStops(divisions: ServiceDivision[]): Stop[] {
  const stops: Stop[] = [{ kind: "cover" }, { kind: "contents" }];
  for (const division of divisions) {
    stops.push({ kind: "chapter", division });
    division.services.forEach((service, index) => stops.push({ kind: "service", division, service, index }));
  }
  stops.push({ kind: "end" });
  return stops;
}

function stopTitle(stop: Stop) {
  switch (stop.kind) {
    case "cover":
      return "Cover";
    case "contents":
      return "Contents";
    case "chapter":
      return `Chapter ${stop.division.index}`;
    case "service":
      return stop.service.title;
    case "end":
      return "Colophon";
  }
}

function divisionOf(stop: Stop | undefined): DivisionId | null {
  return stop && (stop.kind === "chapter" || stop.kind === "service") ? stop.division.id : null;
}

const serviceNumber = (division: ServiceDivision, index: number) => `${division.index}.${pad2(index + 1)}`;

function toneFor(stop: Stop, side: Side): Tone {
  switch (stop.kind) {
    case "cover":
      return "board";
    case "contents":
      return "ivory";
    case "chapter":
      return stop.division.id === CREATIVE ? "parchment" : "charcoal";
    case "service":
      return stop.division.id === CREATIVE ? "parchment" : "graphite";
    case "end":
      return side === "right" ? "board" : "ivory";
  }
}

function useIsWide() {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia("(min-width: 768px)");
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia("(min-width: 768px)").matches,
    () => true
  );
}

/* ───────────────────────────── paper ───────────────────────────── */

function Paper({ tone, spine, children }: { tone: Tone; spine: "left" | "right" | "none"; children?: React.ReactNode }) {
  const dark = TONES[tone].dark;
  return (
    <div className={`absolute inset-0 overflow-hidden ${TONES[tone].ink}`} style={{ backgroundColor: TONES[tone].bg }}>
      {tone === "board" && (
        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, rgba(255,255,255,0.018) 0 1px, transparent 1px 3px), repeating-linear-gradient(90deg, rgba(0,0,0,0.12) 0 1px, transparent 1px 3px)",
          }}
        />
      )}
      <div className="relative h-full">{children}</div>
      {spine !== "none" && (
        <div
          className="pointer-events-none absolute inset-y-0 w-[14%]"
          style={{
            [spine]: 0,
            backgroundImage: `linear-gradient(to ${spine === "left" ? "right" : "left"}, rgba(0,0,0,${dark ? 0.45 : 0.15}), rgba(0,0,0,0))`,
          }}
        />
      )}
    </div>
  );
}

const spineOf = (side: Side) => (side === "left" ? "right" : "left");
const PAGE_PAD = "px-7 pt-7 pb-[4.5rem] lg:px-10 lg:pt-9";

function RunningHead({ left, right }: { left: React.ReactNode; right: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 font-mono text-[9px] uppercase tracking-[0.2em] opacity-55 sm:text-[10px]">
      <span className="truncate">{left}</span>
      <span className="flex-shrink-0 tabular-nums">{right}</span>
    </div>
  );
}

/* ───────────────────────────── service details ───────────────────────────── */

function ServiceBadges({ service }: { service: ServiceDetail }) {
  return (
    <>
      {service.highlight && (
        <span className="whitespace-nowrap rounded-[2px] bg-[var(--color-gold)] px-1.5 py-0.5 font-mono text-[10px] font-semibold tracking-[0.04em] text-[var(--color-charcoal)]">
          {service.highlight}
        </span>
      )}
      {service.comingSoon && (
        <span className="whitespace-nowrap rounded-[2px] border border-current/25 px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.06em] opacity-70">
          Coming soon
        </span>
      )}
    </>
  );
}

function EnquireButton({ service, dark = false }: { service: ServiceDetail; dark?: boolean }) {
  const { openContactDrawer } = useSite();
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        openContactDrawer(service.title);
      }}
      className={`${secondaryLinkClass} relative after:absolute after:-inset-x-2 after:-inset-y-3 after:content-[''] ${
        dark ? "text-[var(--color-ivory)] hover:text-[var(--color-gold-bright)]" : "text-[var(--color-charcoal)] hover:text-[#8A6D32]"
      }`}
    >
      <span>{service.comingSoon ? "Register your interest" : "Enquire about this service"}</span>
      <ArrowUpRight className="cta-arrow-icon h-4 w-4" />
    </button>
  );
}

function Deliverables({ division, service, compact = false }: { division: ServiceDivision; service: ServiceDetail; compact?: boolean }) {
  return (
    <div>
      <p className="font-mono text-[10px] uppercase tracking-[0.18em] opacity-55">{division.deliverablesLabel}</p>
      <ul className={`mt-2 border-t border-current/15 ${compact ? "text-[12.5px]" : "text-[13px] lg:text-sm"}`}>
        {service.deliverables.map((item) => (
          <li key={item} className={`flex items-baseline gap-3 border-b border-current/10 ${compact ? "py-1.5" : "py-[0.45rem]"}`}>
            <span aria-hidden="true" className="h-px w-3 flex-shrink-0 translate-y-[-0.25em] bg-[var(--color-gold)]" />
            <span className="opacity-85">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ───────────────────────────── pages ───────────────────────────── */

function CoverPage({ divisions, single }: { divisions: ServiceDivision[]; single: boolean }) {
  const total = divisions.reduce((n, d) => n + d.services.length, 0);
  return (
    <Paper tone="board" spine="none">
      <div className="pointer-events-none absolute inset-y-0 left-3 w-px bg-black/50" />
      <div className="pointer-events-none absolute inset-y-0 left-[13px] w-px bg-white/[0.06]" />
      <div className="pointer-events-none absolute inset-5 border border-[var(--color-gold)]/35 sm:inset-6" />
      <div className="relative flex h-full flex-col px-10 py-11 sm:px-12 sm:py-12">
        <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.24em] text-[var(--color-gold-bright)]/80 sm:text-[10px]">
          <span>The Services Book</span>
          <span>Vol. I</span>
        </div>
        <div className="my-auto">
          <p
            className="font-display font-extrabold leading-none tracking-[-0.05em] text-[var(--color-gold-bright)] text-[clamp(4.5rem,24vw,6.5rem)] md:text-[clamp(5rem,9vw,8rem)]"
            style={{ textShadow: "0 1px 0 rgba(0,0,0,0.6), 0 -1px 0 rgba(255,236,190,0.12)" }}
          >
            45°
          </p>
          <p className="mt-4 font-display text-lg font-bold uppercase leading-tight tracking-[-0.01em] sm:text-xl">
            Two disciplines.
            <span className="block font-normal text-[var(--color-ivory)]/55">One direction.</span>
          </p>
        </div>
        <div className={`space-y-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--color-ivory)]/65 ${single ? "mb-14" : "mb-12"}`}>
          {divisions.map((d) => (
            <p key={d.id} className="flex items-baseline gap-3">
              <span className="text-[var(--color-gold-bright)]">{d.index}</span>
              <span>{d.label}</span>
            </p>
          ))}
          <p className="pt-2 text-[var(--color-ivory)]/40">{total} services</p>
        </div>
      </div>
    </Paper>
  );
}

function HowToRead() {
  const steps = [
    ["Turn", "Click the folded corner of a page, or use the arrows beneath the book."],
    ["Jump", "Choose any chapter or service from the contents."],
    ["Enquire", "Every service page has a direct line to the studio."],
  ];
  return (
    <ol className="space-y-1.5">
      {steps.map(([title, text], i) => (
        <li key={title} className="flex gap-4">
          <span className="font-mono text-[10px] tracking-[0.12em] text-[#8A6D32]">{pad2(i + 1)}</span>
          <span className="text-[11.5px] leading-snug">
            <span className="font-display font-bold uppercase tracking-[0.02em]">{title}</span>
            <span className="opacity-70"> — {text}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}

function ContentsList({
  stops,
  onJump,
  folioOf,
  only,
  compact = false,
}: {
  stops: Stop[];
  onJump: (stop: number) => void;
  folioOf: (stop: number) => number;
  only?: DivisionId;
  compact?: boolean;
}) {
  const row = `group/row flex w-full items-baseline gap-3 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)] ${
    compact ? "py-[3px] text-[12px]" : "py-[3px] text-[12.5px] lg:text-[13px]"
  }`;
  return (
    <div className={compact ? "space-y-3" : "space-y-4"}>
      {stops.map((stop, i) => {
        if (stop.kind !== "chapter" || (only && stop.division.id !== only)) return null;
        const d = stop.division;
        const services = stops.map((s, j) => [s, j] as const).filter(([s]) => s.kind === "service" && s.division.id === d.id);
        return (
          <div key={d.id}>
            <button type="button" onClick={() => onJump(i)} className={`${row} border-b border-current/20 pb-1.5`}>
              <span className="font-mono text-[10px] tracking-[0.12em] text-[#8A6D32]">{d.index}</span>
              <span className="font-display font-bold uppercase tracking-[0.02em] transition-colors group-hover/row:text-[#8A6D32]">
                {d.label}
              </span>
              <span className="flex-1" />
              {!compact && <span className="font-mono text-[10px] tabular-nums opacity-55">{pad2(folioOf(i))}</span>}
            </button>
            <ul className="mt-1">
              {services.map(([s, j]) =>
                s.kind === "service" ? (
                  <li key={s.service.id}>
                    <button type="button" onClick={() => onJump(j)} className={row}>
                      <span className="w-9 flex-shrink-0 font-mono text-[10px] tabular-nums opacity-50">{serviceNumber(d, s.index)}</span>
                      <span className="min-w-0 leading-snug opacity-85 transition-colors group-hover/row:text-[#8A6D32] group-hover/row:opacity-100">
                        {s.service.title}
                      </span>
                      {!compact && (
                        <>
                          <span className="min-w-4 flex-1 translate-y-[-0.2em] border-b border-dotted border-current opacity-25" />
                          <span className="font-mono text-[10px] tabular-nums opacity-55">{pad2(folioOf(j))}</span>
                        </>
                      )}
                    </button>
                  </li>
                ) : null
              )}
            </ul>
          </div>
        );
      })}
    </div>
  );
}

function ContentsLeftPage({ stops, onJump, folioOf, folio }: { stops: Stop[]; onJump: (s: number) => void; folioOf: (s: number) => number; folio: number }) {
  const first = stops.find((s) => s.kind === "chapter");
  return (
    <Paper tone="ivory" spine="right">
      <div className={`flex h-full flex-col ${PAGE_PAD}`}>
        <RunningHead left="45° — Volume I" right={pad2(folio)} />
        <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-[#8A6D32] lg:mt-8">Two disciplines. One direction.</p>
        <p className="mt-2 font-display font-extrabold uppercase leading-[0.95] tracking-[-0.035em] text-[clamp(1.8rem,3.4vw,2.9rem)]">Contents</p>
        <div className="mt-6 lg:mt-8">
          {first?.kind === "chapter" && <ContentsList stops={stops} onJump={onJump} folioOf={folioOf} only={first.division.id} />}
        </div>
      </div>
    </Paper>
  );
}

function ContentsRightPage({ stops, onJump, folioOf, folio }: { stops: Stop[]; onJump: (s: number) => void; folioOf: (s: number) => number; folio: number }) {
  const chapters = stops.filter((s) => s.kind === "chapter");
  return (
    <Paper tone="ivory" spine="left">
      <div className={`flex h-full flex-col ${PAGE_PAD}`}>
        <RunningHead left="Contents" right={pad2(folio)} />
        <div className="mt-6 space-y-4 lg:mt-8">
          {chapters.slice(1).map((c) =>
            c.kind === "chapter" ? <ContentsList key={c.division.id} stops={stops} onJump={onJump} folioOf={folioOf} only={c.division.id} /> : null
          )}
        </div>
        <div className="mt-auto max-w-md border-t border-current/15 pt-4">
          <p className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.18em] opacity-55">How to read this book</p>
          <HowToRead />
        </div>
      </div>
    </Paper>
  );
}

function ChapterPlatePage({ division, folio, near }: { division: ServiceDivision; folio: number; near: boolean }) {
  const creative = division.id === CREATIVE;
  return (
    <Paper tone={creative ? "parchment" : "charcoal"} spine="right">
      {near && (
        <Image
          src={creative ? "/images/domain-creative.jpg" : "/images/domain-technology.jpg"}
          alt=""
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className={`object-cover ${creative ? "object-[50%_30%] photo-treatment-creative" : "grayscale opacity-70"}`}
        />
      )}
      <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(16,17,20,0.85)_0%,rgba(16,17,20,0.25)_55%,rgba(16,17,20,0.35)_100%)]" />
      {!creative && (
        <div className="pointer-events-none absolute inset-6">
          <span className="absolute left-0 top-0 h-4 w-4 border-l border-t border-[var(--color-gold-bright)]" />
          <span className="absolute right-0 top-0 h-4 w-4 border-r border-t border-[var(--color-gold-bright)]" />
          <span className="absolute bottom-0 left-0 h-4 w-4 border-b border-l border-[var(--color-gold-bright)]" />
          <span className="absolute bottom-0 right-0 h-4 w-4 border-b border-r border-[var(--color-gold-bright)]" />
        </div>
      )}
      <div className={`relative flex h-full flex-col text-[var(--color-ivory)] ${PAGE_PAD}`}>
        <RunningHead left={`Chapter ${division.index}`} right={pad2(folio)} />
        <div className="mt-auto">
          <span
            className="block font-display font-extrabold leading-[0.8] tracking-[-0.05em] text-transparent text-[clamp(5rem,12vw,9rem)]"
            style={{ WebkitTextStroke: "1.5px #C8A763" }}
          >
            {division.index}
          </span>
          <p className="mt-4 font-display font-extrabold uppercase leading-[0.95] tracking-[-0.03em] text-[clamp(1.8rem,3.4vw,2.9rem)]">
            {division.label}
          </p>
          <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-ivory)]/65">
            Chapter {creative ? "one" : "two"} · {pad2(division.services.length)} services
          </p>
        </div>
      </div>
    </Paper>
  );
}

function ChapterIntro({
  division,
  stops,
  onJump,
  compact = false,
}: {
  division: ServiceDivision;
  stops: Stop[];
  onJump: (s: number) => void;
  compact?: boolean;
}) {
  const creative = division.id === CREATIVE;
  const entries = stops.map((s, j) => [s, j] as const).filter(([s]) => s.kind === "service" && s.division.id === division.id);
  return (
    <>
      <div className="flex items-center gap-3">
        <span className={`font-mono text-[10px] uppercase tracking-[0.18em] ${creative ? "text-[#8A6D32]" : "text-[var(--color-gold-bright)]"}`}>
          Chapter {creative ? "one" : "two"}
        </span>
        <span className="h-px w-8 bg-current opacity-25" />
        {creative ? (
          <span className="relative inline-block px-2 py-0.5">
            <BrushHighlightStroke className="absolute -inset-x-1 -inset-y-0.5 z-0 h-[calc(100%+4px)] w-[calc(100%+8px)]" />
            <span className="relative font-display text-[12px] font-bold uppercase tracking-[0.04em]">{division.label}</span>
          </span>
        ) : (
          <span className="relative inline-block px-2 py-0.5">
            <span className="absolute left-0 top-0 h-1.5 w-1.5 border-l border-t border-[var(--color-gold-bright)]" />
            <span className="absolute bottom-0 right-0 h-1.5 w-1.5 border-b border-r border-[var(--color-gold-bright)]" />
            <span className="font-display text-[12px] font-bold uppercase tracking-[0.04em]">{division.label}</span>
          </span>
        )}
      </div>
      <h2
        className={`mt-5 text-balance font-display uppercase leading-[0.98] ${
          compact ? "text-[clamp(1.55rem,7vw,2rem)]" : "text-[clamp(1.6rem,2.9vw,2.6rem)] lg:mt-6"
        } ${creative ? "font-extrabold tracking-[-0.035em]" : "font-bold tracking-[-0.02em]"}`}
      >
        {division.heading}
      </h2>
      <p className={`mt-4 leading-relaxed opacity-75 ${compact ? "text-[13px]" : "text-[13px] lg:text-[15px]"}`}>{division.summary}</p>
      <div className={compact ? "mt-4" : "mt-6 lg:mt-7"}>
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] opacity-50">In this chapter</p>
        <ul className="mt-2 grid grid-cols-1 border-t border-current/15 pt-1.5 lg:grid-cols-2 lg:gap-x-6">
          {entries.map(([s, j]) =>
            s.kind === "service" ? (
              <li key={s.service.id}>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onJump(j);
                  }}
                  className="group/row flex w-full items-baseline gap-2.5 py-[3px] text-left text-[12px] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)] lg:text-[12.5px]"
                >
                  <span className={`font-mono text-[10px] ${creative ? "text-[#8A6D32]" : "text-[var(--color-gold-bright)]"}`}>{pad2(s.index + 1)}</span>
                  <span className="min-w-0 leading-snug opacity-80 transition-opacity group-hover/row:underline group-hover/row:underline-offset-4 group-hover/row:opacity-100">
                    {s.service.title}
                  </span>
                </button>
              </li>
            ) : null
          )}
        </ul>
      </div>
    </>
  );
}

function ChapterIntroPage({ division, stops, onJump, folio }: { division: ServiceDivision; stops: Stop[]; onJump: (s: number) => void; folio: number }) {
  return (
    <Paper tone={division.id === CREATIVE ? "parchment" : "charcoal"} spine="left">
      <div className={`flex h-full flex-col ${PAGE_PAD}`}>
        <RunningHead left={division.label} right={pad2(folio)} />
        <div className="mt-7 lg:mt-9">
          <ChapterIntro division={division} stops={stops} onJump={onJump} />
        </div>
      </div>
    </Paper>
  );
}

function ServicePlatePage({
  division,
  service,
  index,
  side,
  folio,
  near,
  animated,
}: {
  division: ServiceDivision;
  service: ServiceDetail;
  index: number;
  side: "left" | "right";
  folio: number;
  near: boolean;
  animated: boolean;
}) {
  const number = serviceNumber(division, index);
  const tone = division.id === CREATIVE ? "parchment" : "graphite";
  return (
    <Paper tone={tone} spine={spineOf(side)}>
      <div className={`flex h-full flex-col ${PAGE_PAD}`}>
        <RunningHead left={side === "left" ? "45° — The Services Book" : division.label} right={`Plate ${number} · ${pad2(folio)}`} />
        <div className="mt-6 lg:mt-8">
          {near ? (
            <ServiceVisual kind={service.visual} animate={animated} variant="plate" />
          ) : (
            <div className="aspect-[4/3] w-full rounded-[3px] bg-black/[0.05]" />
          )}
        </div>
        <span
          aria-hidden="true"
          className={`mt-auto block pt-4 font-display font-extrabold leading-[0.8] tracking-[-0.05em] text-transparent text-[clamp(3rem,6vw,5.5rem)] ${
            side === "left" ? "self-end" : "self-start"
          }`}
          style={{ WebkitTextStroke: "1.25px rgba(182,149,83,0.75)" }}
        >
          {number}
        </span>
      </div>
    </Paper>
  );
}

function ServiceTextPage({
  division,
  service,
  index,
  side,
  folio,
}: {
  division: ServiceDivision;
  service: ServiceDetail;
  index: number;
  side: "left" | "right";
  folio: number;
}) {
  const tone = division.id === CREATIVE ? "parchment" : "graphite";
  return (
    <Paper tone={tone} spine={spineOf(side)}>
      <div className={`flex h-full flex-col ${PAGE_PAD}`}>
        <RunningHead left={side === "left" ? "45° — The Services Book" : `Chapter ${division.index} — ${division.label}`} right={pad2(folio)} />
        <div className="mt-7 flex flex-wrap items-center gap-2 lg:mt-9">
          <span className={`font-mono text-[11px] tracking-[0.1em] ${tone === "graphite" ? "text-[var(--color-gold-bright)]" : "text-[#8A6D32]"}`}>
            {serviceNumber(division, index)}
          </span>
          <span className="h-px w-8 bg-[var(--color-gold)]/60" />
          <ServiceBadges service={service} />
        </div>
        <h3 className="mt-3 text-balance font-display font-bold uppercase leading-[1.02] tracking-[-0.025em] text-[clamp(1.35rem,2.3vw,2.25rem)]">
          {service.title}
        </h3>
        <p className="mt-3 text-[14px] leading-relaxed opacity-80 lg:mt-4 lg:text-base">{service.summary}</p>
        <div className="mt-5 lg:mt-7">
          <Deliverables division={division} service={service} />
        </div>
        <div className="mt-auto pt-5">
          <EnquireButton service={service} dark={tone === "graphite"} />
        </div>
      </div>
    </Paper>
  );
}

function ClosingContent({ onContents, compact = false }: { onContents: () => void; compact?: boolean }) {
  const { openContactDrawer } = useSite();
  return (
    <>
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8A6D32]">Colophon</p>
      <p
        className={`mt-3 max-w-[14ch] font-display font-extrabold uppercase leading-[0.95] tracking-[-0.035em] ${
          compact ? "text-[clamp(1.7rem,8vw,2.2rem)]" : "text-[clamp(1.8rem,3.2vw,2.8rem)]"
        }`}
      >
        Ready to write your next chapter?
      </p>
      <div className={`flex flex-col items-start gap-5 ${compact ? "mt-6" : "mt-8 lg:mt-10"}`}>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            openContactDrawer("Services enquiry");
          }}
          className={`${secondaryLinkClass} relative text-[var(--color-charcoal)] hover:text-[#8A6D32]`}
        >
          <span>Start your project</span>
          <ArrowUpRight className="cta-arrow-icon h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onContents();
          }}
          className="font-mono text-[10px] uppercase tracking-[0.16em] opacity-60 underline-offset-4 hover:underline hover:opacity-100 cursor-pointer"
        >
          Back to contents
        </button>
      </div>
    </>
  );
}

function ClosingPage({ onContents, folio }: { onContents: () => void; folio: number }) {
  return (
    <Paper tone="ivory" spine="right">
      <div className={`flex h-full flex-col ${PAGE_PAD}`}>
        <RunningHead left="45° — The Services Book" right={pad2(folio)} />
        <div className="my-auto">
          <ClosingContent onContents={onContents} />
        </div>
      </div>
    </Paper>
  );
}

function BackBoardPage() {
  return (
    <Paper tone="board" spine="none">
      <div className="pointer-events-none absolute inset-5 border border-[var(--color-gold)]/25 sm:inset-6" />
      <div className="relative flex h-full flex-col items-center justify-center text-center">
        <p className="font-display text-5xl font-extrabold tracking-[-0.05em] text-[var(--color-gold-bright)]">45°</p>
        <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--color-ivory)]/45">Two disciplines · One direction</p>
      </div>
    </Paper>
  );
}

/* Phones: one page per stop. */

function ServiceSinglePage({
  division,
  service,
  index,
  folio,
  near,
  animated,
}: {
  division: ServiceDivision;
  service: ServiceDetail;
  index: number;
  folio: number;
  near: boolean;
  animated: boolean;
}) {
  const tone = division.id === CREATIVE ? "parchment" : "graphite";
  return (
    <Paper tone={tone} spine="left">
      <div className="flex h-full flex-col px-6 pt-6 pb-[4.25rem]">
        <RunningHead left={`Chapter ${division.index} — ${division.label}`} right={pad2(folio)} />
        <div className="mt-4">
          {near ? (
            <ServiceVisual kind={service.visual} animate={animated} variant="plate" />
          ) : (
            <div className="aspect-[4/3] w-full rounded-[3px] bg-black/[0.05]" />
          )}
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className={`font-mono text-[11px] tracking-[0.1em] ${tone === "graphite" ? "text-[var(--color-gold-bright)]" : "text-[#8A6D32]"}`}>
            {serviceNumber(division, index)}
          </span>
          <span className="h-px w-6 bg-[var(--color-gold)]/60" />
          <ServiceBadges service={service} />
        </div>
        <h3 className="mt-2 text-balance font-display text-[1.3rem] font-bold uppercase leading-[1.05] tracking-[-0.02em]">{service.title}</h3>
        <p className="mt-2 text-[13px] leading-relaxed opacity-80">{service.summary}</p>
        <div className="mt-4">
          <Deliverables division={division} service={service} compact />
        </div>
        <div className="mt-auto pt-4">
          <EnquireButton service={service} dark={tone === "graphite"} />
        </div>
      </div>
    </Paper>
  );
}

function ChapterSinglePage({ division, stops, onJump, near }: { division: ServiceDivision; stops: Stop[]; onJump: (s: number) => void; near: boolean }) {
  const creative = division.id === CREATIVE;
  return (
    <Paper tone={creative ? "parchment" : "charcoal"} spine="left">
      <div className="flex h-full flex-col">
        <div className="relative h-[27%] w-full overflow-hidden">
          {near && (
            <Image
              src={creative ? "/images/domain-creative.jpg" : "/images/domain-technology.jpg"}
              alt=""
              fill
              sizes="100vw"
              className={`object-cover ${creative ? "object-[50%_30%] photo-treatment-creative" : "grayscale opacity-80"}`}
            />
          )}
          <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(16,17,20,0.7),rgba(16,17,20,0.1))]" />
          <span
            className="absolute bottom-3 left-6 font-display text-6xl font-extrabold leading-none tracking-[-0.05em] text-transparent"
            style={{ WebkitTextStroke: "1.25px #C8A763" }}
          >
            {division.index}
          </span>
        </div>
        <div className="flex flex-1 flex-col px-6 pt-5 pb-[4.25rem]">
          <ChapterIntro division={division} stops={stops} onJump={onJump} compact />
        </div>
      </div>
    </Paper>
  );
}

function ContentsSinglePage({ stops, onJump, folioOf }: { stops: Stop[]; onJump: (s: number) => void; folioOf: (s: number) => number }) {
  return (
    <Paper tone="ivory" spine="left">
      <div className="flex h-full flex-col px-6 pt-6 pb-[4.25rem]">
        <RunningHead left="45° — Volume I" right="01" />
        <p className="mt-5 font-display text-2xl font-extrabold uppercase tracking-[-0.03em]">Contents</p>
        <div className="mt-3">
          <ContentsList stops={stops} onJump={onJump} folioOf={folioOf} compact />
        </div>
        <p className="mt-auto border-t border-current/15 pt-3 font-mono text-[10px] uppercase tracking-[0.14em] opacity-55">
          Tap a title to jump to it
        </p>
      </div>
    </Paper>
  );
}

function ClosingSinglePage({ onContents }: { onContents: () => void }) {
  return (
    <Paper tone="ivory" spine="left">
      <div className="flex h-full flex-col px-6 pt-6 pb-[4.25rem]">
        <RunningHead left="45° — The Services Book" right="End" />
        <div className="my-auto">
          <ClosingContent onContents={onContents} compact />
        </div>
        <p className="text-center font-display text-3xl font-extrabold tracking-[-0.05em] text-[#8A6D32]">45°</p>
      </div>
    </Paper>
  );
}

/* ───────────────────────────── page corner ───────────────────────────── */

function PageCorner({
  side,
  tone,
  peek,
  label,
  onTurn,
  hint,
  reduced,
}: {
  side: "left" | "right";
  tone: Tone;
  peek: string;
  label: string;
  onTurn: () => void;
  hint?: boolean;
  reduced: boolean;
}) {
  const right = side === "right";
  const dark = TONES[tone].dark;
  const flap = {
    ivory: ["#FBF5EC", "#D6C6B0"],
    parchment: ["#F8EFDF", "#CDB994"],
    graphite: ["#3B3D42", "#25272B"],
    charcoal: ["#3A3F47", "#22252B"],
    board: ["#3A3F47", "#22252B"],
  } as const;
  const [flapHi, flapLo] = flap[tone];
  const gradientId = `book-flap-${side}-${tone}`;

  const fold = (
    <motion.span
      aria-hidden="true"
      className="relative block h-11 w-11 flex-shrink-0 transition-[width,height] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:h-16 group-hover:w-16 motion-reduce:transition-none sm:h-12 sm:w-12 sm:group-hover:h-[4.5rem] sm:group-hover:w-[4.5rem]"
      style={{ transformOrigin: right ? "100% 100%" : "0% 100%" }}
      animate={hint && !reduced ? { scale: [1, 1.22, 1] } : { scale: 1 }}
      transition={hint && !reduced ? { duration: 1.3, repeat: Infinity, repeatDelay: 2.6, ease: "easeInOut" } : { duration: 0.3 }}
    >
      <svg
        viewBox="0 0 10 10"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full overflow-visible"
        style={right ? undefined : { transform: "scaleX(-1)" }}
      >
        <defs>
          <linearGradient id={gradientId} x1="1" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor={flapHi} />
            <stop offset="1" stopColor={flapLo} />
          </linearGradient>
        </defs>
        <polygon points="10,0 10,10 0,10" fill={peek} />
        <polygon points="0,10 10,0 0,0" fill="rgba(0,0,0,0.22)" transform="translate(-0.6,-0.6)" />
        <polygon points="0,10 10,0 0,0" fill={`url(#${gradientId})`} />
      </svg>
    </motion.span>
  );

  const text = (
    <span
      className={`mb-4 flex max-w-[11rem] items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] transition-transform duration-300 sm:mb-5 sm:max-w-[15rem] ${
        right ? "group-hover:-translate-x-1" : "group-hover:translate-x-1"
      } ${dark ? "text-[var(--color-gold-bright)]" : "text-[#8A6D32]"}`}
    >
      {!right && <ArrowLeft className="h-3.5 w-3.5 flex-shrink-0" strokeWidth={2} />}
      <span className="truncate">{label}</span>
      {right && <ArrowRight className="h-3.5 w-3.5 flex-shrink-0" strokeWidth={2} />}
    </span>
  );

  return (
    <button
      type="button"
      aria-label={right ? `Turn the page: ${label}` : `Turn back: ${label}`}
      onClick={(e) => {
        e.stopPropagation();
        onTurn();
      }}
      className={`group absolute bottom-0 z-10 flex items-end gap-3 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--color-gold)] ${
        right ? "right-0" : "left-0"
      }`}
    >
      {right ? (
        <>
          {text}
          {fold}
        </>
      ) : (
        <>
          {fold}
          {text}
        </>
      )}
    </button>
  );
}

/* ───────────────────────────── leaf ───────────────────────────── */

function Leaf({
  rot,
  index,
  single,
  front,
  back,
  frontLive,
  backLive,
  cast,
  active,
}: {
  rot: MotionValue<number>;
  index: number;
  single: boolean;
  front: React.ReactNode;
  back: React.ReactNode;
  frontLive: boolean;
  backLive: boolean;
  cast: MotionValue<number>;
  active: MotionValue<number>;
}) {
  const zIndex = useTransform(rot, (r) => (r < -90 ? 1 + index : 1000 - index));
  const frontShade = useTransform(rot, (r) => Math.sin((Math.min(90, -r) * Math.PI) / 180) * 0.42);
  const backShade = useTransform(rot, (r) => (-r > 90 ? Math.sin(((180 + r) * Math.PI) / 180) * 0.42 : 0.42));
  // The shadow of a neighbouring sheet as it lifts over this one.
  const frontCast = useTransform([cast, active] as MotionValue<number>[], ([c, a]: number[]) => (a === index - 1 ? c : 0));
  const backCast = useTransform([cast, active] as MotionValue<number>[], ([c, a]: number[]) => (a === index + 1 ? c : 0));
  const face: React.CSSProperties = { backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" };

  return (
    <motion.div
      className="absolute top-0 h-full"
      style={{
        left: single ? 0 : "50%",
        width: single ? "100%" : "50%",
        rotateY: rot,
        transformPerspective: single ? 1500 : 2600,
        transformOrigin: "0% 50%",
        transformStyle: "preserve-3d",
        zIndex,
      }}
    >
      <div className="absolute inset-0" style={face} aria-hidden={!frontLive} inert={!frontLive}>
        {front}
        <motion.div
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(23,24,27,0.75),rgba(23,24,27,0)_60%)]"
          style={{ opacity: frontCast }}
        />
        <motion.div
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_left,rgba(23,24,27,0.55),rgba(23,24,27,0.12))]"
          style={{ opacity: frontShade }}
        />
      </div>
      <div className="absolute inset-0" style={{ ...face, transform: "rotateY(180deg)" }} aria-hidden={!backLive} inert={!backLive}>
        {back}
        <motion.div
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_left,rgba(23,24,27,0.75),rgba(23,24,27,0)_60%)]"
          style={{ opacity: backCast }}
        />
        <motion.div
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(23,24,27,0.55),rgba(23,24,27,0.12))]"
          style={{ opacity: backShade }}
        />
      </div>
    </motion.div>
  );
}

/* ───────────────────────────── bookmarks ───────────────────────────── */

const RIBBONS = {
  creative: {
    silk: "linear-gradient(90deg, #8F743D 0%, #C9AA68 22%, #E4CB8E 38%, #B99856 58%, #A3854A 78%, #8C7039 100%)",
    ink: "text-[var(--color-charcoal)]/75",
    stitch: "border-[var(--color-charcoal)]/25",
  },
  technology: {
    silk: "linear-gradient(90deg, #111215 0%, #26282D 24%, #3A3C42 40%, #22242A 60%, #191A1E 80%, #101114 100%)",
    ink: "text-[var(--color-gold-bright)]",
    stitch: "border-[var(--color-gold)]/45",
  },
} as const;

/**
 * Two silk ribbon bookmarks, one for each chapter, tucked into the book and
 * hanging from its lower edge. The open chapter's ribbon is drawn out further;
 * hovering over a ribbon gives it a gentle tug. Click a ribbon, or the name
 * beside it, to open the book at that chapter.
 */
function Bookmarks({
  stops,
  current,
  selected,
  onOpen,
  reduced,
}: {
  stops: Stop[];
  current: number;
  selected: DivisionId;
  onOpen: (stop: number) => void;
  reduced: boolean;
}) {
  const chapters = stops.flatMap((s, i) => (s.kind === "chapter" ? [{ division: s.division, start: i }] : []));
  const stop = stops[current];
  const reading = divisionOf(stop);
  const wide = useIsWide();
  const [hovered, setHovered] = useState<DivisionId | null>(null);
  const [tugged, setTugged] = useState<DivisionId | null>(null);

  // Ribbon geometry: a fixed length, partly tucked behind the book.
  const g = wide ? { width: 44, length: 210, tuck: 64, rest: -44, open: 0, hover: 12 } : { width: 30, length: 168, tuck: 52, rest: -36, open: 0, hover: 10 };
  const spring = reduced ? { duration: 0 } : { type: "spring" as const, stiffness: 240, damping: 17, mass: 0.9 };

  return (
    <div
      role="tablist"
      aria-label="Chapter bookmarks"
      className="relative z-0 flex justify-center gap-2 sm:gap-5"
      style={{ minHeight: g.length - g.tuck + g.hover + 6 }}
    >
      {chapters.map(({ division, start }, k) => {
        const open = reading === division.id;
        const left = k === 0;
        const ribbon = RIBBONS[division.id === CREATIVE ? "creative" : "technology"];
        const count = division.services.length;
        const at = open && stop.kind === "service" ? stop.index + 1 : 0;
        const status = open ? (at ? `Reading ${pad2(at)} of ${pad2(count)}` : "Now open") : `Explore ${pad2(count)} services`;
        const shortStatus = open ? (at ? `${pad2(at)} / ${pad2(count)}` : "Open") : "Explore";
        const y = (open ? g.open : g.rest) + (hovered === division.id ? g.hover : 0) + (tugged === division.id ? 14 : 0);

        const caption = (
          <span className={`flex min-w-0 flex-col pt-3 sm:pt-5 ${left ? "items-end text-right" : "items-start text-left"}`}>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8A6D32]">Chapter {division.index}</span>
            <span
              className={`mt-1.5 font-display text-[13px] font-extrabold uppercase leading-[1.02] tracking-[-0.01em] transition-colors duration-500 min-[360px]:text-[15px] sm:mt-2 sm:text-[clamp(1.1rem,2.1vw,1.9rem)] sm:tracking-[-0.02em] ${
                open ? "text-[var(--color-charcoal)]" : "text-[var(--color-charcoal)]/45 group-hover:text-[var(--color-charcoal)]"
              }`}
            >
              {division.label.split(" ").map((word, w) => (
                <span key={word} className="block sm:inline">
                  {w > 0 && <span className="hidden sm:inline"> </span>}
                  {word}
                </span>
              ))}
            </span>
            <span
              className={`mt-2 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors duration-300 sm:mt-2.5 ${
                open ? "text-[var(--color-charcoal)]/60" : "text-[var(--color-charcoal)]/45 group-hover:text-[#8A6D32]"
              } ${left ? "flex-row-reverse" : ""}`}
            >
              {!open && (
                <ArrowRight aria-hidden="true" className={`h-3 w-3 flex-shrink-0 ${left ? "rotate-180" : ""}`} strokeWidth={2} />
              )}
              <span className="sm:hidden">{shortStatus}</span>
              <span className="hidden sm:inline">{status}</span>
            </span>
          </span>
        );

        const silk = (
          <span aria-hidden="true" className="relative flex-shrink-0 self-start" style={{ width: g.width, height: g.length - g.tuck }}>
            <motion.span
              className="absolute left-0 block"
              style={{ top: -g.tuck, width: g.width, height: g.length, transformOrigin: "50% 0%" }}
              initial={false}
              animate={{ y, rotate: hovered === division.id && !reduced ? (left ? 1.2 : -1.2) : 0 }}
              transition={spring}
            >
              <span
                className="absolute inset-0 block"
                style={{ filter: "drop-shadow(0 10px 10px rgba(23,24,27,0.22))" }}
              >
                <span
                  className="absolute inset-0 block"
                  style={{ background: ribbon.silk, clipPath: `polygon(0 0, 100% 0, 100% 100%, 50% calc(100% - ${Math.round(g.width * 0.5)}px), 0 100%)` }}
                >
                  {/* Stitched edges */}
                  <span className={`absolute inset-y-0 left-[4px] border-l border-dashed ${ribbon.stitch}`} />
                  <span className={`absolute inset-y-0 right-[4px] border-r border-dashed ${ribbon.stitch}`} />
                  {/* Where it leaves the book */}
                  <span className="absolute inset-x-0 block h-10 bg-gradient-to-b from-black/45 to-transparent" style={{ top: g.tuck - 4 }} />
                  {/* Chapter number, woven near the tail */}
                  <span
                    className={`absolute inset-x-0 flex flex-col items-center gap-1.5 font-mono font-semibold ${ribbon.ink}`}
                    style={{ bottom: Math.round(g.width * 0.5) + (wide ? 14 : 10) }}
                  >
                    <span className={wide ? "text-[11px] tracking-[0.06em]" : "text-[9px]"}>{division.index}</span>
                    <span className={`block h-px bg-current opacity-60 ${wide ? "w-3" : "w-2"}`} />
                  </span>
                </span>
              </span>
            </motion.span>
          </span>
        );

        return (
          <button
            key={division.id}
            type="button"
            role="tab"
            id={`tab-${division.id}`}
            aria-selected={selected === division.id}
            aria-controls="services-book"
            aria-label={`${division.label} bookmark, chapter ${division.index}. ${status}`}
            tabIndex={selected === division.id ? 0 : -1}
            onClick={() => {
              setTugged(division.id);
              window.setTimeout(() => setTugged((t) => (t === division.id ? null : t)), 220);
              onOpen(start);
            }}
            onMouseEnter={() => setHovered(division.id)}
            onMouseLeave={() => setHovered((h) => (h === division.id ? null : h))}
            onKeyDown={(e) => {
              if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
              e.preventDefault();
              const other = chapters[left ? 1 : 0];
              if (!other) return;
              onOpen(other.start);
              document.getElementById(`tab-${other.division.id}`)?.focus();
            }}
            className={`group flex min-w-0 flex-1 items-start gap-2.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--color-ivory)] sm:gap-5 lg:gap-6 ${
              left ? "justify-end" : "justify-start"
            }`}
          >
            {left ? (
              <>
                {caption}
                {silk}
              </>
            ) : (
              <>
                {silk}
                {caption}
              </>
            )}
          </button>
        );
      })}
    </div>
  );
}

/* ───────────────────────────── the book ───────────────────────────── */

export function ServicesBook({
  divisions,
  selected,
  onSelect,
  reduced,
}: {
  divisions: ServiceDivision[];
  selected: DivisionId;
  onSelect: (id: DivisionId) => void;
  reduced: boolean;
}) {
  const stops = useMemo(() => buildStops(divisions), [divisions]);
  const last = stops.length - 1;
  const serviceCount = stops.filter((s) => s.kind === "service").length;
  const chapterStart = useMemo(() => {
    const map = {} as Record<DivisionId, number>;
    stops.forEach((s, i) => {
      if (s.kind === "chapter") map[s.division.id] = i;
    });
    return map;
  }, [stops]);

  const wide = useIsWide();
  const single = !wide;

  const [current, setCurrent] = useState(0);
  const [from, setFrom] = useState<number | null>(null);
  const currentRef = useRef(0);
  const [rots] = useState(() => stops.slice(0, -1).map(() => motionValue(0)));
  const cast = useMotionValue(0);
  const active = useMotionValue(-99);

  const bookRef = useRef<HTMLDivElement>(null);
  const inView = useInView(bookRef, { amount: 0.2 });
  const inViewRef = useRef(false);
  useEffect(() => {
    inViewRef.current = inView;
  }, [inView]);
  const selectedRef = useRef(selected);
  useEffect(() => {
    selectedRef.current = selected;
  }, [selected]);

  const goTo = useCallback(
    (requested: number, instant = false) => {
      const start = currentRef.current;
      const target = clamp(requested, 0, last);
      if (target === start) return;
      currentRef.current = target;
      setCurrent(target);
      setFrom(start);

      const forward = target > start;
      const leaves: number[] = [];
      if (forward) for (let i = start; i < target; i++) leaves.push(i);
      else for (let i = start - 1; i >= target; i--) leaves.push(i);

      if (reduced || instant || !inViewRef.current) {
        leaves.forEach((i) => rots[i].set(forward ? -180 : 0));
        cast.set(0);
        setFrom(null);
      } else {
        const one = leaves.length === 1;
        const duration = one ? 1.05 : 0.75;
        const stagger = one ? 0 : Math.min(0.13, 1 / leaves.length);
        const runs = leaves.map((i, k) =>
          animate(rots[i], forward ? -180 : 0, {
            duration,
            ease: TURN_EASE,
            delay: k * stagger,
            onUpdate: (v) => {
              active.set(i);
              cast.set(Math.abs(Math.sin((v * Math.PI) / 180)) * 0.3);
            },
          })
        );
        Promise.all(runs).then(() => {
          cast.set(0);
          if (currentRef.current === target) setFrom(null);
        });
      }

      const division = divisionOf(stops[target]);
      if (division && division !== selectedRef.current) onSelect(division);
    },
    [last, reduced, rots, cast, active, stops, onSelect]
  );

  // Open at the chapter named in the URL, and follow later changes to it.
  const lastSelected = useRef<DivisionId | null>(null);
  useEffect(() => {
    const first = lastSelected.current === null;
    if (lastSelected.current === selected) return;
    lastSelected.current = selected;
    // With no chapter in the URL, the book starts closed at its cover.
    if (first && window.location.hash.slice(1) !== selected) return;
    if (divisionOf(stops[currentRef.current]) !== selected) goTo(chapterStart[selected], first);
  }, [selected, goTo, stops, chapterStart]);

  useEffect(() => {
    const onHash = () => {
      const id = window.location.hash.slice(1) as DivisionId;
      if (id in chapterStart && divisionOf(stops[currentRef.current]) !== id) goTo(chapterStart[id]);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [goTo, stops, chapterStart]);

  const next = useCallback(() => goTo(currentRef.current + 1), [goTo]);
  const prev = useCallback(() => goTo(currentRef.current - 1), [goTo]);

  // Arrow keys turn the page while the book is on screen.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!inViewRef.current || e.defaultPrevented || e.altKey || e.metaKey || e.ctrlKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.closest("input, textarea, select, [contenteditable], [role=dialog]") || t.getAttribute("role") === "tab")) return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        next();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        prev();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  /* Swipe on touch screens */
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") swipe.current = { x: e.clientX, y: e.clientY };
  };
  const onPointerUp = (e: React.PointerEvent) => {
    const s = swipe.current;
    swipe.current = null;
    if (!s) return;
    const dx = e.clientX - s.x;
    const dy = e.clientY - s.y;
    if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy) * 1.3) return;
    if (dx < 0) next();
    else prev();
  };

  /* Pages */
  const near = (s: number) => Math.abs(s - current) <= 1 || (from !== null && Math.abs(s - from) <= 1);
  const folioOf = (s: number) => (single ? s : Math.max(1, 2 * s - 1));
  const jump = (s: number) => goTo(s);
  const openChapter = (s: number) => {
    const book = document.getElementById("services-book");
    const top = book?.getBoundingClientRect().top ?? 0;
    if (top >= 72 || reduced) {
      if (top < 72) window.scrollBy({ top: top - 96 });
      goTo(s);
      return;
    }
    // Bring the book into view first, so the pages can be seen turning.
    window.scrollBy({ top: top - 96, behavior: "smooth" });
    window.setTimeout(() => goTo(s), 450);
  };
  const toContents = () => goTo(1);

  const renderPage = (s: number, side: Side, live: boolean): React.ReactNode => {
    const stop = stops[s];
    const folio = side === "right" ? 2 * s : side === "left" ? 2 * s - 1 : s;
    const isNear = near(s);
    switch (stop.kind) {
      case "cover":
        return <CoverPage divisions={divisions} single={single} />;
      case "contents":
        if (side === "single") return <ContentsSinglePage stops={stops} onJump={jump} folioOf={folioOf} />;
        return side === "left" ? (
          <ContentsLeftPage stops={stops} onJump={jump} folioOf={folioOf} folio={folio} />
        ) : (
          <ContentsRightPage stops={stops} onJump={jump} folioOf={folioOf} folio={folio} />
        );
      case "chapter":
        if (side === "single") return <ChapterSinglePage division={stop.division} stops={stops} onJump={jump} near={isNear} />;
        return side === "left" ? (
          <ChapterPlatePage division={stop.division} folio={folio} near={isNear} />
        ) : (
          <ChapterIntroPage division={stop.division} stops={stops} onJump={jump} folio={folio} />
        );
      case "service": {
        const animated = live && !reduced;
        if (side === "single")
          return (
            <ServiceSinglePage division={stop.division} service={stop.service} index={stop.index} folio={folio} near={isNear} animated={animated} />
          );
        // Alternate the plate between the left and right pages, spread by spread.
        const plateLeft = stop.index % 2 === 0;
        const isPlate = (side === "left") === plateLeft;
        return isPlate ? (
          <ServicePlatePage division={stop.division} service={stop.service} index={stop.index} side={side} folio={folio} near={isNear} animated={animated} />
        ) : (
          <ServiceTextPage division={stop.division} service={stop.service} index={stop.index} side={side} folio={folio} />
        );
      }
      case "end":
        if (side === "single") return <ClosingSinglePage onContents={toContents} />;
        return side === "left" ? <ClosingPage onContents={toContents} folio={folio} /> : <BackBoardPage />;
    }
  };

  const nextLabel = current === 0 ? "Open the book" : current < last ? stopTitle(stops[current + 1]) : null;
  const prevLabel = current > 0 ? stopTitle(stops[current - 1]) : null;

  const withCorner = (s: number, side: Side, live: boolean) => {
    const page = renderPage(s, side, live);
    if (!live) return page;
    const tone = toneFor(stops[s], side);
    if ((side === "right" || side === "single") && s < last) {
      const peekTone = toneFor(stops[s + 1], side === "single" ? "single" : "left");
      return (
        <>
          {page}
          <PageCorner side="right" tone={tone} peek={TONES[peekTone].bg} label={nextLabel ?? ""} onTurn={next} hint={s === 0} reduced={reduced} />
        </>
      );
    }
    if (side === "left" && s > 0) {
      const peekTone = toneFor(stops[s - 1], "right");
      return (
        <>
          {page}
          <PageCorner side="left" tone={tone} peek={TONES[peekTone].bg} label={prevLabel ?? ""} onTurn={prev} reduced={reduced} />
        </>
      );
    }
    return page;
  };

  /* Book geometry */
  const bookX = useTransform(rots[0], (r) => (single ? "0%" : `${-25 * (1 + r / 180)}%`));
  const leftBoardOpacity = useTransform(rots[0], (r) => (r < -90 ? 1 : 0));
  const baseCast = useTransform([cast, active] as MotionValue<number>[], ([c, a]: number[]) => (a === last - 1 ? c : 0));
  const boardCast = useTransform([cast, active] as MotionValue<number>[], ([c, a]: number[]) => (a === 0 ? c : 0));

  const edge = (count: number, dir: 1 | -1) => {
    const layers = Math.min(7, Math.ceil(count / 3)) * 2;
    if (layers === 0) return "0 0 0 transparent";
    return Array.from({ length: layers }, (_, i) => {
      const k = i + 1;
      return `${dir * k * 1.2}px ${k * 0.8}px 0 ${i % 2 ? "#D3C4AF" : "#EEE3D3"}`;
    }).join(", ");
  };
  const dropShadow = "0 34px 60px -34px rgba(23,24,27,0.6)";

  const location = stops[current];
  const locationText =
    location.kind === "service"
      ? `Chapter ${location.division.index} · ${pad2(location.index + 1)} / ${pad2(location.division.services.length)}`
      : stopTitle(location);

  return (
    <div className="relative">
      {/* Anchors for /services#creative-media and #technology-solutions links. */}
      {divisions.map((d) => (
        <span key={d.id} id={d.id} className="pointer-events-none absolute left-0 top-0 scroll-mt-28" aria-hidden="true" />
      ))}

      {/* Title and instruction */}
      <div className="mb-6 flex flex-col gap-2 sm:mb-8 md:flex-row md:items-end md:justify-between md:gap-8">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8A6D32]">Choose your direction</p>
          <p className="mt-1.5 font-display text-xl font-extrabold uppercase tracking-[-0.02em] text-[var(--color-charcoal)] sm:text-2xl">
            The 45° Services Book
          </p>
        </div>
        <p className="max-w-md text-sm text-[var(--color-charcoal)]/60 md:text-right">
          <span className="[@media(hover:hover)]:hidden">
            Two chapters, {serviceCount} services. Tap a folded corner or swipe to turn the page, or pull a bookmark below.
          </span>
          <span className="hidden [@media(hover:hover)]:inline">
            Two chapters, {serviceCount} services. Click a folded corner to turn the page, or pull a bookmark below.
          </span>
        </p>
      </div>

      {/* The book */}
      <div
        id="services-book"
        role="region"
        aria-label="The 45° Services Book"
        aria-roledescription="book"
        className="relative z-10 mx-auto w-full max-w-[1200px] touch-pan-y [clip-path:inset(-80px_-80px_-80px_0)] md:[clip-path:none]"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
      >
        <motion.div
          ref={bookRef}
          className="relative h-[720px] min-[360px]:h-[700px] min-[400px]:h-[680px] md:h-[580px] lg:h-[600px] xl:h-[640px]"
          style={{ x: bookX }}
        >
          {/* The last page */}
          <div
            className="absolute inset-y-0 right-0"
            style={{ left: single ? 0 : "50%", boxShadow: `${edge(last - current, 1)}, ${dropShadow}` }}
            aria-hidden={current !== last}
            inert={current !== last}
          >
            {withCorner(last, single ? "single" : "right", current === last)}
            <motion.div
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(23,24,27,0.75),rgba(23,24,27,0)_60%)]"
              style={{ opacity: baseCast }}
            />
          </div>
          {/* The inside of the front board */}
          {!single && (
            <motion.div
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-1/2"
              style={{ opacity: leftBoardOpacity, backgroundColor: TONES.board.bg, boxShadow: `${edge(current, -1)}, ${dropShadow}` }}
            >
              <motion.div
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_left,rgba(0,0,0,0.6),rgba(0,0,0,0)_60%)]"
                style={{ opacity: boardCast }}
              />
            </motion.div>
          )}

          {rots.map((rot, i) => {
            const frontLive = current === i;
            const backLive = !single && current === i + 1;
            return (
              <Leaf
                key={i}
                rot={rot}
                index={i}
                single={single}
                front={withCorner(i, single ? "single" : "right", frontLive)}
                back={single ? <Paper tone={toneFor(stops[i], "single")} spine="right" /> : withCorner(i + 1, "left", backLive)}
                frontLive={frontLive}
                backLive={backLive}
                cast={cast}
                active={active}
              />
            );
          })}

          {!single && (
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-1/2 z-[2000] w-px -translate-x-1/2 bg-black/25"
              style={{ opacity: leftBoardOpacity }}
            />
          )}
        </motion.div>
      </div>

      {/* Navigation */}
      <nav aria-label="Book navigation" className="mx-auto max-w-[1200px]">
        <Bookmarks stops={stops} current={current} selected={selected} onOpen={openChapter} reduced={reduced} />

        <div className="mt-4 flex items-center justify-between gap-4 sm:mt-6">
          <button
            type="button"
            onClick={prev}
            disabled={!prevLabel}
            aria-label={`Previous: ${prevLabel ?? "none"}`}
            className="group flex min-w-0 flex-1 items-center gap-2 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--color-charcoal)] transition-opacity disabled:pointer-events-none disabled:opacity-25 cursor-pointer sm:text-[11px]"
          >
            <ArrowLeft className="h-3.5 w-3.5 flex-shrink-0 transition-transform group-hover:-translate-x-0.5" strokeWidth={2} />
            <span className="truncate">
              <span className="sm:hidden">Back</span>
              <span className="hidden sm:inline">{prevLabel ?? "Previous"}</span>
            </span>
          </button>
          <div className="flex flex-shrink-0 flex-col items-center gap-1 text-center">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--color-charcoal)]/55 sm:text-[11px]" aria-live="polite">
              {locationText}
            </p>
            {current !== 1 && (
              <button
                type="button"
                onClick={() => goTo(1)}
                className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8A6D32] underline decoration-[var(--color-gold)]/50 underline-offset-4 transition-colors hover:text-[var(--color-charcoal)] cursor-pointer"
              >
                Contents
              </button>
            )}
          </div>
          <button
            type="button"
            onClick={next}
            disabled={!nextLabel}
            aria-label={`Next: ${nextLabel ?? "none"}`}
            className="group flex min-w-0 flex-1 items-center justify-end gap-2 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--color-charcoal)] transition-opacity disabled:pointer-events-none disabled:opacity-25 cursor-pointer sm:text-[11px]"
          >
            <span className="truncate">
              <span className="sm:hidden">Next</span>
              <span className="hidden sm:inline">{nextLabel ?? "Next"}</span>
            </span>
            <ArrowRight className="h-3.5 w-3.5 flex-shrink-0 transition-transform group-hover:translate-x-0.5" strokeWidth={2} />
          </button>
        </div>
      </nav>
    </div>
  );
}
