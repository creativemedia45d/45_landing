"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Clapperboard,
  Lock,
  MoveHorizontal,
  Palette,
  Pause,
  Play,
  RotateCcw,
  Scissors,
  Shuffle,
  Sparkles,
  Unlock,
} from "lucide-react";
import { AnimationProvider, useSite } from "./AnimationProvider";
import { BackButton } from "./BackButton";
import { Footer } from "./Footer";
import { InteractiveModals } from "./InteractiveModals";
import { CrosshairMarker } from "./TechnicalOverlay";

const EDIT_SHOTS = [
  {
    src: "/images/about-studio.jpg",
    label: "Studio Floor",
    alt: "45° studio production table in natural daylight",
  },
  {
    src: "/images/work-creative-01.jpg",
    label: "Camera Setup",
    alt: "Cinema camera production close-up",
  },
  {
    src: "/images/approach-03-create.jpg",
    label: "Live Edit",
    alt: "Creative crew checking takes on monitor",
  },
  {
    src: "/images/work-creative-02.jpg",
    label: "Clean Architecture",
    alt: "Structured modern editorial shot",
  },
];

const PACING_OPTIONS = [
  { id: "slow", label: "Slow Mood", ms: 2200, vibe: "Calm, story-led brand pacing" },
  { id: "clean", label: "Balanced", ms: 1200, vibe: "Clear rhythm for product stories" },
  { id: "fast", label: "Fast Cuts", ms: 520, vibe: "Quick energy for launch teasers" },
] as const;

const FRAMING_OPTIONS = [
  { id: "wide", label: "Wide View", transformClass: "scale-100 rotate-0" },
  { id: "tight", label: "Close Focus", transformClass: "scale-125 rotate-0" },
  { id: "tilt", label: "45° Angle", transformClass: "scale-115 -rotate-3" },
] as const;

const GRADE_MOODS = [
  {
    id: "cinema",
    label: "Warm Cinema",
    filter: "sepia(36%) contrast(116%) saturate(92%)",
  },
  {
    id: "golden",
    label: "Golden Hour",
    filter: "sepia(48%) brightness(106%) contrast(108%) saturate(122%)",
  },
  {
    id: "tech",
    label: "Cool Slate",
    filter: "hue-rotate(188deg) saturate(68%) contrast(114%)",
  },
  {
    id: "noir",
    label: "Monochrome",
    filter: "grayscale(92%) contrast(132%) brightness(96%)",
  },
] as const;

const PLANNER_INDUSTRIES = [
  "Coffee Brand",
  "EV Startup",
  "Architecture Firm",
  "Fitness Studio",
  "Boutique Hotel",
  "Tech Company",
];

const PLANNER_CREATIVE = [
  "Launch Film",
  "Short-Form Videos",
  "Product Showcase",
  "Brand Visuals",
];

const PLANNER_TECH = [
  "Custom Website",
  "Booking Web App",
  "Client Portal",
  "Business Dashboard",
];

interface PhysicsShape {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  kind: "diamond" | "circle";
  angle: number;
  spin: number;
}

function createPhysicsShape(x: number, y: number): PhysicsShape {
  const colors = ["#B69553", "#F3E5D5", "#546783", "#DFD5CC"];
  return {
    x,
    y,
    vx: (Math.random() - 0.5) * 3.5,
    vy: (Math.random() - 0.5) * 2.5,
    size: 11 + Math.random() * 12,
    color: colors[Math.floor(Math.random() * colors.length)],
    kind: Math.random() > 0.45 ? "diamond" : "circle",
    angle: Math.random() * Math.PI,
    spin: (Math.random() - 0.5) * 0.04,
  };
}

function buildInitialShapes(width: number, height: number): PhysicsShape[] {
  const initial: PhysicsShape[] = [];
  for (let i = 0; i < 8; i++) {
    initial.push(
      createPhysicsShape(
        60 + Math.random() * Math.max(100, width - 120),
        50 + Math.random() * Math.max(80, height - 100)
      )
    );
  }
  return initial;
}

function EditingShowcase({ reducedMotion }: { reducedMotion: boolean }) {
  const [shotIndex, setShotIndex] = useState(0);
  const [pacingId, setPacingId] = useState<(typeof PACING_OPTIONS)[number]["id"]>("clean");
  const [framingId, setFramingId] = useState<(typeof FRAMING_OPTIONS)[number]["id"]>("wide");
  const [autoCut, setAutoCut] = useState(!reducedMotion);

  const pacing = PACING_OPTIONS.find((p) => p.id === pacingId) ?? PACING_OPTIONS[1];
  const framing = FRAMING_OPTIONS.find((f) => f.id === framingId) ?? FRAMING_OPTIONS[0];
  const currentShot = EDIT_SHOTS[shotIndex];

  useEffect(() => {
    if (!autoCut || reducedMotion) return;
    const id = window.setInterval(() => {
      setShotIndex((prev) => (prev + 1) % EDIT_SHOTS.length);
    }, pacing.ms);
    return () => window.clearInterval(id);
  }, [autoCut, pacing.ms, reducedMotion]);

  return (
    <article
      id="interactive-editing"
      className="rounded-2xl border border-[var(--color-ivory)]/12 bg-[#14171D] p-5 sm:p-7"
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Clapperboard className="h-4 w-4 text-[var(--color-gold)]" />
          <div>
            <span className="block font-mono text-[11px] text-[var(--color-gold-bright)]">
              01 · Video Editing &amp; Pacing
            </span>
            <h2 className="font-display text-lg sm:text-xl font-bold uppercase tracking-[-0.015em] text-[var(--color-ivory)]">
              STORY PACE &amp; FRAMING
            </h2>
          </div>
        </div>

        <span className="font-mono text-xs text-[var(--color-ivory)]/60">
          {pacing.vibe}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-7 flex flex-col gap-3">
          <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden bg-[#0B0D10]">
            <Image
              src={currentShot.src}
              alt={currentShot.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 560px"
              className={`object-cover transition-all duration-500 ease-out ${framing.transformClass}`}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0D10]/70 via-transparent to-[#0B0D10]/25" />

            <div className="relative z-10 flex h-full flex-col justify-between p-4">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-[#0E1014]/75 backdrop-blur-sm px-3 py-1 font-mono text-[11px] text-[var(--color-ivory)]">
                  Shot 0{shotIndex + 1} · {currentShot.label}
                </span>
                <button
                  type="button"
                  onClick={() => setAutoCut((prev) => !prev)}
                  aria-label={autoCut ? "Pause preview" : "Play preview"}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#0E1014]/75 text-[var(--color-ivory)] hover:text-[var(--color-gold)] transition-colors cursor-pointer"
                >
                  {autoCut ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                </button>
              </div>

              <p className="font-mono text-xs text-[var(--color-gold-bright)]">
                {framing.label}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-2">
            {EDIT_SHOTS.map((shot, i) => (
              <button
                key={shot.label}
                type="button"
                onClick={() => setShotIndex(i)}
                className={`group relative rounded-lg overflow-hidden text-left transition-all cursor-pointer ${
                  shotIndex === i
                    ? "ring-2 ring-[var(--color-gold)]"
                    : "opacity-65 hover:opacity-100"
                }`}
              >
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    fill
                    sizes="140px"
                    className="object-cover"
                  />
                </div>
                <span className="block bg-[#0E1014] px-2 py-1 font-mono text-[10px] text-[var(--color-ivory)]/80 truncate">
                  {shot.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col justify-between gap-4 rounded-xl bg-[#0E1014] p-4 sm:p-5">
          <div className="space-y-4">
            <div>
              <span className="block font-mono text-xs text-[var(--color-ivory)]/65 mb-2">
                Editing Speed
              </span>
              <div className="grid grid-cols-3 gap-2">
                {PACING_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPacingId(opt.id)}
                    className={`rounded-lg px-2 py-2 text-xs font-medium transition-colors cursor-pointer ${
                      pacingId === opt.id
                        ? "bg-[var(--color-gold)] text-[var(--color-charcoal)] font-semibold"
                        : "bg-white/[0.06] text-[var(--color-ivory)]/80 hover:bg-white/[0.12]"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="block font-mono text-xs text-[var(--color-ivory)]/65 mb-2">
                Camera Framing
              </span>
              <div className="grid grid-cols-3 gap-2">
                {FRAMING_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setFramingId(opt.id)}
                    className={`rounded-lg px-2 py-2 text-xs font-medium transition-colors cursor-pointer ${
                      framingId === opt.id
                        ? "bg-[var(--color-ivory)] text-[var(--color-charcoal)] font-semibold"
                        : "bg-white/[0.06] text-[var(--color-ivory)]/80 hover:bg-white/[0.12]"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShotIndex((prev) => (prev + 1) % EDIT_SHOTS.length)}
            className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--color-gold)] px-5 py-3 font-sans text-xs font-semibold tracking-[0.12em] uppercase text-[var(--color-charcoal)] hover:bg-[var(--color-ivory)] transition-colors cursor-pointer"
          >
            <Scissors className="h-3.5 w-3.5" />
            <span>Switch Shot</span>
          </button>
        </div>
      </div>
    </article>
  );
}

function ColorGradingShowcase() {
  const [moodId, setMoodId] = useState<(typeof GRADE_MOODS)[number]["id"]>("cinema");
  const [splitPercent, setSplitPercent] = useState(50);
  const frameRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const activeMood = GRADE_MOODS.find((m) => m.id === moodId) ?? GRADE_MOODS[0];

  const updateSplit = (clientX: number) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const ratio = ((clientX - rect.left) / rect.width) * 100;
    setSplitPercent(Math.max(8, Math.min(92, Math.round(ratio))));
  };

  return (
    <article
      id="interactive-color"
      className="rounded-2xl border border-[var(--color-ivory)]/12 bg-[#14171D] p-5 sm:p-7"
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Palette className="h-4 w-4 text-[var(--color-gold)]" />
          <div>
            <span className="block font-mono text-[11px] text-[var(--color-gold-bright)]">
              02 · Video Finishing &amp; Color
            </span>
            <h2 className="font-display text-lg sm:text-xl font-bold uppercase tracking-[-0.015em] text-[var(--color-ivory)]">
              LIVE COLOR COMPARISON
            </h2>
          </div>
        </div>

        <span className="font-mono text-xs text-[var(--color-ivory)]/65">
          Slide left or right to compare
        </span>
      </div>

      <div
        ref={frameRef}
        onPointerDown={(e) => {
          draggingRef.current = true;
          updateSplit(e.clientX);
        }}
        onPointerMove={(e) => {
          if (draggingRef.current) updateSplit(e.clientX);
        }}
        onPointerUp={() => {
          draggingRef.current = false;
        }}
        onPointerLeave={() => {
          draggingRef.current = false;
        }}
        className="relative aspect-[16/9] w-full rounded-xl overflow-hidden bg-[#0B0D10] select-none cursor-ew-resize touch-none"
      >
        <Image
          src="/images/domain-creative-light.jpg"
          alt="Original camera image"
          fill
          sizes="(max-width: 1024px) 100vw, 960px"
          className="object-cover pointer-events-none"
        />

        <div
          style={{ clipPath: `inset(0 0 0 ${splitPercent}%)` }}
          className="absolute inset-0 pointer-events-none"
        >
          <Image
            src="/images/domain-creative-light.jpg"
            alt="Color graded image"
            fill
            sizes="(max-width: 1024px) 100vw, 960px"
            style={{ filter: activeMood.filter }}
            className="object-cover"
          />
        </div>

        <div
          style={{ left: `${splitPercent}%` }}
          className="pointer-events-none absolute top-0 bottom-0 w-[2px] -translate-x-1/2 bg-[var(--color-gold)] shadow-[0_0_12px_rgba(182,149,83,0.9)]"
        >
          <span className="absolute top-1/2 left-1/2 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--color-gold)] text-[var(--color-charcoal)] shadow-lg">
            <MoveHorizontal className="h-4 w-4" />
          </span>
        </div>

        <span className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-[#0E1014]/75 backdrop-blur-sm px-3 py-1 font-mono text-[11px] text-[var(--color-ivory)]/85">
          Before
        </span>
        <span className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-[var(--color-gold)] px-3 py-1 font-mono text-[11px] font-medium text-[var(--color-charcoal)]">
          {activeMood.label}
        </span>
      </div>

      <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2">
        {GRADE_MOODS.map((mood) => (
          <button
            key={mood.id}
            type="button"
            onClick={() => setMoodId(mood.id)}
            className={`rounded-lg px-3 py-2.5 text-xs font-medium transition-colors cursor-pointer ${
              moodId === mood.id
                ? "bg-[var(--color-gold)] text-[var(--color-charcoal)] font-semibold"
                : "bg-white/[0.06] text-[var(--color-ivory)]/82 hover:bg-white/[0.12]"
            }`}
          >
            {mood.label}
          </button>
        ))}
      </div>
    </article>
  );
}

function MotionCanvasShowcase({ reducedMotion }: { reducedMotion: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const modeRef = useRef<"45" | "magnet" | "zero">("45");
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });
  const shapesRef = useRef<PhysicsShape[]>([]);
  const [motionMode, setMotionMode] = useState<"45" | "magnet" | "zero">("45");

  useEffect(() => {
    modeRef.current = motionMode;
  }, [motionMode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
      if (shapesRef.current.length === 0) {
        shapesRef.current = buildInitialShapes(rect.width, rect.height);
      }
    };

    resize();
    window.addEventListener("resize", resize);

    let rafId = 0;

    const renderFrame = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      ctx.strokeStyle = "rgba(182, 149, 83, 0.14)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, h);
      ctx.lineTo(w, 0);
      ctx.stroke();

      const mode = modeRef.current;
      const ptr = pointerRef.current;

      for (const s of shapesRef.current) {
        if (!reducedMotion) {
          if (mode === "45") {
            s.vx += 0.12;
            s.vy += 0.14;
          } else if (mode === "magnet" && ptr.active) {
            const dx = ptr.x - s.x;
            const dy = ptr.y - s.y;
            const dist = Math.max(40, Math.hypot(dx, dy));
            s.vx += (dx / dist) * 0.42;
            s.vy += (dy / dist) * 0.42;
          } else if (mode === "magnet") {
            s.vy += 0.03;
          }

          s.vx *= 0.985;
          s.vy *= 0.985;
          s.x += s.vx;
          s.y += s.vy;
          s.angle += s.spin;

          if (s.x < s.size) {
            s.x = s.size;
            s.vx *= -0.78;
          } else if (s.x > w - s.size) {
            s.x = w - s.size;
            s.vx *= -0.78;
          }
          if (s.y < s.size) {
            s.y = s.size;
            s.vy *= -0.78;
          } else if (s.y > h - s.size) {
            s.y = h - s.size;
            s.vy *= -0.78;
          }
        }

        ctx.save();
        ctx.translate(s.x, s.y);
        ctx.rotate(s.angle);
        ctx.fillStyle = s.color;
        if (s.kind === "circle") {
          ctx.beginPath();
          ctx.arc(0, 0, s.size * 0.72, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillRect(-s.size * 0.6, -s.size * 0.6, s.size * 1.2, s.size * 1.2);
        }
        ctx.restore();
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [reducedMotion]);

  const handleCanvasClick = (event: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (shapesRef.current.length >= 40) shapesRef.current.shift();
    shapesRef.current.push(
      createPhysicsShape(event.clientX - rect.left, event.clientY - rect.top)
    );
  };

  return (
    <article
      id="interactive-motion"
      className="rounded-2xl border border-[var(--color-ivory)]/12 bg-[#14171D] p-5 sm:p-7"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Sparkles className="h-4 w-4 text-[var(--color-gold)]" />
          <div>
            <span className="block font-mono text-[11px] text-[var(--color-gold-bright)]">
              03 · Interactive Motion &amp; Code
            </span>
            <h2 className="font-display text-lg sm:text-xl font-bold uppercase tracking-[-0.015em] text-[var(--color-ivory)]">
              LIVE MOTION CANVAS
            </h2>
          </div>
        </div>

        <span className="font-mono text-xs text-[var(--color-ivory)]/65">
          Click anywhere to add shapes
        </span>
      </div>

      <canvas
        ref={canvasRef}
        onClick={handleCanvasClick}
        onPointerMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          pointerRef.current = {
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
            active: true,
          };
        }}
        onPointerLeave={() => {
          pointerRef.current.active = false;
        }}
        className="h-[260px] sm:h-[300px] w-full rounded-xl bg-[#0B0D10] cursor-crosshair"
      />

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {[
            { id: "45" as const, label: "45° Flow" },
            { id: "magnet" as const, label: "Follow Cursor" },
            { id: "zero" as const, label: "Zero Gravity" },
          ].map((mode) => (
            <button
              key={mode.id}
              type="button"
              onClick={() => setMotionMode(mode.id)}
              className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                motionMode === mode.id
                  ? "bg-[var(--color-gold)] text-[var(--color-charcoal)] font-semibold"
                  : "bg-white/[0.06] text-[var(--color-ivory)]/80 hover:bg-white/[0.12]"
              }`}
            >
              {mode.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => {
            const canvas = canvasRef.current;
            if (canvas) {
              shapesRef.current = buildInitialShapes(canvas.width, canvas.height);
            }
          }}
          aria-label="Reset motion canvas"
          className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs text-[var(--color-ivory)]/70 hover:text-[var(--color-gold)] transition-colors cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset</span>
        </button>
      </div>
    </article>
  );
}

function ProjectMixerShowcase({
  onStartProject,
}: {
  onStartProject: (topic: string) => void;
}) {
  const [bizIdx, setBizIdx] = useState(1);
  const [creativeIdx, setCreativeIdx] = useState(0);
  const [techIdx, setTechIdx] = useState(0);
  const [locked, setLocked] = useState([false, false, false]);
  const [rolling, setRolling] = useState(false);

  const toggleLock = (idx: number) => {
    setLocked((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  };

  const handleShuffle = () => {
    if (rolling) return;
    setRolling(true);
    let ticks = 0;
    const id = window.setInterval(() => {
      ticks += 1;
      if (!locked[0]) setBizIdx(Math.floor(Math.random() * PLANNER_INDUSTRIES.length));
      if (!locked[1]) setCreativeIdx(Math.floor(Math.random() * PLANNER_CREATIVE.length));
      if (!locked[2]) setTechIdx(Math.floor(Math.random() * PLANNER_TECH.length));
      if (ticks >= 8) {
        window.clearInterval(id);
        setRolling(false);
      }
    }, 80);
  };

  const comboLabel = `${PLANNER_INDUSTRIES[bizIdx]}: ${PLANNER_CREATIVE[creativeIdx]} + ${PLANNER_TECH[techIdx]}`;

  return (
    <article
      id="interactive-planner"
      className="rounded-2xl border border-[var(--color-ivory)]/12 bg-[#14171D] p-5 sm:p-7"
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="block font-mono text-[11px] text-[var(--color-gold-bright)]">
            04 · Creative × Software Pairing
          </span>
          <h2 className="font-display text-lg sm:text-xl font-bold uppercase tracking-[-0.015em] text-[var(--color-ivory)]">
            BUILD YOUR PROJECT MIX
          </h2>
        </div>

        <button
          type="button"
          onClick={handleShuffle}
          disabled={rolling}
          className="inline-flex items-center gap-2 rounded-lg bg-[var(--color-gold)] px-4 py-2.5 font-sans text-xs font-semibold tracking-[0.1em] uppercase text-[var(--color-charcoal)] hover:bg-[var(--color-ivory)] transition-colors cursor-pointer disabled:opacity-70"
        >
          <Shuffle className="h-3.5 w-3.5" />
          <span>{rolling ? "Mixing..." : "Mix Idea"}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
        {[
          { label: "Industry", value: PLANNER_INDUSTRIES[bizIdx], idx: 0 },
          { label: "Creative Media", value: PLANNER_CREATIVE[creativeIdx], idx: 1 },
          { label: "Technology", value: PLANNER_TECH[techIdx], idx: 2 },
        ].map((slot) => {
          const isLocked = locked[slot.idx];
          return (
            <motion.div
              key={slot.label}
              animate={rolling && !isLocked ? { y: [-2, 2, 0] } : { y: 0 }}
              transition={{ duration: 0.14 }}
              className="rounded-xl border border-[var(--color-ivory)]/10 bg-[#0E1014] p-5"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-[11px] text-[var(--color-gold-bright)]">
                  {slot.label}
                </span>
                <button
                  type="button"
                  onClick={() => toggleLock(slot.idx)}
                  aria-label={isLocked ? `Unlock ${slot.label}` : `Lock ${slot.label}`}
                  className={`inline-flex h-7 w-7 items-center justify-center rounded-md transition-colors cursor-pointer ${
                    isLocked
                      ? "bg-[var(--color-gold)] text-[var(--color-charcoal)]"
                      : "text-[var(--color-ivory)]/50 hover:text-[var(--color-ivory)]"
                  }`}
                >
                  {isLocked ? <Lock className="h-3.5 w-3.5" /> : <Unlock className="h-3.5 w-3.5" />}
                </button>
              </div>
              <p className="font-display text-base sm:text-lg font-semibold text-[var(--color-ivory)]">
                {slot.value}
              </p>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl bg-white/[0.04] p-4 sm:p-5">
        <p className="text-xs sm:text-sm text-[var(--color-ivory)]/82">
          Your mix:{" "}
          <span className="font-medium text-[var(--color-ivory)]">{comboLabel}</span>
        </p>
        <button
          type="button"
          onClick={() => onStartProject(comboLabel)}
          className="cta-arrow-trigger inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--color-ivory)] px-5 py-2.5 font-sans text-xs font-semibold tracking-[0.12em] uppercase text-[var(--color-charcoal)] hover:bg-[var(--color-gold)] transition-colors cursor-pointer flex-shrink-0"
        >
          <span>Discuss This Project</span>
          <ArrowUpRight className="cta-arrow-icon h-4 w-4" />
        </button>
      </div>
    </article>
  );
}

function CraftLabContent() {
  const { openContactDrawer, prefersReducedMotion } = useSite();

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#0E1014] text-[var(--color-ivory)]">
      <main>
        <section
          style={{
            backgroundColor: "#0E1014",
            backgroundImage:
              "radial-gradient(ellipse 62% 44% at 82% 8%, rgba(182, 149, 83, 0.12), transparent 62%), radial-gradient(ellipse 50% 50% at 10% 82%, rgba(72, 87, 109, 0.18), transparent 64%), linear-gradient(160deg, #0E1014 0%, #14171D 55%, #0B0D10 100%)",
          }}
          className="relative overflow-hidden pt-10 pb-20 lg:pt-14 lg:pb-24"
        >
          <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-8 lg:px-10">
            <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--color-ivory)]/12 pb-5">
              <BackButton
                fallbackHref="/"
                ariaLabel="Back to 45° Home"
                tone="dark"
              />

              <CrosshairMarker variant="gold" label="45° // Craft Lab" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
              <div className="lg:col-span-7">
                <h1 className="font-display text-2xl sm:text-[2.6rem] font-bold uppercase tracking-[-0.025em] leading-[0.98] text-[var(--color-ivory)]">
                  EXPERIENCE OUR CRAFT
                </h1>
              </div>

              <div className="lg:col-span-5">
                <p className="text-sm sm:text-base leading-relaxed text-[var(--color-ivory)]/80">
                  Simple, interactive previews of what we do—try out our video pacing, live color grading, web motion, and project pairing below.
                </p>
              </div>
            </div>

            <div className="mt-7 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {[
                { label: "01 Video Pacing", id: "interactive-editing" },
                { label: "02 Color Grading", id: "interactive-color" },
                { label: "03 Web Motion", id: "interactive-motion" },
                { label: "04 Project Mix", id: "interactive-planner" },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => jumpTo(item.id)}
                  className="rounded-xl bg-white/[0.05] px-3.5 py-2.5 text-left font-mono text-xs text-[var(--color-ivory)]/85 hover:bg-[var(--color-gold)] hover:text-[var(--color-charcoal)] transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="mt-9 space-y-8">
              <EditingShowcase reducedMotion={prefersReducedMotion} />
              <ColorGradingShowcase />
              <MotionCanvasShowcase reducedMotion={prefersReducedMotion} />
              <ProjectMixerShowcase onStartProject={(topic) => openContactDrawer(topic)} />
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <InteractiveModals />
    </div>
  );
}

export function CraftLabPage() {
  return (
    <AnimationProvider>
      <CraftLabContent />
    </AnimationProvider>
  );
}
