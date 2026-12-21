"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { useSite } from "./AnimationProvider";
import { PRIMARY_CTA_LABEL, primaryCtaClass } from "./ctaStyles";

/** The site's single primary call to action: same label, look and action everywhere. */

export function PrimaryCta({
  topic = "Creative × Technology",
  label = PRIMARY_CTA_LABEL,
  className = "",
  onClick,
}: {
  topic?: string;
  /** Overrides the site-wide label where a page asks for different wording. */
  label?: string;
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
      <span>{label}</span>
      <ArrowUpRight className="cta-arrow-icon h-4 w-4 flex-shrink-0" />
    </button>
  );
}
