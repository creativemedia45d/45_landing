import type { MetadataRoute } from "next";
import { PROJECTS } from "@/data/siteData";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: Array<{ path: string; priority: number }> = [
    { path: "/", priority: 1 },
    { path: "/services", priority: 0.9 },
    { path: "/work", priority: 0.7 },
    ...PROJECTS.map((p) => ({ path: `/work/${p.id}`, priority: 0.5 })),
    { path: "/about", priority: 0.6 },
    { path: "/about/details", priority: 0.5 },
    { path: "/craft-lab", priority: 0.4 },
    { path: "/privacy-policy", priority: 0.2 },
    { path: "/terms-and-conditions", priority: 0.2 },
  ];

  return pages.map(({ path, priority }) => ({
    url: `${SITE_URL}${path === "/" ? "" : path}`,
    changeFrequency: "monthly",
    priority,
  }));
}
