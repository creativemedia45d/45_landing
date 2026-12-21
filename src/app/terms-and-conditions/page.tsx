import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { LegalDocumentPage } from "@/components/LegalDocumentPage";
import { TERMS_AND_CONDITIONS } from "@/data/legalData";

export const metadata: Metadata = pageMetadata(
  "/terms-and-conditions",
  "Terms & Conditions — 45° Creative Media × Technology Solutions",
  "Terms governing use of the 45° website and general creative media and technology engagement principles."
);

export default function TermsAndConditionsPage() {
  return <LegalDocumentPage document={TERMS_AND_CONDITIONS} />;
}
