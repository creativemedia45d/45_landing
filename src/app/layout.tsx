import type { Metadata } from "next";
import "@fontsource/manrope/400.css";
import "@fontsource/manrope/500.css";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";
import "@fontsource/manrope/800.css";
import { ContentProtection } from "@/components/ContentProtection";
import { CookieBanner } from "@/components/CookieBanner";
import { IntroSplash } from "@/components/IntroSplash";
import { INTRO_SKIP_SCRIPT } from "@/lib/intro";
import { ScrollReset } from "@/components/ScrollReset";
import { OrganizationJsonLd } from "@/components/StructuredData";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "45° — Creative Media & Custom Software Studio",
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: "45° — Creative Media & Custom Software Studio",
    description: SITE_DESCRIPTION,
    url: "/",
    locale: "en",
  },
  twitter: {
    card: "summary_large_image",
    title: "45° — Creative Media & Custom Software Studio",
    description: SITE_DESCRIPTION,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <head>
        {/* Hides the intro splash before first paint on repeat loads / reduced motion. */}
        <script dangerouslySetInnerHTML={{ __html: INTRO_SKIP_SCRIPT }} />
      </head>
      <body className="min-h-full bg-[var(--color-ivory)] text-[var(--color-charcoal)] font-sans select-none">
        <OrganizationJsonLd />
        <ContentProtection />
        <ScrollReset />
        <IntroSplash />
        {children}
        <CookieBanner />
      </body>
    </html>
  );
}
