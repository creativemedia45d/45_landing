import React from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import {
  AUDIENCES,
  DIFFERENTIATORS,
  ENGAGEMENT_MODELS,
  PRICING_FACTORS,
  SERVICE_GROUPS,
} from "@/data/homeContent";
import { CrosshairMarker } from "./TechnicalOverlay";
import { PrimaryCta } from "./PrimaryCta";
import { secondaryLinkClass } from "./ctaStyles";

function SectionHeading({
  eyebrow,
  title,
  intro,
  tone = "light",
  balanceTitle = false,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  tone?: "light" | "dark";
  /** Evens out line lengths so a long title doesn't leave one word on its own line. */
  balanceTitle?: boolean;
}) {
  const dark = tone === "dark";
  return (
    <div className="mb-10 lg:mb-12 flex flex-col md:flex-row md:items-end justify-between gap-5">
      <div>
        <div className="mb-3.5 flex items-center gap-3">
          <CrosshairMarker variant={dark ? "gold" : "dark"} size={14} />
          <span
            className={`font-mono text-xs tracking-[0.12em] ${
              dark ? "text-[var(--color-gold-bright)]" : "text-[var(--color-charcoal)]/75"
            }`}
          >
            {eyebrow}
          </span>
        </div>
        <h2
          className={`font-display font-bold uppercase tracking-[-0.025em] leading-[0.98] text-[clamp(1.65rem,2.7vw,2.45rem)] ${
            balanceTitle ? "text-balance" : ""
          } ${
            dark ? "text-[var(--color-ivory)]" : "text-[var(--color-charcoal)]"
          }`}
        >
          {title}
        </h2>
      </div>
      {intro && (
        <p
          className={`max-w-md border-l-2 border-[var(--color-gold)]/70 pl-5 text-sm sm:text-base leading-relaxed ${
            dark ? "text-[var(--color-ivory)]/75" : "text-[var(--color-charcoal)]/80"
          }`}
        >
          {intro}
        </p>
      )}
    </div>
  );
}

/** What 45° sells, in plain terms. */
export function ServicesOverview() {
  return (
    <section
      id="services"
      // Overlaps the hero by a pixel so its dark background can't show through the seam.
      className="relative -mt-px bg-[var(--color-ivory)] paper-grain text-[var(--color-charcoal)] py-16 sm:py-20 lg:py-24"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <SectionHeading
          eyebrow="What We Do"
          title="Services you can hire us for"
          balanceTitle
          intro="From brand visuals and engaging content to websites, applications and custom software, we deliver the creative and technical solutions that move businesses forward."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {SERVICE_GROUPS.map((group) => (
            <div
              key={group.id}
              className="flex flex-col rounded-2xl border border-[var(--color-charcoal)]/14 bg-white/55 p-6 sm:p-8"
            >
              <p className="font-mono text-xs tracking-[0.08em] text-[#8A6D32]">
                {group.id === "creative" ? "01" : "02"} / {group.title}
              </p>
              <h3 className="mt-2 max-w-md text-balance font-display text-xl sm:text-2xl font-bold uppercase tracking-[-0.015em]">
                {group.heading}
              </h3>

              <ul className="mt-7 flex-1 divide-y divide-[var(--color-charcoal)]/10 border-t border-[var(--color-charcoal)]/10">
                {group.highlights.map((item) => (
                  <li key={item.name} className="flex items-start gap-3.5 py-5">
                    <Check className="mt-1 h-3.5 w-3.5 flex-shrink-0 text-[var(--color-gold)]" />
                    <div>
                      <p className="text-[15px] sm:text-base font-semibold">{item.name}</p>
                      <p className="mt-1 text-sm leading-relaxed text-[var(--color-charcoal)]/70">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-6 border-t border-[var(--color-charcoal)]/10 pt-6">
                <Link
                  href={`/services#${group.slug}`}
                  className={`${secondaryLinkClass} text-[var(--color-charcoal)] hover:text-[#8A6D32]`}
                >
                  <span>{group.exploreLabel}</span>
                  <ArrowUpRight className="cta-arrow-icon h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Who the studio is for, framed by need. */
export function AudienceSection() {
  return (
    <section
      id="who-we-work-with"
      className="relative bg-[var(--color-paper)] paper-grain text-[var(--color-charcoal)] py-16 sm:py-20 lg:py-24 border-t border-[var(--color-charcoal)]/12"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <SectionHeading
          eyebrow="Who We Work With"
          title="Built for teams like yours"
          intro="If one of these sounds like you, we can help, whether you need video, software or both."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {AUDIENCES.map((a) => (
            <div
              key={a.title}
              className="flex flex-col rounded-xl border border-[var(--color-charcoal)]/14 bg-white/50 p-5 sm:p-6"
            >
              <h3 className="font-display text-base sm:text-lg font-bold uppercase tracking-[-0.01em]">
                {a.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--color-charcoal)]/75">{a.need}</p>
              <p className="mt-4 border-t border-[var(--color-charcoal)]/10 pt-3 font-mono text-[11px] leading-relaxed tracking-[0.03em] text-[#8A6D32]">
                {a.fit}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Why choose 45° and how an engagement works. */
export function WhyChooseSection() {
  return (
    <section
      id="why-45"
      className="relative bg-[var(--color-charcoal)] text-[var(--color-ivory)] py-16 sm:py-20 lg:py-24"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <SectionHeading
          tone="dark"
          eyebrow="Why 45°"
          title="Why work with one studio"
          intro="Most businesses hire a creative studio and a software agency separately, then spend time keeping them aligned. We remove that gap."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {DIFFERENTIATORS.map((d, i) => (
            <div key={d.title} className="rounded-xl border border-[var(--color-ivory)]/12 bg-white/[0.03] p-5 sm:p-6">
              <span className="font-mono text-xs text-[var(--color-gold)]">0{i + 1}</span>
              <h3 className="mt-2 font-display text-base sm:text-lg font-bold uppercase tracking-[-0.01em]">
                {d.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-ivory)]/72">{d.body}</p>
            </div>
          ))}
        </div>

        <div id="how-we-work" className="mt-14 lg:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs tracking-[0.12em] text-[var(--color-gold-bright)]">
              Ways to work with us
            </p>
            <div className="mt-4 divide-y divide-[var(--color-ivory)]/12 border-y border-[var(--color-ivory)]/12">
              {ENGAGEMENT_MODELS.map((m) => (
                <div key={m.name} className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 py-4">
                  <p className="sm:col-span-4 font-semibold">{m.name}</p>
                  <div className="sm:col-span-8">
                    <p className="text-sm text-[var(--color-ivory)]/80">{m.howItWorks}</p>
                    <p className="mt-0.5 text-xs text-[var(--color-ivory)]/55">Best for: {m.bestFor}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-[var(--color-gold)]/40 bg-[var(--color-gold)]/[0.07] p-6 sm:p-7">
            <p className="font-mono text-xs tracking-[0.12em] text-[var(--color-gold-bright)]">
              What affects the price
            </p>
            <ul className="mt-4 space-y-2.5">
              {PRICING_FACTORS.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm text-[var(--color-ivory)]/82">
                  <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-[var(--color-gold)]" />
                  {f}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm leading-relaxed text-[var(--color-ivory)]/65">
              Send us a short brief and we&apos;ll reply with a written proposal: scope, timeline and
              price, before any work starts.
            </p>
            <PrimaryCta topic="Proposal request" className="mt-5 w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
