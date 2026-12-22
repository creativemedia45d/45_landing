"use client";

import React, { useState } from "react";
import { Plus } from "lucide-react";
import { FAQ_ITEMS } from "@/data/siteData";
import { CrosshairMarker } from "./TechnicalOverlay";
import { PrimaryCta } from "./PrimaryCta";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<string | null>("01");

  const toggleItem = (index: string) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="faq"
      className="relative overflow-x-clip bg-[var(--color-paper)] paper-grain text-[var(--color-charcoal)] py-16 sm:py-20 lg:py-28 border-t border-[var(--color-charcoal)]/15"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-faq-margin hidden lg:block"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="mb-4 flex items-center gap-3">
              <CrosshairMarker variant="dark" size={14} />
              <span className="font-mono text-xs tracking-[0.12em] text-[var(--color-charcoal)]/75">
                Briefing & Clarity
              </span>
            </div>

            <h2 className="font-display font-bold uppercase text-[var(--color-charcoal)] tracking-[-0.025em] leading-[0.98] text-[clamp(1.65rem,2.7vw,2.45rem)]">
              COMMON
              <br />
              QUESTIONS
            </h2>

            <p className="mt-6 max-w-sm text-sm sm:text-base leading-relaxed text-[var(--color-ink)]/82">
              Straight answers about services, timelines, pricing, ownership and support.
            </p>

            <div className="mt-8 border-t border-[var(--color-charcoal)]/15 pt-6 max-w-sm">
              <p className="font-mono text-xs tracking-[0.06em] text-[var(--color-charcoal)]/65 mb-3">
                Have a specific requirement?
              </p>
              <PrimaryCta />
            </div>
          </div>

          <div className="lg:col-span-7 border-t border-[var(--color-charcoal)]/20">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openIndex === item.index;
              return (
                <div
                  key={item.index}
                  className="border-b border-[var(--color-charcoal)]/20"
                >
                  <button
                    type="button"
                    id={`faq-question-${item.index}`}
                    onClick={() => toggleItem(item.index)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${item.index}`}
                    className="group w-full py-6 sm:py-7 flex items-start justify-between gap-5 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)]"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-6">
                      <span
                        className={`font-mono text-xs tracking-[0.1em] transition-colors ${isOpen
                          ? "text-[var(--color-gold)] font-medium"
                          : "text-[var(--color-charcoal)]/55"
                          }`}
                      >
                        {item.index}
                      </span>
                      <h3 className="font-display text-[15px] sm:text-[17px] font-medium leading-[1.35] tracking-[-0.01em] text-[var(--color-charcoal)] group-hover:text-[var(--color-technology)] transition-colors">
                        {item.question}
                      </h3>
                    </div>

                    <span
                      className={`mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center transition-all duration-300 ${isOpen
                        ? "text-[#8A6D32] rotate-45"
                        : "text-[var(--color-charcoal)]/70 group-hover:text-[var(--color-charcoal)]"
                        }`}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>

                  {/* Answers stay in the page (for search engines and find-in-page) and expand with a CSS transition. */}
                  <div
                    id={`faq-answer-${item.index}`}
                    role="region"
                    aria-labelledby={`faq-question-${item.index}`}
                    inert={!isOpen}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-7 pl-9 sm:pl-12 pr-4 text-sm sm:text-base leading-relaxed text-[var(--color-ink)]/82">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
