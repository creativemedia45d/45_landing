"use client";

import React from "react";
import Image from "next/image";

interface CrosshairProps {
  className?: string;
  variant?: "dark" | "light" | "gold";
  size?: number;
  label?: string;
}

export function CrosshairMarker({
  className = "",
  variant = "dark",
  size = 16,
  label,
}: CrosshairProps) {
  const strokeColor =
    variant === "gold"
      ? "#B69553"
      : variant === "light"
        ? "rgba(243, 229, 213, 0.55)"
        : "rgba(23, 24, 27, 0.45)";

  return (
    <div
      className={`pointer-events-none inline-flex items-center gap-2 select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 16 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <line x1="8" y1="0" x2="8" y2="16" stroke={strokeColor} strokeWidth="1" />
        <line x1="0" y1="8" x2="16" y2="8" stroke={strokeColor} strokeWidth="1" />
        <circle cx="8" cy="8" r="2.2" stroke={strokeColor} strokeWidth="0.9" />
      </svg>
      {label && (
        <span
          className={`font-mono text-[11px] tracking-[0.08em] ${variant === "gold"
            ? "text-[var(--color-gold)]"
            : variant === "light"
              ? "text-[var(--color-ivory)]/60"
              : "text-[var(--color-charcoal)]/55"
            }`}
        >
          {label}
        </span>
      )}
    </div>
  );
}

export function BrandMark({
  inverted = false,
  className = "",
}: {
  inverted?: boolean;
  className?: string;
}) {
  return (
    <span className={`inline-flex items-center select-none ${className}`}>
      <Image
        src="/images/45 Logo.png"
        alt="45°"
        width={1492}
        height={708}
        priority
        className={`w-auto object-contain ${
          inverted
            ? "h-10 sm:h-11 translate-y-[2px] invert hue-rotate-180"
            : "h-11 sm:h-12 translate-y-[3px] sm:translate-y-[4px]"
        }`}
      />
    </span>
  );
}

export function BrushHighlightStroke({
  className = "",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 420 48"
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M14 17C54 11 118 8 192 9C274 10 356 12 406 16L398 20L414 23L394 27L408 32C354 35 282 37 204 37C126 37 56 35 10 38L22 31L4 28L19 23L6 19L14 17Z"
        fill="#C8A763"
        fillOpacity="0.48"
      />
      <path
        d="M26 21C86 14 162 12 246 13C316 14 372 17 398 21L386 25L396 29C342 33 266 34 184 34C116 34 58 32 20 33L30 27L16 24L26 21Z"
        fill="#B69553"
        fillOpacity="0.32"
      />
      <path
        d="M18 39C74 36 148 35 232 36C306 37 368 36 402 34L394 37C342 40 264 41 180 41C106 41 50 41 14 42L18 39Z"
        fill="#B69553"
        fillOpacity="0.42"
      />
      <circle cx="9" cy="14" r="1.4" fill="#B69553" fillOpacity="0.55" />
      <circle cx="28" cy="9" r="1.1" fill="#C8A763" fillOpacity="0.55" />
      <circle cx="384" cy="11" r="1.3" fill="#B69553" fillOpacity="0.55" />
      <circle cx="412" cy="18" r="1.5" fill="#C8A763" fillOpacity="0.6" />
      <circle cx="404" cy="36" r="1.2" fill="#B69553" fillOpacity="0.5" />
      <circle cx="372" cy="41" r="1.6" fill="#C8A763" fillOpacity="0.45" />
      <circle cx="32" cy="43" r="1.1" fill="#B69553" fillOpacity="0.45" />
    </svg>
  );
}

export function NavPaintStroke({
  active = false,
  className = "",
}: {
  active?: boolean;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 180 42"
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none transition-transform duration-300 ${className}`}
      aria-hidden="true"
    >
      <path
        d="M8 12C34 8 78 6 126 7C152 8 168 10 175 13L167 19L176 24L165 29L172 34C144 37 96 38 48 37C24 36 10 35 4 36L11 28L3 23L12 18L8 12Z"
        fillOpacity="0.94"
        className={`transition-colors duration-300 ${
          active
            ? "fill-[var(--color-gold)]"
            : "fill-[var(--color-charcoal)] group-hover:fill-[var(--color-gold)]"
        }`}
      />
      <path
        d="M16 17C50 12 100 11 146 13C159 14 166 15 169 17L161 22L166 27C136 30 88 31 42 30C24 30 14 28 9 28L15 22L9 19L16 17Z"
        fillOpacity="0.55"
        className={`transition-colors duration-300 ${
          active
            ? "fill-[#C8A763]"
            : "fill-[#252830] group-hover:fill-[#C8A763]"
        }`}
      />
      <path
        d="M12 36C48 34 96 34 144 35C158 35 167 34 173 33L168 36C142 38 92 39 44 39C24 39 12 39 7 38L12 36Z"
        className={`transition-all duration-300 ${
          active
            ? "fill-[var(--color-charcoal)] opacity-25"
            : "fill-[var(--color-gold)] opacity-45 group-hover:opacity-0"
        }`}
      />
    </svg>
  );
}

export function MeasurementTickBar({
  className = "",
  variant = "dark",
  leftLabel = "00.0°",
  centerLabel = "45.0° TRAJECTORY",
  rightLabel = "90.0°",
}: {
  className?: string;
  variant?: "dark" | "light";
  leftLabel?: string;
  centerLabel?: string;
  rightLabel?: string;
}) {
  const borderColor =
    variant === "light"
      ? "border-[var(--color-ivory)]/15 text-[var(--color-ivory)]/45"
      : "border-[var(--color-charcoal)]/15 text-[var(--color-charcoal)]/50";

  return (
    <div
      className={`pointer-events-none flex items-center justify-between border-t pt-2 font-mono text-[11px] tracking-[0.08em] select-none ${borderColor} ${className}`}
      aria-hidden="true"
    >
      <span>{leftLabel}</span>
      <span className="hidden sm:inline">{centerLabel}</span>
      <span>{rightLabel}</span>
    </div>
  );
}
