"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, History, Search, X } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/siteData";
import { PROJECT_CASE_STUDIES } from "@/data/projectCaseStudies";
import { CrosshairMarker } from "./TechnicalOverlay";
import { useSite, type WorkFilter } from "./AnimationProvider";
import { PrimaryCta } from "./PrimaryCta";
import {
  clearRecentProjects,
  getSavedWorkFilter,
  saveWorkFilter,
  useRecentProjects,
} from "@/lib/recentProjects";

/**
 * Selected Work: "The Cut".
 *
 * The projects are cut into the same steep diagonal slices as the home page
 * hero and set side by side across the full width of the screen, alternating
 * between the two disciplines. The work in focus opens wide; the others close
 * to a sliver with their title running along the cut. Its full particulars sit
 * in the caption beneath.
 *
 * On smaller screens the slices become stacked diagonal bands; the band in
 * focus opens to show its particulars.
 *
 * Every project is an illustrative concept, and is labelled as one.
 */

const isConcept = (id: string) => PROJECT_CASE_STUDIES[id]?.kind !== "client";
const HAS_CONCEPTS = PROJECTS.some((p) => isConcept(p.id));

const FILTERS: Array<{ value: WorkFilter; label: string }> = [
  { value: "ALL", label: "All Work" },
  { value: "CREATIVE MEDIA", label: "Creative Media" },
  { value: "TECHNOLOGY SOLUTIONS", label: "Technology Solutions" },
];

/** The two disciplines, with the paper stocks they are printed on in the Services book. */
const DISCIPLINES = [
  { value: "CREATIVE MEDIA", index: "01", label: "Creative Media", swatch: "#ECDEC6" },
  { value: "TECHNOLOGY SOLUTIONS", index: "02", label: "Technology Solutions", swatch: "#1F2024" },
] as const;

/** The slant of the cut, matching the home page hero. */
const SKEW = 22;
const TAN = Math.tan((SKEW * Math.PI) / 180);
/** How far an upright layer must reach past a slice's sides to cover it top to bottom. */
const BLEED = `-${(TAN * 50 + 3).toFixed(2)}cqh`;
const EASE = "ease-[cubic-bezier(0.65,0,0.35,1)]";
/** Half the horizontal travel of the cut over the strip's height, in container units. */
const EDGE = TAN * 50;

const pad2 = (n: number) => String(n).padStart(2, "0");
const disciplineOf = (project: ProjectItem) => DISCIPLINES.find((d) => d.value === project.category) ?? DISCIPLINES[0];
/** A project's place in its discipline, numbered like the Services book: 01.02, 02.03 … */
const numberOf = (project: ProjectItem) => {
  const k = PROJECTS.filter((p) => p.category === project.category).indexOf(project);
  return `${disciplineOf(project).index}.${pad2(k + 1)}`;
};
const treatment = (project: ProjectItem) =>
  project.category === "CREATIVE MEDIA" ? "photo-treatment-creative" : "photo-treatment-tech";

function Swatch({ project, ring = "border-[var(--color-ivory)]/40" }: { project: ProjectItem; ring?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block h-2.5 w-2.5 flex-shrink-0 rounded-full border ${ring}`}
      style={{ backgroundColor: disciplineOf(project).swatch }}
    />
  );
}

function ViewProject({ className = "" }: { className?: string }) {
  return (
    <span
      className={`cta-arrow-trigger inline-flex items-center gap-3 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-ivory)] ${className}`}
    >
      <span className="underline decoration-[var(--color-gold)] decoration-1 underline-offset-[7px]">View project</span>
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-gold)] text-[var(--color-charcoal)] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
        <ArrowUpRight className="h-4 w-4" />
      </span>
    </span>
  );
}

/** Stands one element upright on its slanted slice, keeping its lower left corner on the cut. */
const upright: React.CSSProperties = { transform: `skewX(${SKEW}deg)`, transformOrigin: "0% 100%" };

/* ───────────────────────────── the cut (large screens) ───────────────────────────── */

function Cut({
  projects,
  active,
  onActivate,
  reduced,
}: {
  projects: ProjectItem[];
  active: ProjectItem;
  onActivate: (project: ProjectItem) => void;
  reduced: boolean;
}) {
  const duration = reduced ? "duration-0" : "duration-[900ms]";
  // A short pause before a hovered slice opens, so sweeping across the cut doesn't flicker.
  const intent = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hover = (project: ProjectItem) => {
    if (intent.current) clearTimeout(intent.current);
    intent.current = setTimeout(() => onActivate(project), reduced ? 0 : 110);
  };
  const leave = () => {
    if (intent.current) clearTimeout(intent.current);
  };
  useEffect(() => leave, []);

  return (
    <div className="relative h-[clamp(520px,calc(100svh-330px),780px)] overflow-hidden [container-type:size]">
      {/* The track runs past both edges of the screen, so the outer slices are cut cleanly */}
      <div className="absolute inset-y-0 flex" style={{ left: `-${TAN * 50}cqh`, right: `-${TAN * 50}cqh` }}>
        {projects.map((project, k) => {
          const open = project.id === active.id;
          const study = PROJECT_CASE_STUDIES[project.id];
          // The first and last slices run off the screen, so they are widened by what is hidden
          // and their contents are moved back into view.
          const first = k === 0;
          const last = k === projects.length - 1;
          const basis = (first ? EDGE : 0) + (last ? EDGE : 0);
          const nudge = (first ? EDGE / 2 : 0) - (last ? EDGE / 2 : 0);
          return (
            <Link
              key={project.id}
              href={`/work/${project.id}`}
              aria-label={`${numberOf(project)} ${project.title}, ${disciplineOf(project).label}, ${
                isConcept(project.id) ? "concept project" : "client project"
              }`}
              onMouseEnter={() => hover(project)}
              onMouseLeave={leave}
              onFocus={() => onActivate(project)}
              onClick={(e) => {
                // A tap on a closed slice opens it; the next one follows the link.
                if (!open) {
                  e.preventDefault();
                  onActivate(project);
                }
              }}
              className={`group relative block h-full min-w-0 overflow-hidden bg-[var(--color-ink)] outline-none transition-[flex-grow] ${duration} ${EASE} focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--color-gold)] ${
                k > 0 ? "ml-[6px]" : ""
              }`}
              style={{ flexGrow: open ? 4.4 : 1, flexBasis: `${basis}cqh`, transform: `skewX(-${SKEW}deg)` }}
            >
              {/* The photograph, held upright */}
              <span className="absolute inset-y-0 block" style={{ left: BLEED, right: BLEED, transform: `skewX(${SKEW}deg)` }}>
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(min-width: 1440px) 1000px, 75vw"
                  className={`object-cover transition-transform ${duration} ${EASE} ${treatment(project)} ${open ? "scale-100" : "scale-[1.1]"}`}
                />
              </span>

              {/* Shade: closed slices sit in shadow, the open one is lit */}
              <span className="absolute inset-0 block bg-gradient-to-t from-[var(--color-charcoal)]/90 via-[var(--color-charcoal)]/15 via-55% to-[var(--color-charcoal)]/40" />
              <span
                className={`absolute inset-0 block bg-[var(--color-charcoal)] transition-opacity ${duration} ${
                  open ? "opacity-0" : "opacity-55 group-hover:opacity-35"
                }`}
              />
              <span
                className={`absolute inset-0 block bg-gradient-to-tr from-[var(--color-charcoal)]/85 via-[var(--color-charcoal)]/35 via-45% to-transparent transition-opacity ${duration} ${
                  open ? "opacity-100" : "opacity-0"
                }`}
              />
              {/* The open slice's leading edge is drawn in gold */}
              <span
                className={`absolute inset-y-0 left-0 block w-px bg-[var(--color-gold)] transition-opacity ${duration} ${open ? "opacity-100" : "opacity-0"}`}
              />

              {/* Closed: the title runs along the cut */}
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute inset-y-0 flex items-center justify-center transition-opacity ${
                  open ? "opacity-0 duration-150" : `opacity-100 ${reduced ? "duration-0" : "delay-[350ms] duration-500"}`
                }`}
                style={{ left: BLEED, right: BLEED, transform: `skewX(${SKEW}deg)` }}
              >
                <span
                  className="flex items-center gap-4 whitespace-nowrap font-display text-[clamp(0.95rem,1.3vw,1.2rem)] font-bold uppercase tracking-[0.01em] text-[var(--color-ivory)]/90"
                  style={{ transform: `translateX(${nudge}cqh) rotate(-${90 - SKEW}deg)` }}
                >
                  <span className="font-mono text-[10px] font-medium tracking-[0.18em] text-[var(--color-gold-bright)]">{numberOf(project)}</span>
                  {project.title}
                </span>
              </span>

              {/* Every slice carries its discipline at the top */}
              <span
                className="absolute top-8 flex items-center gap-2.5 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-ivory)]/85"
                style={{ ...upright, left: first ? 68 : 32 }}
              >
                <Swatch project={project} />
                <span className={`transition-opacity ${open ? `opacity-100 ${reduced ? "" : "delay-300"} duration-500` : "opacity-0 duration-150"}`}>
                  {disciplineOf(project).index} — {disciplineOf(project).label}
                </span>
              </span>

              {/* Open: the work itself, set along the cut */}
              <span
                aria-hidden={!open}
                style={{ left: first ? `calc(4.5rem + ${EDGE * 2}cqh)` : "3rem" }}
                className={`absolute bottom-12 right-[18%] flex flex-col items-start gap-3 transition-[opacity,transform] ${
                  open
                    ? `translate-y-0 opacity-100 ${reduced ? "duration-0" : "delay-[350ms] duration-700"}`
                    : "pointer-events-none translate-y-4 opacity-0 duration-150"
                }`}
              >
                <span style={upright} className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-ivory)]/75">
                  <span className="text-[var(--color-gold-bright)]">{numberOf(project)}</span>
                  <span className="rounded-[3px] bg-[var(--color-charcoal)]/70 px-2 py-1 text-[var(--color-ivory)]/90 backdrop-blur-sm">
                    {isConcept(project.id) ? "Concept project" : "Client project"}
                  </span>
                  {study && (
                    <span>
                      {study.sector} · {study.year}
                    </span>
                  )}
                </span>
                <span
                  style={upright}
                  className="block max-w-[16ch] font-display text-[clamp(2rem,3.5vw,3.6rem)] font-extrabold uppercase leading-[0.94] tracking-[-0.035em] text-[var(--color-ivory)]"
                >
                  {project.title}
                </span>
                <span style={upright} className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--color-gold-bright)]">
                  {project.subtitle}
                </span>
                <span style={upright} className="mt-3 block">
                  <ViewProject />
                </span>
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

/** The full particulars of the work in focus, beneath the cut. */
function Caption({ project, reduced }: { project: ProjectItem; reduced: boolean }) {
  const study = PROJECT_CASE_STUDIES[project.id];
  return (
    <div aria-live="polite">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={project.id}
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0.12 : 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-12 gap-8 xl:gap-12"
        >
          <div className="col-span-3">
            <p className="font-display text-[3.4rem] font-extrabold leading-none tracking-[-0.02em] text-transparent [-webkit-text-stroke:1px_#B69553]">
              {numberOf(project)}
            </p>
            <h3 className="sr-only">{project.title}</h3>
            <p className="mt-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-charcoal)]/65">
              <Swatch project={project} ring="border-[var(--color-charcoal)]/30" />
              {disciplineOf(project).label}
            </p>
            <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-charcoal)]/50">
              {project.code}
              {study && ` · ${study.sector} · ${study.year}`}
            </p>
          </div>
          <p className="col-span-4 text-[15px] leading-relaxed text-[var(--color-charcoal)]/80">{project.description}</p>
          <div className="col-span-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-charcoal)]/50">Deliverables</p>
            <ul className="mt-2.5 space-y-1.5 text-[13px] text-[var(--color-charcoal)]/85">
              {project.deliverables.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-charcoal)]/50">Approach note</p>
            <p className="mt-2.5 text-[13px] leading-relaxed text-[var(--color-charcoal)]/75">{project.trajectoryNote}</p>
            <p className="mt-3 font-mono text-[10px] tracking-[0.14em] text-[#8A6D32]">{project.angleTag}</p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ───────────────────────────── bands (smaller screens) ───────────────────────────── */

/** How far each band's top and bottom edges fall across the screen, on the same slant as the cut. */
const BAND_CUT = "11vw";

function Bands({
  projects,
  active,
  onActivate,
  reduced,
}: {
  projects: ProjectItem[];
  active: ProjectItem;
  onActivate: (project: ProjectItem) => void;
  reduced: boolean;
}) {
  const refs = useRef<Record<string, HTMLElement | null>>({});
  const opened = useRef(false);

  // Bring a band that has just been opened to the top of the screen.
  useEffect(() => {
    if (!opened.current) return;
    refs.current[active.id]?.scrollIntoView({ block: "start", behavior: reduced ? "auto" : "smooth" });
  }, [active.id, reduced]);

  return (
    <div className="flex flex-col">
      {projects.map((project, k) => {
        const open = project.id === active.id;
        const study = PROJECT_CASE_STUDIES[project.id];
        return (
          <article
            key={project.id}
            ref={(el) => {
              refs.current[project.id] = el;
            }}
            className={`relative scroll-mt-20 overflow-hidden ${open ? "bg-[var(--color-charcoal)]" : "bg-[var(--color-ink)]"}`}
            style={{
              clipPath: `polygon(0 ${BAND_CUT}, 100% 0, 100% calc(100% - ${BAND_CUT}), 0 100%)`,
              marginTop: k ? `calc(-${BAND_CUT} + 5px)` : 0,
            }}
          >
            {/* Open, the photograph fills the head of the band; closed, the whole band */}
            <div className={`absolute inset-x-0 top-0 ${open ? "h-[100vw] sm:h-[62vw]" : "bottom-0"}`}>
              <Image src={project.image} alt={project.imageAlt} fill sizes="100vw" className={`object-cover ${treatment(project)}`} />
            </div>

            {open ? (
              <motion.div
                initial={reduced ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="relative text-[var(--color-ivory)]"
              >
                <div className="absolute inset-x-0 top-0 h-[100vw] bg-gradient-to-b from-[var(--color-charcoal)]/30 via-transparent via-30% to-[var(--color-charcoal)] sm:h-[62vw]" />
                <div className="relative px-6 pb-[calc(11vw+2.25rem)] pt-[calc(11vw+1.25rem)] sm:px-10">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--color-ivory)]/80">
                    <span className="text-[var(--color-gold-bright)]">{numberOf(project)}</span>
                    <span className="flex items-center gap-2">
                      <Swatch project={project} />
                      {disciplineOf(project).label}
                    </span>
                    <span className="rounded-[3px] bg-[var(--color-charcoal)]/70 px-2 py-1 text-[var(--color-ivory)]/90">
                      {isConcept(project.id) ? "Concept project" : "Client project"}
                    </span>
                  </div>
                  <h3 className="mt-[36vw] max-w-[16ch] font-display text-[clamp(1.75rem,8.4vw,2.8rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.03em] sm:mt-[22vw]">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--color-gold-bright)]">{project.subtitle}</p>
                  {study && (
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--color-ivory)]/60">
                      {project.code} · {study.sector} · {study.year}
                    </p>
                  )}
                  <p className="mt-4 max-w-xl text-[14px] leading-relaxed text-[var(--color-ivory)]/85">{project.description}</p>
                  <div className="mt-5 grid max-w-2xl gap-5 border-t border-[var(--color-ivory)]/15 pt-4 sm:grid-cols-2">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-ivory)]/55">Deliverables</p>
                      <ul className="mt-2 space-y-1 text-[13px] text-[var(--color-ivory)]/85">
                        {project.deliverables.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-ivory)]/55">Approach note</p>
                      <p className="mt-2 text-[13px] leading-relaxed text-[var(--color-ivory)]/75">{project.trajectoryNote}</p>
                      <p className="mt-2 font-mono text-[10px] tracking-[0.14em] text-[var(--color-gold-bright)]">{project.angleTag}</p>
                    </div>
                  </div>
                  <Link
                    href={`/work/${project.id}`}
                    className="group mt-6 inline-block focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)]"
                  >
                    <ViewProject />
                  </Link>
                </div>
              </motion.div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  opened.current = true;
                  onActivate(project);
                }}
                aria-expanded={false}
                aria-label={`${numberOf(project)} ${project.title}, ${disciplineOf(project).label}. Open`}
                className="relative flex h-[50vw] w-full cursor-pointer flex-col justify-center px-6 text-left text-[var(--color-ivory)] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--color-gold)] sm:h-[32vw] sm:px-10"
              >
                <span className="absolute inset-0 bg-[var(--color-charcoal)]/65" />
                <span className="relative flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--color-ivory)]/75">
                  <span className="text-[var(--color-gold-bright)]">{numberOf(project)}</span>
                  <Swatch project={project} />
                  {disciplineOf(project).label}
                </span>
                <span className="relative mt-2 max-w-[18ch] font-display text-[clamp(1.2rem,5.6vw,2rem)] font-bold uppercase leading-[1] tracking-[-0.02em]">
                  {project.title}
                </span>
              </button>
            )}
          </article>
        );
      })}
    </div>
  );
}

/* ───────────────────────────── page section ───────────────────────────── */

export function SelectedWorkSection() {
  const { prefersReducedMotion, workFilter, setWorkFilter } = useSite();
  const [query, setQuery] = useState("");
  const [activeId, setActiveId] = useState(PROJECTS[0].id);
  const recentIds = useRecentProjects();

  // Customization: restore the visitor's last chosen filter.
  useEffect(() => {
    const saved = getSavedWorkFilter();
    if (saved && FILTERS.some((f) => f.value === saved)) {
      setWorkFilter(saved as WorkFilter);
    }
  }, [setWorkFilter]);

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      if (workFilter !== "ALL" && p.category !== workFilter) return false;
      if (!q) return true;
      const study = PROJECT_CASE_STUDIES[p.id];
      return [p.title, p.description, p.subtitle, study?.sector ?? "", ...p.deliverables].join(" ").toLowerCase().includes(q);
    });
  }, [workFilter, query]);

  const active = filteredProjects.find((p) => p.id === activeId) ?? filteredProjects[0] ?? null;
  const activate = (project: ProjectItem) => setActiveId(project.id);

  const recentProjects = recentIds
    .map((id) => PROJECTS.find((p) => p.id === id))
    .filter((p): p is ProjectItem => Boolean(p));

  return (
    <section id="work" className="relative bg-[var(--color-ivory)] text-[var(--color-charcoal)]">
      {/* Masthead */}
      <div className="mx-auto max-w-[1440px] px-6 pt-10 pb-7 sm:pt-14 md:px-10 lg:px-14">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div>
            <div className="mb-3.5 flex items-center gap-3">
              <CrosshairMarker variant="dark" size={14} />
              <span className="font-mono text-xs tracking-[0.12em] text-[var(--color-charcoal)]/75">Selected Work</span>
            </div>
            <h1 className="font-display text-[clamp(1.65rem,2.7vw,2.45rem)] font-bold uppercase leading-[0.98] tracking-[-0.025em]">
              Ideas in action
            </h1>
          </div>
          {HAS_CONCEPTS && (
            <p className="max-w-lg border-l-2 border-[var(--color-gold)] pl-4 text-sm leading-relaxed text-[var(--color-charcoal)]/75">
              Our first client case studies are in production. Until they launch, these illustrative concept projects show how we would
              approach similar briefs.
            </p>
          )}
        </div>

        {/* Filters and search */}
        <div className="mt-7 flex flex-col gap-4 border-t border-[var(--color-charcoal)]/12 pt-4 lg:mt-9 lg:flex-row lg:items-center lg:justify-between">
          <div role="tablist" aria-label="Filter projects by domain" className="no-scrollbar flex items-center gap-6 overflow-x-auto sm:gap-8">
            {FILTERS.map((filter) => {
              const selected = workFilter === filter.value;
              return (
                <button
                  key={filter.value}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setWorkFilter(filter.value);
                    saveWorkFilter(filter.value);
                  }}
                  className={`relative cursor-pointer whitespace-nowrap pb-2 pt-1 font-sans text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)] sm:text-[15px] ${
                    selected ? "font-semibold text-[var(--color-charcoal)]" : "font-medium text-[var(--color-charcoal)]/60 hover:text-[var(--color-charcoal)]"
                  }`}
                >
                  {filter.label}
                  {selected && (
                    <motion.span
                      layoutId="activeWorkFilterBar"
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-x-0 -bottom-px h-[2px] bg-[var(--color-gold)]"
                    />
                  )}
                </button>
              );
            })}
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
            <span className="order-2 font-mono text-[11px] tracking-[0.05em] text-[var(--color-charcoal)]/60 sm:order-1" aria-live="polite">
              Showing {pad2(filteredProjects.length)} concept{filteredProjects.length === 1 ? "" : "s"}
            </span>
            <label className="relative order-1 w-full sm:order-2 sm:w-64">
              <span className="sr-only">Search projects</span>
              <Search className="pointer-events-none absolute left-0 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--color-charcoal)]/50" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects or sectors"
                className="w-full border-b border-[var(--color-charcoal)]/25 bg-transparent py-2 pl-6 pr-7 font-sans text-sm text-[var(--color-charcoal)] placeholder:text-[var(--color-charcoal)]/45 focus:border-[var(--color-gold)] focus:outline-none [&::-webkit-search-cancel-button]:hidden"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-0 top-1/2 -translate-y-1/2 cursor-pointer p-1 text-[var(--color-charcoal)]/55 hover:text-[var(--color-charcoal)]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </label>
          </div>
        </div>
      </div>

      {active ? (
        <>
          {/* Large screens: the cut, then its caption */}
          <div className="hidden lg:block">
            <Cut projects={filteredProjects} active={active} onActivate={activate} reduced={prefersReducedMotion} />
            <div className="mx-auto max-w-[1440px] px-14 pt-10">
              <Caption project={active} reduced={prefersReducedMotion} />
            </div>
          </div>
          {/* Smaller screens: diagonal bands */}
          <div className="lg:hidden">
            <Bands projects={filteredProjects} active={active} onActivate={activate} reduced={prefersReducedMotion} />
          </div>
        </>
      ) : (
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
          <div className="border border-dashed border-[var(--color-charcoal)]/25 p-8 text-center">
            <p className="font-display text-lg font-semibold uppercase">No matching projects yet</p>
            <p className="mx-auto mt-2 max-w-md text-sm text-[var(--color-charcoal)]/70">
              Tell us what you have in mind and we&apos;ll show you how we would approach it.
            </p>
            <div className="mt-5 flex justify-center">
              <PrimaryCta topic={query ? `Project like: ${query}` : undefined} />
            </div>
          </div>
        </div>
      )}

      {/* Recently viewed and the call to action */}
      <div className="mx-auto max-w-[1440px] px-6 pt-12 pb-16 md:px-10 lg:px-14 lg:pt-14 lg:pb-20">
        {recentProjects.length > 0 && (
          <div className="mb-10 flex flex-wrap items-center gap-2.5">
            <span className="mr-1 inline-flex items-center gap-2 font-mono text-xs tracking-[0.06em] text-[var(--color-charcoal)]/65">
              <History className="h-3.5 w-3.5" />
              Recently viewed
            </span>
            {recentProjects.map((p) => (
              <Link
                key={p.id}
                href={`/work/${p.id}`}
                className="rounded-[3px] border border-[var(--color-charcoal)]/18 px-3 py-1.5 text-xs font-medium text-[var(--color-charcoal)]/85 transition-colors hover:border-[var(--color-gold)] hover:text-[var(--color-charcoal)]"
              >
                {p.title.split(" — ")[0]}
              </Link>
            ))}
            <button
              type="button"
              onClick={clearRecentProjects}
              className="cursor-pointer px-2 py-1.5 text-xs text-[var(--color-charcoal)]/55 underline underline-offset-4 hover:text-[var(--color-charcoal)]"
            >
              Clear
            </button>
          </div>
        )}

        <div className="flex flex-col justify-between gap-5 rounded-2xl bg-[var(--color-charcoal)] px-6 py-6 text-[var(--color-ivory)] sm:flex-row sm:items-center sm:px-8">
          <div>
            <p className="font-display text-lg font-bold uppercase tracking-[-0.015em] sm:text-xl">Have a project like these in mind?</p>
            <p className="mt-1 text-sm text-[var(--color-ivory)]/70">
              Share a few details and we&apos;ll reply with a suggested approach and timeline.
            </p>
          </div>
          <PrimaryCta topic="Selected Work Inquiry" className="w-full flex-shrink-0 sm:w-auto" />
        </div>
      </div>
    </section>
  );
}
