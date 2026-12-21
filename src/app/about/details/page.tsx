import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { AboutDetailPage } from "@/components/AboutDetailPage";

export const metadata: Metadata = pageMetadata(
  "/about/details",
  "How We Work — 45° Studio Philosophy",
  "How 45° approaches creative and technical work: careful planning, video storytelling and software engineering in one team."
);

export default function AboutPage() {
  return <AboutDetailPage />;
}
