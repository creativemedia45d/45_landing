/**
 * Plain-language content for the home page: what 45° sells, who it is for,
 * why to choose it and how engagements work.
 *
 * Only services already listed in siteData.ts are offered here; items marked
 * `comingSoon` match the "Upcoming" services there. Review the audience and
 * engagement wording so it matches what the studio genuinely does.
 */

export interface ServiceOffer {
  name: string;
  detail: string;
  comingSoon?: boolean;
}

/** A grouped category shown on the home page overview card. */
export interface ServiceHighlight {
  name: string;
  detail: string;
}

export interface ServiceGroup {
  id: "creative" | "technology";
  slug: "creative-media" | "technology-solutions";
  title: string;
  /** Card heading on the home page overview. */
  heading: string;
  /** Exactly three grouped categories for the home page; the full list lives on /services. */
  highlights: ServiceHighlight[];
  /** Label for the card's link to this division on /services. */
  exploreLabel: string;
  /** Full catalogue: used for structured data. */
  offers: ServiceOffer[];
}

export const SERVICE_GROUPS: ServiceGroup[] = [
  {
    id: "creative",
    slug: "creative-media",
    title: "Creative Media",
    heading: "Creative work that makes your brand stand out.",
    highlights: [
      { name: "Branding & Design", detail: "Visual identities and brand creatives." },
      { name: "Video & Content", detail: "Video editing, promotional films and social content." },
      { name: "Campaigns", detail: "Concepts, creative direction and content for launches and promotions." },
    ],
    exploreLabel: "Explore Creative Media",
    offers: [
      { name: "Video Editing", detail: "Turning raw footage into polished, engaging final cuts." },
      { name: "Post-production", detail: "Colour grading, sound design, mixing and final delivery." },
      { name: "Brand & Product Films", detail: "Promotional films that communicate your brand and products." },
      { name: "Short-form & Social Content", detail: "Reels, promotional videos and campaign content." },
      { name: "Brand Identity & Graphic Design", detail: "Visual identities, logos and marketing creatives that establish a consistent brand presence." },
      { name: "Creative Direction", detail: "Concepts, storyboards and visual direction for campaigns." },
      { name: "Video Production & Motion Graphics", detail: "Filming, animation and visual effects.", comingSoon: true },
    ],
  },
  {
    id: "technology",
    slug: "technology-solutions",
    title: "Technology Solutions",
    heading: "Technology that moves your business forward.",
    highlights: [
      { name: "Web Development", detail: "Business websites, landing pages and web applications." },
      { name: "App Development", detail: "Android and iOS app development and publishing." },
      { name: "Software & Integration", detail: "Custom software, APIs and business automation." },
    ],
    exploreLabel: "Explore Technology Solutions",
    offers: [
      { name: "Business Websites", detail: "Professional, responsive company and product websites." },
      { name: "Landing Pages", detail: "Focused pages for launches, campaigns and lead generation." },
      { name: "Web Application Development", detail: "Custom platforms, dashboards, portals and booking systems." },
      { name: "Mobile App Development", detail: "Custom Android and iOS applications built around your requirements." },
      { name: "App Deployment & Release", detail: "Application testing, deployment and publishing on Google Play and Apple App Store." },
      { name: "Custom Business Software", detail: "Internal tools and workflow automation for business operations." },
      { name: "API Development & Integrations", detail: "Connecting platforms, services and third-party systems." },
      { name: "Maintenance & Support", detail: "Ongoing updates, performance improvements and bug fixes." },
    ],
  },
];

export interface Audience {
  title: string;
  need: string;
  fit: string;
}

/** Framed by need rather than named clients, so nothing here claims past work. */
export const AUDIENCES: Audience[] = [
  {
    title: "Startups & new products",
    need: "You are launching something and need a launch film and a website that tell the same story.",
    fit: "Brand & product films · Landing pages · Websites",
  },
  {
    title: "Small & growing businesses",
    need: "You run on spreadsheets and email and need software that fits, plus creative media that stands out.",
    fit: "Business software · Websites · Video editing",
  },
  {
    title: "Marketing & brand teams",
    need: "You have campaigns to ship and need reliable editing, post-production and campaign pages.",
    fit: "Post-production · Short-form content · Landing pages",
  },
  {
    title: "Influencers",
    need: "You post often and need sharp editing, a consistent look and a website that is truly yours.",
    fit: "Short-form content · Video editing · Websites",
  },
];

export interface Differentiator {
  title: string;
  body: string;
}

export const DIFFERENTIATORS: Differentiator[] = [
  {
    title: "One team, one brief",
    body: "Video and web are planned together, so you brief one team instead of coordinating two agencies.",
  },
  {
    title: "A consistent look everywhere",
    body: "Your film, website and social content share the same visual style because the same people shape them.",
  },
  {
    title: "Built around your business",
    body: "We start by learning how you work, then build to fit it, instead of forcing your business into a template.",
  },
  {
    title: "Clear steps, one contact",
    body: "Every project follows Study → Shape → Create → Deliver, with one point of contact from brief to launch.",
  },
];

export interface EngagementModel {
  name: string;
  bestFor: string;
  howItWorks: string;
}

export const ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    name: "Fixed-scope project",
    bestFor: "Films, edits, websites and landing pages",
    howItWorks: "An agreed scope, timeline and price before work starts.",
  },
  {
    name: "Phased build",
    bestFor: "Web applications, business software and marketing campaigns",
    howItWorks: "Delivered in stages, so you can review real progress at each step.",
  },
  {
    name: "Monthly plan",
    bestFor: "Regular content, updates and maintenance",
    howItWorks: "We stay on as your team, keeping your content fresh and your website or software up to date.",
  },
];

export const PRICING_FACTORS = [
  "What needs to be made, and how many versions or pages",
  "Shoot days, footage length or software complexity",
  "Integrations with systems you already use",
  "Your timeline and launch date",
];
