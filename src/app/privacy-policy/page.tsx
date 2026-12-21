import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { LegalDocumentPage } from "@/components/LegalDocumentPage";
import { PRIVACY_POLICY } from "@/data/legalData";

export const metadata: Metadata = pageMetadata(
  "/privacy-policy",
  "Privacy Policy — 45° Creative Media × Technology Solutions",
  "How 45° handles project enquiries, confidentiality, browser preferences and contact data."
);

export default function PrivacyPolicyPage() {
  return <LegalDocumentPage document={PRIVACY_POLICY} />;
}
