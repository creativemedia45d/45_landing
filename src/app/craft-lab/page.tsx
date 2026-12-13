import type { Metadata } from "next";
import { CraftLabPage } from "@/components/CraftLabPage";

export const metadata: Metadata = {
  title: "Craft Lab — 45° Studio",
  description:
    "Explore hands-on previews of 45° video editing, live color comparison, custom motion, and project mixing.",
};

export default function CraftLabRoute() {
  return <CraftLabPage />;
}
