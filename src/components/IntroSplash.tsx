"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

import { INTRO_SEEN_KEY } from "@/lib/intro";

/**
 * Logo splash shown once per browser session. It is skipped on later page
 * loads and for visitors who prefer reduced motion, so it never delays content
 * more than once. The inline script in layout.tsx (INTRO_SKIP_SCRIPT) hides it
 * before first paint in those cases, avoiding a flash.
 */
const noopSubscribe = () => () => {};

function shouldSkipIntro() {
  return document.documentElement.classList.contains("intro-seen");
}

export function IntroSplash() {
  const skip = useSyncExternalStore(noopSubscribe, shouldSkipIntro, () => false);
  const [done, setDone] = useState(false);
  const visible = !skip && !done;

  useEffect(() => {
    if (skip) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const timer = window.setTimeout(() => {
      try {
        window.sessionStorage.setItem(INTRO_SEEN_KEY, "1");
      } catch {
        // Storage blocked: the splash will simply show again next load.
      }
      document.body.style.overflow = previousOverflow;
      setDone(true);
    }, 1600);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
    };
  }, [skip]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          data-intro-splash
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[9999] bg-[var(--color-ivory)] select-none"
          aria-hidden="true"
        >
          <div
            style={{ perspective: "960px" }}
            className="paper-grain flex h-full w-full items-center justify-center"
          >
            <div className="pointer-events-none absolute inset-0 architectural-grid opacity-70" />

            <motion.div
              initial={{ opacity: 1, scale: 0.93, rotateX: 12 }}
              animate={{ opacity: 1, scale: 1, rotateX: 0 }}
              exit={{ opacity: 0, scale: 1.03, rotateX: -6 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 px-6"
            >
              <Image
                src="/images/45deg_logo_editable_inkscape.png"
                alt=""
                width={1492}
                height={708}
                priority
                unoptimized
                className="w-[240px] sm:w-[320px] md:w-[380px] h-auto object-contain drop-shadow-[0_14px_22px_rgba(23,24,27,0.12)]"
              />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
