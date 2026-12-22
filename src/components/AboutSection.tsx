"use client";

import React, { useEffect, useRef, useState } from "react";
import Image, { getImageProps } from "next/image";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { createAngleScene, type AngleScene } from "@/lib/angleScene";
import { CrosshairMarker } from "./TechnicalOverlay";
import { secondaryLinkClass } from "./ctaStyles";
import { useSite } from "./AnimationProvider";

/**
 * About hero: "Find the angle".
 *
 * A cloud of shards and photographs that only makes sense from one viewpoint,
 * where it becomes the 45° logo. Moving the pointer knocks the view off its
 * angle; stillness brings it back. The scene itself is in lib/angleScene.ts.
 */

/** Photographs drifting in the cloud. None shows an identifiable person. */
const PHOTOS = [
  "/images/hero-camera.jpg",
  "/images/work-creative-02.jpg",
  "/images/hero-laptop.jpg",
  "/images/work-creative-03.jpg",
  "/images/work-tech-02.jpg",
  "/images/work-creative-01.jpg",
].map((src) => getImageProps({ src, alt: "", width: 640, height: 640 }).props.src);

const EASE = [0.22, 1, 0.36, 1] as const;

export function AboutSection() {
  const { prefersReducedMotion } = useSite();
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<AngleScene | null>(null);
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const [plain, setPlain] = useState(false);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  useMotionValueEvent(scrollYProgress, "change", (v) => sceneRef.current?.setScroll(v));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    // On a first visit, wait behind the intro splash.
    const splash = !document.documentElement.classList.contains("intro-seen");
    const scene = createAngleScene(canvas, PHOTOS, {
      still: prefersReducedMotion,
      delay: splash ? 1.3 : 0,
    });
    sceneRef.current = scene;
    const check = window.requestAnimationFrame(() => setPlain(!scene));
    return () => {
      window.cancelAnimationFrame(check);
      sceneRef.current = null;
      scene?.destroy();
    };
  }, [prefersReducedMotion]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const previous = pointer.current;
    pointer.current = { x: e.clientX, y: e.clientY };
    if (!previous) return;
    sceneRef.current?.nudge(
      (e.clientX - previous.x) / box.width,
      (e.clientY - previous.y) / box.height
    );
  };

  const appear = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: prefersReducedMotion ? 0 : 1,
      delay: prefersReducedMotion ? 0 : delay,
      ease: EASE,
    },
  });

  return (
    <section
      id="about"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        pointer.current = null;
      }}
      style={{
        backgroundImage:
          "radial-gradient(ellipse 46% 52% at 50% 36%, rgba(182, 149, 83, 0.24), transparent 70%), radial-gradient(ellipse 60% 60% at 10% 90%, rgba(72, 87, 109, 0.22), transparent 66%)",
      }}
      className="relative flex min-h-[max(calc(100svh-5rem),40rem)] touch-pan-y flex-col justify-end overflow-hidden bg-[#0E1014] text-[var(--color-ivory)] lg:min-h-[max(calc(100svh-5rem),34rem)]"
    >
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />
      {plain && (
        <Image
          src="/images/45 Logo.png"
          alt=""
          width={1492}
          height={708}
          className="absolute left-1/2 top-[10%] w-[min(80vw,48rem)] -translate-x-1/2 invert hue-rotate-180"
        />
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-[#0E1014] via-[#0E1014]/75 to-transparent lg:h-[48%]"
      />

      <motion.div
        {...appear(0.3)}
        className="pointer-events-none absolute left-6 top-7 z-10 md:left-10 lg:left-[max(3.5rem,calc((100%-1440px)/2+3.5rem))] lg:top-10"
      >
        <CrosshairMarker variant="gold" label="About 45°" />
      </motion.div>

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pb-10 md:px-10 lg:grid lg:grid-cols-12 lg:items-end lg:gap-10 lg:px-14 lg:pb-14">
        <motion.h1
          {...appear(1.6)}
          className="font-display text-[clamp(2.1rem,9.4vw,4.4rem)] font-extrabold uppercase leading-[0.94] tracking-[-0.045em] lg:col-span-8 lg:text-[clamp(3rem,5vw,5.2rem)]"
        >
          <span className="block">It’s all chaos</span>
          <span className="block">
            until you find <span className="whitespace-nowrap text-[var(--color-gold-bright)]">the angle.</span>
          </span>
        </motion.h1>

        <motion.div {...appear(2)} className="mt-6 lg:col-span-4 lg:mt-0">
          <p className="font-display text-lg font-semibold leading-snug">A creative technology company</p>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-[var(--color-ivory)]/80 sm:text-[15px]">
            We study problems from every angle, pair creative direction with custom technology, and
            craft work people understand, feel, and remember. We do it as one collaborative team,
            working across different locations.
          </p>
          <a
            href="#about-details"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("about-details")?.scrollIntoView({
                behavior: prefersReducedMotion ? "auto" : "smooth",
                block: "start",
              });
            }}
            className={`${secondaryLinkClass} mt-5 text-[var(--color-ivory)] hover:text-[var(--color-gold-bright)]`}
          >
            <span>Know More</span>
            <ArrowDown className="h-4 w-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
