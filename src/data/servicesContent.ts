/**
 * Content for the /services page.
 *
 * Every visual on that page is an illustration of the type of work, not a
 * client project, so nothing here names clients, results or achievements.
 * Services marked `comingSoon` match the ones flagged on the home page.
 */

export type ServiceVisualKind =
  | "timeline"
  | "grade"
  | "film"
  | "social"
  | "identity"
  | "storyboard"
  | "production"
  | "motion"
  | "website"
  | "landing"
  | "dashboard"
  | "mobile"
  | "pipeline"
  | "stores"
  | "workflow"
  | "api"
  | "maintenance";

export interface ServiceDetail {
  id: string;
  title: string;
  /** One or two lines shown on the service card. */
  summary: string;
  /** What the client receives (creative) or typical deliverables (technology). */
  deliverables: string[];
  visual: ServiceVisualKind;
  comingSoon?: boolean;
  /** Short tag that makes a service stand out in the grid, e.g. platforms covered. */
  highlight?: string;
}

export interface ServiceDivision {
  id: "creative-media" | "technology-solutions";
  index: string;
  label: string;
  heading: string;
  summary: string;
  deliverablesLabel: string;
  services: ServiceDetail[];
}

export const SERVICE_DIVISIONS: ServiceDivision[] = [
  {
    id: "creative-media",
    index: "01",
    label: "Creative Media",
    heading: "Make your brand impossible to ignore.",
    summary:
      "We create visual identities and compelling content that help brands communicate and connect.",
    deliverablesLabel: "What you receive",
    services: [
      {
        id: "video-editing",
        title: "Video Editing",
        summary: "Raw footage shaped into a clear, well-paced final cut.",
        deliverables: [
          "Edited master in your chosen format",
          "Review rounds with timestamped feedback",
          "Music and pacing matched to your brand",
          "Exports ready for web, social or presentations",
        ],
        visual: "timeline",
      },
      {
        id: "post-production",
        title: "Post-production",
        summary: "Colour grading, sound design, mixing and final delivery.",
        deliverables: [
          "Colour-graded master with a consistent look",
          "Cleaned dialogue, sound design and final mix",
          "Titles, captions and subtitles",
          "Delivery files for every platform",
        ],
        visual: "grade",
      },
      {
        id: "brand-product-films",
        title: "Brand & Product Films",
        summary: "Films that explain what your brand stands for and what your product does.",
        deliverables: [
          "Concept and script outline",
          "Finished film plus short cut-downs",
          "Versions for website, social and presentations",
          "Thumbnails and poster frames",
        ],
        visual: "film",
      },
      {
        id: "short-form-social",
        title: "Short-form & Social Content",
        summary: "Reels, promotional clips and campaign edits for every platform.",
        deliverables: [
          "Reels and short videos in 9:16, 1:1 and 16:9",
          "Hooks, captions and on-screen text",
          "Campaign sets cut from one shoot or source",
          "Platform-ready exports and cover frames",
        ],
        visual: "social",
      },
      {
        id: "brand-identity",
        title: "Brand Identity & Graphic Design",
        summary: "Logos, visual identities and marketing creatives with one consistent look.",
        deliverables: [
          "Logo and mark variations",
          "Colour palette and typography system",
          "Brand guidelines document",
          "Social, print and presentation templates",
        ],
        visual: "identity",
      },
      {
        id: "creative-direction",
        title: "Creative Direction",
        summary: "Concepts, storyboards and visual direction before anything is produced.",
        deliverables: [
          "Concept and creative treatment",
          "Moodboards and visual references",
          "Storyboards and shot lists",
          "Visual direction for the whole campaign",
        ],
        visual: "storyboard",
      },
      {
        id: "video-production",
        title: "Video Production",
        summary: "Planned and filmed on location or in studio, with the edit in mind.",
        deliverables: [
          "Pre-production planning and shot schedule",
          "Camera, lighting and sound crew",
          "Directed shoots on location or in studio",
          "Organised footage handed straight to edit",
        ],
        visual: "production",
        comingSoon: true,
      },
      {
        id: "motion-graphics-vfx",
        title: "Motion Graphics & VFX",
        summary: "Animated titles, explainer graphics and visual effects.",
        deliverables: [
          "Animated titles and lower thirds",
          "Logo animations and explainer graphics",
          "Compositing and clean-up effects",
          "Motion templates for future videos",
        ],
        visual: "motion",
        comingSoon: true,
      },
    ],
  },
  {
    id: "technology-solutions",
    index: "02",
    label: "Technology Solutions",
    heading: "Build digital experiences that work.",
    summary:
      "We design and develop digital products, applications and software tailored to business requirements.",
    deliverablesLabel: "Typical deliverables",
    services: [
      {
        id: "business-websites",
        title: "Business Website Development",
        summary: "Fast, responsive websites that build trust and bring in enquiries.",
        deliverables: [
          "Custom design for desktop, tablet and mobile",
          "Content management for your team",
          "SEO, analytics and performance setup",
          "Contact forms and enquiry routing",
        ],
        visual: "website",
      },
      {
        id: "landing-pages",
        title: "Landing Page Development",
        summary: "Focused pages for launches, campaigns and lead generation.",
        deliverables: [
          "Conversion-focused page design",
          "Lead capture forms linked to your tools",
          "Analytics and conversion tracking",
          "Sections ready for A/B testing",
        ],
        visual: "landing",
      },
      {
        id: "web-applications",
        title: "Web Application Development",
        summary: "Customer portals, dashboards and booking systems built around your process.",
        deliverables: [
          "User accounts, roles and permissions",
          "Dashboards, forms and data views",
          "Secure database and back-end",
          "Admin panel for your team",
        ],
        visual: "dashboard",
      },
      {
        id: "mobile-apps",
        title: "Mobile App Development",
        summary: "Custom Android and iOS apps designed around how people will use them.",
        deliverables: [
          "User flows and interface design",
          "Android and iOS app builds",
          "Login, notifications and payments where needed",
          "Connection to your back-end and APIs",
        ],
        visual: "mobile",
        highlight: "Android & iOS",
      },
      {
        id: "app-testing-deployment",
        title: "App Testing & Deployment",
        summary: "Device testing, fixes and a reliable pipeline for every release.",
        deliverables: [
          "Functional testing on real devices",
          "Bug reports and fixes before release",
          "Automated build and release pipeline",
          "Separate staging and live environments",
        ],
        visual: "pipeline",
      },
      {
        id: "app-store-publishing",
        title: "Google Play Store & Apple App Store Publishing",
        summary: "Listings, compliance and review handled for both app stores.",
        deliverables: [
          "Store listings, screenshots and descriptions",
          "Privacy details and compliance forms",
          "Submission and review handling",
          "Release notes and version updates",
        ],
        visual: "stores",
        highlight: "Play Store & App Store",
      },
      {
        id: "custom-business-software",
        title: "Custom Business Software",
        summary: "Internal tools and automations that replace spreadsheets and manual steps.",
        deliverables: [
          "Workflow mapping and requirements",
          "Internal tools for operations, sales or finance",
          "Automated tasks, approvals and reports",
          "Training and handover documentation",
        ],
        visual: "workflow",
      },
      {
        id: "api-integrations",
        title: "API Development & Integrations",
        summary: "Your website, apps and business systems connected so data flows automatically.",
        deliverables: [
          "Custom APIs for your apps and partners",
          "Integrations with CRM, payments, email and more",
          "Data syncing and automation",
          "API documentation",
        ],
        visual: "api",
      },
      {
        id: "maintenance-support",
        title: "Maintenance & Technical Support",
        summary: "Updates, security, performance and fixes after launch.",
        deliverables: [
          "Security and software updates",
          "Performance monitoring and improvements",
          "Bug fixes and small enhancements",
          "Backups and uptime checks",
        ],
        visual: "maintenance",
      },
    ],
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  detail: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Discover",
    detail: "We learn your goals, audience and constraints, and agree what success looks like.",
  },
  {
    number: "02",
    title: "Strategise",
    detail: "Scope, timeline and price in a written proposal, with one plan for creative and tech.",
  },
  {
    number: "03",
    title: "Create & Build",
    detail: "We produce, design and develop in stages, sharing progress for your review.",
  },
  {
    number: "04",
    title: "Deliver",
    detail: "Testing, launch and final files, then ongoing support as you grow.",
  },
];
