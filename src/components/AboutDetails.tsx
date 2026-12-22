"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import { Pause, Play } from "lucide-react";
import { useSite } from "./AnimationProvider";
import { PrimaryCta } from "./PrimaryCta";
import { CrosshairMarker } from "./TechnicalOverlay";

const REEL_SCENES = [
  {
    code: "01",
    label: "The Company",
    caption: "Strategy, cinema, and engineering aligned at 45°",
    image: "/images/about-studio.jpg",
    alt: "Creative media and technology work sharing one table",
  },
  {
    code: "02",
    label: "Creative Media",
    caption: "Films and visual stories crafted to hold attention",
    image: "/images/work-creative-01.jpg",
    alt: "Cinematic camera and lighting production reel frame",
  },
  {
    code: "03",
    label: "Technology",
    caption: "Custom digital products engineered for clarity and speed",
    image: "/images/work-tech-01.jpg",
    alt: "Clean interactive software architecture showcase",
  },
  {
    code: "04",
    label: "Direction",
    caption: "Every frame, interaction, and line built to endure",
    image: "/images/work-creative-02.jpg",
    alt: "Architectural motion study and editorial visual frame",
  },
];

const ABOUT_TIMELINE = [
  {
    number: "01",
    title: "DISCOVER",
    description:
      "We dive deep into your brand, audience, goals, and real technical constraints before making a single decision.",
    image: "/images/approach-01-study.jpg",
    imageAlt: "Creative director and strategist reviewing brand concepts and notes at a desk",
  },
  {
    number: "02",
    title: "STRATEGISE",
    description:
      "We map out one unified creative and engineering roadmap—so story direction and digital systems move together.",
    image: "/images/approach-02-shape.jpg",
    imageAlt: "Architectural wireframes and editorial storyboard layout on a desk",
  },
  {
    number: "03",
    title: "CREATE",
    description:
      "Our team brings the vision to life through films, visual craft, and custom software built with precision.",
    image: "/images/approach-03-create.jpg",
    imageAlt: "Film production lighting setup and software engineering workstation in action",
  },
  {
    number: "04",
    title: "DELIVER",
    description:
      "We refine every detail for lasting impact—work people immediately understand, feel, and remember.",
    image: "/images/approach-04-deliver.jpg",
    imageAlt: "Final launched digital experience and color-graded campaign showcase",
  },
];

/** Company story and direction. No founder names, cities, dates or figures belong here. */
const COMPANY_NOTES = {
  story: {
    title: "OUR STORY",
    label: "Why 45° Exists",
    lead: "45° exists because how a business looks and how it works are usually built by people who never speak.",
    paragraphs: [
      "The film makes a promise the website can’t keep. Or the software works beautifully and nobody wants to open it. Each half is fine on its own; the idea gets lost in between.",
      "We built 45° to stand in that space, with creative media and technology planned by one team from the first conversation.",
    ],
  },
  philosophy: {
    title: "OUR PHILOSOPHY",
    label: "What 45° Represents",
    lead: "45° is the angle exactly halfway: equally close to creative instinct and technical discipline.",
    paragraphs: [
      "It is also how we approach a brief. We look at it from more than one side, question the obvious route, then commit to the direction that holds up from every angle.",
    ],
  },
  locations: {
    title: "ACROSS LOCATIONS",
    label: "How We Collaborate",
    lead: "We are a collaborative company operating across different locations.",
    paragraphs: [
      "One shared plan keeps film, design and engineering moving together, wherever each of us is working. It also means we can work with startups, growing businesses, brand and operations teams, and content creators wherever they are.",
    ],
  },
  vision: {
    title: "OUR VISION",
    label: "Where We Are Heading",
    lead: "We want 45° to be where people bring an idea that has to be both beautiful and useful.",
    paragraphs: [
      "As we grow, one thing stays fixed: creative and technology remain one team, never two departments.",
    ],
  },
};

const SIGNATURE_VALUES = [
  {
    index: "01",
    title: "ANGLE 45°",
    summary: "Studied before executed.",
    detail:
      "We evaluate story, visual language, and technical architecture together before committing to a single direction.",
  },
  {
    index: "02",
    title: "ONE TEAM",
    summary: "Film meets software.",
    detail:
      "Brand communication and engineering share the same plan and the same conversation—eliminating handoff friction and fragmented taste.",
  },
  {
    index: "03",
    title: "HUMAN FIRST",
    summary: "Technology expands craft.",
    detail:
      "Modern software and AI serve human judgement and storytelling clarity, never replacing intentional creative taste.",
  },
];

function StudioReelPlayer({ reducedMotion }: { reducedMotion: boolean }) {
  const [sceneIndex, setSceneIndex] = useState(0);
  const [playing, setPlaying] = useState(!reducedMotion);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!playing || reducedMotion) return;

    const intervalId = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setSceneIndex((idx) => (idx + 1) % REEL_SCENES.length);
          return 0;
        }
        return prev + 2;
      });
    }, 90);

    return () => window.clearInterval(intervalId);
  }, [playing, reducedMotion]);

  const current = REEL_SCENES[sceneIndex];
  const elapsedSeconds = Math.floor(sceneIndex * 4.5 + (progress / 100) * 4.5);
  const formattedTime = `00:${String(elapsedSeconds).padStart(2, "0")}`;

  const selectScene = (idx: number) => {
    setSceneIndex(idx);
    setProgress(0);
  };

  return (
    <div className="relative rounded-2xl border border-[var(--color-ivory)]/14 bg-[#14171D] overflow-hidden shadow-[0_28px_72px_rgba(0,0,0,0.52)]">
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0B0D10]">
        <AnimatePresence mode="sync">
          <motion.div
            key={current.image}
            initial={
              reducedMotion
                ? { opacity: 1 }
                : { opacity: 0, scale: 1.07 }
            }
            animate={
              reducedMotion
                ? { opacity: 1 }
                : { opacity: 1, scale: playing ? 1 : 1.02 }
            }
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <Image
              src={current.image}
              alt={current.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 960px"
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0D10]/90 via-[#0B0D10]/20 to-[#0B0D10]/45" />

        <svg
          className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
          viewBox="0 0 1200 675"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          <line
            x1="0"
            y1="675"
            x2="675"
            y2="0"
            stroke="rgba(182, 149, 83, 0.32)"
            strokeWidth="1.2"
          />
          <circle
            cx="600"
            cy="337"
            r="165"
            stroke="rgba(243, 229, 213, 0.08)"
            strokeWidth="1"
          />
        </svg>

        <div className="relative z-10 flex h-full flex-col justify-between p-4 sm:p-6 lg:p-8">
          <div className="flex items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-ivory)]/20 bg-[#0E1014]/70 backdrop-blur-md px-3 py-1">
              <span
                className={`h-2 w-2 rounded-full bg-[var(--color-gold)] ${
                  playing && !reducedMotion ? "animate-pulse" : ""
                }`}
              />
              <span className="font-mono text-[11px] tracking-[0.06em] text-[var(--color-ivory)]/90">
                45° Reel · {current.code}
              </span>
            </div>

            <span className="rounded-lg border border-[var(--color-ivory)]/16 bg-[#0E1014]/70 backdrop-blur-md px-2.5 py-1 font-mono text-[11px] text-[var(--color-ivory)]/75">
              {formattedTime} / 00:18
            </span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-lg">
              <span className="block font-mono text-xs tracking-[0.06em] text-[var(--color-gold-bright)] mb-1">
                {current.label}
              </span>
              <p className="font-display text-base sm:text-xl font-semibold text-[var(--color-ivory)] leading-snug">
                {current.caption}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setPlaying((prev) => !prev)}
              aria-label={playing ? "Pause 45° reel" : "Play 45° reel"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#0E1014]/75 backdrop-blur-md text-[var(--color-ivory)] hover:bg-[var(--color-gold)] hover:text-[var(--color-charcoal)] transition-colors cursor-pointer flex-shrink-0"
            >
              {playing ? (
                <Pause className="h-4 w-4" />
              ) : (
                <Play className="h-4 w-4 translate-x-[1px]" />
              )}
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[var(--color-ivory)]/10 bg-[#14171D]">
        {REEL_SCENES.map((scene, idx) => {
          const isCurrent = idx === sceneIndex;
          return (
            <button
              key={scene.code}
              type="button"
              onClick={() => selectScene(idx)}
              className={`relative px-4 py-3 text-left transition-colors cursor-pointer ${
                isCurrent
                  ? "bg-white/[0.06] text-[var(--color-ivory)]"
                  : "text-[var(--color-ivory)]/60 hover:bg-white/[0.03] hover:text-[var(--color-ivory)]/90"
              }`}
            >
              <span
                className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-white/10 overflow-hidden"
                aria-hidden="true"
              >
                <span
                  className="block h-full bg-[var(--color-gold)] transition-all duration-100 ease-linear"
                  style={{
                    width: isCurrent ? `${progress}%` : idx < sceneIndex ? "100%" : "0%",
                  }}
                />
              </span>
              <span className="block font-mono text-[10px] tracking-[0.06em] text-[var(--color-gold-bright)]">
                {scene.code}
              </span>
              <span className="mt-0.5 block font-sans text-xs font-medium truncate">
                {scene.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

type CompanyNote = (typeof COMPANY_NOTES)[keyof typeof COMPANY_NOTES];

function SectionHeading({ title, label }: { title: string; label: string }) {
  return (
    <div className="mb-10 flex items-center justify-between gap-4 border-b border-[var(--color-ivory)]/12 pb-3">
      <h2 className="font-display text-lg sm:text-xl font-semibold uppercase tracking-[-0.015em] text-[var(--color-ivory)]">
        {title}
      </h2>
      <span className="text-right font-mono text-xs tracking-[0.06em] text-[var(--color-gold-bright)]">
        {label}
      </span>
    </div>
  );
}

function CompanyNoteSection({
  id,
  note,
  reducedMotion,
}: {
  id: string;
  note: CompanyNote;
  reducedMotion: boolean;
}) {
  return (
    <section id={id} className="mt-16 lg:mt-20">
      <SectionHeading title={note.title} label={note.label} />
      <motion.div
        initial={{ opacity: 0, y: reducedMotion ? 0 : 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: reducedMotion ? 0 : 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12"
      >
        <p className="lg:col-span-7 font-display text-xl sm:text-[1.7rem] font-semibold leading-snug tracking-[-0.015em] text-[var(--color-ivory)]">
          {note.lead}
        </p>
        <div className="lg:col-span-5 space-y-4 border-l-2 border-[var(--color-gold)] pl-5">
          {note.paragraphs.map((paragraph) => (
            <p
              key={paragraph}
              className="text-sm sm:text-base leading-relaxed text-[var(--color-ivory)]/80"
            >
              {paragraph}
            </p>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

/** The detailed half of the About page: reel, story, philosophy, process, values and vision. */
export function AboutDetails() {
  const { prefersReducedMotion } = useSite();
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 70%"],
  });
  const spineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div className="relative w-full overflow-x-hidden bg-[#0E1014] text-[var(--color-ivory)]">
        <section
          id="about-details"
          style={{
            backgroundColor: "#0E1014",
            backgroundImage:
              "radial-gradient(ellipse 58% 48% at 84% 12%, rgba(182, 149, 83, 0.12), transparent 62%), radial-gradient(ellipse 48% 52% at 12% 85%, rgba(72, 87, 109, 0.16), transparent 64%), linear-gradient(160deg, #0E1014 0%, #14171D 55%, #0B0D10 100%)",
          }}
          className="relative overflow-hidden pt-10 pb-20 lg:pt-14 lg:pb-24"
        >
          <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-8 lg:px-10">
            <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--color-ivory)]/12 pb-5">
              <CrosshairMarker variant="gold" label="About 45°" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
              <div className="lg:col-span-7">
                <h2 className="font-display text-2xl sm:text-[2.55rem] font-bold uppercase tracking-[-0.025em] leading-[0.98] text-[var(--color-ivory)]">
                  CREATIVE THINKING
                  <br />
                  ENGINEERED PRECISION
                </h2>
              </div>

              <div className="lg:col-span-5">
                <p className="text-sm sm:text-base leading-relaxed text-[var(--color-ivory)]/80">
                  45° unites visual storytelling, design craft, and custom software engineering in one team—built so every idea is understood, felt, and remembered.
                </p>
              </div>
            </div>

            <div className="mt-9">
              <StudioReelPlayer reducedMotion={prefersReducedMotion} />
            </div>

            <CompanyNoteSection
              id="our-story"
              note={COMPANY_NOTES.story}
              reducedMotion={prefersReducedMotion}
            />
            <CompanyNoteSection
              id="our-philosophy"
              note={COMPANY_NOTES.philosophy}
              reducedMotion={prefersReducedMotion}
            />

            <div id="how-we-work" className="mt-16 lg:mt-20">
              <SectionHeading title="HOW WE WORK" label="45° Trajectory" />

              <div ref={timelineRef} className="relative">
                <div
                  className="pointer-events-none absolute left-3 md:left-1/2 top-2 bottom-2 w-[2px] -translate-x-1/2 bg-[var(--color-ivory)]/12 rounded-full overflow-hidden"
                  aria-hidden="true"
                >
                  <motion.div
                    style={{ scaleY: prefersReducedMotion ? 1 : spineScaleY }}
                    className="h-full w-full origin-top bg-gradient-to-b from-[var(--color-gold)] via-[var(--color-gold-bright)] to-[var(--color-gold)]"
                  />
                </div>

                <div className="space-y-8 md:space-y-12">
                  {ABOUT_TIMELINE.map((step, index) => {
                    const isEven = index % 2 === 1;
                    return (
                      <div
                        key={step.number}
                        className="group relative pl-9 md:pl-0 md:grid md:grid-cols-12 md:items-center md:gap-10"
                      >
                        <span
                          className="absolute left-3 md:left-1/2 top-6 md:top-1/2 h-3.5 w-3.5 -translate-x-1/2 md:-translate-y-1/2 rounded-full bg-[var(--color-gold)] ring-4 ring-[#0E1014] transition-shadow duration-300 group-hover:shadow-[0_0_16px_rgba(182,149,83,0.75)] z-10"
                          aria-hidden="true"
                        />

                        <div
                          className={`md:col-span-6 ${
                            isEven ? "md:order-2 md:pl-6" : "md:order-1 md:pr-6"
                          }`}
                        >
                          <article className="rounded-xl border border-[var(--color-ivory)]/12 bg-[#1A1D24]/92 p-6 sm:p-7 shadow-[0_14px_36px_rgba(0,0,0,0.3)] transition-colors hover:border-[var(--color-gold)]/45">
                            <span className="block font-mono text-xs tracking-[0.08em] text-[var(--color-gold-bright)] mb-2">
                              {step.number}
                            </span>
                            <h3 className="font-display text-lg sm:text-xl font-semibold uppercase tracking-[-0.01em] text-[var(--color-ivory)]">
                              {step.title}
                            </h3>
                            <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[var(--color-ivory)]/78">
                              {step.description}
                            </p>
                          </article>
                        </div>

                        <div
                          className={`mt-4 md:mt-0 md:col-span-6 ${
                            isEven ? "md:order-1 md:pr-6" : "md:order-2 md:pl-6"
                          }`}
                        >
                          <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden border border-[var(--color-ivory)]/12 bg-[#14171D]">
                            <Image
                              src={step.image}
                              alt={step.imageAlt}
                              fill
                              sizes="(max-width: 768px) 100vw, 440px"
                              className="object-cover opacity-88 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#0E1014]/50 via-transparent to-transparent" />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <CompanyNoteSection
              id="across-locations"
              note={COMPANY_NOTES.locations}
              reducedMotion={prefersReducedMotion}
            />

            <div id="our-values" className="mt-16 lg:mt-20">
              <SectionHeading title="WHAT WE BELIEVE" label="Our Values" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
              {SIGNATURE_VALUES.map((item) => (
                <div
                  key={item.index}
                  className="rounded-xl border border-[var(--color-ivory)]/12 bg-white/[0.03] p-5 sm:p-6 transition-colors hover:border-[var(--color-gold)]/40"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-xs text-[var(--color-gold-bright)]">
                      {item.index}
                    </span>
                    <span className="font-mono text-[11px] text-[var(--color-ivory)]/55">
                      {item.summary}
                    </span>
                  </div>
                  <h3 className="font-display text-base font-semibold uppercase tracking-[-0.01em] text-[var(--color-ivory)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[var(--color-ivory)]/72">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            <CompanyNoteSection
              id="our-vision"
              note={COMPANY_NOTES.vision}
              reducedMotion={prefersReducedMotion}
            />

            <div className="mt-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-t border-[var(--color-ivory)]/15 pt-8">
              <p className="max-w-lg text-sm leading-relaxed text-[var(--color-ivory)]/72">
                &ldquo;A creative risk is worthwhile when it is studied, justified, and capable of taking the work further.&rdquo;
              </p>

              <PrimaryCta className="flex-shrink-0" />
            </div>
          </div>
        </section>
    </div>
  );
}
