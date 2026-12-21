"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { useSite } from "./AnimationProvider";

/** The site's single primary call to action: same label, look and action everywhere. */
export const PRIMARY_CTA_LABEL = "Start Your Story";

export const primaryCtaClass =
  "cta-arrow-trigger inline-flex items-center justify-center gap-2.5 rounded-lg border border-[var(--color-gold)] bg-[var(--color-gold)] px-7 py-3.5 font-sans text-xs font-semibold tracking-[0.14em] uppercase text-[var(--color-charcoal)] transition-colors duration-300 hover:bg-[var(--color-charcoal)] hover:text-[var(--color-gold)] cursor-pointer";

/** Quieter style for links that navigate rather than convert. */
export const secondaryLinkClass =
  "cta-arrow-trigger inline-flex items-center gap-2 font-sans text-xs font-semibold tracking-[0.14em] uppercase underline decoration-1 underline-offset-[6px] transition-colors duration-300 cursor-pointer";

export function PrimaryCta({
  topic = "Creative × Technology",
  className = "",
  onClick,
}: {
  topic?: string;
  className?: string;
  onClick?: () => void;
}) {
  const { openContactDrawer } = useSite();
  return (
    <button
      type="button"
      onClick={() => {
        onClick?.();
        openContactDrawer(topic);
      }}
      className={`${primaryCtaClass} ${className}`}
    >
      <span>{PRIMARY_CTA_LABEL}</span>
      <ArrowUpRight className="cta-arrow-icon h-4 w-4 flex-shrink-0" />
    </button>
  );
}
