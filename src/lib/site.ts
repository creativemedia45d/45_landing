import type { Metadata } from "next";

/**
 * Site-wide settings for SEO. When the branded domain is ready, set
 * NEXT_PUBLIC_SITE_URL (e.g. in Vercel project settings) and every canonical
 * URL, sitemap entry and social preview will switch to it.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://45-landing.vercel.app").replace(/\/$/, "");

export const SITE_NAME = "45° Creative Media × Technology";

export const SITE_DESCRIPTION =
  "45° is a creative and technology studio: video editing, post-production and brand films, plus websites, web apps and custom business software, planned by one team.";

export const CONTACT_EMAIL = "creativemedia45d@gmail.com";

/** Title, description, canonical URL and social preview for one page. */
export function pageMetadata(path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: SITE_NAME, title, description, url: path },
    twitter: { card: "summary_large_image", title, description },
  };
}
