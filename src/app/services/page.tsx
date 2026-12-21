import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { ServicesPage } from "@/components/ServicesPage";

export const metadata: Metadata = pageMetadata(
  "/services",
  "Services — Creative Media & Technology Solutions | 45°",
  "Video editing, post-production, brand films, brand identity, websites, web and mobile apps, app store publishing and custom business software from one team."
);

export default function Page() {
  return <ServicesPage />;
}
