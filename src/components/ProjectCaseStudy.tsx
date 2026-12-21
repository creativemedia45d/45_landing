"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Link2,
  Mail,
  Quote,
  Share2,
} from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/siteData";
import { PROJECT_CASE_STUDIES } from "@/data/projectCaseStudies";
import { addRecentProject } from "@/lib/recentProjects";
import { PrimaryCta } from "./PrimaryCta";

const label = "font-mono text-xs tracking-[0.06em] text-[var(--color-ivory)]/55";
const card = "rounded-xl border border-[var(--color-ivory)]/12 bg-white/[0.03] p-5 sm:p-6";

/** Context: breadcrumb trail shown under the project page header. */
export function ProjectBreadcrumb({ project }: { project: ProjectItem }) {
  const isCreative = project.category === "CREATIVE MEDIA";
  return (
    <nav aria-label="Breadcrumb" className="mb-8 -mt-4 font-mono text-[11px] tracking-[0.05em] text-[var(--color-ivory)]/55">
      <ol className="flex flex-wrap items-center gap-2">
        <li>
          <Link href="/" className="hover:text-[var(--color-gold)] transition-colors">Home</Link>
        </li>
        <li aria-hidden="true">/</li>
        <li>
          <Link href="/work" className="hover:text-[var(--color-gold)] transition-colors">Selected Work</Link>
        </li>
        <li aria-hidden="true">/</li>
        <li>{isCreative ? "Creative Media" : "Technology Solutions"}</li>
        <li aria-hidden="true">/</li>
        <li aria-current="page" className="text-[var(--color-ivory)]/85">
          {project.title.split(" — ")[0]}
        </li>
      </ol>
    </nav>
  );
}

const noopSubscribe = () => () => {};

/** Connection: share the project without any third-party scripts. */
function ShareRow({ project }: { project: ProjectItem }) {
  const [copied, setCopied] = useState(false);
  // Browser-only values; empty/false during the server render.
  const url = useSyncExternalStore(noopSubscribe, () => window.location.href, () => "");
  const canShare = useSyncExternalStore(
    noopSubscribe,
    () => typeof navigator.share === "function",
    () => false
  );

  const text = `${project.title.split(" — ")[0]}, a concept project by 45°`;
  const enc = encodeURIComponent;
  const links = [
    { name: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}` },
    { name: "X", href: `https://x.com/intent/post?url=${enc(url)}&text=${enc(text)}` },
    { name: "WhatsApp", href: `https://wa.me/?text=${enc(`${text} ${url}`)}` },
  ];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked: the link is still visible in the address bar.
    }
  };

  const nativeShare = async () => {
    try {
      await navigator.share({ title: project.title, text, url });
    } catch {
      // Cancelled or unsupported.
    }
  };

  const chip =
    "inline-flex items-center gap-1.5 rounded-md border border-[var(--color-ivory)]/18 px-3 py-2 text-xs font-medium text-[var(--color-ivory)]/85 hover:border-[var(--color-gold)] hover:text-[var(--color-gold)] transition-colors cursor-pointer";

  return (
    <div>
      <p className={`${label} mb-3 flex items-center gap-2`}>
        <Share2 className="h-3.5 w-3.5" /> Share this project
      </p>
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={copy} className={chip}>
          {copied ? <Check className="h-3.5 w-3.5" /> : <Link2 className="h-3.5 w-3.5" />}
          {copied ? "Link copied" : "Copy link"}
        </button>
        {links.map((l) => (
          <a key={l.name} href={l.href} target="_blank" rel="noopener noreferrer" className={chip}>
            {l.name}
          </a>
        ))}
        <a
          href={`mailto:?subject=${enc(text)}&body=${enc(url)}`}
          className={chip}
        >
          <Mail className="h-3.5 w-3.5" /> Email
        </a>
        {canShare && (
          <button type="button" onClick={nativeShare} className={`${chip} sm:hidden`}>
            More…
          </button>
        )}
      </div>
    </div>
  );
}

/** Content, Community, Commerce, Communication and Connection sections. */
export function ProjectCaseStudySections({ project }: { project: ProjectItem }) {
  const study = PROJECT_CASE_STUDIES[project.id];
  const index = PROJECTS.findIndex((p) => p.id === project.id);
  const prev = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(index + 1) % PROJECTS.length];
  const related = PROJECTS.filter((p) => p.category === project.category && p.id !== project.id).slice(0, 2);
  const shortTitle = project.title.split(" — ")[0];

  // Customization: remember this project for the "Recently viewed" list.
  useEffect(() => {
    addRecentProject(project.id);
  }, [project.id]);

  if (!study) return null;

  return (
    <section className="relative bg-[#0E1014] py-16 lg:py-24 border-t border-[var(--color-ivory)]/10">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14 space-y-14 lg:space-y-20">
        {/* Content: project at a glance */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden rounded-xl border border-[var(--color-ivory)]/12 bg-[var(--color-ivory)]/12">
          {[
            { k: "Sector", v: study.sector },
            { k: "Year", v: study.year },
            { k: "Duration", v: study.duration },
            { k: "Team", v: study.team },
          ].map((f) => (
            <div key={f.k} className="bg-[#111318] p-5">
              <p className={label}>{f.k}</p>
              <p className="mt-1.5 text-sm font-medium text-[var(--color-ivory)]/90">{f.v}</p>
            </div>
          ))}
        </div>

        {/* Content: the story of the project */}
        <div>
          <p className="font-mono text-xs tracking-[0.12em] text-[var(--color-gold-bright)]">The Case Study</p>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { n: "01", t: "The Challenge", body: study.challenge },
              { n: "02", t: "Our Approach", body: study.approach },
              { n: "03", t: "The Outcome", body: study.outcome },
            ].map((s) => (
              <div key={s.n} className={card}>
                <span className="font-mono text-xs text-[var(--color-gold)]">{s.n}</span>
                <h2 className="mt-2 font-display text-lg font-bold uppercase tracking-[-0.01em] text-[var(--color-ivory)]">
                  {s.t}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--color-ivory)]/75">{s.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-5">
            {study.highlights.map((h) => (
              <div key={h.label} className="border-l-2 border-[var(--color-gold)] pl-4 py-1">
                <p className="font-display text-3xl font-bold text-[var(--color-ivory)]">{h.value}</p>
                <p className="mt-1 text-xs text-[var(--color-ivory)]/65">{h.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Community: real client voice only. Concept projects explain what they are instead. */}
          {study.testimonial ? (
            <figure className={`${card} lg:col-span-7 flex flex-col justify-between`}>
              <div>
                <Quote className="h-6 w-6 text-[var(--color-gold)]" />
                <blockquote className="mt-4 font-display text-xl sm:text-2xl font-semibold leading-snug text-[var(--color-ivory)]">
                  &ldquo;{study.testimonial.quote}&rdquo;
                </blockquote>
              </div>
              <figcaption className="mt-6 text-sm text-[var(--color-ivory)]/60">
                {study.testimonial.role}
              </figcaption>
            </figure>
          ) : (
            <div className={`${card} lg:col-span-7 flex flex-col justify-center`}>
              <span className="self-start rounded border border-[var(--color-ivory)]/20 px-2 py-0.5 font-mono text-[10px] tracking-[0.08em] uppercase text-[var(--color-ivory)]/65">
                Concept project
              </span>
              <p className="mt-4 font-display text-lg sm:text-xl font-semibold leading-snug text-[var(--color-ivory)]">
                This is an illustrative concept, not delivered client work.
              </p>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--color-ivory)]/65">
                It shows how we would plan and deliver a brief like this. Our client case studies,
                with real results and feedback, will be published here as projects launch.
              </p>
            </div>
          )}

          {/* Commerce + Communication: how an engagement like this works */}
          <div className={`${card} lg:col-span-5 border-[var(--color-gold)]/40 bg-[var(--color-gold)]/[0.06]`}>
            <p className="font-mono text-xs tracking-[0.12em] text-[var(--color-gold-bright)]">Want something similar?</p>
            <dl className="mt-4 space-y-3 text-sm">
              {[
                { k: "Engagement", v: study.engagement.model },
                { k: "Typical timeline", v: study.engagement.timeline },
                { k: "Ideal for", v: study.engagement.idealFor },
              ].map((r) => (
                <div key={r.k} className="flex justify-between gap-4 border-b border-[var(--color-ivory)]/10 pb-3">
                  <dt className="text-[var(--color-ivory)]/60">{r.k}</dt>
                  <dd className="text-right font-medium text-[var(--color-ivory)]">{r.v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-xs leading-relaxed text-[var(--color-ivory)]/60">
              Every brief is scoped individually. Tell us about yours and we&apos;ll reply with a
              suggested approach, timeline and quote.
            </p>
            <PrimaryCta topic={`Similar to: ${shortTitle}`} className="mt-5 w-full" />
          </div>
        </div>

        {/* Connection: share + related work */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <ShareRow project={project} />
          </div>

          {related.length > 0 && (
            <div className="lg:col-span-8">
              <p className={`${label} mb-3`}>Related projects</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {related.map((p) => (
                  <Link
                    key={p.id}
                    href={`/work/${p.id}`}
                    className="group flex items-center gap-4 rounded-xl border border-[var(--color-ivory)]/12 bg-white/[0.03] p-3 hover:border-[var(--color-gold)] transition-colors"
                  >
                    <span className="relative h-16 w-20 flex-shrink-0 overflow-hidden rounded-lg">
                      <Image src={p.image} alt="" fill sizes="80px" className="object-cover" />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-semibold text-[var(--color-ivory)] group-hover:text-[var(--color-gold)] transition-colors">
                        {p.title.split(" — ")[0]}
                      </span>
                      <span className="mt-0.5 block truncate text-xs text-[var(--color-ivory)]/55">
                        {PROJECT_CASE_STUDIES[p.id]?.sector ?? p.subtitle}
                      </span>
                    </span>
                    <ArrowUpRight className="ml-auto h-4 w-4 flex-shrink-0 text-[var(--color-ivory)]/45 group-hover:text-[var(--color-gold)]" />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Context: previous / next project */}
        <nav aria-label="More projects" className="grid grid-cols-2 gap-4 border-t border-[var(--color-ivory)]/12 pt-8">
          <Link href={`/work/${prev.id}`} className="group">
            <span className={`${label} inline-flex items-center gap-1.5`}>
              <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" /> Previous
            </span>
            <span className="mt-1 block font-display text-sm sm:text-base font-semibold uppercase text-[var(--color-ivory)] group-hover:text-[var(--color-gold)] transition-colors">
              {prev.title.split(" — ")[0]}
            </span>
          </Link>
          <Link href={`/work/${next.id}`} className="group text-right">
            <span className={`${label} inline-flex items-center gap-1.5`}>
              Next <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
            <span className="mt-1 block font-display text-sm sm:text-base font-semibold uppercase text-[var(--color-ivory)] group-hover:text-[var(--color-gold)] transition-colors">
              {next.title.split(" — ")[0]}
            </span>
          </Link>
        </nav>
      </div>
    </section>
  );
}
