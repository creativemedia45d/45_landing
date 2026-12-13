"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Cookie, X } from "lucide-react";

const STORAGE_KEY = "45d_cookie_consent";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem(STORAGE_KEY);
    } catch {
      stored = null;
    }

    const showTimer =
      stored === null
        ? window.setTimeout(() => {
            setVisible(true);
          }, 2300)
        : undefined;

    const handleOpen = () => setVisible(true);
    window.addEventListener("open-cookie-banner", handleOpen);

    return () => {
      if (showTimer !== undefined) window.clearTimeout(showTimer);
      window.removeEventListener("open-cookie-banner", handleOpen);
    };
  }, []);

  const handleChoice = (choice: "accepted" | "declined") => {
    try {
      window.localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      return setVisible(false);
    }
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          aria-label="Cookie preferences"
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.98 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-6 z-40 sm:max-w-[400px] rounded-2xl border border-[var(--color-ivory)]/14 bg-[#14161A]/95 backdrop-blur-md p-5 text-[var(--color-ivory)] shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Cookie className="h-4 w-4 text-[var(--color-gold)] flex-shrink-0" />
              <span className="font-display text-sm font-semibold text-[var(--color-ivory)]">
                Cookies Notice
              </span>
            </div>

            <button
              type="button"
              onClick={() => handleChoice("declined")}
              aria-label="Close cookies notice"
              className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-[var(--color-ivory)]/60 hover:text-[var(--color-gold)] transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <p className="mt-2.5 text-xs sm:text-[13px] leading-relaxed text-[var(--color-ivory)]/78">
            We use basic cookies to keep the website running smoothly and remember your visit preferences. Learn more in our{" "}
            <Link
              href="/privacy-policy"
              className="text-[var(--color-gold-bright)] underline underline-offset-4 hover:text-[var(--color-ivory)] transition-colors"
            >
              Privacy Policy
            </Link>
            .
          </p>

          <div className="mt-4 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-end gap-2">
            <button
              type="button"
              onClick={() => handleChoice("declined")}
              className="w-full sm:w-auto rounded-lg bg-white/[0.08] px-4 py-2.5 font-sans text-xs font-medium text-[var(--color-ivory)]/85 hover:bg-white/[0.15] transition-colors cursor-pointer"
            >
              Essential Only
            </button>
            <button
              type="button"
              onClick={() => handleChoice("accepted")}
              className="w-full sm:w-auto rounded-lg bg-[var(--color-gold)] px-5 py-2.5 font-sans text-xs font-semibold tracking-[0.1em] uppercase text-[var(--color-charcoal)] hover:bg-[var(--color-ivory)] transition-colors cursor-pointer"
            >
              Accept Cookies
            </button>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
