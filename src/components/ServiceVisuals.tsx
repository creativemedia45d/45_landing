"use client";

import React, { createContext, useContext } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import type { ServiceVisualKind } from "@/data/servicesContent";

/**
 * Illustrations for the /services page. Each one shows the kind of work a
 * service produces, built from site photography and simple interface
 * mock-ups. None of them depicts a real client project.
 */

const IMG_SIZES = "(max-width: 768px) 100vw, (max-width: 1280px) 45vw, 560px";

const CAPTIONS: Record<ServiceVisualKind, string> = {
  timeline: "Edit timeline",
  grade: "Log to graded",
  film: "Widescreen film frame",
  social: "Vertical formats",
  identity: "Identity system",
  storyboard: "Storyboard",
  production: "On set",
  motion: "Keyframed motion",
  website: "Business website",
  landing: "Campaign landing page",
  dashboard: "Web app dashboard",
  mobile: "Android & iOS screens",
  pipeline: "Build, test & release",
  stores: "Store submissions",
  workflow: "Workflow tooling",
  api: "Connected systems",
  maintenance: "Release log",
};

/**
 * "card" is the framed illustration used around the site. "plate" prints the
 * same illustration as a plate in the services book: square-cornered, with a
 * quiet shadow, and a caption that takes the page's ink colour.
 */
type VisualVariant = "card" | "plate";
const VariantContext = createContext<VisualVariant>("card");

function Frame({
  children,
  caption,
  tone = "dark",
}: {
  children: React.ReactNode;
  caption: string;
  tone?: "dark" | "light";
}) {
  const dark = tone === "dark";
  const plate = useContext(VariantContext) === "plate";
  return (
    <figure className="relative">
      <div
        className={`relative aspect-[4/3] w-full overflow-hidden border ${
          plate
            ? "rounded-[3px] shadow-[0_14px_30px_-18px_rgba(23,24,27,0.45)]"
            : "rounded-2xl shadow-[0_24px_60px_rgba(23,24,27,0.14)] transition-[border-color,box-shadow] duration-500 group-hover:border-[var(--color-gold)]/60 group-hover:shadow-[0_28px_70px_rgba(23,24,27,0.2)]"
        } ${
          dark
            ? "border-[var(--color-charcoal)]/20 bg-[#14161A]"
            : "border-[var(--color-charcoal)]/14 bg-[#F7EEE3]"
        }`}
      >
        {children}
      </div>
      <figcaption
        className={`mt-3 flex items-center justify-between font-mono tracking-[0.06em] ${
          plate ? "text-[10px] uppercase opacity-55" : "text-[11px] text-[var(--color-charcoal)]/55"
        }`}
      >
        <span>{caption}</span>
        <span>Illustration</span>
      </figcaption>
    </figure>
  );
}

function Photo({
  src,
  className = "",
  position = "object-center",
}: {
  src: string;
  className?: string;
  position?: string;
}) {
  return (
    <Image
      src={src}
      alt=""
      fill
      sizes={IMG_SIZES}
      className={`object-cover ${position} transition-transform duration-700 ease-out group-hover:scale-[1.04] ${className}`}
    />
  );
}

function Bar({ w, className = "bg-[var(--color-ivory)]/20" }: { w: string; className?: string }) {
  return <span className={`block h-1.5 rounded-full ${className}`} style={{ width: w }} />;
}

function BrowserChrome({ url, dark = false }: { url: string; dark?: boolean }) {
  return (
    <div
      className={`flex items-center gap-3 border-b px-3.5 py-2.5 ${
        dark ? "border-white/10 bg-[#1B1E24]" : "border-[var(--color-charcoal)]/10 bg-[#EFE4D6]"
      }`}
    >
      <span className="flex gap-1.5">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className={`h-2 w-2 rounded-full ${dark ? "bg-white/20" : "bg-[var(--color-charcoal)]/20"}`}
          />
        ))}
      </span>
      <span
        className={`flex-1 truncate rounded-md px-2.5 py-1 font-mono text-[10px] ${
          dark ? "bg-white/[0.06] text-white/50" : "bg-white/70 text-[var(--color-charcoal)]/55"
        }`}
      >
        {url}
      </span>
    </div>
  );
}

function PhoneShell({
  children,
  className = "",
  dark = true,
}: {
  children: React.ReactNode;
  className?: string;
  dark?: boolean;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-[22px] border-[3px] shadow-[0_18px_40px_rgba(0,0,0,0.35)] ${
        dark ? "border-[#2A2D34] bg-[#14161A]" : "border-[#2A2D34] bg-[#F7EEE3]"
      } ${className}`}
    >
      <span className="absolute left-1/2 top-1.5 z-20 h-1.5 w-10 -translate-x-1/2 rounded-full bg-black/60" />
      {children}
    </div>
  );
}

/* ───────────────────────── Creative media ───────────────────────── */

function TimelineVisual({ animate }: { animate: boolean }) {
  const v1 = ["18%", "12%", "24%", "9%", "20%"];
  const v2 = ["0%", "14%", "0%", "10%"];
  return (
    <Frame caption={CAPTIONS.timeline}>
      <div className="absolute inset-x-0 top-0 h-[60%]">
        <Photo src="/images/approach-03-create.jpg" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#14161A] via-transparent to-transparent" />
        <span className="absolute left-3 top-3 rounded bg-black/55 px-2 py-0.5 font-mono text-[10px] text-[var(--color-ivory)]/85">
          00:01:24:16
        </span>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-[40%] space-y-2 bg-[#14161A] px-4 py-3">
        <div className="relative flex h-4 gap-1">
          <span className="w-6 font-mono text-[9px] leading-4 text-white/40">V2</span>
          {v2.map((w, i) => (
            <span
              key={i}
              className={w === "0%" ? "" : "rounded-sm bg-[var(--color-technology-light)]/70"}
              style={{ width: w === "0%" ? "12%" : w }}
            />
          ))}
        </div>
        <div className="relative flex h-5 gap-1">
          <span className="w-6 font-mono text-[9px] leading-5 text-white/40">V1</span>
          {v1.map((w, i) => (
            <span
              key={i}
              className={`rounded-sm ${i === 2 ? "bg-[var(--color-gold)]" : "bg-[var(--color-ivory)]/35"}`}
              style={{ width: w }}
            />
          ))}
        </div>
        <div className="relative flex h-5 items-center gap-[3px]">
          <span className="w-6 font-mono text-[9px] text-white/40">A1</span>
          {Array.from({ length: 60 }).map((_, i) => (
            <span
              key={i}
              className="min-w-0 flex-1 rounded-full bg-[var(--color-gold)]/55"
              style={{ height: `${Math.round(25 + Math.abs(Math.sin(i * 0.9)) * 75)}%` }}
            />
          ))}
        </div>
        {/* The track spans the panel; moving it by a % of its own width is a GPU-only transform. */}
        <motion.div
          className="pointer-events-none absolute inset-x-0 bottom-2 top-2"
          initial={{ x: "52%" }}
          animate={animate ? { x: ["30%", "88%", "30%"] } : { x: "52%" }}
          transition={animate ? { duration: 9, repeat: Infinity, ease: "linear" } : { duration: 0.6 }}
        >
          <span className="absolute inset-y-0 left-0 w-[2px] bg-[var(--color-gold-bright)] shadow-[0_0_10px_rgba(200,167,99,0.8)]" />
        </motion.div>
      </div>
    </Frame>
  );
}

function GradeVisual() {
  return (
    <Frame caption={CAPTIONS.grade}>
      <Image
        src="/images/domain-creative-light.jpg"
        alt=""
        fill
        sizes={IMG_SIZES}
        className="object-cover [filter:saturate(0.15)_contrast(0.78)_brightness(1.12)]"
      />
      <div className="absolute inset-0 [clip-path:inset(0_0_0_50%)] transition-[clip-path] duration-700 ease-out group-hover:[clip-path:inset(0_0_0_28%)]">
        <Image
          src="/images/domain-creative-light.jpg"
          alt=""
          fill
          sizes={IMG_SIZES}
          className="object-cover [filter:saturate(1.15)_contrast(1.12)]"
        />
      </div>
      <span className="absolute bottom-0 top-0 left-1/2 w-[2px] bg-[var(--color-gold)] transition-[left] duration-700 ease-out group-hover:left-[28%]">
        <span className="absolute left-1/2 top-1/2 h-7 w-7 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[var(--color-gold)] bg-[#14161A]/80" />
      </span>
      <span className="absolute left-3 top-3 rounded bg-black/55 px-2 py-0.5 font-mono text-[10px] text-[var(--color-ivory)]/85">
        LOG
      </span>
      <span className="absolute right-3 top-3 rounded bg-[var(--color-gold)] px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--color-charcoal)]">
        GRADED
      </span>
      <div className="absolute bottom-3 right-3 flex h-12 items-end gap-1 rounded-md bg-black/55 px-2 py-1.5">
        {[55, 80, 65, 92, 70, 48].map((h, i) => (
          <span
            key={i}
            className="w-1.5 rounded-sm bg-gradient-to-t from-[var(--color-gold)] to-[var(--color-ivory)]/80"
            style={{ height: `${h}%` }}
          />
        ))}
      </div>
    </Frame>
  );
}

function FilmVisual() {
  return (
    <Frame caption={CAPTIONS.film}>
      <div className="absolute inset-x-0 top-1/2 aspect-[2.39/1] -translate-y-1/2 overflow-hidden">
        <Photo src="/images/work-creative-03.jpg" />
        {[
          "left-3 top-3 border-l-2 border-t-2",
          "right-3 top-3 border-r-2 border-t-2",
          "left-3 bottom-3 border-l-2 border-b-2",
          "right-3 bottom-3 border-r-2 border-b-2",
        ].map((pos) => (
          <span key={pos} className={`absolute h-5 w-5 border-[var(--color-gold)] ${pos}`} />
        ))}
      </div>
      <div className="absolute inset-x-0 top-0 flex items-center justify-between px-4 py-3 font-mono text-[10px] text-[var(--color-ivory)]/60">
        <span>SC 04 · TK 02</span>
        <span>2.39 : 1</span>
      </div>
      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between px-4 py-3 font-mono text-[10px] text-[var(--color-ivory)]/60">
        <span>Product reveal</span>
        <span className="text-[var(--color-gold-bright)]">00:00:12:08</span>
      </div>
    </Frame>
  );
}

function SocialVisual() {
  const phones = [
    { src: "/images/work-creative-02.jpg", cls: "translate-x-3 rotate-[-6deg] group-hover:-translate-x-1 group-hover:rotate-[-9deg]" },
    { src: "/images/hero-camera.jpg", cls: "z-10 -translate-y-1 scale-110" },
    { src: "/images/work-creative-01.jpg", cls: "-translate-x-3 rotate-[6deg] group-hover:translate-x-1 group-hover:rotate-[9deg]" },
  ];
  return (
    <Frame caption={CAPTIONS.social} tone="light">
      <div className="absolute inset-0 flex items-center justify-center gap-2 sm:gap-3">
        {phones.map((p, i) => (
          <PhoneShell
            key={p.src}
            className={`aspect-[9/16] w-[24%] transition-transform duration-500 ease-out ${p.cls}`}
          >
            <Image src={p.src} alt="" fill sizes="160px" className="object-cover" />
            <div className="absolute inset-x-2 top-3 z-10 flex gap-1">
              {[0, 1, 2].map((s) => (
                <span key={s} className="h-[2px] flex-1 rounded-full bg-white/35">
                  {s <= i && <span className="block h-full w-full rounded-full bg-white" />}
                </span>
              ))}
            </div>
            <div className="absolute inset-x-0 bottom-0 z-10 space-y-1 bg-gradient-to-t from-black/75 to-transparent p-2 pt-8">
              <Bar w="80%" className="bg-white/85" />
              <Bar w="55%" className="bg-white/50" />
            </div>
          </PhoneShell>
        ))}
      </div>
      <div className="absolute bottom-3 left-3 flex gap-1.5 font-mono text-[10px] text-[var(--color-charcoal)]/60">
        {["9:16", "1:1", "16:9"].map((r) => (
          <span key={r} className="rounded border border-[var(--color-charcoal)]/20 bg-white/60 px-1.5 py-0.5">
            {r}
          </span>
        ))}
      </div>
    </Frame>
  );
}

function IdentityVisual() {
  const swatches = ["#17181B", "#F3E5D5", "#B69553", "#48576D", "#A19FA9"];
  return (
    <Frame caption={CAPTIONS.identity} tone="light">
      <div className="absolute inset-0 grid grid-cols-5 grid-rows-4 gap-2.5 p-4 sm:p-5">
        <div className="col-span-3 row-span-3 flex items-center justify-center rounded-xl bg-[var(--color-charcoal)]">
          <div className="relative h-20 w-20 transition-transform duration-700 ease-out group-hover:rotate-45 sm:h-24 sm:w-24">
            <span className="absolute inset-0 rounded-full border-[6px] border-[var(--color-ivory)]" />
            <span className="absolute left-1/2 top-1/2 h-[6px] w-[118%] -translate-x-1/2 -translate-y-1/2 rotate-[-45deg] bg-[var(--color-gold)]" />
          </div>
        </div>
        <div className="col-span-2 row-span-2 flex flex-col justify-between rounded-xl border border-[var(--color-charcoal)]/12 bg-white/70 p-3">
          <span className="font-display text-4xl font-extrabold leading-none text-[var(--color-charcoal)]">Aa</span>
          <div className="space-y-1">
            <Bar w="85%" className="bg-[var(--color-charcoal)]/70" />
            <Bar w="60%" className="bg-[var(--color-charcoal)]/30" />
          </div>
        </div>
        <div className="col-span-2 row-span-1 flex flex-col justify-center gap-1.5 rounded-xl border border-[var(--color-charcoal)]/12 bg-white/70 px-3">
          <span className="font-mono text-[9px] tracking-[0.08em] text-[var(--color-charcoal)]/50">YOUR BRAND</span>
          <Bar w="70%" className="bg-[var(--color-gold)]" />
        </div>
        <div className="col-span-5 row-span-1 grid grid-cols-5 gap-2.5">
          {swatches.map((c) => (
            <span
              key={c}
              className="rounded-lg border border-[var(--color-charcoal)]/12 transition-transform duration-300 group-hover:-translate-y-1"
              style={{ backgroundColor: c }}
            />
          ))}
        </div>
      </div>
    </Frame>
  );
}

function StoryboardVisual() {
  const frames = [
    { label: "01 Wide", src: "/images/approach-02-shape.jpg" },
    { label: "02 Detail", src: null },
    { label: "03 Product", src: "/images/work-creative-03.jpg" },
    { label: "04 Move", src: null },
    { label: "05 Reveal", src: "/images/work-creative-02.jpg" },
    { label: "06 End card", src: null },
  ];
  return (
    <Frame caption={CAPTIONS.storyboard} tone="light">
      <div className="absolute inset-0 grid grid-cols-3 grid-rows-2 gap-2.5 p-4 sm:p-5">
        {frames.map((f, i) => (
          <div key={f.label} className="flex flex-col gap-1.5">
            <div
              className="relative flex-1 overflow-hidden rounded-md border border-[var(--color-charcoal)]/18 bg-white/70 transition-transform duration-500 group-hover:-translate-y-0.5"
              style={{ transitionDelay: `${i * 40}ms` }}
            >
              {f.src ? (
                <Image src={f.src} alt="" fill sizes="180px" className="object-cover [filter:grayscale(0.85)_contrast(1.05)]" />
              ) : (
                <svg viewBox="0 0 120 80" className="absolute inset-0 h-full w-full" preserveAspectRatio="none" aria-hidden="true">
                  <line x1="0" y1="58" x2="120" y2="52" stroke="#17181B" strokeOpacity="0.35" strokeWidth="1" />
                  <circle cx={i === 1 ? 62 : 40} cy="34" r="12" fill="none" stroke="#17181B" strokeOpacity="0.45" strokeWidth="1.2" />
                  <path d={i === 3 ? "M20 70 L100 22" : "M70 64 L92 30 L110 64"} fill="none" stroke="#B69553" strokeWidth="1.4" />
                </svg>
              )}
            </div>
            <span className="font-mono text-[9px] tracking-[0.04em] text-[var(--color-charcoal)]/60">{f.label}</span>
          </div>
        ))}
      </div>
    </Frame>
  );
}

function ProductionVisual({ animate }: { animate: boolean }) {
  return (
    <Frame caption={CAPTIONS.production}>
      <Photo src="/images/domain-creative.jpg" position="object-[50%_35%]" />
      <div className="absolute inset-4 border border-white/25" />
      <span className="absolute left-1/2 top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2">
        <span className="absolute left-1/2 top-0 h-full w-px bg-white/50" />
        <span className="absolute left-0 top-1/2 h-px w-full bg-white/50" />
      </span>
      <div className="absolute left-6 top-6 flex items-center gap-2 rounded bg-black/55 px-2 py-1 font-mono text-[10px] text-[var(--color-ivory)]">
        <motion.span
          className="h-2 w-2 rounded-full bg-[var(--color-gold-bright)]"
          animate={animate ? { opacity: [1, 0.25, 1] } : { opacity: 1 }}
          transition={animate ? { duration: 1.4, repeat: Infinity } : { duration: 0.3 }}
        />
        REC
      </div>
      <span className="absolute right-6 top-6 rounded bg-black/55 px-2 py-1 font-mono text-[10px] text-[var(--color-ivory)]/85">
        4K · 25p
      </span>
      <span className="absolute bottom-6 left-6 rounded bg-black/55 px-2 py-1 font-mono text-[10px] text-[var(--color-ivory)]/85">
        ISO 800 · 180°
      </span>
    </Frame>
  );
}

function MotionVisual({ animate }: { animate: boolean }) {
  const loop = animate
    ? { duration: 4.5, repeat: Infinity, ease: "easeInOut" as const }
    : { duration: 0.6 };
  return (
    <Frame caption={CAPTIONS.motion}>
      <div className="absolute inset-0 architectural-grid-dark opacity-70" />
      <svg viewBox="0 0 400 300" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <path
          d="M30 230 C 120 230, 150 70, 230 70 S 330 160, 370 120"
          fill="none"
          stroke="#B69553"
          strokeWidth="2"
          strokeDasharray="5 6"
        />
        {[
          [30, 230],
          [230, 70],
          [370, 120],
        ].map(([x, y]) => (
          <rect key={`${x}-${y}`} x={x - 6} y={y - 6} width="12" height="12" transform={`rotate(45 ${x} ${y})`} fill="#14161A" stroke="#C8A763" strokeWidth="2" />
        ))}
      </svg>
      <motion.div
        className="absolute left-[12%] top-[28%] h-14 w-14 rounded-full border-2 border-[var(--color-ivory)]/80"
        animate={animate ? { x: [0, 120, 0], scale: [1, 0.7, 1] } : { x: 0, scale: 1 }}
        transition={loop}
      />
      <motion.div
        className="absolute right-[14%] top-[44%] h-12 w-12 rounded-md bg-[var(--color-gold)]/85"
        animate={animate ? { rotate: [0, 90, 0], y: [0, -24, 0] } : { rotate: 0, y: 0 }}
        transition={loop}
      />
      <div className="absolute inset-x-0 bottom-0 space-y-1.5 bg-[#101216]/90 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="w-12 font-mono text-[9px] text-white/40">Position</span>
          <span className="relative h-1 flex-1 rounded-full bg-white/10">
            {[8, 46, 82].map((l) => (
              <span key={l} className="absolute top-1/2 h-2 w-2 -translate-y-1/2 rotate-45 bg-[var(--color-gold)]" style={{ left: `${l}%` }} />
            ))}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-12 font-mono text-[9px] text-white/40">Opacity</span>
          <span className="relative h-1 flex-1 rounded-full bg-white/10">
            {[20, 64].map((l) => (
              <span key={l} className="absolute top-1/2 h-2 w-2 -translate-y-1/2 rotate-45 bg-[var(--color-ivory)]/70" style={{ left: `${l}%` }} />
            ))}
          </span>
        </div>
      </div>
    </Frame>
  );
}

/* ─────────────────────── Technology solutions ─────────────────────── */

function WebsiteVisual() {
  return (
    <Frame caption={CAPTIONS.website} tone="light">
      <div className="absolute inset-3 sm:inset-4 flex flex-col overflow-hidden rounded-xl border border-[var(--color-charcoal)]/14 bg-white shadow-[0_12px_30px_rgba(23,24,27,0.12)] transition-transform duration-500 group-hover:-translate-y-1">
        <BrowserChrome url="yourbusiness.com" />
        <div className="relative h-[52%] overflow-hidden">
          <Photo src="/images/about-studio.jpg" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/65 to-transparent" />
          <div className="absolute left-4 top-3 flex w-[90%] items-center justify-between">
            <Bar w="18%" className="bg-white/90" />
            <span className="flex gap-2">
              {[0, 1, 2].map((i) => (
                <span key={i} className="h-1 w-6 rounded-full bg-white/60" />
              ))}
            </span>
          </div>
          <div className="absolute bottom-4 left-4 w-1/2 space-y-1.5">
            <span className="block h-2.5 w-[90%] rounded-full bg-white" />
            <span className="block h-2.5 w-[65%] rounded-full bg-white" />
            <span className="mt-2 inline-block h-4 w-16 rounded bg-[var(--color-gold)]" />
          </div>
        </div>
        <div className="grid flex-1 grid-cols-3 gap-3 p-4">
          {[0, 1, 2].map((i) => (
            <div key={i} className="space-y-1.5">
              <span className="block h-6 w-6 rounded-md bg-[var(--color-gold)]/25" />
              <Bar w="80%" className="bg-[var(--color-charcoal)]/60" />
              <Bar w="95%" className="bg-[var(--color-charcoal)]/18" />
              <Bar w="70%" className="bg-[var(--color-charcoal)]/18" />
            </div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

function LandingVisual() {
  return (
    <Frame caption={CAPTIONS.landing} tone="light">
      <div className="absolute inset-3 sm:inset-4 flex flex-col overflow-hidden rounded-xl border border-[var(--color-charcoal)]/14 bg-[#FBF6EF] shadow-[0_12px_30px_rgba(23,24,27,0.12)]">
        <BrowserChrome url="yourbusiness.com/launch" />
        <div className="grid flex-1 grid-cols-5 gap-4 p-4 sm:p-5">
          <div className="col-span-3 flex flex-col justify-center gap-2">
            <span className="font-mono text-[9px] tracking-[0.1em] text-[#8A6D32]">NEW LAUNCH</span>
            <span className="block h-3 w-[95%] rounded-full bg-[var(--color-charcoal)]" />
            <span className="block h-3 w-[70%] rounded-full bg-[var(--color-charcoal)]" />
            <Bar w="90%" className="mt-1 bg-[var(--color-charcoal)]/20" />
            <Bar w="75%" className="bg-[var(--color-charcoal)]/20" />
            <span className="mt-2 inline-flex h-6 w-24 items-center justify-center rounded-md bg-[var(--color-gold)] font-mono text-[9px] font-semibold text-[var(--color-charcoal)] transition-transform duration-300 group-hover:scale-105">
              GET STARTED
            </span>
          </div>
          <div className="col-span-2 flex flex-col justify-center gap-2 rounded-lg border border-[var(--color-charcoal)]/12 bg-white p-3">
            {["Name", "Email", "Company"].map((f) => (
              <div key={f}>
                <span className="font-mono text-[8px] text-[var(--color-charcoal)]/50">{f}</span>
                <span className="mt-0.5 block h-4 rounded border border-[var(--color-charcoal)]/15 bg-[#FBF6EF]" />
              </div>
            ))}
            <span className="mt-1 block h-5 rounded bg-[var(--color-charcoal)]" />
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3 border-t border-[var(--color-charcoal)]/10 px-4 py-3 sm:px-5">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex items-center gap-2">
              <Check className="h-3 w-3 flex-shrink-0 text-[var(--color-gold)]" />
              <Bar w="80%" className="bg-[var(--color-charcoal)]/25" />
            </div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

function DashboardVisual() {
  const bars = [42, 64, 50, 78, 60, 88, 72];
  return (
    <Frame caption={CAPTIONS.dashboard}>
      <div className="absolute inset-3 sm:inset-4 flex overflow-hidden rounded-xl border border-white/10 bg-[#181B21]">
        <div className="hidden w-[22%] flex-col gap-2.5 border-r border-white/10 p-3 sm:flex">
          <span className="mb-1 block h-4 w-4 rounded bg-[var(--color-gold)]" />
          {[70, 55, 80, 60, 50].map((w, i) => (
            <span key={i} className={`block h-1.5 rounded-full ${i === 0 ? "bg-[var(--color-gold)]/80" : "bg-white/20"}`} style={{ width: `${w}%` }} />
          ))}
        </div>
        <div className="flex flex-1 flex-col gap-3 p-3 sm:p-4">
          <div className="grid grid-cols-3 gap-2">
            {["Bookings", "Customers", "Revenue"].map((k) => (
              <div key={k} className="rounded-lg border border-white/10 bg-white/[0.04] p-2">
                <span className="block truncate font-mono text-[8px] text-white/45">{k}</span>
                <span className="mt-1.5 block h-2 w-3/5 rounded-full bg-[var(--color-ivory)]/75" />
              </div>
            ))}
          </div>
          <div className="flex flex-1 items-end gap-2 rounded-lg border border-white/10 bg-white/[0.03] p-3">
            {bars.map((h, i) => (
              <span
                key={i}
                className={`flex-1 origin-bottom rounded-t transition-transform duration-500 ease-out group-hover:scale-y-110 ${
                  i === 5 ? "bg-[var(--color-gold)]" : "bg-[var(--color-technology-light)]/80"
                }`}
                style={{ height: `${h}%`, transitionDelay: `${i * 35}ms` }}
              />
            ))}
          </div>
          <div className="space-y-1.5">
            {[0, 1].map((r) => (
              <div key={r} className="flex items-center gap-2 rounded-md bg-white/[0.03] px-2 py-1.5">
                <span className="h-3 w-3 rounded-full bg-white/20" />
                <Bar w="30%" className="bg-white/35" />
                <span className="ml-auto rounded bg-[var(--color-gold)]/20 px-1.5 font-mono text-[8px] text-[var(--color-gold-bright)]">
                  {r === 0 ? "Confirmed" : "Pending"}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Frame>
  );
}

function MobileVisual() {
  return (
    <Frame caption={CAPTIONS.mobile} tone="light">
      <div className="absolute inset-0 flex items-center justify-center gap-5 sm:gap-7">
        <PhoneShell className="aspect-[9/19] w-[27%] -rotate-3 transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:-rotate-6">
          <div className="flex h-full flex-col gap-2 p-2.5 pt-6">
            <div className="flex items-center justify-between">
              <Bar w="40%" className="bg-white/80" />
              <span className="h-4 w-4 rounded-full bg-white/20" />
            </div>
            <div className="relative h-[30%] overflow-hidden rounded-lg">
              <Image src="/images/hero-laptop.jpg" alt="" fill sizes="140px" className="object-cover" />
            </div>
            {[0, 1, 2].map((i) => (
              <div key={i} className="flex items-center gap-1.5 rounded-md bg-white/[0.06] p-1.5">
                <span className="h-4 w-4 rounded bg-[var(--color-gold)]/70" />
                <span className="flex-1 space-y-1">
                  <Bar w="70%" className="bg-white/60" />
                  <Bar w="45%" className="bg-white/25" />
                </span>
              </div>
            ))}
            <div className="mt-auto flex justify-around border-t border-white/10 pt-1.5">
              {[0, 1, 2, 3].map((i) => (
                <span key={i} className={`h-2.5 w-2.5 rounded-sm ${i === 0 ? "bg-[var(--color-gold)]" : "bg-white/25"}`} />
              ))}
            </div>
          </div>
        </PhoneShell>
        <PhoneShell dark={false} className="aspect-[9/19] w-[27%] rotate-3 transition-transform duration-500 group-hover:translate-y-1.5 group-hover:rotate-6">
          <div className="flex h-full flex-col gap-2 p-2.5 pt-6">
            <span className="font-mono text-[8px] text-[var(--color-charcoal)]/55">Book a time</span>
            <div className="grid grid-cols-7 gap-[3px]">
              {Array.from({ length: 28 }).map((_, i) => (
                <span
                  key={i}
                  className={`aspect-square rounded-[3px] ${
                    i === 17 ? "bg-[var(--color-gold)]" : i % 6 === 0 ? "bg-[var(--color-charcoal)]/8" : "bg-[var(--color-charcoal)]/15"
                  }`}
                />
              ))}
            </div>
            {["10:00", "11:30", "14:00"].map((t, i) => (
              <span
                key={t}
                className={`rounded-md border px-1.5 py-1 font-mono text-[8px] ${
                  i === 1
                    ? "border-[var(--color-gold)] bg-[var(--color-gold)]/15 text-[var(--color-charcoal)]"
                    : "border-[var(--color-charcoal)]/15 text-[var(--color-charcoal)]/60"
                }`}
              >
                {t}
              </span>
            ))}
            <span className="mt-auto block h-5 rounded-md bg-[var(--color-charcoal)]" />
          </div>
        </PhoneShell>
      </div>
      <div className="absolute bottom-3 left-3 flex gap-1.5 font-mono text-[10px] text-[var(--color-charcoal)]/60">
        {["Android", "iOS"].map((p) => (
          <span key={p} className="rounded border border-[var(--color-charcoal)]/20 bg-white/60 px-1.5 py-0.5">
            {p}
          </span>
        ))}
      </div>
    </Frame>
  );
}

function PipelineVisual({ animate }: { animate: boolean }) {
  const stages = ["Build", "Test", "Review", "Release"];
  const log = [
    { mark: "✓", text: "build completed · android + ios", tone: "text-[var(--color-ivory)]/75" },
    { mark: "✓", text: "unit and integration tests passed", tone: "text-[var(--color-ivory)]/75" },
    { mark: "✓", text: "device checks · phones and tablets", tone: "text-[var(--color-ivory)]/75" },
    { mark: "→", text: "promoting staging build to release", tone: "text-[var(--color-gold-bright)]" },
  ];
  return (
    <Frame caption={CAPTIONS.pipeline}>
      <div className="absolute inset-0 flex flex-col justify-center gap-6 p-5 sm:p-7">
        <div className="relative flex items-center justify-between">
          <span className="absolute left-4 right-4 top-1/2 h-[2px] -translate-y-1/2 bg-white/12" />
          <motion.span
            className="absolute left-4 top-1/2 h-[2px] -translate-y-1/2 origin-left bg-[var(--color-gold)]"
            style={{ right: "1rem" }}
            initial={{ scaleX: 0.7 }}
            animate={animate ? { scaleX: [0, 0.7, 0.7, 0] } : { scaleX: 0.7 }}
            transition={animate ? { duration: 6, repeat: Infinity, times: [0, 0.5, 0.9, 1] } : { duration: 0.4 }}
          />
          {stages.map((s, i) => (
            <div key={s} className="relative z-10 flex flex-col items-center gap-2">
              <span
                className={`flex h-9 w-9 items-center justify-center rounded-full border-2 ${
                  i < 3
                    ? "border-[var(--color-gold)] bg-[var(--color-gold)] text-[var(--color-charcoal)]"
                    : "border-[var(--color-gold)] bg-[#14161A] text-[var(--color-gold)]"
                }`}
              >
                {i < 3 ? <Check className="h-4 w-4" /> : <span className="h-2 w-2 rounded-full bg-[var(--color-gold)]" />}
              </span>
              <span className="font-mono text-[10px] text-[var(--color-ivory)]/70">{s}</span>
            </div>
          ))}
        </div>
        <div className="space-y-1.5 rounded-lg border border-white/10 bg-black/35 p-3 font-mono text-[10px] sm:text-[11px]">
          {log.map((l) => (
            <p key={l.text} className={l.tone}>
              <span className="mr-2 text-[var(--color-gold)]">{l.mark}</span>
              {l.text}
            </p>
          ))}
        </div>
      </div>
    </Frame>
  );
}

function StoresVisual() {
  const stores = ["Google Play", "App Store"];
  const checks = ["Store listing", "Screenshots", "Privacy details", "Submitted for review"];
  return (
    <Frame caption={CAPTIONS.stores} tone="light">
      <div className="absolute inset-0 grid grid-cols-2 gap-3 p-4 sm:gap-4 sm:p-5">
        {stores.map((s, si) => (
          <div
            key={s}
            className="flex flex-col rounded-xl border border-[var(--color-charcoal)]/14 bg-white/80 p-3 transition-transform duration-500 group-hover:-translate-y-1"
            style={{ transitionDelay: `${si * 80}ms` }}
          >
            <span className="font-mono text-[9px] tracking-[0.08em] text-[#8A6D32]">{s.toUpperCase()}</span>
            <div className="mt-2 flex items-center gap-2">
              <span className="h-8 w-8 flex-shrink-0 rounded-lg bg-[var(--color-charcoal)]">
                <span className="m-2 block h-4 w-4 rotate-45 rounded-sm border-2 border-[var(--color-gold)]" />
              </span>
              <span className="flex-1 space-y-1">
                <Bar w="75%" className="bg-[var(--color-charcoal)]/70" />
                <Bar w="50%" className="bg-[var(--color-charcoal)]/25" />
              </span>
            </div>
            <div className="mt-2.5 grid grid-cols-3 gap-1">
              {[0, 1, 2].map((i) => (
                <span key={i} className="aspect-[9/16] rounded bg-[var(--color-charcoal)]/12" />
              ))}
            </div>
            <ul className="mt-2.5 space-y-1">
              {checks.map((c) => (
                <li key={c} className="flex items-center gap-1.5 font-mono text-[8px] sm:text-[9px] text-[var(--color-charcoal)]/70">
                  <Check className="h-2.5 w-2.5 flex-shrink-0 text-[var(--color-gold)]" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Frame>
  );
}

function WorkflowVisual() {
  const steps = ["Request", "Approve", "Invoice", "Report"];
  return (
    <Frame caption={CAPTIONS.workflow}>
      <Photo src="/images/domain-tech-light.jpg" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#14161A]/85 via-[#14161A]/15 to-transparent" />
      <div className="absolute inset-x-4 bottom-4 rounded-xl border border-white/15 bg-[#14161A]/80 p-3 backdrop-blur-sm">
        <span className="font-mono text-[9px] tracking-[0.08em] text-[var(--color-gold-bright)]">AUTOMATED WORKFLOW</span>
        <div className="mt-2 flex items-center gap-1.5">
          {steps.map((s, i) => (
            <React.Fragment key={s}>
              <span
                className={`rounded-md border px-2 py-1 font-mono text-[9px] sm:text-[10px] transition-colors duration-500 ${
                  i === 1
                    ? "border-[var(--color-gold)] bg-[var(--color-gold)] text-[var(--color-charcoal)]"
                    : "border-white/20 text-[var(--color-ivory)]/80 group-hover:border-[var(--color-gold)]/60"
                }`}
              >
                {s}
              </span>
              {i < steps.length - 1 && <span className="h-px flex-1 bg-white/25" />}
            </React.Fragment>
          ))}
        </div>
      </div>
    </Frame>
  );
}

function ApiVisual({ animate }: { animate: boolean }) {
  const nodes = [
    { label: "Website", x: 88, y: 62 },
    { label: "Mobile app", x: 312, y: 62 },
    { label: "CRM", x: 60, y: 150 },
    { label: "Payments", x: 340, y: 150 },
    { label: "Email", x: 88, y: 238 },
    { label: "Analytics", x: 312, y: 238 },
  ];
  return (
    <Frame caption={CAPTIONS.api}>
      <div className="absolute inset-0 architectural-grid-dark opacity-60" />
      <svg viewBox="0 0 400 300" className="absolute inset-0 h-full w-full" aria-hidden="true">
        {nodes.map((n) => (
          <motion.line
            key={n.label}
            x1={200}
            y1={150}
            x2={n.x}
            y2={n.y}
            stroke="#B69553"
            strokeOpacity="0.7"
            strokeWidth="1.5"
            strokeDasharray="4 6"
            animate={animate ? { strokeDashoffset: [0, -40] } : { strokeDashoffset: 0 }}
            transition={animate ? { duration: 2.2, repeat: Infinity, ease: "linear" } : { duration: 0 }}
          />
        ))}
        {nodes.map((n) => (
          <g key={`${n.label}-node`}>
            <rect x={n.x - 38} y={n.y - 13} width="76" height="26" rx="6" fill="#1B1E24" stroke="rgba(243,229,213,0.25)" />
            <text x={n.x} y={n.y + 4} textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10" fill="rgba(243,229,213,0.8)">
              {n.label}
            </text>
          </g>
        ))}
        <rect x="140" y="128" width="120" height="44" rx="10" fill="#B69553" />
        <text x="200" y="146" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#17181B">
          API
        </text>
        <text x="200" y="161" textAnchor="middle" fontFamily="Manrope, sans-serif" fontWeight="700" fontSize="11" fill="#17181B">
          Your platform
        </text>
      </svg>
    </Frame>
  );
}

function MaintenanceVisual({ animate }: { animate: boolean }) {
  const releases = [
    { v: "v2.4.1", note: "Security updates" },
    { v: "v2.4.0", note: "Faster page loads" },
    { v: "v2.3.9", note: "Checkout bug fixed" },
  ];
  return (
    <Frame caption={CAPTIONS.maintenance}>
      <Photo src="/images/hero-laptop.jpg" className="opacity-60" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#14161A]/90 via-[#14161A]/40 to-transparent" />
      <div className="absolute left-4 top-1/2 w-[62%] max-w-[300px] -translate-y-1/2 rounded-xl border border-white/15 bg-[#14161A]/85 p-3.5 backdrop-blur-sm sm:left-6">
        <div className="flex items-center gap-2 border-b border-white/10 pb-2.5">
          <motion.span
            className="h-2 w-2 rounded-full bg-[var(--color-gold-bright)]"
            animate={animate ? { opacity: [1, 0.3, 1] } : { opacity: 1 }}
            transition={animate ? { duration: 2, repeat: Infinity } : { duration: 0.3 }}
          />
          <span className="font-mono text-[10px] text-[var(--color-ivory)]/85">Monitoring active</span>
        </div>
        <ul className="mt-2.5 space-y-2">
          {releases.map((r, i) => (
            <li key={r.v} className="flex items-center gap-2.5 transition-transform duration-500 group-hover:translate-x-1" style={{ transitionDelay: `${i * 60}ms` }}>
              <span className="rounded bg-[var(--color-gold)]/20 px-1.5 py-0.5 font-mono text-[9px] text-[var(--color-gold-bright)]">{r.v}</span>
              <span className="text-[11px] text-[var(--color-ivory)]/80">{r.note}</span>
            </li>
          ))}
        </ul>
      </div>
    </Frame>
  );
}

export function ServiceVisual({
  kind,
  animate,
  variant = "card",
}: {
  kind: ServiceVisualKind;
  animate: boolean;
  variant?: VisualVariant;
}) {
  return (
    <VariantContext.Provider value={variant}>
      <VisualFor kind={kind} animate={animate} />
    </VariantContext.Provider>
  );
}

function VisualFor({ kind, animate }: { kind: ServiceVisualKind; animate: boolean }) {
  switch (kind) {
    case "timeline":
      return <TimelineVisual animate={animate} />;
    case "grade":
      return <GradeVisual />;
    case "film":
      return <FilmVisual />;
    case "social":
      return <SocialVisual />;
    case "identity":
      return <IdentityVisual />;
    case "storyboard":
      return <StoryboardVisual />;
    case "production":
      return <ProductionVisual animate={animate} />;
    case "motion":
      return <MotionVisual animate={animate} />;
    case "website":
      return <WebsiteVisual />;
    case "landing":
      return <LandingVisual />;
    case "dashboard":
      return <DashboardVisual />;
    case "mobile":
      return <MobileVisual />;
    case "pipeline":
      return <PipelineVisual animate={animate} />;
    case "stores":
      return <StoresVisual />;
    case "workflow":
      return <WorkflowVisual />;
    case "api":
      return <ApiVisual animate={animate} />;
    case "maintenance":
      return <MaintenanceVisual animate={animate} />;
  }
}
