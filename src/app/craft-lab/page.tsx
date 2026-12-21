import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { CraftLabPage } from "@/components/CraftLabPage";

export const metadata: Metadata = pageMetadata(
  "/craft-lab",
  "Craft Lab — 45° Studio",
  "Hands-on previews of 45° video editing, live colour comparison, custom motion and project mixing."
);

export default function CraftLabRoute() {
  return <CraftLabPage />;
}
