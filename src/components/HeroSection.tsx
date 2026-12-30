"use client";

import React, { useEffect, useRef, useState } from "react";
import Image, { getImageProps } from "next/image";
import { motion, useMotionValue, useMotionValueEvent, useScroll } from "framer-motion";
import { createAngleScene, type AngleScene } from "@/lib/angleScene";
import { CrosshairMarker } from "./TechnicalOverlay";
import { useSite } from "./AnimationProvider";

/**
 * Home hero: "Find the angle".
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

export function HeroSection() {
  const { prefersReducedMotion } = useSite();
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<AngleScene | null>(null);
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const [plain, setPlain] = useState(false);
  // The copy waits for the logo to come together.
  const [showCopy, setShowCopy] = useState(false);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    sceneRef.current?.setScroll(v);
    // Someone scrolling early is looking for the copy, so don't keep them waiting.
    if (v > 0) setShowCopy(true);
  });

  // Leaving the hero: it lags and dims while the next section slides over it. This waits until the
  // foot of the hero is on screen, so on short screens its copy is never covered before it's seen.
  const { scrollY } = useScroll();
  const lag = useMotionValue(0);
  const dim = useMotionValue(0);
  useMotionValueEvent(scrollY, "change", (y) => {
    const height = sectionRef.current?.offsetHeight ?? 0;
    const start = Math.max(0, height - window.innerHeight);
    const past = Math.min(Math.max(0, y - start), window.innerHeight);
    lag.set(prefersReducedMotion ? 0 : past * 0.5);
    dim.set((past / window.innerHeight) * 0.6);
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const frame = frameRef.current;
    if (!canvas || !frame) return;
    // On a first visit, wait behind the intro splash.
    const splash = !document.documentElement.classList.contains("intro-seen");
    const scene = createAngleScene(canvas, frame, PHOTOS, {
      still: prefersReducedMotion,
      delay: splash ? 1.3 : 0,
      onSettled: () => setShowCopy(true),
    });
    sceneRef.current = scene;
    const check = window.requestAnimationFrame(() => {
      setPlain(!scene);
      if (!scene || prefersReducedMotion) setShowCopy(true);
    });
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
    animate: showCopy ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 },
    transition: {
      duration: prefersReducedMotion ? 0 : 1,
      delay: prefersReducedMotion ? 0 : delay,
      ease: EASE,
    },
  });

  return (
    <motion.section
      id="hero"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        pointer.current = null;
      }}
      style={{
        y: lag,
        backgroundImage:
          "radial-gradient(ellipse 46% 52% at 50% 36%, rgba(182, 149, 83, 0.24), transparent 70%), radial-gradient(ellipse 60% 60% at 10% 90%, rgba(72, 87, 109, 0.22), transparent 66%)",
      }}
      className="relative isolate flex touch-pan-y flex-col justify-end overflow-hidden bg-[#0E1014] text-[var(--color-ivory)] lg:min-h-[max(100svh,30rem)]"
    >
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />
      {/* The logo is fitted to this box: right below the navbar, with the headline following it. */}
      <div
        ref={frameRef}
        aria-hidden="true"
        className="pointer-events-none relative mt-[7.5rem] h-[min(51vw,42svh)] lg:absolute lg:inset-x-0 lg:top-[5.5rem] lg:mt-0 lg:h-[min(35vw,calc((100svh-5rem)*0.55))]"
      >
        {plain && (
          <Image
            src="/images/45 Logo.png"
            alt=""
            width={1492}
            height={708}
            className="mx-auto h-full w-auto max-w-full object-contain invert hue-rotate-180"
          />
        )}
      </div>
      {/* Keeps the navbar readable while shards fly behind it. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#0E1014]/90 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-[#0E1014] via-[#0E1014]/75 to-transparent lg:h-[48%]"
      />

      <motion.div
        {...appear(0)}
        className="pointer-events-none absolute left-6 top-[5.25rem] z-10 md:left-10 lg:left-[max(3.5rem,calc((100%-1440px)/2+3.5rem))] lg:top-[6rem]"
      >
        <CrosshairMarker variant="gold" label="Creative Media × Technology Solutions" />
      </motion.div>

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pb-12 pt-6 md:px-10 lg:pt-0 lg:grid lg:grid-cols-12 lg:items-end lg:gap-10 lg:px-14 lg:pb-14">
        <motion.h1
          {...appear(0.1)}
          className="font-display text-[clamp(2.1rem,9.4vw,4.4rem)] font-extrabold uppercase leading-[0.98] tracking-[-0.035em] [word-spacing:0.14em] lg:col-span-8 lg:text-[clamp(2.75rem,4.7vw,5.2rem)]"
        >
          <span className="block">It’s all chaos</span>
          <span className="block">
            until you find <span className="block whitespace-nowrap text-[var(--color-gold-bright)]">the right angle!</span>
          </span>
        </motion.h1>

        <motion.div {...appear(0.4)} className="mt-6 lg:col-span-4 lg:mt-0">
          <p className="mb-3 font-display text-lg font-extrabold uppercase leading-[1.1] tracking-[-0.02em] text-[var(--color-gold-bright)] sm:text-xl">
            <span className="block">Visuals that speak.</span>
            <span className="block">Technology that delivers.</span>
          </p>
          <p className="font-display text-base font-semibold leading-snug sm:text-lg">
            We create what people notice and build what businesses need.
          </p>
          <p className="mt-2 max-w-lg text-sm leading-relaxed text-[var(--color-ivory)]/80 sm:text-[15px]">
            From brand identities, visual campaigns and video production to websites, web
            applications, mobile app development and custom business software, 45° empowers growing
            businesses and individual content creators with creative and technical solutions to stand
            out, connect and grow.
          </p>
        </motion.div>
      </div>

      <motion.div
        aria-hidden="true"
        style={{ opacity: dim }}
        className="pointer-events-none absolute inset-0 z-20 bg-black"
      />
    </motion.section>
  );
}
