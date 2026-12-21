/**
 * Case-study content for the Selected Work projects.
 *
 * All six projects are ILLUSTRATIVE concepts (kind: "concept"): there are no
 * live client projects yet, and no testimonials are included because none are
 * real. When a real project is delivered, add it with kind: "client" and, only
 * with the client's approval, a testimonial.
 */

export interface ProjectHighlight {
  value: string;
  label: string;
}

export interface ProjectCaseStudy {
  sector: string;
  year: string;
  duration: string;
  team: string;
  challenge: string;
  approach: string;
  outcome: string;
  highlights: ProjectHighlight[];
  /** Only add real, approved client quotes here. */
  testimonial?: {
    quote: string;
    role: string;
  };
  /** "client" for real delivered work, "concept" for illustrative projects. */
  kind: "client" | "concept";
  engagement: {
    model: string;
    timeline: string;
    idealFor: string;
  };
}

export const PROJECT_CASE_STUDIES: Record<string, ProjectCaseStudy> = {
  "monolith-film": {
    kind: "concept",
    sector: "Automotive",
    year: "2026",
    duration: "6 weeks",
    team: "Director, DOP, colourist, sound designer",
    challenge:
      "Launch a new electric model with a film that feels premium and precise, without relying on loud effects or a big-budget location shoot.",
    approach:
      "A controlled studio shoot built on a 45° camera reveal language: volumetric light sculpts the silhouette while slow motion-control moves keep every frame deliberate.",
    outcome:
      "One hero launch film plus cut-downs for social, dealer screens and the product page, all graded to one consistent look.",
    highlights: [
      { value: "1", label: "studio shoot day" },
      { value: "5", label: "formats from one master" },
      { value: "90s", label: "hero film runtime" },
    ],
    engagement: {
      model: "Fixed-scope production",
      timeline: "4–8 weeks",
      idealFor: "Product launches and brand films",
    },
  },
  "meridian-architecture": {
    kind: "concept",
    sector: "Architecture",
    year: "2026",
    duration: "10 weeks",
    team: "Designer, frontend engineer, motion developer",
    challenge:
      "An architecture practice needed a website that feels as considered as its buildings, while staying fast and easy for the team to update.",
    approach:
      "A modular design system and Next.js frontend, with scroll choreography that reveals each project like walking through a space.",
    outcome:
      "An editorial flagship site the studio can publish to without a developer, with instant page transitions on every device.",
    highlights: [
      { value: "<1s", label: "route transitions" },
      { value: "24", label: "reusable layout blocks" },
      { value: "100%", label: "content editable in-house" },
    ],
    engagement: {
      model: "Design + build sprint",
      timeline: "8–12 weeks",
      idealFor: "Flagship websites and digital showcases",
    },
  },
  "kinetic-study": {
    kind: "concept",
    sector: "Arts & Culture",
    year: "2025",
    duration: "5 weeks",
    team: "Director, choreographer, VFX artist, editor",
    challenge:
      "Turn a live dance performance into a campaign film that works in cinemas and on vertical phone screens without losing its energy.",
    approach:
      "Choreography shot once for both framings, then layered with light-trail VFX and a 35mm-style grade for texture.",
    outcome:
      "A widescreen short film and a family of vertical cut-downs, all from a single master shoot.",
    highlights: [
      { value: "2", label: "framings captured at once" },
      { value: "8", label: "vertical cut-downs" },
      { value: "1", label: "master shoot" },
    ],
    engagement: {
      model: "Fixed-scope production",
      timeline: "3–6 weeks",
      idealFor: "Campaign films and social-first content",
    },
  },
  "aerogrid-core": {
    kind: "concept",
    sector: "Infrastructure",
    year: "2026",
    duration: "14 weeks",
    team: "Product designer, 2 engineers, QA",
    challenge:
      "Operators across several sites tracked equipment in scattered spreadsheets, so problems were spotted late and handovers were slow.",
    approach:
      "We mapped real operator workflows first, then built one portal with live telemetry, alerts and automated handover reports.",
    outcome:
      "A single source of truth for every site, designed around how quickly operators need to act.",
    highlights: [
      { value: "1", label: "portal replacing many sheets" },
      { value: "Live", label: "telemetry across sites" },
      { value: "Auto", label: "handover reports" },
    ],
    engagement: {
      model: "Phased product build",
      timeline: "12–16 weeks",
      idealFor: "Internal tools and custom web applications",
    },
  },
  "calibre-chronicle": {
    kind: "concept",
    sector: "Luxury Goods",
    year: "2025",
    duration: "4 weeks",
    team: "Macro DOP, motion designer, editor",
    challenge:
      "Show the craftsmanship inside a mechanical watch, at a scale customers never normally see, in a way that feels calm and premium.",
    approach:
      "Ultra-macro photography with controlled shadow play, paired with typographic callouts added in post-production.",
    outcome:
      "A short product chronicle and a set of looping details for retail screens and the product page.",
    highlights: [
      { value: "Macro", label: "optical capture" },
      { value: "12", label: "retail-ready loops" },
      { value: "60s", label: "chronicle runtime" },
    ],
    engagement: {
      model: "Fixed-scope production",
      timeline: "3–5 weeks",
      idealFor: "Product storytelling and retail content",
    },
  },
  "horizon-spatial": {
    kind: "concept",
    sector: "Enterprise",
    year: "2026",
    duration: "16 weeks",
    team: "Solution architect, designer, 3 engineers",
    challenge:
      "Leadership relied on weekly slide decks pulled from many systems, so decisions were based on numbers that were already out of date.",
    approach:
      "A custom visualisation suite connected to existing systems through APIs, with forecasting views built for executives and field teams.",
    outcome:
      "One live command view that links leadership decisions to what is happening in the field.",
    highlights: [
      { value: "Live", label: "metrics instead of weekly decks" },
      { value: "6", label: "systems integrated" },
      { value: "2", label: "views: executive and field" },
    ],
    engagement: {
      model: "Phased product build",
      timeline: "14–20 weeks",
      idealFor: "Dashboards and business software",
    },
  },
};
